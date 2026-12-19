const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const browsers = require('playwright');

const origin = new URL(process.env.QA_ORIGIN || 'http://127.0.0.1:4173/');
assert(['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname), 'Use a local QA server.');
const root = new URL(origin.pathname.replace(/\/?$/, '/'), origin);
const address = route => new URL(route.replace(/^\//, ''), root).href;
const registeredEvents = [];
const requireReady = process.env.QA_EXPECT_APP_READY === '1';

async function committed(page) {
  await page.waitForFunction(requireReady => {
    const root = document.getElementById('root');
    const header = document.querySelector('header.site-header');
    const headerMeasured = !header || document.documentElement.style.getPropertyValue('--site-header-height') !== '';
    const meta = document.querySelector('meta[data-site-metadata][name="description"]');
    return headerMeasured && (root?.dataset.siteReady === location.pathname
      || (!requireReady && meta && window.qaStage2InitialPage?.meta && meta !== window.qaStage2InitialPage.meta));
  }, requireReady);
}

async function open(page, route) {
  const response = await page.goto(address(route), { waitUntil: 'domcontentloaded' });
  assert.equal(response?.status(), 200);
  await committed(page);
}

async function metadataNavigation(page) {
  const list = '/articole-pro-erudio/';
  const article = '/niveluri-limba-engleza-a1-a2-b1-b2-c1-c2/';
  const chunk = /\/assets\/site-metadata-[^/]+\.js(?:\?|$)/;
  const metadataRequests = [];
  page.on('request', request => {
    if (chunk.test(new URL(request.url()).pathname)) metadataRequests.push(request.url());
  });
  await open(page, list);
  const navigationToken = await page.evaluate(() => {
    window.qaCurrentDocument = crypto.randomUUID();
    return window.qaCurrentDocument;
  });
  const expectedMeta = async route => {
    await page.waitForFunction(path => document.querySelector('link[rel="canonical"]')?.href === 'https://www.proerudio.ro' + path, route);
    const snapshot = await page.evaluate(() => ({
      token: window.qaCurrentDocument,
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content,
      og: document.querySelector('meta[property="og:url"]')?.content,
      schema: JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent),
    }));
    assert.equal(snapshot.token, navigationToken, 'Client navigation replaced the browser document');
    assert(snapshot.title && snapshot.description);
    assert.equal(snapshot.og, 'https://www.proerudio.ro' + route);
    assert(snapshot.schema['@graph'].some(item => item['@type'] === 'WebPage' && item.url === snapshot.og));
    if (route === article) assert(snapshot.schema['@graph'].some(item => item['@type'] === 'Article'));
    return snapshot;
  };
  const initial = await expectedMeta(list);
  const card = page.getByRole('link', { name: /Citește articolul.*nivelurile de limba engleză/i }).first();
  if (requireReady) {
    await page.waitForLoadState('load');
    assert.deepEqual(metadataRequests, [], 'Client requested the SEO chunk during direct hydration');
    let releaseChunk;
    const gate = new Promise(resolve => { releaseChunk = resolve; });
    await page.route(chunk, async route => { await gate; await route.continue().catch(() => {}); });
    try {
      await Promise.all([
        page.waitForRequest(request => chunk.test(new URL(request.url()).pathname)),
        card.click(),
      ]);
      assert.equal(metadataRequests.length, 1, 'Expected one lazy SEO request on SPA navigation');
      await page.waitForURL(address(article), { waitUntil: 'domcontentloaded' });
      await page.goBack({ waitUntil: 'domcontentloaded' });
      await page.waitForURL(address(list), { waitUntil: 'domcontentloaded' });
      await committed(page);
      await page.evaluate(expected => {
        window.qaBeforeStaleCheck = document.querySelector('meta[data-site-metadata][name="description"]');
        window.qaSeoWrongCanonicals = [];
        const observer = new MutationObserver(() => {
          const canonical = document.querySelector('link[rel="canonical"]')?.href;
          if (canonical && canonical !== expected) {
            window.qaSeoWrongCanonicals.push(canonical);
          }
        });
        observer.observe(document.head, { childList: true });
        window.qaStopSeoProbe = () => observer.disconnect();
      }, 'https://www.proerudio.ro' + list);
      releaseChunk();
      await page.waitForFunction(() => window.qaBeforeStaleCheck && !window.qaBeforeStaleCheck.isConnected);
      await expectedMeta(list);
      const wrong = await page.evaluate(() => {
        window.qaStopSeoProbe();
        return window.qaSeoWrongCanonicals;
      });
      assert.deepEqual(wrong, [], 'Stale metadata was written after rapid navigation');
      await page.goForward({ waitUntil: 'domcontentloaded' });
    } finally { releaseChunk(); }
  } else {
    await card.click();
  }
  await page.waitForURL(address(article), { waitUntil: 'domcontentloaded' });
  const detail = await expectedMeta(article);
  assert.notEqual(detail.title, initial.title);
  assert.notEqual(detail.description, initial.description);
  await page.goBack({ waitUntil: 'domcontentloaded' });
  await expectedMeta(list);
  await page.goForward({ waitUntil: 'domcontentloaded' });
  await expectedMeta(article);
}

async function firstTab(page) {
  await page.setViewportSize({ width: 360, height: 760 });
  await open(page, '/');
  assert.equal(await page.evaluate(() => document.activeElement.tagName), 'BODY', 'Page stole initial keyboard focus');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Sari la conținut' });
  assert(await skip.evaluate(node => node === document.activeElement), 'The first real Tab did not focus the skip link');
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => document.activeElement.tagName === 'MAIN');
}

async function privacyFocus(page) {
  await page.setViewportSize({ width: 360, height: 620 });
  await open(page, '/inscriere-cursuri-pro-erudio/');
  const banner = page.getByRole('region', { name: 'Preferințe de confidențialitate' });
  await banner.waitFor();
  const reached = new Set();
  for (let step = 0; step < 45; step++) {
    await page.keyboard.press('Tab');
    const focusedFormControl = await page.evaluate(() => {
      const target = document.activeElement;
      if (!target.matches('main form input, main form select, main form textarea, main form button[type="submit"]')) return null;
      return target.getAttribute('name') || 'submit';
    });
    if (!focusedFormControl) continue;
    await page.waitForFunction(name => {
      const target = document.activeElement;
      const banner = document.querySelector('.privacy-banner');
      if (!banner || (target.getAttribute('name') || 'submit') !== name) return false;
      const rect = target.getBoundingClientRect();
      const notice = banner.getBoundingClientRect();
      const header = document.querySelector('.site-header')?.getBoundingClientRect();
      const center = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
      return rect.width > 0 && rect.height > 0 && rect.bottom <= notice.top + 1
        && rect.top >= (header?.bottom || 0) - 1 && center && target.contains(center);
    }, focusedFormControl, { timeout: 2_500 }).catch(error => {
      throw new Error('Focused form control not fully visible above banner: ' + focusedFormControl, { cause: error });
    });
    reached.add(focusedFormControl);
    if (focusedFormControl === 'submit') break;
  }
  for (const field of ['course', 'site', 'parent', 'phone', 'email', 'consent', 'rules', 'submit']) {
    assert(reached.has(field), 'Keyboard could not reach form control ' + field);
  }
}

async function retiredRoutes(page) {
  for (const route of ['/410.html', '/tabara-in-anglia-2018/']) {
    const response = await page.goto(address(route), { waitUntil: 'domcontentloaded' });
    if (process.env.QA_EXPECT_HTTP_410 === '1' && route !== '/410.html') assert.equal(response?.status(), 410);
    else assert([200, 410].includes(response?.status()));
    await committed(page);
    await page.getByRole('heading', { level: 1, name: /pagină de tabără a fost arhivată/i }).waitFor();
    assert.equal(new URL(page.url()).pathname, new URL(address(route)).pathname);
    assert.equal(await page.locator('#root').getAttribute('data-prerendered'), 'retired');
    const markers = await page.evaluate(() => ({
      reused: window.qaStage2InitialPage?.main === document.querySelector('main'),
      robots: document.querySelector('meta[name="robots"]')?.content,
      canonical: !!document.querySelector('link[rel="canonical"]'),
    }));
    assert.deepEqual(markers, { reused: true, robots: 'noindex', canonical: false });
  }
}

async function contactLinks(page) {
  await open(page, '/contact/');
  const contacts = await page.evaluate(() => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const matches = [];
    while (walker.nextNode()) {
      const { textContent, parentElement } = walker.currentNode;
      if (parentElement.closest('script,style,[hidden]')) continue;
      const href = parentElement.closest('a')?.href;
      for (const phone of textContent.matchAll(/\b07\d{2}[ .-]?\d{3}[ .-]?\d{3}\b/g)) {
        const digits = phone[0].replace(/\D/g, '');
        matches.push({ actual: href, expected: 'https://wa.me/4' + digits });
      }
      for (const email of textContent.matchAll(/[\w.+-]+@proerudio\.ro\b/gi)) {
        matches.push({ actual: href, expected: 'mailto:' + email[0] });
      }
    }
    return matches;
  });
  assert(contacts.some(contact => contact.expected.startsWith('mailto:')));
  assert.equal(new Set(contacts.filter(contact => contact.expected.includes('wa.me')).map(contact => contact.expected)).size, 2);
  for (const contact of contacts) assert.equal(contact.actual, contact.expected);
}

async function requestedArticles(page) {
  await page.setViewportSize({ width: 1440, height: 900 });
  await open(page, '/');
  const headings = [
    'niveluri-limba-engleza-a1-a2-b1-b2-c1-c2',
    'examen-cambridge-english-de-ce-sa-il-sustii',
    '8-motive-sa-mi-trimit-copilul-tabara',
    'copii-fericiti-versus-copii-de-succes-secretele-unei-copilarii-fericite',
  ];
  const cards = page.getByRole('main').getByRole('link', { name: /^Citește articolul:/i });
  assert.equal(await cards.count(), 4);
  assert.deepEqual(await cards.evaluateAll(links => links.map(link => new URL(link.href).pathname.split('/').filter(Boolean).at(-1))), headings);
  const nav = page.getByRole('navigation', { name: 'Navigație principală' });
  const trigger = nav.getByRole('button', { name: 'Submeniu Evenimente' });
  await trigger.click();
  const events = [
    [/^Atelierul lui Moș Nicolae$/i, '/evenimente/atelierul-lui-mos-nicolae/'],
    [/^Cambridge Day$/i, '/evenimente/cambridge-day/'],
    [/^Halloween Party 2026$/i, '/evenimente/halloween-party/'],
    [/^Bring a Friend Week$/i, '/evenimente/bring-a-friend-week/'],
    [/^Simulare Cambridge English Exams$/i, '/evenimente/simulare-cambridge-english-exams/'],
    [/^Playday @ Pro Erudio$/i, '/evenimente/playday-pro-erudio/'],
  ];
  for (const [name, path] of events) {
    const event = nav.getByRole('link', { name });
    await event.waitFor();
    assert.equal(await event.evaluate(link => link.href), address(path));
  }
  await open(page, '/' + headings[2] + '/');
  const reasons = page.getByRole('main').getByRole('heading', { level: 2, name: /^[1-8]\. / });
  assert.equal(await reasons.count(), 8);
  await open(page, '/' + headings[3] + '/');
  const link = page.getByRole('link', { name: 'examenul Cambridge', exact: true });
  await link.click();
  await page.waitForURL(address('/' + headings[1] + '/'));
  await committed(page);
  const certs = page.getByRole('img', { name: /Certificat Cambridge English Gold Preparation Centre Pro Erudio/ });
  await certs.first().waitFor();
  assert.equal(await certs.count(), 2);
  assert.deepEqual(await certs.evaluateAll(images => images.map(image => image.alt.match(/20\d\d-20\d\d$/)?.[0])), ['2025-2026', '2026-2027']);
}

async function heroPhotos(page) {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const path of ['/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-4-7-ani/', '/file-de-poveste/']) {
    await open(page, path);
    const hero = page.locator('main .page-hero').first();
    const photo = hero.locator('img').first();
    await photo.waitFor({ state: 'visible' });
    await page.waitForFunction(image => image.complete && image.naturalWidth > 0, await photo.elementHandle());
    if (path.includes('storytime-')) {
      assert.equal(await hero.getByRole('link', { name: /Înscrie-te la curs|Vezi detalii/i }).count(), 0);
      assert.equal(await hero.getByRole('button', { name: /Înscrie-te la curs|Vezi detalii/i }).count(), 0);
    }
  }
}

async function controlledTimeout(page) {
  const intercepted = [];
  let releasePending;
  const pending = new Promise(resolve => { releasePending = resolve; });
  await page.clock.install();
  await page.exposeFunction('qaStage2RegistrationEvent', event => registeredEvents.push(event));
  await page.addInitScript(() => {
    window.addEventListener('proerudio:registration-success', event => window.qaStage2RegistrationEvent(event.detail));
  });
  await page.route('**/api/registration.php', async route => {
    const request = route.request();
    assert.equal(new URL(request.url()).origin, origin.origin);
    intercepted.push({ data: request.postDataJSON(), key: request.headers()['idempotency-key'] });
    if (intercepted.length === 1) {
      await pending;
      await route.abort('failed').catch(() => {});
    } else if (intercepted.length === 2) {
      await route.fulfill({ status: 503, json: { error: 'Test local: serviciu temporar indisponibil.' } });
    } else {
      await route.fulfill({ status: 200, json: { status: 'received' } });
    }
  });
  try {
    await open(page, '/inscriere-cursuri-pro-erudio/?course=curs-de-limba-engleza-head-for-ketpet&group=grupa-2');
    const form = page.getByRole('form', { name: 'Înscriere la cursuri', exact: true });
    await form.getByLabel(/Sediu preferat/).selectOption('Online');
    await form.getByLabel(/Nume și prenume/).fill('Părinte Test');
    await form.getByLabel(/Telefon/).fill('+40700000000');
    await form.getByLabel(/E-mail/).fill('qa@example.invalid');
    await form.getByRole('checkbox', { name: /datele mele de contact pentru a răspunde/ }).check();
    await form.getByRole('checkbox', { name: /regulamentul de funcționare/ }).check();
    const submit = form.getByRole('button', { name: 'Trimite solicitarea' });
    const request = page.waitForRequest(req => req.method() === 'POST' && req.url().endsWith('/api/registration.php'));
    await submit.click();
    await request;
    await form.getByRole('button', { name: 'Se trimite…' }).waitFor();
    assert.equal(await form.getAttribute('aria-busy'), 'true');
    await page.clock.fastForward(15_001);
    await form.getByRole('alert').getByText(/nu am primit confirmarea/i).waitFor();
    assert.equal(await form.getAttribute('aria-busy'), 'false');
    assert.equal(intercepted.length, 1);
    assert.equal(registeredEvents.length, 0);
    releasePending();
    await submit.click();
    await form.getByRole('alert').getByText('Test local: serviciu temporar indisponibil.').waitFor();
    assert.equal(registeredEvents.length, 0);
    await submit.click();
    await form.getByRole('status').getByText(/solicitarea ta a fost înregistrată/i).waitFor();
    assert.equal(intercepted.length, 3);
    assert.match(intercepted[0].key, /^[\da-f-]{36}$/i);
    assert.deepEqual(intercepted[0], intercepted[1]);
    assert.deepEqual(intercepted[1], intercepted[2]);
    assert.deepEqual(registeredEvents, [{ kind: 'annual' }]);
  } finally { releasePending(); }
}

(async () => {
  const engine = process.env.QA_BROWSER || 'chromium';
  const browser = await browsers[engine].launch({ headless: true });
  const results = [];
  try {
    const scenarios = [
      ['Metadata după navigare SPA', metadataNavigation, true],
      ['Timeout real de client, HTTP 503 și retry', controlledTimeout, true],
      ['Primul Tab real și saltul la conținut', firstTab, true],
      ['Focus vizibil în formular cu bannerul activ', privacyFocus, false],
      ['Accesare directă 410 și rută retrasă', retiredRoutes, true],
      ['Numere WhatsApp și adrese de email în pagina de contact', contactLinks, true],
      ['Selecția articolelor, meniul Evenimente și certificatele Cambridge', requestedArticles, true],
      ['Fotografii hero pe Storytime și File de poveste', heroPhotos, true],
    ];
    for (const [name, run, presetConsent] of scenarios) {
      if (process.env.QA_FLOW && !name.toLocaleLowerCase('ro').includes(process.env.QA_FLOW.toLocaleLowerCase('ro'))) continue;
      const context = await browser.newContext({ reducedMotion: 'reduce', serviceWorkers: 'block' });
      if (process.env.QA_TRACE_DIR) await context.tracing.start({ screenshots: true, snapshots: true });
      await context.route('**/*', route => {
        const request = route.request();
        return new URL(request.url()).origin === origin.origin && ['GET', 'HEAD'].includes(request.method())
          ? route.continue()
          : route.abort('blockedbyclient');
      });
      const page = await context.newPage();
      page.setDefaultTimeout(10_000);
      page.setDefaultNavigationTimeout(20_000);
      await page.addInitScript(presetConsent => {
        if (presetConsent) localStorage.setItem('proerudio-consent-v1', JSON.stringify({
          version: 1, externalMedia: false, analytics: false, marketing: false, updatedAt: new Date().toISOString(),
        }));
        const observer = new MutationObserver(() => {
          const main = document.querySelector('#root[data-prerendered] main');
          const meta = document.querySelector('meta[data-site-metadata][name="description"]');
          if (!main || !meta) return;
          window.qaStage2InitialPage = { main, meta };
          observer.disconnect();
        });
        observer.observe(document, { childList: true, subtree: true });
      }, presetConsent);
      let trace;
      try {
        await run(page);
        results.push({ name, status: 'PASS' });
      } catch (error) {
        if (process.env.QA_TRACE_DIR) {
          fs.mkdirSync(process.env.QA_TRACE_DIR, { recursive: true });
          trace = path.join(process.env.QA_TRACE_DIR, `${engine}-flow-${scenarios.findIndex(scenario => scenario[0] === name) + 1}.zip`);
        }
        results.push({ name, status: 'FAIL', error: error.message, cause: error.cause?.message, trace });
      } finally {
        if (process.env.QA_TRACE_DIR) await context.tracing.stop(trace && { path: trace });
        await context.close();
      }
    }
  } finally { await browser.close(); }
  assert(results.length, 'No flow matched QA_FLOW');
  const report = { engine, origin: origin.href, results };
  if (process.env.QA_REPORT) fs.writeFileSync(process.env.QA_REPORT, JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
  if (results.some(test => test.status === 'FAIL')) process.exitCode = 1;
})().catch(error => { console.error(error); process.exitCode = 1; });

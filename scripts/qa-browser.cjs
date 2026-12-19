const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const browsers = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const pages = require('../src/data/pages.json');
const axeSource = process.env.QA_AXE_MODULE && require(process.env.QA_AXE_MODULE).source;

const origin = new URL(process.env.QA_ORIGIN || 'http://127.0.0.1:4173');
assert(['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname), 'Use a local QA server.');
const prefix = origin.pathname.replace(/\/$/, '');
const urls = new Set(pages.map(page => page.path));
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1366, 1440, 1920, 2560];
const representatives = [
  '/', '/contact/', '/inscriere-cursuri-pro-erudio/', '/inscriere-cursuri-pentru-copii-si-adolescenti/',
  '/examen-cambridge-english-de-ce-sa-il-sustii/', '/file-de-poveste/', '/articole-pro-erudio/',
  '/niveluri-limba-engleza-a1-a2-b1-b2-c1-c2/', '/evenimente/', '/evenimente/cambridge-day/', '/ziua-certificatelor-cambridge/',
  pages.find(page => page.folder === 'curs-de-limba-engleza-join-us-in-englishland')?.path,
  pages.find(page => page.folder === 'storytime-copii-4-7-ani')?.path,
].filter(route => urls.has(route));
const cases = process.env.QA_MODE === 'flows' ? []
  : process.env.QA_MODE === 'smoke'
  ? representatives.flatMap(route => [390, 1440].map(width => ({ route, width })))
  : process.env.QA_MODE === 'full'
    ? [...urls].flatMap(route => widths.map(width => ({ route, width })))
  : [...pages.map(page => ({ route: page.path, width: 390 })), ...representatives.flatMap(route => widths.filter(width => width !== 390).map(width => ({ route, width })))];
const selectedCases = process.env.QA_ROUTE ? cases.filter(test => test.route === process.env.QA_ROUTE) : cases;
const errors = [];
const stats = { checked: 0, passed: 0 };
const legacyPath = /\/(?:wp-content|wp-includes|wp-json|wp-admin)(?:\/|$)|\/admin-ajax\.php/i;

function record(test, findings) {
  stats.checked++;
  if (findings.size) errors.push({ ...test, findings: [...findings] });
  else stats.passed++;
  if (process.env.QA_PROGRESS === '1' && (findings.size || stats.checked % 25 === 0)) {
    console.error(JSON.stringify({ ...test, ...stats, findings: [...findings] }));
  }
}

async function localContext(browser) {
  const context = await browser.newContext({ reducedMotion: 'reduce', serviceWorkers: 'block' });
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin.origin || !['GET', 'HEAD'].includes(route.request().method())) return route.abort('blockedbyclient');
    return route.continue();
  });
  return context;
}

async function observePrerender(page) {
  await page.addInitScript(() => {
    const observer = new MutationObserver(() => {
      const main = document.querySelector('#root[data-prerendered] main');
      const meta = document.querySelector('meta[data-site-metadata][name="description"]');
      if (!main || !meta) return;
      window.qaPrerenderedMain = main;
      window.qaPrerenderedMeta = meta;
      observer.disconnect();
    });
    observer.observe(document, { childList: true, subtree: true });
  });
}

async function waitForApp(page) {
  await page.locator('main').waitFor({ state: 'visible', timeout: 15_000 });
  await page.waitForFunction(requireMarker => {
    const meta = document.querySelector('meta[data-site-metadata][name="description"]');
    const header = document.querySelector('header.site-header');
    const headerMeasured = !header || document.documentElement.style.getPropertyValue('--site-header-height') !== '';
    const appReady = document.getElementById('root')?.dataset.siteReady === location.pathname;
    return headerMeasured && (appReady || (!requireMarker && meta && meta !== window.qaPrerenderedMeta));
  }, process.env.QA_EXPECT_APP_READY === '1', { timeout: 15_000 });
}

async function openPage(page, route) {
  const response = await page.goto(origin.origin + prefix + route, { waitUntil: 'domcontentloaded' });
  await waitForApp(page);
  return response;
}

async function runCase(context, { route, width }) {
  const page = await context.newPage();
  await page.setViewportSize({ width, height: 900 });
  await observePrerender(page);
  const findings = new Set();
  page.on('pageerror', error => findings.add('JavaScript: ' + error.message));
  page.on('console', message => {
    if (message.type() === 'error' && !/net::ERR_BLOCKED_BY_CLIENT|Failed to load resource/.test(message.text())) findings.add('Console: ' + message.text());
  });
  page.on('request', request => {
    const url = new URL(request.url());
    if (legacyPath.test(url.pathname) && /^(www\.)?proerudio\.ro$/.test(url.hostname)) findings.add('Cerere WordPress: ' + url.origin + url.pathname);
  });
  page.on('response', response => {
    if (response.status() >= 400 && new URL(response.url()).origin === origin.origin) findings.add('HTTP ' + response.status() + ': ' + response.url());
  });
  try {
    const response = await page.goto(origin.origin + prefix + route, { waitUntil: 'domcontentloaded', timeout: 20_000 });
    assert.equal(response?.status(), 200);
    await page.locator('main').waitFor({ state: 'visible', timeout: 8_000 });
    if (process.env.QA_EXPECT_SSG !== '0') {
      await waitForApp(page);
      assert(await page.evaluate(() => window.qaPrerenderedMain === document.querySelector('#root main')), 'Elementul main prerandat nu a fost reutilizat.');
      if (process.env.QA_EXPECT_APP_READY === '1') {
        assert(await page.evaluate(() => window.qaPrerenderedMeta === document.querySelector('meta[data-site-metadata][name="description"]')),
          'Metadatele prerandate au fost înlocuite la hidratare.');
      }
    }
    const language = await page.locator('html').getAttribute('lang');
    if (language !== 'ro') findings.add('Limba HTML: ' + language);
    if (!await page.title()) findings.add('Titlu gol');
    await page.evaluate(() => document.fonts.ready);
    const measurements = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      contentWidth: document.documentElement.scrollWidth,
      headings: [...document.querySelectorAll('main h1')].filter(node => node.getClientRects().length > 0).length,
      missingImages: [...document.images].filter(img => img.complete && !img.naturalWidth && img.getAttribute('src')?.startsWith('/')).map(img => img.getAttribute('src')),
    }));
    if (measurements.contentWidth > measurements.width + 2) findings.add('Overflow: ' + measurements.contentWidth + 'px');
    if (measurements.headings !== 1) findings.add('Titluri H1 vizibile: ' + measurements.headings);
    for (const src of measurements.missingImages) findings.add('Imagine locală neîncărcată: ' + src);
    if (axeSource && representatives.includes(route) && [390, 1440].includes(width)) {
      await page.addScriptTag({ content: axeSource });
      const { violations } = await page.evaluate(() => window.axe.run({
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      }));
      for (const rule of violations) {
        findings.add('axe ' + rule.id + ' (' + rule.nodes.length + '): ' + rule.nodes.slice(0, 3).map(node => node.target.join(' ')).join(', '));
      }
    }
    if (process.env.QA_SCREENSHOTS && representatives.includes(route) && [390, 1440].includes(width)) {
      fs.mkdirSync(process.env.QA_SCREENSHOTS, { recursive: true });
      const name = route.replace(/^\/$/, 'home').replace(/[^a-z0-9-]+/gi, '-');
      await page.screenshot({ path: path.join(process.env.QA_SCREENSHOTS, name + '-' + width + '.png') });
    }
  } catch (error) {
    findings.add(error.message);
  } finally {
    record({ route, width }, findings);
    await page.close();
  }
}

async function flows(browser) {
  const scenarios = [
    ['Articole în aceeași filă', async page => {
      await openPage(page, '/articole-pro-erudio/');
      await page.getByRole('link', { name: /Citește articolul.*nivelurile de limba engleză/i }).first().click();
      await page.waitForURL(/niveluri-limba-engleza-a1-a2-b1-b2-c1-c2/, { waitUntil: 'domcontentloaded' });
      await page.goBack({ waitUntil: 'domcontentloaded' });
      await page.waitForURL(/\/articole-pro-erudio\/$/, { waitUntil: 'domcontentloaded' });
      assert.equal(new URL(page.url()).pathname, prefix + '/articole-pro-erudio/');
      await page.goForward({ waitUntil: 'domcontentloaded' });
      await page.waitForURL(/niveluri-limba-engleza/, { waitUntil: 'domcontentloaded' });
      assert.match(new URL(page.url()).pathname, /niveluri-limba-engleza/);
    }],
    ['Skip navigation', async page => {
      await openPage(page, '/');
      const skip = page.getByRole('link', { name: /sari la conținut|mergi la conținut/i });
      await skip.focus();
      await page.keyboard.press('Enter');
      assert.equal(await page.evaluate(() => document.activeElement.tagName), 'MAIN');
    }],
    ['Navigație desktop și Escape', async page => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await openPage(page, '/');
      const nav = page.getByRole('navigation', { name: 'Navigație principală' });
      const trigger = nav.getByRole('button', { name: 'Submeniu Evenimente' });
      await trigger.click();
      await nav.getByRole('link', { name: 'Bring a Friend Week' }).waitFor();
      await page.keyboard.press('Escape');
      await nav.getByRole('link', { name: 'Bring a Friend Week' }).waitFor({ state: 'hidden' });
      assert.equal(await trigger.getAttribute('aria-expanded'), 'false');
    }],
    ['Navigație mobilă, focus și destinație', async page => {
      await page.setViewportSize({ width: 390, height: 900 });
      await openPage(page, '/');
      const trigger = page.getByRole('button', { name: 'Deschide meniul' });
      await trigger.click();
      const dialog = page.getByRole('dialog');
      await dialog.waitFor();
      await page.keyboard.press('Shift+Tab');
      assert(await dialog.evaluate(node => node.contains(document.activeElement)));
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });
      assert(await trigger.evaluate(node => node === document.activeElement));
      await trigger.press('Enter');
      await dialog.getByRole('button', { name: 'Submeniu Evenimente' }).click();
      await dialog.getByRole('link', { name: 'Bring a Friend Week' }).click();
      await page.waitForURL(/bring-a-friend-week/);
    }],
    ['Pagina 404', async page => {
      const response = await openPage(page, '/pagina-inexistenta-qa/');
      await page.getByRole('heading', { name: '404' }).waitFor();
      if (process.env.QA_EXPECT_HTTP_404 === '1') assert.equal(response.status(), 404);
    }],
    ['Lightbox și revenirea focusului', async page => {
      await openPage(page, '/examen-cambridge-english-de-ce-sa-il-sustii/');
      const trigger = page.getByRole('link', { name: /Certificat Cambridge.*2026-2027/ }).first();
      await trigger.click();
      const dialog = page.getByRole('dialog');
      await dialog.waitFor();
      await page.waitForFunction(dialog => dialog.contains(document.activeElement), await dialog.elementHandle());
      await page.keyboard.press('Tab');
      assert(await dialog.evaluate(node => node.contains(document.activeElement)), 'Focusul a ieșit din dialogul fotografiei');
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });
      await page.waitForFunction(trigger => trigger === document.activeElement, await trigger.elementHandle());
    }],
    ['Înscriere anuală, preselectare și retry idempotent', page => registrationFlow(page, {
      path: '/inscriere-cursuri-pro-erudio/',
      course: 'curs-de-limba-engleza-head-for-ketpet',
      group: 'grupa-2',
      kind: 'annual',
    })],
    ['Înscriere de vară, validare API și retry idempotent', page => registrationFlow(page, {
      path: '/inscriere-cursuri-pentru-copii-si-adolescenti/',
      course: 'storytime-copii-4-7-ani',
      kind: 'summer',
    })],
    ['Consimțământ, preferințe media și retragere', consentFlow],
    ['Galerie, imagini la derulare și deschiderea albumului', async page => {
      await page.setViewportSize({ width: 390, height: 900 });
      const requested = new Set();
      page.on('request', request => requested.add(request.url()));
      await openPage(page, '/file-de-poveste/');
      const more = page.getByRole('button', { name: 'Vezi mai mult', exact: true }).first();
      const grid = await more.getAttribute('aria-controls');
      assert(grid, 'Butonul galeriei trebuie să identifice lista extinsă');
      const hidden = page.locator(`[id="${grid}"] .related-content-card[hidden]`).first();
      const href = await hidden.getAttribute('href');
      const card = page.locator(`[id="${grid}"] .related-content-card[href="${href}"]`).first();
      const image = card.locator('.related-content-media img');
      const src = await image.getAttribute('src');
      const srcset = await image.getAttribute('srcset');
      const candidates = [src, ...(srcset || '').split(',').map(part => part.trim().split(/\s+/)[0])]
        .filter(Boolean).map(url => new URL(url, page.url()).href);
      assert.equal(await image.getAttribute('loading'), 'lazy');
      assert(candidates.length > 0 && candidates.every(url => !requested.has(url)), 'Fotografia ascunsă a fost cerută înainte de extindere');
      await more.click();
      await card.waitFor();
      await image.scrollIntoViewIfNeeded();
      await page.waitForFunction(image => image.complete && image.naturalWidth > 0, await image.elementHandle());
      assert(requested.has(await image.evaluate(node => node.currentSrc)), 'Fotografia nu a fost cerută după derulare');
      if (process.env.QA_SCREENSHOTS) {
        fs.mkdirSync(process.env.QA_SCREENSHOTS, { recursive: true });
        await page.screenshot({ path: path.join(process.env.QA_SCREENSHOTS, 'galerie-extinsa-390.png') });
      }
      await card.click();
      await page.waitForURL(new URL(href, origin).href, { waitUntil: 'domcontentloaded' });
    }],
    ['Modul de rută indisponibil și revenire', async page => {
      await openPage(page, '/articole-pro-erudio/');
      let blocked = 0;
      const scripts = /\/assets\/[^/]+\.js(?:\?|$)/;
      await page.route(scripts, request => {
        blocked++;
        return request.abort('failed');
      });
      await page.getByRole('link', { name: /Citește articolul.*nivelurile de limba engleză/i }).first().click();
      await page.getByRole('heading', { name: 'Pagina nu s-a putut încărca' }).waitFor();
      assert(blocked > 0, 'Scenariul nu a interceptat modulul rutei');
      await page.unroute(scripts);
      await page.getByRole('button', { name: 'Reîncarcă pagina' }).click();
      await waitForApp(page);
      await page.getByRole('heading', { level: 1, name: /Nivelurile de limba engleză/ }).first().waitFor();
    }],
  ];
  for (const [name, run] of scenarios) {
    if (process.env.QA_FLOW && !name.toLocaleLowerCase('ro').includes(process.env.QA_FLOW.toLocaleLowerCase('ro'))) continue;
    if (name.startsWith('Modul de rută') && process.env.QA_EXPECT_SSG === '0') continue;
    const context = await localContext(browser);
    if (process.env.QA_TRACE_DIR) await context.tracing.start({ screenshots: true, snapshots: true });
    const page = await context.newPage();
    page.setDefaultTimeout(7_500);
    page.setDefaultNavigationTimeout(30_000);
    await observePrerender(page);
    const findings = new Set();
    try {
      if (run !== consentFlow) {
        await page.addInitScript(() => localStorage.setItem('proerudio-consent-v1', JSON.stringify({
          version: 1, externalMedia: false, analytics: false, marketing: false, updatedAt: new Date().toISOString(),
        })));
      }
      await run(page);
    }
    catch (error) { findings.add(error.message); }
    finally {
      record({ scenario: name }, findings);
      if (process.env.QA_TRACE_DIR) {
        fs.mkdirSync(process.env.QA_TRACE_DIR, { recursive: true });
        const trace = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const tracePath = findings.size ? path.join(process.env.QA_TRACE_DIR, trace + '.zip') : undefined;
        if (tracePath) await page.screenshot({ path: tracePath.replace(/\.zip$/, '.png') }).catch(() => {});
        await context.tracing.stop(tracePath ? { path: tracePath } : undefined);
      }
      await context.close();
    }
  }
}

async function consentFlow(page) {
  const providerRequests = [];
  const analyticsRequests = [];
  page.on('request', request => {
    if (/(?:googletagmanager|google-analytics|doubleclick)\.com\//i.test(request.url())) analyticsRequests.push(request.url());
  });
  const mediaProvider = /https:\/\/(?:[\w-]+\.)?(?:youtube(?:-nocookie)?\.com|google\.[a-z.]+|facebook\.com)\//i;
  await page.route(mediaProvider, async route => {
    providerRequests.push(route.request().url());
    await route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Media mock QA</title>' });
  });
  await openPage(page, '/contact/');
  await page.waitForFunction(() => window.dataLayer?.length >= 2);
  const deniedDefault = await page.evaluate(() => {
    const command = window.dataLayer.find(entry => entry[0] === 'consent' && entry[1] === 'default');
    return { type: Object.prototype.toString.call(command), settings: command?.[2] };
  });
  assert.equal(deniedDefault.type, '[object Arguments]');
  assert.deepEqual(deniedDefault.settings, {
    analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  });
  const mediaFrames = page.locator('iframe[src]');
  const hasProviderFrame = async () => (await mediaFrames.evaluateAll(nodes => nodes.map(node => node.src))).some(src => mediaProvider.test(src));
  assert.equal(await hasProviderFrame(), false);
  assert.equal(providerRequests.length, 0);
  assert.equal(analyticsRequests.length, 0);
  await page.getByRole('button', { name: 'Refuză toate' }).click();
  await page.reload({ waitUntil: 'domcontentloaded' });
  await waitForApp(page);
  assert.equal(await hasProviderFrame(), false);
  assert.equal(providerRequests.length, 0);
  await page.getByRole('button', { name: 'Alege preferințele' }).first().click();
  const preferences = page.getByRole('dialog', { name: 'Preferințe de confidențialitate' });
  await preferences.getByRole('checkbox', { name: /Conținut extern/ }).check();
  await preferences.getByRole('button', { name: 'Salvează preferințele' }).click();
  await page.waitForFunction(pattern => [...document.querySelectorAll('iframe[src]')].some(frame => new RegExp(pattern, 'i').test(frame.src)), mediaProvider.source);
  if (!providerRequests.length) {
    await Promise.all([
      page.waitForResponse(response => mediaProvider.test(response.url())),
      mediaFrames.first().scrollIntoViewIfNeeded(),
    ]);
  }
  assert(providerRequests.length > 0);
  const allowed = await page.evaluate(() => JSON.parse(localStorage.getItem('proerudio-consent-v1')));
  assert.deepEqual([allowed.externalMedia, allowed.analytics, allowed.marketing], [true, false, false]);
  assert.equal(analyticsRequests.length, 0);
  await page.evaluate(() => window.dispatchEvent(new Event('open-privacy-settings')));
  await preferences.getByRole('button', { name: 'Refuză toate' }).click();
  await mediaFrames.first().waitFor({ state: 'detached' });
  assert.equal(await hasProviderFrame(), false);
  const preference = await page.evaluate(() => JSON.parse(localStorage.getItem('proerudio-consent-v1')));
  assert.deepEqual([preference.externalMedia, preference.analytics, preference.marketing], [false, false, false]);
  await page.evaluate(() => localStorage.removeItem('proerudio-consent-v1'));
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Acceptă toate' }).click();
  const all = await page.evaluate(() => JSON.parse(localStorage.getItem('proerudio-consent-v1')));
  assert.deepEqual([all.externalMedia, all.analytics, all.marketing], [true, true, true]);
  await page.waitForFunction(() => window.dataLayer?.some(entry =>
    Object.prototype.toString.call(entry) === '[object Arguments]'
    && entry[0] === 'consent' && entry[1] === 'update'
    && entry[2]?.analytics_storage === 'granted' && entry[2]?.ad_storage === 'granted',
  ));
}

async function registrationFlow(page, { path, course, group, kind }) {
  if (kind === 'summer') await page.setViewportSize({ width: 390, height: 900 });
  const requests = [];
  const events = [];
  let releaseFirst;
  const firstResponse = new Promise(resolve => { releaseFirst = resolve; });
  await page.exposeFunction('qaRecordRegistration', detail => events.push(detail));
  await page.addInitScript(() => {
    window.addEventListener('proerudio:registration-success', event => window.qaRecordRegistration(event.detail));
  });
  await page.route('**/api/registration.php', async route => {
    const request = route.request();
    assert.equal(new URL(request.url()).origin, origin.origin);
    requests.push({ data: request.postDataJSON(), key: request.headers()['idempotency-key'] });
    if (requests.length === 1) {
      await firstResponse;
      if (kind === 'annual') await route.abort('failed');
      else await route.fulfill({ status: 422, json: { errors: { site: 'Verifică sediul selectat.' } } });
      return;
    }
    await route.fulfill({ status: 200, json: { status: 'received' } });
  });
  const query = new URLSearchParams({ course, ...(group && { group }) });
  await openPage(page, path + '?' + query);
  const form = page.getByRole('form', { name: /Înscriere la cursuri/i });
  const submit = form.getByRole('button', { name: 'Trimite solicitarea' });
  if (kind === 'summer') {
    await page.getByRole('link', { name: /Scrie-ne pe WhatsApp la/ }).waitFor({ state: 'hidden' });
  }
  await page.waitForFunction(({ course, group }) => {
    const form = document.querySelector('form.course-registration-form');
    return form?.elements.namedItem('course')?.value === course
      && (!group || form?.elements.namedItem('group')?.value === group);
  }, { course, group });
  await submit.click();
  await form.getByRole('alert').getByText(/verifică rubricile/i).waitFor();
  assert.equal(requests.length, 0);
  await form.getByLabel(/Sediu preferat/).selectOption('Online');
  await form.getByLabel(/Nume și prenume/).fill('Părinte Test');
  const phone = form.getByLabel(/Telefon/);
  await phone.fill('123');
  await form.getByLabel(/E-mail/).fill('qa@example.invalid');
  await form.getByRole('checkbox', { name: /datele mele de contact pentru a răspunde/ }).check();
  await form.getByRole('checkbox', { name: /regulamentul de funcționare/ }).check();
  await submit.click();
  await form.getByText('Introdu un număr de telefon valid.').waitFor();
  assert.equal(await phone.getAttribute('aria-invalid'), 'true');
  await page.waitForFunction(control => document.activeElement === control, await phone.elementHandle());
  assert.equal(requests.length, 0);
  await phone.fill('+40700000000');
  try {
    const intercepted = page.waitForRequest(request => request.url().endsWith('/api/registration.php') && request.method() === 'POST');
    await submit.click();
    await intercepted;
    const busy = form.getByRole('button', { name: 'Se trimite…' });
    assert.equal(await busy.isDisabled(), true);
    await form.evaluate(node => node.requestSubmit());
    assert.equal(requests.length, 1);
  } finally { releaseFirst(); }
  await form.getByRole('alert').waitFor();
  if (kind === 'summer') {
    assert.equal(await form.getByLabel(/Sediu preferat/).getAttribute('aria-invalid'), 'true');
    assert.match(await form.getByRole('alert').textContent(), /verifică rubricile/i);
  }
  assert.equal(events.length, 0);
  await submit.click();
  await form.getByRole('status').getByText(/solicitarea ta a fost înregistrată/i).waitFor();
  assert.equal(requests.length, 2);
  assert.match(requests[0].key, /^[\da-f-]{36}$/i);
  assert.deepEqual(requests[0], requests[1]);
  assert.equal(requests[0].data.kind, kind);
  assert.equal(requests[0].data.course, course);
  if (group) assert.equal(requests[0].data.group, group);
  assert.deepEqual(events, [{ kind }]);
}

(async () => {
  const engine = process.env.QA_BROWSER || 'chromium';
  const browser = await browsers[engine].launch({ headless: true, ...(process.env.QA_CHANNEL && { channel: process.env.QA_CHANNEL }) });
  try {
    let next = 0;
    const workers = Math.max(1, Math.min(12, Number.parseInt(process.env.QA_WORKERS || '4', 10) || 4));
    await Promise.all(Array.from({ length: Math.min(workers, selectedCases.length) }, async () => {
      const context = await localContext(browser);
      try {
        while (next < selectedCases.length) await runCase(context, selectedCases[next++]);
      } finally { await context.close(); }
    }));
    if (!process.env.QA_ROUTE || process.env.QA_FLOW) await flows(browser);
  } finally {
    await browser.close();
  }
  const result = { engine, channel: process.env.QA_CHANNEL || null, origin: origin.href, ...stats, failed: errors.length, errors };
  if (process.env.QA_REPORT) fs.writeFileSync(process.env.QA_REPORT, JSON.stringify(result, null, 2));
  console.log(JSON.stringify({ ...result, errors: errors.slice(0, 12) }, null, 2));
  if (errors.length) process.exitCode = 1;
})().catch(error => { console.error(error); process.exitCode = 1; });

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { parseHTML } = require('linkedom');

const repo = path.resolve(__dirname, '../..');
const dist = path.resolve(process.env.QA_DIST || path.join(repo, 'dist'));
const snapshot = path.join(__dirname, 'before.json');
const bodySelector = 'main .page-content';
const offerSelector = '.course-details-panel, .course-comparison-option';
const clean = value => String(value || '').replace(/\s+/gu, ' ').trim();
const words = value => clean(value).match(/[\p{L}\p{N}]+/gu) || [];
const searchable = value => clean(value).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const sha = value => createHash('sha256').update(value).digest('hex');
const write = (target, result) => fs.writeFileSync(target, JSON.stringify(result, null, 2) + '\n');

function menuRoutes() {
  const header = fs.readFileSync(path.join(repo, 'src/components/EnhancedHeader.tsx'), 'utf8');
  const start = header.indexOf('to: "/cursuri-de-vara/"');
  const end = header.indexOf('to: "/evenimente/"', start);
  assert(start >= 0 && end > start, 'Summer menu bounds not found');
  const paths = [...header.slice(start, end).matchAll(/\bc\("[^"\n]*", "([^"\n]*)"\)/g)].map(entry => entry[1]);
  assert(paths.length && new Set(paths).size === paths.length, 'Summer menu routes must be distinct');
  return paths;
}

function baseline() {
  const courses = menuRoutes().map(route => {
    const html = fs.readFileSync(path.join(dist, route, 'index.html'));
    const { document } = parseHTML(html.toString('utf8'));
    const body = document.querySelector(bodySelector);
    assert(body, 'Missing content ' + route);
    const offers = [...document.querySelectorAll(offerSelector)].map(offer => ({
      text: clean(offer.textContent),
      links: [...offer.querySelectorAll('a[href]')].map(link => link.getAttribute('href')),
    }));
    const paragraphs = [...new Set([...body.querySelectorAll('p')].filter(node =>
      !node.closest('nav, .mobile-page-intro, .course-details-panel, .course-comparison, .related-content-card'))
      .map(node => clean(node.textContent)).filter(text => words(text).length >= 22))];
    return { route, sha256: sha(html), offers, paragraphs };
  });
  const result = { home: sha(fs.readFileSync(path.join(dist, 'index.html'))), courses };
  write(snapshot, result);
  console.log(JSON.stringify({ courses: courses.length, paragraphs: courses.reduce((total, course) => total + course.paragraphs.length, 0), home: result.home }));
}

async function open(page, url) {
  const response = await page.goto(url, { waitUntil: 'load' });
  assert.equal(response?.status(), 200);
  await page.waitForFunction(() => document.getElementById('root')?.dataset.siteReady === location.pathname);
  await page.evaluate(() => document.fonts.ready);
  return response;
}

async function readMenu(page, origin, width) {
  await open(page, origin.href);
  if (width === 390) await page.getByRole('button', { name: 'Deschide meniul' }).click();
  const nav = page.getByRole('navigation', { name: width === 390 ? 'Navigație mobilă' : 'Navigație principală' });
  const toggle = nav.getByRole('button', { name: 'Submeniu Cursuri de vară' });
  await toggle.click();
  const panel = page.locator('[id=' + JSON.stringify(await toggle.getAttribute('aria-controls')) + ']');
  const links = panel.getByRole('link');
  await links.first().waitFor();
  return links.evaluateAll(items => items.map(link => new URL(link.href).pathname));
}

const cinemaTopics = [
  'Începuturile filmului și dezvoltarea tehnologiilor până la filmul 3D',
  'Filme istorice, biografice și documentare',
  'Filmul muzical – de pe scena teatrului pe ecran',
  'Filmul de dragoste și filmul de comedie',
  'Filmul horror/thriller',
  'Filme SF și de acțiune',
  'Fantezie și aventură',
  'De la benzi desenate la marile ecrane',
  'Filme de animație',
  'Filme bazate pe cărți',
];

async function inspect(page, course, origin, width, report) {
  const findings = [];
  const errors = [];
  const onError = error => errors.push(error.message);
  page.on('pageerror', onError);
  try {
    const response = await open(page, new URL(course.route, origin).href);
    if (course.route.includes('/cinematics-copii-13-18-ani/')) {
      assert.notEqual(sha(await response.body()), course.sha256, 'Received the old Cinematics build');
    }
    const actual = await page.evaluate(({ bodySelector, offerSelector }) => {
      const clean = value => String(value || '').replace(/\s+/gu, ' ').trim();
      const main = document.querySelector('main');
      const body = document.querySelector(bodySelector);
      if (!main || !body) return null;
      const dimension = element => element.getBoundingClientRect();
      const visible = element => element.getClientRects().length > 0 && getComputedStyle(element).visibility === 'visible';
      const contentOnly = 'nav, .mobile-page-intro, .course-details-panel, .course-comparison, .related-content-card';
      const h1 = [...main.querySelectorAll('h1')].filter(visible);
      const hero = h1[0]?.closest('.page-hero, .mobile-page-intro');
      const prelude = [];
      const paragraphs = [...body.querySelectorAll('h2,h3,h4,h5,h6,p')].filter(node => visible(node) && !node.closest(contentOnly));
      for (const paragraph of paragraphs) {
        const label = clean(paragraph.innerText);
        if (paragraph.tagName === 'P' && label.split(' ').length >= 22) break;
        if (label) prelude.push(label);
      }
      const empty = node => !clean(node.textContent) && !node.querySelector('img,svg,video,iframe,input,button');
      const placeholders = [...body.querySelectorAll('p,h2,h3,h4,h5,h6,li,figure,.original-intro-image')].filter(node => !node.closest(contentOnly) &&
        empty(node) && (node.classList.contains('original-intro-image') || (visible(node) && dimension(node).height > 0)));
      const emptyVisible = [...body.querySelectorAll('section,div')].filter(node =>
        !node.closest(contentOnly) && visible(node) && dimension(node).height >= 12 &&
        node.children.length === 0 && empty(node) && getComputedStyle(node).backgroundImage === 'none');
      const offers = [...document.querySelectorAll(offerSelector)].map(offer => ({
        text: clean(offer.textContent),
        links: [...offer.querySelectorAll('a[href]')].map(link => link.getAttribute('href')),
      }));
      const heading = [...body.querySelectorAll('h2,h3,h4,h5,h6')].filter(visible).map(node => clean(node.innerText));
      const lists = [...body.querySelectorAll('ul,ol')].filter(node => visible(node) && !node.closest(contentOnly)).map(node =>
        [...node.children].filter(child => child.tagName === 'LI').map(item => clean(item.innerText)));
      const possibleTextJoins = paragraphs.flatMap(node => {
        const text = clean(node.innerText);
        return [...text.matchAll(/\p{Ll}[.!?]\p{Lu}/gu)].map(match =>
          text.slice(Math.max(0, match.index - 16), match.index + 28));
      });
      return {
        h1: h1.map(node => clean(node.innerText)), hero: clean(hero?.innerText), prelude,
        placeholders: [...placeholders, ...emptyVisible].map(node => ({
          tag: node.tagName, className: node.getAttribute('class'), height: Math.round(dimension(node).height),
        })),
        heading, lists, possibleTextJoins, bodyText: clean(body.innerText), pageText: clean(main.innerText), offers,
        bodyWidth: document.documentElement.scrollWidth, viewportWidth: document.documentElement.clientWidth,
      };
    }, { bodySelector, offerSelector });
    assert(actual, 'Missing content');
    const fail = (when, message) => { if (when) findings.push(message); };
    const title = actual.h1[0] || '';
    const titleKey = searchable(title);
    const titleWithoutAge = text => searchable(text.replace(/(?:[-–—(:]\s*)?(?:copii(?: de)?|adolescenți(?: de)?)?\s*\d+\s*[-–—]\s*\d+\s*ani[)]?/iu, ''));
    const genericTitle = text => text.replace(/^curs(?:uri)?\s+(?:intensiv(?:e)?\s+)?(?:de vară\s+)?(?:de limb[ăa]\s+(?:engleză|franceză|germană|spaniolă|japoneză)\s*)?/iu, '');
    const agePattern = /\b(\d+)\s*[-–—]\s*(\d+)\s*ani/iu;
    const heroAge = actual.hero.match(agePattern)?.slice(1).join('-');
    const duplicateSubjects = actual.prelude.filter(text => {
      const textKey = titleWithoutAge(genericTitle(text));
      const repeatedTitle = textKey && (textKey === titleKey || textKey === titleWithoutAge(title));
      const exactMode = /^Disponibil(?:e|ă)?\s+la\s+sediu\s+și\s+online[.!]?$/iu.test(text)
        && /\bla sediu\s+și\s+online\b/iu.test(actual.hero);
      const age = text.match(agePattern)?.slice(1).join('-');
      const exactAge = age && age === heroAge && text.length <= 95 && !/\b(nivel|ședinț|minute|lei)\p{L}*/iu.test(text);
      return repeatedTitle || exactMode || exactAge;
    });
    fail(actual.h1.length !== 1, 'Expected one visible H1');
    fail(actual.bodyWidth > actual.viewportWidth + 2, 'Horizontal overflow');
    if (duplicateSubjects.length) findings.push({ redundantPrelude: duplicateSubjects });
    if (actual.placeholders.length) findings.push({ emptyElements: actual.placeholders });
    const expectedOffers = course.route.endsWith('/a-world-of-words-2/')
      ? course.offers.map(offer => ({ ...offer, text: offer.text.replace('450 Lei / modul de 5 ședițe', '450 Lei / modul de 5 ședințe') }))
      : course.offers;
    fail(JSON.stringify(actual.offers) !== JSON.stringify(expectedOffers), 'Rendered course offers or links changed');
    const body = searchable(actual.bodyText);
    const missingParagraphs = course.paragraphs.filter(paragraph => !body.includes(searchable(paragraph)));
    if (missingParagraphs.length) findings.push({ missingSubstantiveParagraphs: missingParagraphs.map(text => text.slice(0, 130)) });
    const route = course.route;
    if (route.includes('/cinematics-copii-13-18-ani/')) {
      const themes = actual.lists.filter(items => items.some(item => searchable(item) === searchable(cinemaTopics[0])));
      fail(themes.length !== 1 || JSON.stringify(themes[0].map(searchable)) !== JSON.stringify(cinemaTopics.map(searchable)),
        'Expected one continuous list with the 10 original Cinematics themes in order');
      fail(!/\bCurs\s+Cinematics\s+2015\b/u.test(actual.bodyText) || /\bCursCinematics\b/u.test(actual.bodyText), 'Cinematics 2015 link has glued text');
      fail(/cinematografice\.Am|despre…citește/u.test(actual.bodyText), 'Cinematics archive paragraph has glued sentences or link');
      const archive = course.paragraphs.find(paragraph => paragraph.includes('cinematografice.Am'));
      assert(archive, 'Missing the Cinematics archive paragraph from the snapshot');
      const expectedArchive = archive.replace('cinematografice.Am', 'cinematografice. Am').replace('despre…citește', 'despre… citește');
      fail(!actual.bodyText.includes(expectedArchive), 'Archive paragraph changed beyond the two spacing corrections');
      if (process.env.QA_CAPTURE === '1') {
        const views = [
          ['intro', page.locator(bodySelector)],
          ['themes', page.locator(bodySelector + ' ul').filter({ hasText: cinemaTopics[0] }).first()],
        ];
        for (const [view, locator] of views) {
          await locator.evaluate(node => node.scrollIntoView({ block: 'start', behavior: 'instant' }));
          await page.screenshot({ path: path.join(__dirname, `cinematics-${view}-${width}.png`), animations: 'disabled' });
        }
      }
    }
    if (route.includes('english-over-a-glass-of-lemonade')) {
      fail(!actual.lists.some(items => {
        const index = items.findIndex(item => item.startsWith('Bribery and corruption'));
        return index >= 0 && items[index + 1]?.startsWith('Designer people');
      }), 'Find Your Voice themes separated by an artificial gap');
    }
    const pinnedLevels = [
      ['storytime-copii-8-11-ani', /nivel(?:\s+recomandat)?\s*:?\s+elementar\b/iu],
      ['english-through-songs-copii-9-12-ani', /nivel(?:\s+recomandat)?\s*:?\s+elementar\s*[-–—]\s*mediu\b/iu],
      ['be-dramatic-copii-9-12-ani', /nivel(?:\s+recomandat)?\s*:?\s+elementar\s*[-–—]\s*mediu\b/iu],
      ['apprendre-en-samusant', /(?<!\p{L})începător\s*\(?A1\b|\bA1\s*\(?începător(?!\p{L})/iu],
    ];
    for (const [slug, level] of pinnedLevels) if (route.includes(slug)) {
      fail(!level.test(actual.pageText), 'Unique course level missing');
    }
    if (route.includes('/japonia-cool/')) {
      fail(!actual.heading.includes('De ce cultura japoneză?'), 'Thematic Japanese culture heading missing');
    }
    if (route.includes('/summer-fun-with-my-favourite-teacher/')) {
      for (const value of ['30 iunie și 1 august', '90 de minute', '120 de minute', '350 lei', '400 lei', '600 lei', '700 lei', '800 lei']) {
        fail(!actual.bodyText.includes(value), 'Unique Summer Fun schedule or fee missing: ' + value);
      }
    }
    report.push({ route, width, title, offerCount: actual.offers.length, preservedParagraphs: course.paragraphs.length - missingParagraphs.length,
      status: findings.length || errors.length ? 'FAIL' : 'PASS', findings: [...findings, ...errors],
      possibleTextJoins: actual.possibleTextJoins });
  } catch (error) {
    report.push({ route: course.route, width, status: 'FAIL', findings: [error.message, ...errors] });
  } finally { page.off('pageerror', onError); }
}

async function verify() {
  const { chromium } = require('playwright');
  const before = JSON.parse(fs.readFileSync(snapshot, 'utf8'));
  const origin = new URL(process.env.QA_ORIGIN || 'http://127.0.0.1:4173/');
  assert(['127.0.0.1', 'localhost', '[::1]'].includes(origin.hostname), 'Use a local server');
  const routes = menuRoutes();
  assert.deepEqual(routes, before.courses.map(course => course.route), 'The routes changed since baseline');
  const requested = process.env.QA_ROUTES?.split(',').map(route => route.trim()).filter(Boolean);
  const courses = requested
    ? before.courses.filter(course => requested.includes(course.route) || requested.includes(course.route.split('/').filter(Boolean).at(-1)))
    : before.courses;
  assert(courses.length && (!requested || courses.length === requested.length), 'Some selected course routes did not match');
  const browser = await chromium.launch();
  const menu = [];
  const results = [];
  try {
    for (const width of [390, 1440]) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
      await context.route('**/*', route =>
        new URL(route.request().url()).origin === origin.origin && route.request().method() === 'GET'
          ? route.continue()
          : route.abort('blockedbyclient'));
      await context.addInitScript(() => localStorage.setItem('proerudio-consent-v1', JSON.stringify({
        version: 1, externalMedia: false, analytics: false, marketing: false, updatedAt: new Date().toISOString(),
      })));
      try {
        const page = await context.newPage();
        page.setDefaultTimeout(10_000);
        const actualRoutes = await readMenu(page, origin, width);
        menu.push({ width, routes: actualRoutes, status: JSON.stringify(actualRoutes) === JSON.stringify(routes) ? 'PASS' : 'FAIL' });
        for (const course of courses) await inspect(page, course, origin, width, results);
      } finally { await context.close(); }
    }
  } finally { await browser.close(); }
  const failed = results.filter(result => result.status === 'FAIL');
  const status = failed.length || menu.some(result => result.status === 'FAIL') ? 'FAIL' : 'PASS';
  write(process.env.QA_REPORT || path.join(__dirname, 'after.json'), {
    status, origin: origin.href, routes: routes.length, checkedRoutes: courses.map(course => course.route), menu, results,
  });
  console.log(JSON.stringify({ status, routes: routes.length, checked: results.length, failed, menu: menu.map(({ width, status }) => ({ width, status })) }, null, 2));
  if (status === 'FAIL') process.exitCode = 1;
}

if (process.argv.includes('--snapshot')) baseline();
else verify().catch(error => { console.error(error); process.exitCode = 1; });

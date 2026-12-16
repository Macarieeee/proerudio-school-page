const assert = require('node:assert/strict');
const fs = require('node:fs');
const { createHash } = require('node:crypto');
const { chromium } = require('playwright');
const pages = require('../src/data/pages.json');

const origin = new URL(process.env.QA_ORIGIN || 'http://127.0.0.1:4173/');
assert(['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname), 'Use a local QA server.');
const root = new URL(origin.pathname.replace(/\/?$/, '/'), origin);
const address = route => new URL(route.replace(/^\//, ''), root).href;
const wp = /\/(?:wp-content|wp-includes|wp-json|wp-admin)(?:\/|$)|\/admin-ajax\.php/i;
const widths = [320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560];
const families = {
  home: 'home',
  contact: 'contact',
  annualForm: 'inscriere-cursuri-pro-erudio',
  summerForm: 'inscriere-cursuri-pentru-copii-si-adolescenti',
  course: 'curs-de-limba-engleza-join-us-in-englishland',
  storytime: 'storytime-copii-4-7-ani',
  summerDirectory: 'cursuri-de-vara',
  courseComparison: 'english-summer-courses',
  directory: 'cursuri-de-limba-engleza-pentru-copii-si-adolescenti',
  articleIndex: 'articole-pro-erudio',
  article: 'niveluri-limba-engleza-a1-a2-b1-b2-c1-c2',
  exam: 'examen-cambridge-english-de-ce-sa-il-sustii',
  mockExam: 'cambridge-mock-tests',
  campArticle: '8-motive-sa-mi-trimit-copilul-tabara',
  galleryIndex: 'galerii-foto',
  historicalGallery: 'atelierele-lui-mos-craciun-9-si-10-decembrie-2017',
  eventIndex: 'evenimente',
  event: 'ziua-certificatelor-cambridge',
  team: 'echipa-pro-erudio',
  profile: 'roxana-popescu',
  scheduling: 'structura-anului-scolar-2026-2027',
  legal: 'declaratie-de-consimtamant',
  placement: 'test-de-plasare',
};
const reps = Object.entries(families).map(([family, folder]) => {
  const found = pages.find(page => page.folder === folder) ||
    (family === 'home' ? pages.find(page => page.path === '/') : undefined) ||
    (family === 'contact' ? pages.find(page => page.path === '/contact/') : undefined);
  assert(found, 'Missing representative for ' + family);
  return { family, route: found.path, folder: found.folder };
});

const tasks = {
  'no-js': pages.flatMap(page => (process.env.QA_STAGE2_WIDE === '1' ? [390, 1440] : [390])
    .map(width => ({ route: page.path, folder: page.folder, width, javaScriptEnabled: false }))),
  runtime: pages.map(page => ({ route: page.path, folder: page.folder, width: 390, javaScriptEnabled: true })),
  responsive: reps.flatMap(test => widths.map(width => ({ ...test, width, javaScriptEnabled: true }))),
  'width-360': reps.map(test => ({ ...test, width: 360, javaScriptEnabled: true })),
};
const mode = process.env.QA_STAGE2_MODE || 'no-js';
assert(tasks[mode], 'Unknown QA_STAGE2_MODE ' + mode);
const selected = process.env.QA_ROUTE ? tasks[mode].filter(task => task.route === process.env.QA_ROUTE) : tasks[mode];
assert(selected.length, 'No cases matched');
const axeSource = process.env.QA_AXE_MODULE && require(process.env.QA_AXE_MODULE).source;
const outcomes = [];

async function homeHash() {
  const response = await fetch(address('/'), { redirect: 'error' });
  assert.equal(response.status, 200);
  return createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex');
}

async function checkedPage(context, test) {
  const page = await context.newPage();
  await page.setViewportSize({ width: test.width, height: 900 });
  const findings = new Set();
  const attemptedExternal = new Set();
  const legacyUrls = new Set();
  const stats = { localRequests: 0, visibleH1: null, documentWidth: null, viewportWidth: null };
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.origin === origin.origin) stats.localRequests++;
    else attemptedExternal.add(url.hostname);
    if (wp.test(url.pathname)) legacyUrls.add(url.origin + url.pathname);
  });
  page.on('response', response => {
    const url = new URL(response.url());
    if (url.origin === origin.origin && response.status() >= 400) findings.add('Local HTTP ' + response.status() + ' ' + url.pathname);
  });
  page.on('requestfailed', request => {
    const url = new URL(request.url());
    const error = request.failure()?.errorText;
    const scriptsDisabled = !test.javaScriptEnabled && request.resourceType() === 'script' && error === 'csp';
    if (url.origin === origin.origin && !scriptsDisabled && !['net::ERR_ABORTED', 'NS_BINDING_ABORTED'].includes(error)) {
      findings.add('Network ' + error + ' ' + url.pathname);
    }
  });
  page.on('pageerror', error => findings.add('JavaScript ' + error.message));
  page.on('console', message => {
    if (message.type() === 'error' && !/net::ERR_BLOCKED_BY_CLIENT|Failed to load resource/.test(message.text())) findings.add('Console ' + message.text());
  });

  if (test.javaScriptEnabled) {
    await page.addInitScript(() => {
      const observation = new MutationObserver(() => {
        const main = document.querySelector('#root[data-prerendered] main');
        const meta = document.querySelector('meta[data-site-metadata][name="description"]');
        if (!main || !meta) return;
        window.qaStage2Ssg = { main, meta };
        observation.disconnect();
      });
      observation.observe(document, { childList: true, subtree: true });
    });
  }
  try {
    const response = await page.goto(address(test.route), { waitUntil: 'load', timeout: 20_000 });
    assert.equal(response?.status(), 200);
    await page.locator('#root[data-prerendered] main').waitFor({ state: 'visible', timeout: 8_000 });
    assert.equal(await page.locator('#root').getAttribute('data-prerendered'), test.folder, 'Wrong prerendered page for active route');
    if (test.javaScriptEnabled) {
      const requireMarker = process.env.QA_EXPECT_APP_READY === '1';
      await page.waitForFunction(requireMarker => {
        const appReady = document.getElementById('root')?.dataset.siteReady === location.pathname;
        return appReady || (!requireMarker && window.qaStage2Ssg && !window.qaStage2Ssg.meta.isConnected);
      }, requireMarker, { timeout: 10_000 });
      assert(await page.evaluate(() => window.qaStage2Ssg?.main === document.querySelector('#root main')), 'Prerendered main replaced');
      if (requireMarker) {
        assert(await page.evaluate(() => window.qaStage2Ssg?.meta === document.querySelector('meta[data-site-metadata][name="description"]')),
          'Prerendered metadata replaced during hydration');
      }
    }
    await page.evaluate(() => document.fonts.ready);
    const measurements = await page.evaluate(() => {
      const main = document.querySelector('main');
      const headings = [...main.querySelectorAll('h1,h2,h3,h4,h5,h6')]
        .filter(node => node.getClientRects().length > 0 && getComputedStyle(node).visibility === 'visible'
          && !node.closest('[aria-hidden="true"]'));
      const heading = node => ({ level: Number(node.tagName.slice(1)), text: node.textContent.trim().replace(/\s+/g, ' ') });
      const headingJumps = [];
      for (let index = 1; index < headings.length; index++) {
        const from = heading(headings[index - 1]);
        const to = heading(headings[index]);
        if (to.level > from.level + 1) headingJumps.push({ from, to });
      }
      const registration = main.querySelector('form.course-registration-form');
      const fallback = registration?.querySelector('noscript a[href]');
      return {
        visibleH1: headings.filter(node => node.tagName === 'H1').length,
        headingJumps,
        emptyHeadings: headings.map(heading).filter(entry => !entry.text).map(entry => entry.level),
        registrationForm: registration ? {
          submitDisabled: registration.querySelector('button[type="submit"]')?.matches(':disabled') || false,
          fallbackLink: fallback?.getClientRects().length ? { href: fallback.href, text: fallback.textContent.trim() } : null,
        } : null,
        contentLength: main.innerText.trim().length,
        documentWidth: document.documentElement.scrollWidth,
        viewportWidth: document.documentElement.clientWidth,
        lang: document.documentElement.lang,
        failedImages: [...document.images].filter(img => img.complete && !img.naturalWidth && img.src.startsWith(location.origin))
          .map(img => new URL(img.src).pathname),
      };
    });
    Object.assign(stats, measurements);
    if (measurements.lang !== 'ro') findings.add('Invalid language ' + measurements.lang);
    if (measurements.visibleH1 !== 1) findings.add('Visible H1 ' + measurements.visibleH1);
    if (measurements.contentLength < 20) findings.add('Missing visible prerendered page content');
    const registrationPaths = ['/inscriere-cursuri-pro-erudio/', '/inscriere-cursuri-pentru-copii-si-adolescenti/'];
    if (process.env.QA_EXPECT_NOSCRIPT_FORM === '1' && !test.javaScriptEnabled && registrationPaths.includes(test.route)) {
      const registration = measurements.registrationForm;
      if (!registration?.submitDisabled) findings.add('Native form submission enabled without JavaScript');
      if (registration?.fallbackLink?.href !== address('/contact/')
        || !/contactează secretariatul/i.test(registration.fallbackLink.text)) {
        findings.add('Visible contact fallback missing without JavaScript');
      }
    }
    if (measurements.documentWidth > measurements.viewportWidth + 2) {
      findings.add('Horizontal overflow ' + measurements.documentWidth + ' > ' + measurements.viewportWidth);
    }
    for (const image of measurements.failedImages) findings.add('Broken local image ' + image);
    if (test.javaScriptEnabled && axeSource && test.family && [360, 1440].includes(test.width)) {
      await page.addScriptTag({ content: axeSource });
      const result = await page.evaluate(() => window.axe.run({
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      }));
      stats.axe = {
        passedRules: result.passes.length,
        incompleteRules: result.incomplete.map(rule => rule.id),
        violations: result.violations.map(rule => ({
          id: rule.id, impact: rule.impact, nodes: rule.nodes.map(node => node.target),
        })),
      };
      for (const rule of stats.axe.violations) findings.add('axe ' + rule.id + ' (' + rule.nodes.length + ' nodes)');
    }
  } catch (error) {
    findings.add(error.message);
  } finally {
    for (const url of legacyUrls) findings.add('WordPress request ' + url);
    const result = { ...test, status: findings.size ? 'FAIL' : 'PASS', ...stats, attemptedExternal: [...attemptedExternal], findings: [...findings] };
    outcomes.push(result);
    if (process.env.QA_PROGRESS === '1' && (findings.size || outcomes.length % 25 === 0)) {
      console.error(JSON.stringify({ route: test.route, width: test.width, checked: outcomes.length, findings: result.findings }));
    }
    await page.close();
  }
}

(async () => {
  const before = await homeHash();
  const browser = await chromium.launch();
  let next = 0;
  const workers = Math.max(1, Math.min(8, Number.parseInt(process.env.QA_WORKERS || '4', 10) || 4));
  try {
    await Promise.all(Array.from({ length: Math.min(workers, selected.length) }, async () => {
      const context = await browser.newContext({
        javaScriptEnabled: selected[0].javaScriptEnabled,
        reducedMotion: 'reduce',
        serviceWorkers: 'block',
      });
      await context.route('**/*', route => {
        const request = route.request();
        const url = new URL(request.url());
        if (url.origin !== origin.origin || wp.test(url.pathname) || !['GET', 'HEAD'].includes(request.method())) {
          return route.abort('blockedbyclient');
        }
        return route.continue();
      });
      try {
        while (next < selected.length) await checkedPage(context, selected[next++]);
      } finally { await context.close(); }
    }));
  } finally { await browser.close(); }
  const after = await homeHash();
  outcomes.sort((a, b) => a.route.localeCompare(b.route) || a.width - b.width);
  const failed = outcomes.filter(test => test.status === 'FAIL');
  const headingFindings = outcomes.flatMap(test => (test.headingJumps || []).map(jump => ({ route: test.route, width: test.width, ...jump })));
  const emptyHeadings = outcomes.reduce((sum, test) => sum + (test.emptyHeadings?.length || 0), 0);
  const report = {
    mode, origin: root.href, checked: outcomes.length, passed: outcomes.length - failed.length, failed: failed.length,
    headingAudit: { status: headingFindings.length || emptyHeadings ? 'FAIL' : 'PASS', levelJumps: headingFindings.length, emptyHeadings },
    artifact: { before, after, status: before === after ? 'PASS' : 'FAIL' },
    results: outcomes,
  };
  if (process.env.QA_REPORT) fs.writeFileSync(process.env.QA_REPORT, JSON.stringify(report, null, 2));
  console.log(JSON.stringify({ ...report, results: undefined, examples: failed.slice(0, 10) }, null, 2));
  if (failed.length || report.headingAudit.status === 'FAIL' || before !== after) process.exitCode = 1;
})().catch(error => { console.error(error); process.exitCode = 1; });

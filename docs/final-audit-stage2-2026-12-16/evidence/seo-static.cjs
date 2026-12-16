const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { spawnSync } = require('node:child_process');
const { parseHTML } = require('linkedom');
const pages = require('../../../src/data/pages.json');
const aliases = require('../../../src/data/route-aliases.json');
const retired = require('../../../src/data/retired-routes.json');
const authored = require('../../../src/data/editorial-seo.json');

const dist = path.resolve(process.argv[2] || 'dist');
const reportFile = process.argv[3];
const website = 'https://www.proerudio.ro';
const normalize = pathname => pathname.replace(/\/$/, '') || '/';
const normalizeText = value => String(value ?? '').replace(/\s+/g, ' ').trim();
const routes = new Set(pages.map(page => normalize(page.path)));
const aliasTargets = new Map(Object.entries(aliases).map(([from, to]) => [normalize(from), to]));
const localHosts = new Set(['proerudio.ro', 'www.proerudio.ro']);
const read = filename => fs.readFileSync(path.join(dist, filename), 'utf8');
const sample = new Set(require('../SEO_BASELINE_NO_JS.json').results.map(test => test.path));
const counts = items => {
  const found = new Map();
  for (const item of items) found.set(item, (found.get(item) || 0) + 1);
  return found;
};
const sitemap = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
const sitemapCounts = counts(sitemap);
const robots = read('robots.txt');
const inbound = new Map([...routes].map(route => [route, new Set()]));
const truncated = /(?:\[\s*(?:…|\.{3})\s*\]|(?:…|\.{3})\s*$)/u;
const fallback = /^(?:Arts and Crafts|.+ la Pro Erudio School of English\.)$/iu;
const sloppyTitle = /(?:\\['"]|\[\s*(?:…|\.{3})\s*\]|(?:…|\.{3})\s*$)/u;

function localRoute(value, route) {
  try {
    const url = new URL(value, website + route);
    if (!localHosts.has(url.hostname)) return;
    const pathname = normalize(url.pathname);
    const target = aliasTargets.get(pathname) || pathname;
    if (routes.has(normalize(target))) return normalize(target);
  } catch {
    return;
  }
}

function getSchema(document) {
  return [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(script => {
    const item = JSON.parse(script.textContent);
    return item['@graph'] || [item];
  });
}

const result = pages.map(page => {
  const { document } = parseHTML(read(path.join(page.path, 'index.html')));
  const meta = selector => document.head.querySelector(selector)?.getAttribute('content') || '';
  const title = normalizeText(document.head.querySelector('title')?.textContent);
  const description = normalizeText(meta('meta[name=description]'));
  const exactCanonical = website + page.path;
  const canonicals = [...document.head.querySelectorAll('link[rel=canonical]')].map(link => link.getAttribute('href'));
  const indexing = !/\b(?:noindex|none)\b/i.test(meta('meta[name=robots]'));
  const ogImage = meta('meta[property="og:image"]');
  const socialComplete = ['og:title', 'og:description', 'og:type', 'og:url', 'og:image'].every(key => meta(`meta[property="${key}"]`)) &&
    ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image'].every(key => meta(`meta[name="${key}"]`));
  const socialImageExists = ogImage.startsWith(website + '/') && fs.existsSync(path.join(dist, new URL(ogImage).pathname));
  const root = document.querySelector('#root');
  const bodyText = normalizeText(root?.querySelector('main')?.textContent);
  const contextualLinks = new Set();
  for (const link of root?.querySelectorAll('a[href]') || []) {
    const target = localRoute(link.getAttribute('href'), page.path);
    if (!target || target === normalize(page.path)) continue;
    inbound.get(target).add(page.path);
    if (link.closest('main') && normalizeText(link.textContent || link.getAttribute('aria-label'))) contextualLinks.add(target);
  }
  const imagesWithMissingAlt = [...(root?.querySelectorAll('main img:not([alt])') || [])]
    .map(image => image.getAttribute('src'));
  const candidate = root?.querySelector('img[data-preload-hero]');
  const imagePreloads = [...document.head.querySelectorAll('link[rel=preload][as=image]')];
  const srcset = candidate?.getAttribute('srcSet') || candidate?.getAttribute('srcset');
  const matchingImagePreloads = candidate ? imagePreloads.filter(preload => srcset
    ? preload.getAttribute('imagesrcset') === srcset && preload.getAttribute('imagesizes') === candidate.getAttribute('sizes')
    : preload.getAttribute('href') === candidate.getAttribute('src')) : [];
  const responsivePreload = !candidate || (matchingImagePreloads.length === 1 && (!srcset || !matchingImagePreloads[0].hasAttribute('href')));
  let schema = [];
  let schemaError = '';
  try { schema = getSchema(document); }
  catch (error) { schemaError = error.message; }
  const webpages = schema.filter(item => item['@type'] === 'WebPage');
  const articles = schema.filter(item => item['@type'] === 'Article');
  const schemaValid = !schemaError && webpages.length === 1 && webpages[0].url === exactCanonical &&
    articles.length === (page.type === 'post' ? 1 : 0);
  const editorial = authored[page.path];
  const editorialTitle = editorial && (/\bPro Erudio\b/i.test(editorial.title)
    ? editorial.title : editorial.title + ' | Pro Erudio');
  return { path: page.path, title, description, lang: document.documentElement.lang, indexing,
    canonicalValid: canonicals.length === 1 && canonicals[0] === exactCanonical,
    sitemapValid: sitemapCounts.get(exactCanonical) === 1, titleComplete: Boolean(title) && !sloppyTitle.test(title),
    descriptionComplete: Boolean(description) && !truncated.test(description) && !fallback.test(description),
    matchesAuthored: editorialTitle === title && editorial?.description === description,
    renderFolder: root?.getAttribute('data-prerendered'), textLength: bodyText.length,
    bodyHash: createHash('sha256').update(bodyText).digest('hex'),
    socialComplete, socialImageExists, schemaValid, schemaError, contextualLinks: [...contextualLinks],
    imagesWithMissingAlt, hasHeroPreloadCandidate: Boolean(candidate), responsivePreload };
});

const titleCounts = counts(result.map(row => row.title));
const descriptionCounts = counts(result.map(row => row.description));
const bodyCounts = counts(result.map(row => row.bodyHash));
const summarize = (tests, check) => ({
  passed: tests.filter(check).length,
  executed: tests.length,
  failures: tests.filter(row => !check(row)).map(row => row.path),
});
const crawl = spawnSync(process.execPath, ['scripts/qa-crawl.cjs'], {
  env: { ...process.env, QA_DIST: dist, QA_REPORT: '' },
  encoding: 'utf8',
});
const output = {
  artifact: dist,
  routes: result.length,
  robotsPass: /(?:^|\n)User-agent: \*/i.test(robots) && !/^Disallow:\s*\/$/im.test(robots) &&
    robots.includes('Sitemap: ' + website + '/sitemap.xml'),
  sitemapExact: sitemap.length === pages.length && result.every(row => row.sitemapValid),
  indexing: summarize(result, row => row.indexing && row.canonicalValid && row.sitemapValid),
  uniqueMetadata: summarize(result, row => row.title && row.description && titleCounts.get(row.title) === 1 && descriptionCounts.get(row.description) === 1),
  completeTitles: summarize(result, row => row.titleComplete && titleCounts.get(row.title) === 1),
  completeDescriptions: summarize(result, row => row.descriptionComplete),
  authoredDescriptions: summarize(result, row => row.matchesAuthored),
  prerender: summarize(result, row => row.renderFolder && row.textLength > 20 && row.lang === 'ro'),
  schema: summarize(result, row => row.schemaValid),
  uniquePrerenderedBodies: summarize(result, row => bodyCounts.get(row.bodyHash) === 1),
  social: summarize(result, row => row.socialComplete && row.socialImageExists),
  contextualAltSample: summarize(result.filter(row => sample.has(row.path)), row => !row.imagesWithMissingAlt.length && row.contextualLinks.length > 0),
  heroPreloads: summarize(result.filter(row => row.hasHeroPreloadCandidate), row => row.responsivePreload),
  orphanRoutes: [...inbound].filter(([route, sources]) => route !== '/' && !sources.size).map(([route]) => route),
  aliases: Object.keys(aliases).length,
  retiredRoutes: Object.keys(retired).length,
  crawl: { exitCode: crawl.status, stdout: crawl.stdout, stderr: crawl.stderr },
  individual: result,
};
if (reportFile) fs.writeFileSync(reportFile, JSON.stringify(output, null, 2) + '\n');
console.log(JSON.stringify({ ...output, individual: undefined }, null, 2));
if (crawl.status !== 0 || !output.sitemapExact || !output.robotsPass) process.exitCode = 1;

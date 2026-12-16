const fs = require('node:fs');
const path = require('node:path');
const { parseHTML } = require('linkedom');
const pages = require('../src/data/pages.json');
const aliases = require('../src/data/route-aliases.json');
const retired = require('../src/data/retired-routes.json');

const dist = path.resolve(process.env.QA_DIST || 'dist');
const base = (process.env.VITE_BASE_PATH || '').replace(/\/$/, '');
const site = 'https://www.proerudio.ro';
const normalize = pathname => pathname.replace(/\/$/, '') || '/';
const routes = new Set(pages.map(page => normalize(page.path)));
const redirects = new Set(Object.keys(aliases).map(normalize));
const retiredPaths = new Set(Object.keys(retired).map(normalize));
const issues = new Map();
const knownHost = /^(www\.)?proerudio\.ro$/;
const legacyPath = /\/(?:wp-content|wp-includes|wp-json|wp-admin)(?:\/|$)|\/admin-ajax\.php/i;
const linkTargets = new Set();
const assetTargets = new Set();
const titles = new Map();
const descriptions = new Map();
const targetsWithFragment = [];
const anchorsByRoute = new Map();
const apacheConfigPath = path.join(dist, '.htaccess');
const apacheConfig = fs.existsSync(apacheConfigPath) ? fs.readFileSync(apacheConfigPath, 'utf8') : '';
const ruleFor = source => 'RewriteRule ^' + source.slice(1).replace(/\/$/, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '/?$ ';
if (!apacheConfig) issue('Configurație Apache lipsă', '.htaccess', '/');

function issue(kind, value, route) {
  const key = JSON.stringify([kind, value]);
  const entry = issues.get(key) || { kind, value, routes: [] };
  if (!entry.routes.includes(route)) entry.routes.push(route);
  issues.set(key, entry);
}

function localFile(pathname) {
  const target = path.resolve(dist, '.' + decodeURIComponent(pathname));
  return target.startsWith(dist + path.sep) && fs.existsSync(target) && fs.statSync(target).isFile();
}

function inspectUrl(raw, route, kind) {
  if (!raw || /^(#|mailto:|tel:|data:|blob:)/i.test(raw)) return;
  let url;
  try { url = new URL(raw, site + base + route); } catch { issue('URL invalid', raw, route); return; }
  if (!/^https?:$/.test(url.protocol)) return;
  const pathname = url.pathname.startsWith(base + '/') ? url.pathname.slice(base.length) : url.pathname;
  if (/^(localhost|127\.0\.0\.1)$/.test(url.hostname)) issue('URL localhost', raw, route);
  if (legacyPath.test(url.pathname) && knownHost.test(url.hostname)) issue('Referință WordPress', raw, route);
  if (!knownHost.test(url.hostname)) return;
  if (kind === 'link') {
    linkTargets.add(pathname);
    if (url.hash.length > 1 && routes.has(normalize(pathname))) {
      targetsWithFragment.push({ route, pathname: normalize(pathname), hash: url.hash.slice(1) });
    }
    if (retiredPaths.has(normalize(pathname))) issue('Link activ către pagină retrasă', pathname, route);
    if (!routes.has(normalize(pathname)) && !redirects.has(normalize(pathname)) && !localFile(pathname)) {
      issue('Link local fără destinație', pathname, route);
    }
  } else {
    assetTargets.add(pathname);
    if (!localFile(pathname)) issue('Resursă locală lipsă', pathname, route);
  }
}
for (const source of Object.keys(retired)) {
  if (!apacheConfig.includes(ruleFor(source) + '- [G,L]')) issue('Rută fără regulă HTTP 410', source, source);
  const file = path.join(dist, decodeURIComponent(source), 'index.html');
  if (!fs.existsSync(file)) issue('Rută retrasă fără pagină arhivată', source, source);
  else {
    const { document } = parseHTML(fs.readFileSync(file, 'utf8'));
    if (document.querySelector('meta[name="robots"]')?.getAttribute('content') !== 'noindex') {
      issue('Rută retrasă indexabilă', source, source);
    }
  }
}

for (const page of pages) {
  const file = path.join(dist, decodeURIComponent(page.path), 'index.html');
  if (!fs.existsSync(file)) { issue('Rută fără HTML', page.path, page.path); continue; }
  const { document } = parseHTML(fs.readFileSync(file, 'utf8'));
  anchorsByRoute.set(normalize(page.path), new Set([
    ...[...document.querySelectorAll('[id]')].map(element => element.id),
    ...[...document.querySelectorAll('a[name]')].map(element => element.getAttribute('name')),
  ]));
  if (document.documentElement.lang !== 'ro') issue('Limba HTML', document.documentElement.lang, page.path);
  if (!document.querySelector('main')?.textContent.trim()) issue('Conținut neprerandat', page.path, page.path);
  if (!document.title?.trim()) issue('Titlu SEO lipsă', page.path, page.path);
  for (const selector of ['link[rel="canonical"]', 'meta[name="description"]', 'meta[property="og:image"]', 'meta[name="twitter:card"]', 'script[type="application/ld+json"]']) {
    if (!document.querySelector(selector)) issue('Metadate lipsă', selector, page.path);
  }
  const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
  if (canonical && canonical !== page.url) issue('Canonical neconform', canonical, page.path);
  const description = document.querySelector('meta[name="description"]')?.getAttribute('content')?.trim();
  for (const [value, inventory] of [[document.title?.trim(), titles], [description, descriptions]]) {
    if (value) inventory.set(value, [...(inventory.get(value) || []), page.path]);
  }
  for (const schema of document.querySelectorAll('script[type="application/ld+json"]')) {
    try { JSON.parse(schema.textContent); } catch { issue('JSON-LD invalid', page.path, page.path); }
  }
  for (const anchor of document.querySelectorAll('a[href]')) {
    const href = anchor.getAttribute('href');
    inspectUrl(href, page.path, 'link');
    if (anchor.hasAttribute('data-original-form')) issue('Formular placeholder', href, page.path);
  }
  for (const element of document.querySelectorAll('img, video, audio, source, iframe, script[src], link[rel="stylesheet"]')) {
    if (element.localName === 'img' && !element.hasAttribute('alt')) issue('Imagine fără alt', element.getAttribute('src'), page.path);
    const resource = element.getAttribute('src') || element.getAttribute('href');
    inspectUrl(resource, page.path, 'asset');
    if (resource && ['iframe', 'script'].includes(element.localName) && /^(https?:)?\/\//i.test(resource)) {
      const { hostname } = new URL(resource, site);
      if (!knownHost.test(hostname)) issue('Conținut extern activ în HTML înainte de acord', hostname, page.path);
    }
    const srcset = element.getAttribute('srcset');
    if (srcset && !srcset.startsWith('data:')) for (const part of srcset.split(',')) inspectUrl(part.trim().split(/\s+/)[0], page.path, 'asset');
    inspectUrl(element.getAttribute('poster'), page.path, 'asset');
  }
  for (const node of document.querySelectorAll('[style*="url("]')) {
    for (const [, url] of node.getAttribute('style').matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) inspectUrl(url, page.path, 'asset');
  }
}

for (const { route, pathname, hash } of targetsWithFragment) {
  const expected = decodeURIComponent(hash);
  if (!anchorsByRoute.get(pathname)?.has(expected)) {
    issue('Ancoră internă fără destinație', pathname + '#' + hash, route);
  }
}

for (const [source, target] of Object.entries(aliases)) {
  if (routes.has(normalize(source))) issue('Alias suprapus peste rută activă', target, source);
  if (target.startsWith('/') && !routes.has(normalize(target))) issue('Alias fără destinație directă', target, source);
  if (!routes.has(normalize(source)) && !fs.existsSync(path.join(dist, decodeURIComponent(source), 'index.html'))) {
    issue('Alias fără pagină de redirecționare', source, source);
  } else if (!routes.has(normalize(source))) {
    const { document } = parseHTML(fs.readFileSync(path.join(dist, decodeURIComponent(source), 'index.html'), 'utf8'));
    const destination = /^https?:/.test(target) ? target : base + target;
    if (!apacheConfig.includes(ruleFor(source) + destination + ' [R=301,L,NE]')) issue('Alias fără regulă HTTP 301', source, source);
    if (document.querySelector('meta[http-equiv="refresh"]')?.getAttribute('content') !== '0;url=' + destination) {
      issue('Alias cu redirecționare neconformă', source, source);
    }
  }
}

const notFound = path.join(dist, '404.html');
if (!fs.existsSync(notFound)) issue('Pagină 404 lipsă', '404.html', '/404.html');
else {
  const { document } = parseHTML(fs.readFileSync(notFound, 'utf8'));
  if (document.querySelector('meta[name="robots"]')?.getAttribute('content') !== 'noindex'
    || !/404/.test(document.querySelector('h1')?.textContent || '')) issue('Pagină 404 neconformă', '404.html', '/404.html');
}

for (const [kind, inventory] of [['Titluri SEO duplicat', titles], ['Descrieri duplicat', descriptions]]) {
  for (const [value, duplicatedRoutes] of inventory) {
    if (duplicatedRoutes.length > 1) for (const route of duplicatedRoutes) issue(kind, value, route);
  }
}

const sitemap = path.join(dist, 'sitemap.xml');
if (!fs.existsSync(sitemap)) issue('Sitemap lipsă', 'sitemap.xml', '/');
else {
  const locations = new Set([...fs.readFileSync(sitemap, 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(([, location]) => location));
  for (const page of pages) if (!locations.has(page.url)) issue('Rută absentă din sitemap', page.url, page.path);
  const activeUrls = new Set(pages.map(page => page.url));
  for (const location of locations) if (!activeUrls.has(location)) issue('URL neînregistrat în sitemap', location, '/');
}

const report = { routes: pages.length, redirects: redirects.size, retired: retiredPaths.size, links: linkTargets.size, assets: assetTargets.size, issues: [...issues.values()] };
const counts = Object.create(null);
for (const { kind } of report.issues) counts[kind] = (counts[kind] || 0) + 1;
console.log(JSON.stringify({ ...report, issues: counts, examples: report.issues.slice(0, 10).map(({ kind, value, routes }) => ({ kind, value, route: routes[0] })) }, null, 2));
if (process.env.QA_REPORT) fs.writeFileSync(process.env.QA_REPORT, JSON.stringify(report, null, 2));
if (issues.size) process.exitCode = 1;

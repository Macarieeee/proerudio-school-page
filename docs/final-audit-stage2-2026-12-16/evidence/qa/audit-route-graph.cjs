const fs = require('node:fs');
const path = require('node:path');
const { parseHTML } = require('linkedom');
const pages = require('../../../../src/data/pages.json');
const aliases = require('../../../../src/data/route-aliases.json');

const dist = path.resolve(process.argv[2] || 'dist');
const canonicalOrigin = 'https://www.proerudio.ro';
const normalize = pathname => pathname.replace(/\/+$/, '') || '/';
const redirects = new Map(Object.entries(aliases).filter(([, target]) => target.startsWith('/'))
  .map(([source, target]) => [normalize(source), normalize(target)]));
const incoming = new Map(pages.map(page => [normalize(page.path), new Set()]));
const validation = [];

for (const page of pages) {
  const file = path.join(dist, page.path, 'index.html');
  const { document } = parseHTML(fs.readFileSync(file, 'utf8'));
  const source = normalize(page.path);
  const origin = new URL(page.path, canonicalOrigin);
  for (const link of document.querySelectorAll('a[href]')) {
    let url;
    try { url = new URL(link.getAttribute('href'), origin); } catch { continue; }
    if (url.protocol !== 'https:' || !['www.proerudio.ro', 'proerudio.ro'].includes(url.hostname)) continue;
    const slug = normalize(url.pathname);
    const target = redirects.get(slug) || slug;
    if (target !== source) incoming.get(target)?.add(source);
  }
  for (const form of document.querySelectorAll('form.course-registration-form')) {
    const fields = Object.fromEntries([...form.querySelectorAll('input[name]')]
      .map(input => [input.getAttribute('name'), input.getAttribute('autocomplete') || input.getAttribute('autoComplete')])
      .filter(([, value]) => value));
    validation.push({
      route: page.path,
      passed: fields.parent === 'name' && fields.phone === 'tel' && fields.email === 'email',
      fields,
    });
  }
}

const orphaned = [...incoming].filter(([route, sources]) => route !== '/' && !sources.size).map(([route]) => route);
const status = orphaned.length || validation.length !== 2 || validation.some(form => !form.passed) ? 'FAIL' : 'PASS';
console.log(JSON.stringify({
  status, routes: pages.length, orphaned, autocomplete: validation,
  inboundUniqueSources: Object.fromEntries([...incoming].map(([route, sources]) => [route, sources.size])),
}, null, 2));
if (status !== 'PASS') process.exitCode = 1;

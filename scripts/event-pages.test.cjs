const assert = require('node:assert/strict');
const fs = require('node:fs');
const { parseHTML } = require('linkedom');
const events = require('../src/data/events.json');
const pages = require('../src/data/pages.json');
const aliases = require('../src/data/route-aliases.json');
const base = (process.env.VITE_BASE_PATH || '').replace(/\/$/, '');
const routes = events.map(event => `/evenimente/${event.folder}/`);

for (const event of events) {
  const route = `/evenimente/${event.folder}/`;
  const page = pages.find(entry => entry.folder === event.folder);
  assert.equal(page.path, route);
  assert.equal(aliases[`/${event.folder}/`], route);
  const { document } = parseHTML(fs.readFileSync(`dist${route}index.html`, 'utf8'));
  assert.equal(document.querySelector('link[rel="canonical"]').getAttribute('href'), `https://www.proerudio.ro${route}`);
  const section = document.querySelector('[aria-labelledby="other-events-title"]');
  assert(section, `Missing recommendations on ${route}`);
  assert.equal(section.querySelector('h2').textContent, 'Alte evenimente Pro Erudio');
  const links = [...section.querySelectorAll('.related-content-card')].map(link => link.getAttribute('href').replace(base || /^$/, ''));
  assert.deepEqual(links.sort(), routes.filter(other => other !== route).sort());
  assert(document.querySelector('.desktop-page-hero img'), `Missing original image hero on ${route}`);
  assert(fs.readFileSync(`dist/${event.folder}/index.html`, 'utf8').includes(`url=${base}${route}`));
}

const { document } = parseHTML(fs.readFileSync('dist/evenimente/index.html', 'utf8'));
const indexLinks = [...document.querySelectorAll('.page-content .related-content-card')].map(link => link.getAttribute('href').replace(base || /^$/, ''));
assert.deepEqual(indexLinks.sort(), [...routes].sort());
console.log(`Event routes, redirects, original heroes and recommendations verified for ${events.length} pages.`);

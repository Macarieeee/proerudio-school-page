const assert = require('node:assert/strict');
const fs = require('node:fs');
const { parseHTML } = require('linkedom');
const events = require('../src/data/events.json');
const pages = require('../src/data/pages.json');
const aliases = require('../src/data/route-aliases.json');
const base = (process.env.VITE_BASE_PATH || '').replace(/\/$/, '');
const routes = events.map(event => pages.find(page => page.folder === event.folder).path);

for (const event of events) {
  const page = pages.find(entry => entry.folder === event.folder);
  const route = page.path;
  const oldRoute = `/${event.folder}/`;
  if (oldRoute !== route) assert.equal(aliases[oldRoute], route);
  const { document } = parseHTML(fs.readFileSync(`dist${route}index.html`, 'utf8'));
  assert.equal(document.querySelector('link[rel="canonical"]').getAttribute('href'), `https://www.proerudio.ro${route}`);
  const section = document.querySelector('[aria-labelledby="other-events-title"]');
  assert(section, `Missing recommendations on ${route}`);
  assert.equal(section.querySelector('h2').textContent, 'Alte evenimente Pro Erudio');
  const links = [...section.querySelectorAll('.related-content-card')].map(link => link.getAttribute('href').replace(base || /^$/, ''));
  assert.deepEqual(links.sort(), routes.filter(other => other !== route).sort());
  assert(document.querySelector('.desktop-page-hero img'), `Missing original image hero on ${route}`);
  if (oldRoute !== route) {
    assert(fs.readFileSync(`dist${oldRoute}index.html`, 'utf8').includes(`url=${base}${route}`));
  }
}

const { document } = parseHTML(fs.readFileSync('dist/evenimente/index.html', 'utf8'));
const indexLinks = [...document.querySelectorAll('.page-content .related-content-card')].map(link => link.getAttribute('href').replace(base || /^$/, ''));
assert.deepEqual(indexLinks.sort(), [...routes].sort());
const cambridgeDay = pages.find(page => page.folder === 'ziua-certificatelor-cambridge');
const day = parseHTML(fs.readFileSync(`dist${cambridgeDay.path}index.html`, 'utf8')).document;
const dayLinks = [...day.querySelectorAll('main a[href]')];
assert(dayLinks.some(link => link.textContent.trim() === 'Vezi locația pe Google Maps'
  && new URL(link.href).hostname === 'www.google.com'
  && new URL(link.href).pathname.startsWith('/maps/place/')), 'Missing Cambridge Day Maps link');
assert(dayLinks.some(link => link.textContent.trim() === 'Vezi albumul foto pe Facebook'
  && link.getAttribute('href') === 'https://www.facebook.com/media/set/?set=a.13899957259111122'), 'Missing Cambridge Day Facebook album link');
assert(!/\]\(https:\/\/(?:www\.google\.com\/maps|www\.facebook\.com\/media)/.test(day.querySelector('main').textContent),
  'Raw Markdown link remains visible on Cambridge Day');
assert(!day.querySelector('main iframe[src*="google.com"], main iframe[src*="facebook.com"]'), 'Cambridge Day must not eagerly embed the maps or album');
console.log(`Event routes, redirects, original heroes and recommendations verified for ${events.length} pages.`);

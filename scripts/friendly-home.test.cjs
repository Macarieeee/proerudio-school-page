const assert = require('node:assert/strict');
const fs = require('node:fs');
const { parseHTML } = require('linkedom');

const original = parseHTML(fs.readFileSync('dist/index.html', 'utf8')).document;
const friendly = parseHTML(fs.readFileSync('dist/pro-erudio-2/index.html', 'utf8')).document;
const normalize = text => text.replace(/\s+/g, ' ').trim();
const texts = document => [...document.querySelectorAll('main h1, main h2, main h3, main p, main li')].map(element => normalize(element.textContent));
assert.deepEqual(texts(friendly), texts(original), 'The alternative homepage must preserve all headings, descriptions and list items');
const links = document => [...document.querySelectorAll('main a[href]')]
  .filter(link => !link.classList.contains('friendly-scroll'))
  .map(link => ({ href: link.getAttribute('href').replace('/join-us-in-englishland-2/', '/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani/curs-de-limba-engleza-join-us-in-englishland/'), text: normalize(link.textContent), label: link.getAttribute('aria-label') }));
assert.deepEqual(links(friendly), links(original), 'Course, enrollment and resource actions must stay identical');
assert.equal(friendly.querySelectorAll('.friendly-part').length, 7);
assert(friendly.querySelector('.friendly-hero img'));
assert(!original.querySelector('.friendly-home'), 'Original homepage presentation must remain independent');
const logo = friendly.querySelector('header a:has(img)');
const basePath = (process.env.VITE_BASE_PATH || '/').replace(/\/$/, '');
assert.equal(logo.getAttribute('href').replace(/\/$/, ''), basePath);
assert(!logo.getAttribute('href').endsWith('/pro-erudio-2/'));
const navigation = [...friendly.querySelectorAll('header a')].filter(a => normalize(a.textContent) === 'Pro Erudio');
assert(navigation.length > 0);
assert(navigation.every(link => link.getAttribute('href').endsWith('/pro-erudio-2/')));
assert.equal(friendly.querySelectorAll('a[href="https://wa.me/40724527838"]').length, 1);
console.log('Friendly homepage: exact content and action parity, independent original homepage, logo/menu routes and WhatsApp verified.');

const assert = require('node:assert/strict');
const fs = require('node:fs');
const { parseHTML } = require('linkedom');

const original = parseHTML(fs.readFileSync('dist/index.html', 'utf8')).document;
const alias = parseHTML(fs.readFileSync('dist/pro-erudio-2/index.html', 'utf8')).document;
const basePath = (process.env.VITE_BASE_PATH || '/').replace(/\/$/, '');
const normalize = text => text.replace(/\s+/g, ' ').trim();
const friendly = original;
assert.equal(alias.querySelector('meta[http-equiv="refresh"]').getAttribute('content'), '0;url=' + basePath + '/');
assert.equal(alias.querySelector('main'), null, 'The legacy homepage must contain a redirect rather than duplicate content');
assert.equal(friendly.querySelectorAll('.friendly-part').length, 7);
assert(friendly.querySelector('.friendly-hero img'));
assert(original.querySelector('.friendly-home'), 'The main homepage must use the shared design');
const featured = [...original.querySelectorAll('.friendly-blog article a[href]')].map(link => link.getAttribute('href').replace(basePath || /^$/, '').replace(/\/$/, ''));
assert.deepEqual(featured, [
  '/niveluri-limba-engleza-a1-a2-b1-b2-c1-c2',
  '/examen-cambridge-english-de-ce-sa-il-sustii',
  '/8-motive-sa-mi-trimit-copilul-tabara',
  '/copii-fericiti-versus-copii-de-succes-secretele-unei-copilarii-fericite',
]);
const logo = friendly.querySelector('header a:has(img)');
assert.equal(logo.getAttribute('href').replace(/\/$/, ''), basePath);
assert(!logo.getAttribute('href').endsWith('/pro-erudio-2/'));
const navigation = [...friendly.querySelectorAll('header a')].filter(a => normalize(a.textContent) === 'Pro Erudio');
assert(navigation.length > 0);
assert(navigation.every(link => link.getAttribute('href').replace(/\/$/, '') === basePath));
assert.equal(friendly.querySelectorAll('a.school-whatsapp[href="https://wa.me/40724527838"]').length, 1);
console.log('Friendly homepage: canonical redirect and featured article order, shared homepage design, logo/menu routes and WhatsApp verified.');

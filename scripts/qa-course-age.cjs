const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { parseHTML } = require('linkedom');
const pages = require('../src/data/pages.json');

const dist = path.resolve(process.env.QA_DIST || 'dist');
const base = (process.env.VITE_BASE_PATH || '').replace(/\/$/, '');
const course = pages.find(page => page.folder === 'curs-de-limba-engleza-head-for-ketpet');
assert(course, 'Missing the Key/Preliminary course in the active catalog');
const approvedAge = '12–14 ani';
function separatedText(node) {
  if (node.nodeType === 3) return node.textContent;
  return [...node.childNodes].map(separatedText).join(' ');
}
const ageRanges = node => [...separatedText(node).matchAll(/\b(\d{1,2})\s*[-–—]\s*(\d{1,2})\s*ani\b/gi)]
  .map(([, min, max]) => `${min}–${max} ani`);
const readPage = route => parseHTML(fs.readFileSync(path.join(dist, decodeURIComponent(route), 'index.html'), 'utf8')).document;
const details = readPage(course.path);
for (const selector of ['.desktop-page-hero', '.course-details-facts']) {
  const region = details.querySelector(selector);
  assert(region, 'Missing course region ' + selector);
  const ages = ageRanges(region);
  assert(ages.length, 'Missing age in ' + selector);
  assert.deepEqual([...new Set(ages)], [approvedAge], 'Inconsistent age in ' + selector);
}

let count = 0;
const routes = new Set();
for (const page of pages) {
  const doc = readPage(page.path);
  for (const link of doc.querySelectorAll('main a[href]')) {
    const url = new URL(link.getAttribute('href'), 'https://www.proerudio.ro' + base + page.path);
    if (url.pathname.replace(/\/$/, '') !== (base + course.path).replace(/\/$/, '')) continue;
    const card = link.closest('.related-content-card, .registration-course-card, .article-card, .course-overview-card, .group');
    const ages = ageRanges(card || link);
    if (!ages.length) continue;
    assert.deepEqual([...new Set(ages)], [approvedAge], 'Inconsistent course card age on ' + page.path);
    count++;
    routes.add(page.path);
  }
}
assert(routes.has('/'), 'Missing visible Key/Preliminary age on the homepage');
assert(routes.size >= 6, 'Age check covered fewer rendered pages than expected');
console.log(`Approved Key/Preliminary age ${approvedAge} verified in hero, offer and ${count} cards across ${routes.size} pages.`);

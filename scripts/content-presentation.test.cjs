const assert = require('node:assert/strict');
const fs = require('node:fs');
const { parseHTML } = require('linkedom');
const pages = require('../src/data/pages.json');
let enhanced = 0;
let icons = 0;
let headingIcons = 0;
let introductions = 0;

for (const page of pages) {
  const { document } = parseHTML(fs.readFileSync(`dist${page.path}index.html`, 'utf8'));
  const hero = document.querySelector('.desktop-page-hero');
  if (hero) {
    assert(hero.querySelector('h1'), `Missing hero title: ${page.path}`);
    assert(!hero.querySelector('.content-introduction, .content-section-icon'), `Content decoration leaked into hero: ${page.path}`);
  }
  const article = document.querySelector('.structured-content');
  if (!article) continue;
  enhanced++;
  for (const icon of article.querySelectorAll('.content-section-icon')) {
    const section = icon.parentElement;
    const semanticHeading = /^H[23456]$/.test(section.tagName);
    assert.equal(icon.getAttribute('aria-hidden'), 'true');
    assert(section.classList.contains('content-section-heading'), `Unscoped section icon: ${page.path}`);
    assert(semanticHeading || section.tagName === 'P', `Unexpected icon wrapper: ${page.path}`);
    assert(section.querySelector('.content-section-title').textContent.trim());
    assert(!icon.closest('.related-content-card, .course-details-panel, .registration-section, table, .photo-gallery'));
    if (semanticHeading) headingIcons++;
    icons++;
  }
  for (const heading of article.querySelectorAll('.content-section-heading')) {
    if (/\p{Extended_Pictographic}/u.test(heading.textContent)) continue;
    assert(heading.querySelector('.content-section-icon svg'), `Missing section icon: ${page.path}: ${heading.textContent}`);
  }
  for (const intro of article.querySelectorAll('.content-introduction')) {
    introductions++;
    assert(intro.querySelector('h2')?.textContent.trim());
    assert(intro.querySelector('p')?.textContent.trim());
    assert(!intro.parentElement.closest('p, ul, ol, table'));
  }
}
assert(enhanced >= Math.floor(pages.length * 0.8), 'Expected presentation throughout the active site');
assert(headingIcons >= 100, 'Expected contextual section icons in semantic headings');
assert(introductions >= Math.floor(pages.length * 0.65), 'Expected introduction cards throughout article and course pages');
for (const folder of ['parler-francais-cest-cool', 'a-world-of-words-2', 'cursuri-de-pregatire-pentru-examene']) {
  const page = pages.find(entry => entry.folder === folder);
  const { document } = parseHTML(fs.readFileSync(`dist${page.path}index.html`, 'utf8'));
  assert.equal(document.querySelectorAll('.content-introduction').length, 1, `Missing or duplicated introduction: ${folder}`);
}
const calendar = pages.find(page => page.folder === 'structura-anului-scolar-2026-2027');
const { document: calendarDocument } = parseHTML(fs.readFileSync(`dist${calendar.path}index.html`, 'utf8'));
assert(calendarDocument.querySelector('.content-section-icon .lucide-calendar-days'));
const words = pages.find(page => page.folder === 'a-world-of-words-2');
const { document: wordsDocument } = parseHTML(fs.readFileSync(`dist${words.path}index.html`, 'utf8'));
assert(wordsDocument.querySelector('.content-section-icon .lucide-message-circle'));
const ageSubtitle = wordsDocument.querySelector('p.content-section-heading .content-section-icon .lucide-users-round')?.closest('p');
assert.match(ageSubtitle?.textContent || '', /Pentru copii de 9\s*[-–]\s*12 ani/);
console.log(`Content presentation verified on ${enhanced} pages, with ${icons} contextual section icons, including ${headingIcons} in semantic headings.`);

const assert = require('node:assert/strict');
const fs = require('node:fs');
const { parseHTML } = require('linkedom');
const pages = require('../src/data/pages.json');

let checked = 0;
for (const page of pages) {
  const { document } = parseHTML(fs.readFileSync(`dist${page.path}index.html`, 'utf8'));
  for (const card of document.querySelectorAll('.course-details-panel')) {
    assert(card.classList.contains('course-summary'), `${page.path}: legacy course card`);
    assert(card.querySelector('.course-details-heading :is(h2, h3)'), `${page.path}: missing course title`);
    assert(!card.querySelector('.course-details-header .course-price'), `${page.path}: price belongs with enrollment`);
    assert(card.querySelector('.course-details-footer :is(.course-price, .playday-prices)'), `${page.path}: missing price`);
    assert(card.querySelector('.course-details-footer a.course-enroll-button[href]'), `${page.path}: missing enrollment action`);
    assert(!card.querySelector('.course-details-facts ul:not(.course-facts-list)'), `${page.path}: generic article bullets would overlap fact icons`);
    checked++;
  }
}
assert(checked > 0, 'No course cards were rendered');
console.log(`Shared course card structure verified on ${checked} offers.`);

const assert = require('node:assert/strict');
const fs = require('node:fs');
const { parseHTML } = require('linkedom');
const pages = require('../src/data/pages.json');
const aliases = {
  ...require('../src/data/route-aliases.json'),
  '/structura-anului-scolar-2022-2023/': '/structura-anului-scolar-2023-2024/',
  '/structura-anului-scolar-2019-2020/': '/structura-anului-scolar-2020-2021/',
};
const documents = new Map(pages.map(page => [page.path,
  parseHTML(fs.readFileSync(`dist${page.path}index.html`, 'utf8')).document]));
const base = (process.env.VITE_BASE_PATH || '').replace(/\/$/, '');
let checked = 0;
let courseOffersChecked = 0;
for (const [path, document] of documents) {
  for (const card of document.querySelectorAll('.related-content-card, .registration-course-card, .article-card, .detail-sidebar-card')) {
    const link = card.matches('a') ? card : card.querySelector('a[href]');
    if (!link) continue;
    const url = new URL(link.getAttribute('href'), 'https://www.proerudio.ro');
    if (!['www.proerudio.ro', 'proerudio.ro'].includes(url.hostname)) continue;
    const original = (base && url.pathname.startsWith(base + '/') ? url.pathname.slice(base.length) : url.pathname).replace(/\/?$/, '/');
    const target = documents.get(aliases[original] || original);
    if (!target) continue;
    // Staff cards use the person's portrait, not the shared staff banner.
    const primary = target.querySelector('.team-profile-header img, .teacher-profile-content img') ||
      target.querySelector('.course-summary .course-details-photo img, .course-comparison-intro img, .german-options-intro img') ||
      target.querySelector('.mobile-page-intro img') || target.querySelector('.desktop-page-hero img');
    const source = card.querySelector('img')?.getAttribute('src') ||
      card.querySelector('.related-content-media')?.style.backgroundImage?.match(/url\(["']?(.*?)["']?\)/)?.[1];
    if (!primary || !source) continue;
    assert.equal(source, primary.getAttribute('src'), `Incorrect card image on ${path} linking to ${url.pathname}`);
    if (card.matches('.related-content-card')) {
      for (const offerImage of target.querySelectorAll('.course-summary .course-details-photo img, .course-comparison-intro img, .german-options-intro img')) {
        assert.equal(offerImage.getAttribute('src'), source, `Course price image differs from its preview: ${url.pathname}`);
        courseOffersChecked++;
      }
    }
    checked++;
  }
}
assert(checked > pages.length * 8, `Expected a site-wide card audit, checked ${checked} cards`);
assert(courseOffersChecked > 0, 'Expected course price cards to match their previews');
console.log(`Verified ${checked} card images against their rendered destination pages.`);
console.log(`Verified ${courseOffersChecked} course price images against their preview cards.`);

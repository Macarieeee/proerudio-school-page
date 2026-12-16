const assert = require('node:assert/strict');
const fs = require('node:fs');
const { parseHTML } = require('linkedom');
const ts = require('typescript');
const pages = require('../src/data/pages.json');

let compared = 0;
let offers = 0;
function countComparisonOffers(source, folder) {
  const tree = ts.createSourceFile(folder + '.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  let count = 0;
  function visit(node) {
    if ((ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) && node.tagName.getText(tree) === 'CourseComparison') {
      const property = node.attributes.properties.find(prop => ts.isJsxAttribute(prop) && prop.name.getText(tree) === 'offers');
      const expression = property?.initializer?.expression;
      assert(expression && ts.isArrayLiteralExpression(expression), folder + ': comparison must declare its offers');
      count += expression.elements.length;
    }
    ts.forEachChild(node, visit);
  }
  visit(tree);
  return count;
}

for (const page of pages) {
  const source = fs.readFileSync(`src/pages/${page.folder}/index.tsx`, 'utf8');
  const expectedOffers = countComparisonOffers(source, page.folder);
  if (!expectedOffers) continue;
  const { document } = parseHTML(fs.readFileSync(`dist${page.path}index.html`, 'utf8'));
  assert.equal(document.querySelectorAll('.course-comparison').length, 1, `${page.path}: group all offers once`);
  assert.equal(document.querySelectorAll('.course-summary').length, 0, `${page.path}: duplicated standalone offers`);
  const cards = [...document.querySelectorAll('.course-comparison-option')];
  assert.equal(cards.length, expectedOffers, `${page.path}: missing offer`);
  const rowKeys = card => [...card.querySelectorAll('[data-fact]')].map(row => row.getAttribute('data-fact'));
  const labels = cards.map(card => card.querySelector('h3').textContent.trim());
  assert.equal(new Set(labels).size, cards.length, `${page.path}: variants need distinct labels`);
  for (const card of cards) {
    assert.deepEqual(rowKeys(card), rowKeys(cards[0]), `${page.path}: equivalent facts must share the same row`);
    assert(card.querySelector('.course-price-inline strong').textContent.trim(), `${page.path}: missing tariff`);
    assert(card.querySelector('.course-comparison-actions a[href]'), `${page.path}: missing enrollment action`);
    assert(document.getElementById(card.getAttribute('aria-labelledby')), `${page.path}: missing accessible title`);
  }
  compared++;
  offers += cards.length;
}
assert(compared > 0);
console.log(`Verified ${offers} offers across ${compared} comparison sections, including row order and enrollment links.`);

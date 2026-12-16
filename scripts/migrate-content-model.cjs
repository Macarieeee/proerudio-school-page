/* One-time, repeatable migration of the imported course cards and article markup. */
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const { contentTopic, headingIcon, normalizeContentText } = require('./content-model-icon-rules.cjs');

const root = path.resolve(__dirname, '..');
const pages = require('../src/data/pages.json');
const byFolder = new Map(pages.map(page => [page.folder, page]));
const apply = process.argv.includes('--apply');
const report = { files: 0, courses: 0, comparisons: 0, offers: 0, introductions: 0, headings: 0 };

/** Compare the published offer values, independent of CTA retargeting and markup. */
function verifyRenderedOffers(baseline, output = 'dist') {
  const { parseHTML } = require('linkedom');
  const clean = text => text.replace(/\s+/g, ' ').trim();
  const values = (node, selector) => Array.from(node.querySelectorAll(selector), match => clean(match.textContent));
  function read(file) {
    const { document } = parseHTML(fs.readFileSync(file, 'utf8'));
    return Array.from(document.querySelectorAll('.course-summary, .course-comparison-option'), section => ({
      heading: values(section, '.course-details-heading, .course-comparison-heading'),
      fees: values(section, '.course-price-inline, .playday-prices'),
      facts: values(section, '.course-details-facts, .course-comparison-facts'),
      notes: values(section, '.course-comparison-details'),
      commonNotes: section.closest('.course-comparison') ? values(section.closest('.course-comparison'), '.course-comparison-notes') : [],
    }));
  }
  let compared = 0;
  const differences = [];
  const approvedChanges = [];
  for (const page of pages) {
    const filename = path.join(page.path, 'index.html');
    const beforeFile = path.join(baseline, filename);
    const afterFile = path.join(output, filename);
    if (!fs.existsSync(beforeFile)) continue;
    const before = read(beforeFile);
    if (!before.length) continue;
    if (!fs.existsSync(afterFile)) {
      differences.push({ path: page.path, issue: 'Active offer page missing from the new build' });
      continue;
    }
    const after = read(afterFile);
    compared += before.length;
    if (before.length !== after.length) {
      differences.push({ path: page.path, before: before.length, after: after.length });
      continue;
    }
    for (const [index, offer] of before.entries()) {
      const current = after[index];
      const fields = Object.keys(offer).filter(field => JSON.stringify(offer[field]) !== JSON.stringify(current[field]));
      if (page.folder === 'curs-de-limba-engleza-head-for-ketpet' && fields.includes('facts')) {
        const oldAge = /12\s*[–-]\s*18 ani/;
        const approvedAge = /12\s*[–-]\s*14 ani/;
        const beforeFacts = offer.facts.join('\n');
        const afterFacts = current.facts.join('\n');
        if (oldAge.test(beforeFacts) && approvedAge.test(afterFacts)
          && beforeFacts.replace(oldAge, '<age>') === afterFacts.replace(approvedAge, '<age>')) {
          approvedChanges.push({ path: page.path, field: 'facts', before: '12–18 ani', after: '12–14 ani' });
          fields.splice(fields.indexOf('facts'), 1);
        }
      }
      if (fields.length) differences.push({ path: page.path, offer: index + 1, fields });
    }
  }
  console.log(JSON.stringify({ compared, approvedChanges, differences }, null, 2));
  if (!compared || differences.length) process.exitCode = 1;
}

const verifyAt = process.argv.indexOf('--verify-rendered');
if (verifyAt >= 0) {
  if (!process.argv[verifyAt + 1]) throw Error('Provide the baseline HTML build directory after --verify-rendered');
  verifyRenderedOffers(process.argv[verifyAt + 1], process.argv[verifyAt + 2]);
  return;
}

// Match the old presentation while creating direct icon imports in the migrated pages.
const iconNames = new Map();

const directoryIntroductions = {
  'cursuri-de-limba-engleza-pentru-copii-de-4-11-ani': 'Descoperă cursurile de limba engleză pentru copii de 4–11 ani și alege programul potrivit vârstei și etapei de învățare a copilului.',
  'cursuri-de-limba-engleza-pentru-copii-de-12-19-ani': 'Explorează cursurile de limba engleză pentru copii și adolescenți de 12–19 ani, de la dezvoltarea comunicării la pregătirea pentru examene.',
  'cursuri-de-pregatire-pentru-examene': 'Descoperă programele de pregătire pentru examene și alege cursul potrivit nivelului de engleză și obiectivelor cursantului.',
};
const customSection = /(?:related-content|course-details|course-overview|team-card|team-profile|registration-|mock-test|event-welcome|halloween-|contact-|course-share|mobile-page-intro|photo-gallery|event-partners|diplomas-facebook)/;
const protectedTags = new Set(['svg', 'nav', 'aside', 'form', 'figure', 'table', 'dl', 'ul', 'ol']);
const mediaTags = new Set(['img', 'iframe', 'svg', 'video', 'ConsentEmbed']);
const headings = /^h[23456]$/;
const isJsx = node => !!node && (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node));
const opening = node => ts.isJsxElement(node) ? node.openingElement : node;
const tag = node => isJsx(node) ? opening(node).tagName.getText() : '';
const attr = (node, name) => isJsx(node) && opening(node).attributes.properties.find(item =>
  ts.isJsxAttribute(item) && item.name.getText() === name);
const literal = node => node && (ts.isStringLiteralLike(node) || ts.isNumericLiteral(node)) ? node.text : undefined;
const attrText = (node, name) => {
  const init = attr(node, name)?.initializer;
  return literal(init && ts.isJsxExpression(init) ? init.expression : init) ?? '';
};
const className = node => attrText(node, 'className');
const hasClass = (node, name) => className(node).split(/\s+/).includes(name);
const rawChildren = node => node?.children ?? [];
const children = node => Array.from(rawChildren(node)).filter(child => !ts.isJsxText(child) || child.getText().trim());
const jsxText = value => value.includes('\n')
  ? value.split(/\r?\n/).map((line, i) => i ? line.trim() : line.trimEnd()).filter(Boolean).join(' ')
  : value;

function nodeText(node) {
  if (!node) return '';
  if (ts.isJsxText(node)) return jsxText(node.getText());
  if (ts.isJsxExpression(node)) return literal(node.expression) ?? '';
  return children(node).map(nodeText).join('');
}

const textOf = nodes => nodes.map(nodeText).join('');
const raw = nodes => Array.from(nodes, node => node.getFullText()).join('');
const fragment = body => `<>${body}</>`;
const hasMedia = node => mediaTags.has(tag(node)) || children(node).some(hasMedia);
const hasEventWelcome = node => tag(node) === 'EventWelcome' || children(node).some(hasEventWelcome);
const factKey = text => normalizeContentText(text.replace(/:/g, ' '));

function requireNode(node, message) {
  if (!node) throw Error(message);
  return node;
}

function courseParts(card) {
  const sections = children(card);
  const header = requireNode(sections.find(node => hasClass(node, 'course-details-header')), 'Course header missing');
  const facts = requireNode(sections.find(node => hasClass(node, 'course-details-facts')), 'Course facts missing');
  const footer = requireNode(sections.find(node => hasClass(node, 'course-details-footer')), 'Course footer missing');
  const headerItems = children(header);
  const legacyPrice = headerItems.find(node => hasClass(node, 'course-price'));
  const customPrice = headerItems.find(node => hasClass(node, 'playday-prices'));
  const photo = headerItems.find(node => hasClass(node, 'course-details-photo'));
  const category = headerItems.filter(node => tag(node) === 'p' && children(node).some(child => tag(child) === 'big'));
  const heading = headerItems.filter(node => node !== legacyPrice && node !== customPrice && node !== photo && !category.includes(node) && tag(node) !== 'hr');
  let price;
  if (legacyPrice) {
    const items = children(legacyPrice);
    const amount = nodeText(items.find(node => tag(node) === 'span')).trim();
    const [currency, unit] = items.filter(node => tag(node) === 'sup').map(node => nodeText(node).trim());
    if (!amount || !currency || items.some(node => !['span', 'sup'].includes(tag(node))) || items.length > 3) {
      throw Error(`Course price has unexpected markup: ${legacyPrice.getText()}`);
    }
    const duration = unit?.match(/^curs de (.+)$/i);
    price = { amount, currency, unit: duration
      ? `curs (${duration[1].replace(/^(\d+) minute$/, '$1 de minute')})`
      : unit?.replace(/^([A-ZȘĂÎÂȚ]+)/, value => value.toLocaleLowerCase('ro')) };
  }
  return { sections, header, facts, footer, heading, category, price, photo, customPrice };
}

function setClass(node, value) {
  const start = opening(node).getText();
  const classAttr = attr(node, 'className');
  if (!classAttr) return start.replace(/^<[^\s>]+/, `$& className=${JSON.stringify(value)}`);
  if (!attrText(node, 'className')) throw Error(`Dynamic className needs explicit migration: ${start}`);
  const offset = classAttr.getStart() - opening(node).getStart();
  return start.slice(0, offset) + `className=${JSON.stringify(value)}` + start.slice(offset + classAttr.getWidth());
}

function formatFacts(node) {
  if (ts.isJsxText(node)) return node.getFullText();
  if (!ts.isJsxElement(node)) return node.getText();
  const start = tag(node) === 'ul' ? setClass(node, `${className(node)} course-facts-list`.trim()) : opening(node).getText();
  return start + Array.from(rawChildren(node), formatFacts).join('') + node.closingElement.getText();
}

function comparisonOffer(card) {
  const parts = courseParts(card);
  if (parts.customPrice || parts.sections.length !== 3) throw Error('Unsupported comparison offer');
  const facts = [];
  const extraNotes = [];
  function collect(node) {
    if (hasClass(node, 'course-fact')) {
      const items = children(node);
      const label = items.find(item => tag(item) === 'strong');
      const icon = items.find(item => hasClass(item, 'course-fact-icon'));
      const value = items.filter(item => item !== label && item !== icon && tag(item) !== 'br');
      if (!label || nodeText(label).length > 80 || !textOf(value).trim()) {
        const note = items.filter(item => item !== icon);
        extraNotes.push({ jsx: `<p>${raw(note)}</p>`, text: textOf(note) });
      } else {
        facts.push(`{ key: ${JSON.stringify(factKey(nodeText(label)))}, label: ${fragment(raw(rawChildren(label)))}, value: ${fragment(raw(value))}${icon ? `, icon: ${fragment(raw(rawChildren(icon)))}` : ''} }`);
      }
      return { jsx: '', text: '' };
    }
    if (!ts.isJsxElement(node)) return { jsx: node.getFullText(), text: nodeText(node) };
    const items = Array.from(rawChildren(node), collect);
    const text = items.map(item => item.text).join('');
    return { jsx: text.trim() ? opening(node).getText() + items.map(item => item.jsx).join('') + node.closingElement.getText() : '', text };
  }
  const notes = [...Array.from(rawChildren(parts.facts), collect)];
  const allNotes = [...extraNotes, ...notes];
  const noteText = allNotes.map(note => note.text).join('').trim();
  return {
    name: parts.heading.filter(node => headings.test(tag(node))).map(nodeText).join(' ').trim(),
    category: children(parts.header).filter(node => tag(node) === 'p').map(nodeText).join(' ').trim(),
    price: parts.price,
    facts,
    noteText,
    notes: noteText ? fragment(allNotes.map(note => note.jsx).join('')) : '',
    action: fragment(raw(rawChildren(parts.footer))),
  };
}

function migrate(source, file, page) {
  const syntax = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const edits = [];
  const presentationImports = new Set();
  const neededIcons = new Set();
  let needImage = false;
  let formattedArticle = false;
  let wrappedLayout = false;
  const replace = (node, value) => edits.push([node.getStart(), node.getEnd(), value]);
  const iconRef = name => {
    if (!name) return '';
    neededIcons.add(name);
    if (!iconNames.has(name)) iconNames.set(name, `Content${name}Icon`);
    return ` icon={${iconNames.get(name)}}`;
  };
  const imageExpression = () => {
    needImage = true;
    return `getContentPageImage(${JSON.stringify(page.path)})`;
  };

  function introduction(topic, body) {
    presentationImports.add('ArticleIntroduction');
    report.introductions++;
    const title = page.title.replace(/\\['’]/g, '’');
    const label = topic.label === 'Înscrieri Pro Erudio' ? '' : ` label={${JSON.stringify(topic.label)}}`;
    return `<ArticleIntroduction title={${JSON.stringify(title)}}${label}${iconRef(topic.icon)}>${body}</ArticleIntroduction>`;
  }

  function formatArticle(article) {
    const classes = className(article);
    if (/halloween-page|contact-page|structured-content/.test(classes)) return;
    const topic = contentTopic(page.folder, classes.includes('teacher-profile'));
    formattedArticle = true;
    replace(opening(article), setClass(article, `${classes} structured-content content-theme-${topic.theme}`));
    let paragraph;
    let duplicateTitle;
    let finished = hasEventWelcome(article);
    function find(nodes, parent = 'article') {
      for (const node of nodes) {
        const type = tag(node);
        if (finished || !/^[a-z]/.test(type) || customSection.test(className(node)) || protectedTags.has(type)) continue;
        const text = nodeText(node).trim();
        if (headings.test(type)) {
          if (normalizeContentText(text) === normalizeContentText(page.title)) duplicateTitle = node;
          continue;
        }
        if (type === 'p' && text.length >= 45 && !hasMedia(node)) {
          if (['article', 'div', 'section'].includes(parent)) paragraph = node;
          finished = true;
        }
        find(children(node), type);
      }
    }
    find(children(article));
    function decorate(node, type, text, converted) {
      presentationImports.add('ContentHeading');
      report.headings++;
      const icon = /\p{Extended_Pictographic}/u.test(text) ? '' : iconRef(headingIcon(text) || topic.icon);
      const props = isJsx(node) ? (converted ? [attr(node, 'id')].filter(Boolean) : opening(node).attributes.properties).map(prop => prop.getText()).join(' ') : '';
      const body = isJsx(node) ? raw(rawChildren(node)) : node.getText();
      replace(node, `<ContentHeading as="${type}"${icon}${props ? ` ${props}` : ''}>${body}</ContentHeading>`);
    }
    function format(nodes, parent = 'article') {
      for (const node of nodes) {
        const type = tag(node);
        const text = nodeText(node).trim();
        const label = text.length >= 5 && text.length <= 90 && text.endsWith(':') && headingIcon(text);
        if (!type && label && ['div', 'section', 'article'].includes(parent)) {
          decorate(node, 'h3', text, true);
          continue;
        }
        if (!/^[a-z]/.test(type)) continue;
        if (!paragraph && /mobile-page-intro/.test(className(node)) && directoryIntroductions[page.folder]) {
          edits.push([node.getEnd(), node.getEnd(), introduction(topic, `<p>{${JSON.stringify(directoryIntroductions[page.folder])}}</p>`)]);
        }
        if (paragraph && node === duplicateTitle && !attr(node, 'id')) {
          replace(node, '');
          continue;
        }
        if (node === paragraph) {
          const summarize = text.length > 450 && !attr(node, 'data-introduction-full');
          const summary = text.match(/^.{45,400}?[.!?](?:\s|$)/)?.[0]?.trim() || `${text.slice(0, 397).replace(/\s+\S*$/, '')}…`;
          replace(node, introduction(topic, summarize ? `<p>{${JSON.stringify(summary)}}</p>` : node.getText()) + (summarize ? `\n${node.getText()}` : ''));
          continue;
        }
        if (customSection.test(className(node)) || protectedTags.has(type)) continue;
        if (text && !hasMedia(node) && (headings.test(type) || (type === 'p' && label))) {
          decorate(node, type === 'p' ? 'h3' : type, text, type === 'p');
          continue;
        }
        format(children(node), type);
      }
    }
    format(children(article));
  }

  function visit(node, inLayout = false) {
    const type = tag(node);
    if (type === 'ContentPageLayout') {
      wrappedLayout = true;
      for (const child of children(node)) visit(child, true);
      return;
    }
    if (inLayout && page && ts.isJsxElement(node) && hasClass(node, 'page-content')) formatArticle(node);
    if (type === 'CourseDetailsCard' && ts.isJsxElement(node)) {
      const parts = courseParts(node);
      const { heading, category, price, photo, customPrice, facts, footer, sections, header } = parts;
      const props = [`heading={${fragment(raw(heading))}}`];
      if (category.length) props.push(`category={${fragment(raw(category))}}`);
      if (page) props.push(`image={{ src: ${imageExpression()} }}`);
      if (photo) props.push(`fallbackPhoto={${photo.getText()}}`);
      if (price) props.push(`tariff={{ kind: 'standard', price: ${JSON.stringify(price)} }}`);
      if (customPrice) props.push(`tariff={{ kind: 'custom', content: ${customPrice.getText()} }}`);
      const factMarkup = Array.from(rawChildren(facts), formatFacts).join('');
      props.push(`facts={${fragment(factMarkup)}}`, `action={${fragment(raw(rawChildren(footer)))}}`);
      const extras = sections.filter(child => ![header, facts, footer].includes(child));
      const openingText = opening(node).getText().slice(0, -1);
      replace(node, `${openingText}\n${props.map(prop => `  ${prop}`).join('\n')}\n${extras.length ? `>${raw(extras)}</CourseDetailsCard>` : '/>'}`);
      report.courses++;
      return;
    }
    if (type === 'CourseComparison' && ts.isJsxElement(node)) {
      const cards = children(node);
      if (!cards.length || cards.some(card => tag(card) !== 'CourseDetailsCard')) throw Error('Comparison children must be offer cards');
      const offers = cards.map(comparisonOffer);
      const commonNotes = offers[0].noteText && offers.every(offer => factKey(offer.noteText) === factKey(offers[0].noteText)) ? offers[0].notes : '';
      const openingText = opening(node).getText().slice(0, -1);
      const offerProps = offers.map(offer => {
        const price = offer.price ? `, price: ${JSON.stringify(offer.price)}` : '';
        const notes = !commonNotes && offer.notes ? `, notes: ${offer.notes}` : '';
        return `    { name: ${JSON.stringify(offer.name)}, category: ${JSON.stringify(offer.category)}${price},\n      facts: [\n        ${offer.facts.join(',\n        ')}\n      ], action: ${offer.action}${notes} }`;
      });
      replace(node, `${openingText}${page ? `\n  image={${imageExpression()}}` : ''}${commonNotes ? `\n  commonNotes={${commonNotes}}` : ''}\n  offers={[\n${offerProps.join(',\n')}\n  ]}\n/>`);
      report.comparisons++;
      report.offers += offers.length;
      return;
    }
    ts.forEachChild(node, child => visit(child, inLayout));
  }
  visit(syntax);
  if (!edits.length) return source;
  edits.sort((a, b) => b[0] - a[0]);
  let end = source.length;
  for (const [start, finish, replacement] of edits) {
    if (finish > end) throw Error(`Overlapping content migration near character ${start}`);
    source = source.slice(0, start) + replacement + source.slice(finish);
    end = start;
  }
  if (!/<CourseDetailsCard(?:\s|\/|>)/.test(source)) {
    source = source.replace(/^import CourseDetailsCard from ['"]@\/components\/CourseDetailsCard['"];?\r?\n/m, '');
  }
  const header = [];
  if (needImage) header.push("import { getPageImage as getContentPageImage } from '@/lib/page-images';");
  if (presentationImports.size) header.push(`import { ${[...presentationImports].join(', ')} } from '@/components/ContentPresentation';`);
  else if (wrappedLayout && formattedArticle) header.push("import '@/styles/content-presentation.css';");
  if (neededIcons.size) header.push(`import { ${[...neededIcons].map(icon => `${icon} as ${iconNames.get(icon)}`).join(', ')} } from 'lucide-react';`);
  const result = (header.length ? `${header.join('\n')}\n` : '') + source;
  const diagnostics = ts.createSourceFile(file, result, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX).parseDiagnostics;
  if (diagnostics.length) throw Error(ts.flattenDiagnosticMessageText(diagnostics[0].messageText, '\n'));
  return result;
}

const updates = [];
for (const folder of fs.readdirSync(path.join(root, 'src/pages'))) {
  const file = path.join(root, 'src/pages', folder, 'index.tsx');
  if (!fs.existsSync(file)) continue;
  const before = fs.readFileSync(file, 'utf8');
  try {
    const after = migrate(before, file, byFolder.get(folder));
    if (after !== before) updates.push({ file, after });
  } catch (error) {
    throw Error(`${folder}: ${error.message}`);
  }
}
report.files = updates.length;
if (apply) for (const { file, after } of updates) fs.writeFileSync(file, after);
const changedFiles = process.argv.includes('--list') ? updates.map(({ file }) => path.relative(root, file)) : undefined;
console.log(JSON.stringify({ mode: apply ? 'apply' : 'dry run', ...report, changedFiles }, null, 2));

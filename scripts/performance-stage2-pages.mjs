import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import ts from 'typescript';

// The coordinator applies this after editorial work has finished. The default
// mode only reports changes. The AST selects image attributes, never page copy.
const root = resolve(process.env.PERFORMANCE_PROJECT_ROOT || '.');
const apply = process.argv.includes('--apply');
const pages = JSON.parse(await readFile(resolve(root, 'src/data/pages.json'), 'utf8'));
const folders = new Set(pages.map(page => page.folder));
const counts = { files:0, backgrounds:0, heroes:0, cardImages:0 };
const mediaModule = '@/components/ResponsivePhoto';

function attribute(node, name) {
  return node.attributes?.properties.find(prop => ts.isJsxAttribute(prop) && prop.name.text === name);
}
function literal(node) {
  const value = node?.initializer;
  if (!value) return '';
  if (ts.isStringLiteral(value)) return value.text;
  return ts.isJsxExpression(value) && value.expression && ts.isStringLiteralLike(value.expression) ? value.expression.text : '';
}
function ancestorClasses(node) {
  const classes = new Set();
  for (let parent = node.parent; parent; parent = parent.parent) {
    if (!ts.isJsxElement(parent)) continue;
    for (const value of literal(attribute(parent.openingElement, 'className')).split(/\s+/)) classes.add(value);
  }
  return classes;
}
function pageImageCall(expression) {
  return ts.isCallExpression(expression) && ts.isIdentifier(expression.expression) && expression.expression.text === 'getPageImage';
}
function imageBackground(node) {
  const style = attribute(node, 'style')?.initializer;
  if (!style || !ts.isJsxExpression(style) || !style.expression || !ts.isObjectLiteralExpression(style.expression)) return;
  const props = style.expression.properties;
  if (props.length !== 1 || !ts.isPropertyAssignment(props[0]) || props[0].name.text !== 'backgroundImage') return;
  const value = props[0].initializer;
  if (!ts.isTemplateExpression(value) || value.templateSpans.length !== 1) return;
  const [span] = value.templateSpans;
  if (!/^url\(["']?$/.test(value.head.text) || !/^["']?\)$/.test(span.literal.text)) return;
  if (pageImageCall(span.expression)) return span.expression;
}
for (const folder of folders) {
  const filename = resolve(root, 'src/pages', folder, 'index.tsx');
  const text = await readFile(filename, 'utf8');
  // A small number of canonical page modules re-export a sibling implementation.
  const implementation = text.match(/^\s*export\s*\{\s*default\s*\}\s*from\s*['"]\.\.\/([a-z0-9-]+)['"]/m);
  if (implementation) folders.add(implementation[1]);
  const file = ts.createSourceFile(filename, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const imports = new Set();
  const edits = [];
  function replace(node, value) { edits.push({start:node.getStart(file), end:node.end, value}); }
  function removeAttribute(node) {
    let start = node.getStart(file);
    if (text[start - 1] === ' ') start--;
    edits.push({start, end:node.end, value:''});
  }
  function inspect(node) {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const tag = node.tagName.getText(file);
      const classes = literal(attribute(node, 'className'));
      if (tag === 'div' && classes === 'related-content-media') {
        const source = imageBackground(node);
        if (source) {
          imports.add('CardBackgroundPhoto');
          removeAttribute(attribute(node, 'style'));
          replace(attribute(node, 'className'), 'className="related-content-media isolate"');
          const position = node.end;
          const line = text.lastIndexOf('\n', node.getStart(file)) + 1;
          const indentation = text.slice(line, node.getStart(file)).match(/^\s*/)[0];
          edits.push({start:position, end:position, value:'\n'+indentation+'  <CardBackgroundPhoto src={'+source.getText(file)+'} />'});
          counts.backgrounds++;
        }
      } else if (tag === 'img' && ts.isJsxSelfClosingElement(node)) {
        const parents = ancestorClasses(node);
        const hero = parents.has('page-hero') || parents.has('desktop-page-hero') || parents.has('contact-portrait');
        const card = parents.has('related-content-media') || parents.has('article-card-media') || parents.has('registration-course-media')
          || (folder === 'galerii-foto' && attribute(node, 'src')?.getText(file).includes('getPageImage(path)'));
        if (hero || card) {
          const variant = hero ? 'hero' : 'card';
          imports.add('ResponsivePhoto');
          replace(node.tagName, 'ResponsivePhoto variant="'+variant+'"');
          const loading = attribute(node, 'loading');
          if (loading && hero) removeAttribute(loading);
          if (parents.has('contact-portrait') && !attribute(node, 'sizes')) {
            edits.push({ start:node.tagName.end, end:node.tagName.end, value:' sizes="(max-width: 767px) min(82vw, 380px), 37vw"' });
          }
          if (hero) counts.heroes++; else counts.cardImages++;
        }
      }
    }
    ts.forEachChild(node, inspect);
  }
  inspect(file);
  if (!edits.length) continue;
  if (file.statements.some(statement => ts.isImportDeclaration(statement) && statement.moduleSpecifier.text === mediaModule)) {
    throw Error('Review existing media import before partially reapplying: ' + filename);
  }
  const start = text.charCodeAt(0) === 0xfeff ? 1 : 0;
  edits.push({start, end:start, value:"import { "+[...imports].sort().join(', ')+" } from '"+mediaModule+"';\n"});
  const updated = edits.sort((a, b) => b.start - a.start || b.end - a.end).reduce((source, edit) =>
    source.slice(0, edit.start) + edit.value + source.slice(edit.end), text);
  const check = ts.createSourceFile(filename, updated, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  if (check.parseDiagnostics.length) throw Error('Invalid JSX in ' + filename);
  if (apply) {
    if (await readFile(filename, 'utf8') !== text) throw Error('Page changed during processing: '+filename);
    await writeFile(filename, updated);
  }
  counts.files++;
}
console.log(JSON.stringify({mode:apply ? 'applied' : 'preview', ...counts}));

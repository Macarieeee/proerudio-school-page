const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const { parseHTML } = require('linkedom');
const report = path.resolve(__dirname, '..');
const snapshot = JSON.parse(fs.readFileSync(path.join(__dirname, 'baseline/snapshot.json'), 'utf8')).snapshot;
const pages = JSON.parse(fs.readFileSync(path.join(snapshot, 'src/data/pages.json'), 'utf8'));
const folder = path.join(__dirname, 'editorial');
fs.mkdirSync(folder, { recursive: true });
const clean = value => String(value || '').replace(/\s+/g, ' ').trim();
const owners = ['root', 'frontend', 'ui', 'backend', 'performance'];
const packs = Object.fromEntries(owners.map(name => [name, []]));
const classified = pages.map(page => {
  const filename = path.join(snapshot, 'dist', page.path, 'index.html');
  const { document } = parseHTML(fs.readFileSync(filename, 'utf8'));
  const main = (document.querySelector('main') || document.body).cloneNode(true);
  main.querySelectorAll('svg,script,style,aside,nav').forEach(node => node.remove());
  const blocks = [...main.querySelectorAll('h1,h2,h3,h4,p,li,dt,dd,td,label,button')].map(node => clean(node.textContent)).filter(Boolean);
  const data = { path: page.path, folder: page.folder, type: page.type,
    title: document.querySelector('title')?.textContent,
    description: document.querySelector('meta[name="description"]')?.getAttribute('content'),
    blocks: [...new Set(blocks)], text: clean(main.textContent),
    links: [...new Set([...main.querySelectorAll('a')].map(node => clean(node.textContent)).filter(Boolean))] };
  return data;
});
// Every active page receives exactly one primary editorial reviewer; root integrates changes.
classified.forEach((page, index) => packs[owners[index % owners.length]].push(page));
for (const [owner, items] of Object.entries(packs)) fs.writeFileSync(path.join(folder, `${owner}-active.json`), JSON.stringify(items, null, 2));
const archiveFiles = [];
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (file.endsWith('.tsx')) archiveFiles.push(file);
  }
}
walk(path.resolve('migration'));
const archived = archiveFiles.map(file => {
  const source = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const parts = [];
  function visit(node) {
    if (ts.isJsxText(node)) { const text = clean(node.text); if (text) parts.push(text); }
    if (ts.isJsxExpression(node) && node.expression && ts.isStringLiteralLike(node.expression)) {
      const text = clean(node.expression.text);
      if (text && !ts.isJsxAttribute(node.parent)) parts.push(text);
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
  return { file: path.relative(process.cwd(), file).replace(/\\/g, '/'), blocks: [...new Set(parts)] };
});
fs.writeFileSync(path.join(folder, 'root-archive.json'), JSON.stringify(archived, null, 2));
const inventory = { activePages: pages.length, archiveModules: archived.length,
  assignments: Object.fromEntries(Object.entries(packs).map(([name, items]) => [name, items.map(item => item.path)])),
  note: 'Primary editorial reading ledger is separate from automated lexical scans. No source was modified.' };
fs.writeFileSync(path.join(folder, 'inventory.json'), JSON.stringify(inventory, null, 2));
console.log(JSON.stringify({ active: pages.length, archived: archived.length, packs: Object.fromEntries(Object.entries(packs).map(([key, value]) => [key, value.length])) }));

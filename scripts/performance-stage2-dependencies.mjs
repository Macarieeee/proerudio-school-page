import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = fileURLToPath(new URL('../', import.meta.url));
const relative = filename => path.relative(root, filename).replaceAll('\\', '/');
const files = (await readdir(path.join(root, 'src'), {recursive:true, withFileTypes:true}))
  .filter(entry => entry.isFile() && /\.[jt]sx?$/.test(entry.name))
  .map(entry => path.join(entry.parentPath, entry.name));
const filenames = new Set(files);
const packages = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8')).dependencies;
const modules = new Map();
const unresolved = [];
for (const filename of files) {
  const contents = await readFile(filename, 'utf8');
  const source = ts.createSourceFile(filename, contents, ts.ScriptTarget.Latest, false, filename.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const local = new Set(), external = new Set();
  function collect(specifier) {
    const name = specifier.split('?')[0];
    if (name.startsWith('.') || name.startsWith('@/') || name.startsWith('/src/')) {
      const base = name.startsWith('@/') ? path.join(root, 'src', name.slice(2))
        : name.startsWith('/src/') ? path.join(root, name.slice(1)) : path.resolve(path.dirname(filename), name);
      const found = [base, ...['.ts', '.tsx', '.js', '.jsx', '/index.ts', '/index.tsx', '/index.js', '/index.jsx'].map(ext => path.normalize(base + ext))].find(candidate => filenames.has(candidate));
      if (found) local.add(found);
      else if (!path.extname(name) || /\.(generated|[jt]sx?)$/.test(name)) unresolved.push({from:relative(filename), name});
      return;
    }
    const packageName = name.startsWith('@') ? name.split('/').slice(0,2).join('/') : name.split('/')[0];
    if (Object.hasOwn(packages, packageName)) external.add(packageName);
  }
  function visit(node) {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier) && !node.importClause?.isTypeOnly) collect(node.moduleSpecifier.text);
    if (ts.isExportDeclaration(node) && !node.isTypeOnly && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) collect(node.moduleSpecifier.text);
    if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && node.arguments[0] && ts.isStringLiteral(node.arguments[0])) collect(node.arguments[0].text);
    ts.forEachChild(node, visit);
  }
  visit(source);
  modules.set(filename, {local, external});
}
const active = new Set();
function visitModule(filename) {
  if (active.has(filename)) return;
  active.add(filename);
  for (const imported of modules.get(filename).local) visitModule(imported);
}
visitModule(path.join(root, 'src/main.tsx'));
const entries = Object.keys(packages).sort().map(name => {
  const references = files.filter(filename => modules.get(filename).external.has(name));
  const reachable = references.filter(filename => active.has(filename));
  return { name, version:packages[name], reachableSources:reachable.map(relative), otherSources:references.filter(filename => !active.has(filename)).map(relative) };
});
const result = { scope:'Browser TypeScript/JavaScript dependency graph from src/main.tsx, including literal dynamic imports for all generated active routes. Reachable means referenced anywhere in this graph; it does not mean transferred on the homepage. Build tooling and transitive dependencies are outside this source-level graph.',
  analyzedModules:files.length, reachableModules:active.size, declaredDirect:entries.length,
  reachableDirect:entries.filter(entry => entry.reachableSources.length).length,
  otherSourceOnly:entries.filter(entry => !entry.reachableSources.length && entry.otherSources.length).length,
  noClientSourceReference:entries.filter(entry => !entry.reachableSources.length && !entry.otherSources.length).length,
  unresolvedActiveImports:unresolved.filter(item => active.has(path.join(root,item.from))), dependencies:entries };
await writeFile(path.join(root,'docs/final-audit-stage2-2026-12-16/evidence/performance/dependency-reachability.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({ analyzed:result.analyzedModules, reachable:result.reachableModules, packages:result.declaredDirect, reachableDirect:result.reachableDirect, otherSourceOnly:result.otherSourceOnly, noClientSourceReference:result.noClientSourceReference, unresolvedActive:result.unresolvedActiveImports.length }));

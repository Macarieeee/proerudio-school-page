const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { parseHTML } = require('linkedom');
process.env.NODE_ENV = 'production';
process.chdir(path.resolve(__dirname, '..'));

const pages = require('../src/data/pages.json');
const aliases = require('../src/data/route-aliases.json');
const retired = require('../src/data/retired-routes.json');
const escape = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);
const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const base = (process.env.VITE_BASE_PATH || '/').replace(/\/$/, '');
const dist = path.resolve('dist');
const routePaths = new Set(pages.map(page => page.path));

function directoryFor(route) {
  const directory = path.resolve(dist, '.' + decodeURIComponent(route));
  if (directory !== dist && !directory.startsWith(dist + path.sep)) {
    throw Error(`Invalid route: ${route}`);
  }
  fs.mkdirSync(directory, { recursive: true });
  return directory;
}

function readManifest() {
  const filename = path.resolve(dist, '.vite/manifest.json');
  return fs.existsSync(filename) ? JSON.parse(fs.readFileSync(filename, 'utf8')) : {};
}

function pageResources(manifest, folder) {
  const styles = new Set();
  const preloads = new Set();
  const seen = new Set();

  function collect(key) {
    if (seen.has(key)) return;
    seen.add(key);
    const chunk = manifest[key];
    if (!chunk || chunk.isEntry) return;
    for (const imported of chunk.imports || []) collect(imported);
    if (chunk.isDynamicEntry) preloads.add(chunk.file);
    for (const css of chunk.css || []) styles.add(css);
  }

  collect(folder === 'retired' ? 'src/components/RetiredCampPage.tsx' : `src/pages/${folder}/index.tsx`);
  return [
    ...[...styles].map(file => `<link rel="stylesheet" href="${escape(base + '/' + file)}">`),
    ...[...preloads].map(file => `<link rel="modulepreload" href="${escape(base + '/' + file)}" crossorigin>`),
  ].join('\n');
}

function resolveRedirect(from) {
  let target = aliases[from];
  const visited = new Set([from]);
  while (aliases[target] && !routePaths.has(target)) {
    if (visited.has(target)) throw Error(`Redirect cycle for ${from}`);
    visited.add(target);
    target = aliases[target];
  }
  if (/^https?:\/\//i.test(target)) return target;
  if (!routePaths.has(target)) throw Error(`Redirect ${from} points to a missing page: ${target}`);
  return base + target;
}

function metaMarkup(meta, serializeSchema) {
  const tags = meta.tags.map(tag => `<meta data-site-metadata ${tag.name ? `name="${escape(tag.name)}"` : `property="${escape(tag.property)}"`} content="${escape(tag.content)}">`);
  if (meta.canonical) tags.push(`<link data-site-metadata rel="canonical" href="${escape(meta.canonical)}">`);
  if (meta.schema) tags.push(`<script data-site-metadata type="application/ld+json">${serializeSchema(meta.schema)}</script>`);
  return tags.join('\n');
}

function heroPreload(markup) {
  const image = parseHTML(markup).document.querySelector('img[data-preload-hero]');
  if (!image) return '';
  // React's server renderer may emit the property with its JSX casing.
  const srcset = image.getAttribute('srcset') || image.getAttribute('srcSet');
  const sizes = image.getAttribute('sizes');
  if (srcset && sizes) {
    // Let browsers without responsive preload support choose the image from the body.
    return `<link rel="preload" as="image" imagesrcset="${escape(srcset)}" imagesizes="${escape(sizes)}" fetchpriority="high">`;
  }
  const src = image.getAttribute('src');
  return src ? `<link rel="preload" as="image" href="${escape(src)}" fetchpriority="high">` : '';
}

function readTemplate() {
  const index = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const snapshot = path.resolve('dist-ssr/site-shell.html');
  if (index.includes('<div id="root"></div>')) {
    fs.writeFileSync(snapshot, index);
    return index;
  }
  if (fs.existsSync(snapshot)) {
    const saved = fs.readFileSync(snapshot, 'utf8');
    if (saved.includes('<div id="root"></div>')) return saved;
  }
  throw Error('A fresh Vite HTML shell is required. Run npm run build to regenerate it.');
}

async function generate() {
  const { render, getPageMetadata, serializeSchema } = await import(pathToFileURL(path.resolve('dist-ssr/render-pages.js')));
  const template = readTemplate().replace(/<meta\b[^>]*\bdata-site-metadata\b[^>]*>/gi, '');
  const manifest = readManifest();

  function renderPage(folder, urlPath) {
    const meta = getPageMetadata(urlPath);
    const head = metaMarkup(meta, serializeSchema) + '\n' + pageResources(manifest, folder);
    const markup = render(folder, urlPath, base);
    const preload = heroPreload(markup);
    return template.replace(/<title>[^]*?<\/title>/, () => `<title>${escape(meta.title)}</title>`)
      .replace(/<meta\b[^>]*name="viewport"[^>]*>/i, tag => preload ? tag + '\n    ' + preload : tag)
      .replace('</head>', () => head + '\n</head>')
      .replace('<div id="root"></div>', () => `<div id="root" data-prerendered="${escape(folder)}" data-prerendered-path="${escape(urlPath)}">${markup}</div>`);
  }

  for (const page of pages) {
    if (!getPageMetadata(page.path).canonical) {
      throw Error(`Missing metadata for ${page.path}. Regenerate the site manifests before building.`);
    }
    fs.writeFileSync(path.join(directoryFor(page.path), 'index.html'), renderPage(page.folder, page.path));
  }
  fs.writeFileSync(path.join(dist, '404.html'), renderPage('not-found', '/404.html'));

  fs.writeFileSync(path.join(dist, '410.html'), renderPage('retired', '/410.html'));
  for (const route of Object.keys(retired)) {
    if (routePaths.has(route) || aliases[route]) throw Error(`Overlapping retired route: ${route}`);
    fs.writeFileSync(path.join(directoryFor(route), 'index.html'), renderPage('retired', route));
  }

  const redirects = Object.keys(aliases).filter(from => !routePaths.has(from)).map(from => [from, resolveRedirect(from)]);
  const apacheConfig = fs.readFileSync(path.resolve('scripts/apache-production.htaccess'), 'utf8').replace(/^\uFEFF/, '').replaceAll('__BASE__', base);
  const apacheRules = ['<IfModule mod_rewrite.c>', 'RewriteEngine On'];
  for (const [from, target] of redirects) {
    apacheRules.push(`RewriteRule ^${escapeRegex(from.slice(1).replace(/\/$/, ''))}/?$ ${target} [R=301,L,NE]`);
    const url = escape(target);
    fs.writeFileSync(path.join(directoryFor(from), 'index.html'), `<!doctype html><html lang="ro"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${url}"><title>Pro Erudio</title></head><body><a href="${url}">Deschide pagina</a></body></html>`);
  }
  for (const route of Object.keys(retired)) {
    apacheRules.push(`RewriteRule ^${escapeRegex(route.slice(1).replace(/\/$/, ''))}/?$ - [G,L]`);
  }
  apacheRules.push('</IfModule>', '');
  fs.writeFileSync(path.join(dist, '.htaccess'), apacheConfig + '\n' + apacheRules.join('\n'));
  fs.writeFileSync(path.join(dist, '_redirects'), redirects.map(([from, target]) => `${base}${from} ${target} 301`).join('\n') + '\n');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(page => `  <url><loc>${escape(getPageMetadata(page.path).canonical)}</loc></url>`).join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
  console.log(`Generated ${pages.length} native pages and ${redirects.length} redirects.`);
}

generate().catch(error => { console.error(error); process.exitCode = 1; });

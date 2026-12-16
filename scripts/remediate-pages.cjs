const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const pages = require('../src/data/pages.json');
const aliases = require('../src/data/route-aliases.json');
const retired = require('../src/data/retired-routes.json');
const courses = require('../backend/registration/course-catalog.json');
const assets = require('../src/data/migrated-assets.json');
const orderedAssets = Object.entries(assets).sort((a,b) => b[0].length-a[0].length);
const byPath = new Map(pages.map(p => [p.path, p]));
function normalized(value) {
  if (!/^https?:\/\/(?:www\.)?proerudio\.ro(?:\/|$)/.test(value) && !value.startsWith('/')) return value;
  if (/\/(wp-content|wp-includes)\//.test(value)) return value;
  const u = new URL(value, 'https://www.proerudio.ro');
  let route = u.pathname.replace(/\/?$/, '/');
  const seen = new Set();
  while (aliases[route] && !seen.has(route)) { seen.add(route); route = aliases[route]; }
  if (/^https:/.test(route)) return route;
  const page = byPath.get(route) || pages.find(p => p.slug === route.replace(/^\//,'').replace(/\/$/,''));
  return page ? page.path + u.search + u.hash : value;
}
function attr(node, name) { return node.attributes.properties.find(p => ts.isJsxAttribute(p) && p.name.text === name); }
function literal(a) { const i = a?.initializer; return i && ts.isStringLiteral(i) ? i.text : i && ts.isJsxExpression(i) && i.expression && ts.isStringLiteral(i.expression) ? i.expression.text : ''; }
const report = { files: 0, placeholders: 0, retiredLinks: 0, embeds: 0, lazy: 0 };
const activeFolders = new Set(pages.map(p => p.folder).concat(['pro-erudio-2','contact-2','not-found']));
for (const folder of fs.readdirSync('src/pages')) {
  if (!activeFolders.has(folder)) continue;
  const file = path.join('src/pages',folder,'index.tsx');
  if (!fs.existsSync(file)) continue;
  let source = fs.readFileSync(file,'utf8');
  const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const edits = [];
  let hasEmbed = false, archived = false;
  const edit = (start,end,text) => edits.push({start,end,text});
  const visit = node => {
    if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) {
      const open = ts.isJsxElement(node) ? node.openingElement : node;
      const tag = open.tagName.getText(tree);
      const href = literal(attr(open,'href'));
      const placeholder = attr(open,'data-original-form');
      const cls = literal(attr(open,'className'));
      const retiredPath = href ? new URL(href,'https://www.proerudio.ro').pathname.replace(/\/?$/,'/') : '';
      if (tag === 'a' && retired[retiredPath]) {
        if (cls.includes('related-content-card')) edit(node.getStart(tree),node.end,'');
        else if (ts.isJsxElement(node)) { edit(open.getStart(tree),open.end,'<span>'); edit(node.closingElement.getStart(tree),node.closingElement.end,'</span>'); }
        report.retiredLinks++; return;
      }
      if (placeholder) {
        const course = courses.find(c => c.id === folder);
        if (course) {
          const to = (course.kind === 'summer' ? '/inscriere-cursuri-pentru-copii-si-adolescenti/' : '/inscriere-cursuri-pro-erudio/') + '?course=' + course.id + (course.kind === 'summer' ? '#vara' : '#inscriere');
          const a = attr(open,'href'); if(a) edit(a.getStart(tree),a.end,'href='+JSON.stringify(to));
          edit(placeholder.getStart(tree),placeholder.end,'');
          const target = attr(open,'target');if(target)edit(target.getStart(tree),target.end,'');
        } else { edit(node.getStart(tree),node.end,'<p className="text-sm text-muted-foreground">Oferta prezentată este arhivată. Pentru programele disponibile, consultă <a href="/contact/">secretariatul</a>.</p>'); archived = true; report.placeholders++; return; }
        report.placeholders++;
      } else if (tag === 'a' && /inscriere-cursuri/.test(href) && !href.includes('?course=')) {
        const course = courses.find(c=>c.id === folder);
        if(course){const a=attr(open,'href');const to=(course.kind==='summer'?'/inscriere-cursuri-pentru-copii-si-adolescenti/':'/inscriere-cursuri-pro-erudio/')+'?course='+folder+(course.kind==='summer'?'#vara':'#inscriere');edit(a.getStart(tree),a.end,'href='+JSON.stringify(to));}
      }
      if (tag === 'iframe') {
        edit(open.tagName.getStart(tree),open.tagName.end,'ConsentEmbed');
        if(ts.isJsxElement(node))edit(node.closingElement.tagName.getStart(tree),node.closingElement.tagName.end,'ConsentEmbed');
        hasEmbed = true;report.embeds++;
      }
      if(tag === 'main' && !attr(open,'id')) edit(open.tagName.end,open.tagName.end,' id="continut-principal" tabIndex={-1}');
      if(tag === 'img') {
        let extra='';
        if(!attr(open,'alt')) extra+=' alt=""';
        if(!attr(open,'loading') && !cls.includes('absolute')) {extra+=' loading="lazy"';report.lazy++;}
        if(extra)edit(open.tagName.end,open.tagName.end,extra);
      }
      if(tag === 'table' && ts.isJsxElement(node) && node.children.some(c=>ts.isJsxElement(c)&&c.openingElement.tagName.getText(tree)==='tr')){
        edit(open.end,open.end,'<tbody>');edit(node.closingElement.getStart(tree),node.closingElement.getStart(tree),'</tbody>');
      }
    }
    ts.forEachChild(node,visit);
  };
  visit(tree);
  for(const e of edits.sort((a,b)=>b.start-a.start))source=source.slice(0,e.start)+e.text+source.slice(e.end);
  if(hasEmbed)source="import ConsentEmbed from '@/components/ConsentEmbed';\n"+source;
  // Rewrite only static quoted URLs; content and JSX expressions remain intact.
  source=source.replace(/(["'])(https?:\/\/(?:www\.)?proerudio\.ro\/[^"'\s]*|\/[^"'\s]*)\1/g,(match,q,url)=>q+normalized(url)+q);
  for(const [remote,local] of orderedAssets)source=source.split(remote).join(local);
  source=source.replace(/\sdata-lightbox=\{?"[^"]*"\}?/g,'');
  source=source.replace(/nu vom lasă/g,'nu vom lăsa').replace(/activițăți/g,'activități').replace(/trașă/g,'tranșă');
  if(folder==='curs-de-limba-engleza-head-for-ketpet')source=source.replace(/12\s*[-–]\s*18/g,'12–14');
  if(archived && source.includes('<article'))source=source.replace(/(<article[^>]*>)/,'$1\n<aside role="note" className="mb-6 rounded-xl border p-4">Arhivă: informațiile de mai jos descriu o ofertă anterioară și nu confirmă disponibilitatea actuală.</aside>');
  if(source!==fs.readFileSync(file,'utf8')){fs.writeFileSync(file,source);report.files++;}
}
fs.writeFileSync('docs/page-remediation-evidence.json',JSON.stringify(report,null,2));
console.log(report);

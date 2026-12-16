const fs=require('node:fs'),ts=require('typescript');
const dir=__dirname,read=f=>JSON.parse(fs.readFileSync(dir+'/'+f,'utf8').replace(/^\uFEFF/,''));
const packs=['root','frontend','backend','ui','performance'].flatMap(n=>read(n+'-active.json'));
const reviews=['root-findings.json','root-additional.json','frontend-review.json','backend-review.json','ui-review.json','performance-review.json'].flatMap(read);
function text(n){if(ts.isJsxText(n))return /^\s*$/.test(n.text)?'':n.text;if(ts.isJsxExpression(n)&&n.expression&&ts.isStringLiteral(n.expression))return n.expression.text;if(ts.isJsxElement(n))return n.children.map(text).join('');return '';}
const pending=[];
for(const p of packs){let file='src/pages/'+p.folder+'/index.tsx';let source=fs.readFileSync(file,'utf8');const reexport=source.match(/export\s*\{\s*default\s*\}\s*from\s*['"]\.\.\/([^'"]+)/);if(reexport){file='src/pages/'+reexport[1]+'/index.tsx';source=fs.readFileSync(file,'utf8');}
 const sf=ts.createSourceFile(file,source,99,true,4),blocks=[];function visit(n){if(ts.isJsxElement(n)&&/^(p|li|h[1-6]|ContentHeading|span|strong|em|a)$/.test(n.openingElement.tagName.getText(sf)))blocks.push(text(n).replace(/\s+/g,' ').trim());ts.forEachChild(n,visit);}visit(sf);
 const review=reviews.find(r=>r.path===p.path);const issues=[...(review?.issues||review?.edits||[]),...(review?.pairs||[]).map(([before,after])=>({before,after,certainty:'confirmed'}))];
 for(const issue of issues){if(!['confirmed','certain','certain-rendered'].includes(issue.certainty)||String(issue.target).startsWith('metadata')||!issue.before||issue.after?.includes(issue.before))continue;const needle=issue.before.replace(/\s+/g,' ').trim();if(blocks.some(b=>b.includes(needle)))pending.push({path:p.path,file,before:issue.before,after:issue.after});}
}
fs.writeFileSync(dir+'/confirmed-residuals.json',JSON.stringify(pending,null,2));console.log({pending:pending.length});

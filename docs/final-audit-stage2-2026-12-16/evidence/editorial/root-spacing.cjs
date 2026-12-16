const fs=require('node:fs'),ts=require('typescript');
const pages=JSON.parse(fs.readFileSync(__dirname+'/root-active.json','utf8')),report=[];
function value(n){if(ts.isJsxText(n))return /^\s*$/.test(n.text)?'':n.text;if(ts.isJsxExpression(n)&&n.expression&&ts.isStringLiteral(n.expression))return n.expression.text;if(ts.isJsxElement(n))return n.children.map(value).join('');return '';}
const inline=n=>ts.isJsxElement(n)&&/^(strong|b|em|i|a)$/.test(n.openingElement.tagName.getText());
for(const p of pages){const file='src/pages/'+p.folder+'/index.tsx';let source=fs.readFileSync(file,'utf8');const sf=ts.createSourceFile(file,source,99,true,4),edits=[],actions=[];
 function visit(n){if(ts.isJsxElement(n)||ts.isJsxFragment(n)){
  const children=n.children.filter(c=>!(ts.isJsxText(c)&&/^\s*$/.test(c.text)));
  for(let i=1;i<children.length;i++){const a=children[i-1],b=children[i],av=value(a),bv=value(b);
   if((inline(a)||inline(b))&&/[\p{L}\p{N}]$/u.test(av)&&/^[\p{L}\p{N}]/u.test(bv)){
    edits.push({start:b.getStart(sf),end:b.getStart(sf),text:'{" "}'});actions.push({left:av.slice(-65),right:bv.slice(0,65)});
   }
  }
 }ts.forEachChild(n,visit);}visit(sf);
 for(const e of edits.sort((a,b)=>b.start-a.start))source=source.slice(0,e.start)+e.text+source.slice(e.end);
 if(edits.length)fs.writeFileSync(file,source);report.push({file,actions});
}
fs.writeFileSync(__dirname+'/root-spacing-applied.json',JSON.stringify(report,null,2));console.log({files:report.filter(p=>p.actions.length).length,spaces:report.reduce((s,p)=>s+p.actions.length,0)});

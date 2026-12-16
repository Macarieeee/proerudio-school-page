const fs=require('node:fs'),ts=require('typescript');
const review=JSON.parse(fs.readFileSync(__dirname+'/archive-review.json','utf8')),results=[];
for(const p of review.entries){
 const file=p.module;let source=fs.readFileSync(file,'utf8');const sf=ts.createSourceFile(file,source,99,true,4),edits=[],applied=[];
 const issues=(p.confirmedCorrections||[]).sort((a,b)=>b.before.length-a.before.length);
 function visit(n){if(ts.isJsxText(n)||ts.isStringLiteral(n)&&ts.isJsxExpression(n.parent)){
  const isText=ts.isJsxText(n);let value=isText?n.getText(sf):n.text,old=value;
  for(const i of issues)if(value.includes(i.before)){value=value.split(i.before).join(i.after);applied.push(i);}
  if(old!==value)edits.push({start:n.getStart(sf),end:n.end,text:isText?value:JSON.stringify(value)});
 }ts.forEachChild(n,visit);}visit(sf);
 for(const e of edits.sort((a,b)=>b.start-a.start))source=source.slice(0,e.start)+e.text+source.slice(e.end);
 if(ts.createSourceFile(file,source,99,true,4).parseDiagnostics.length)throw Error(file);
 if(edits.length)fs.writeFileSync(file,source);
 results.push({file,applied:[...new Set(applied)],unmatched:issues.filter(i=>!applied.includes(i)),flags:p.factualOrSourceFlags});
}
fs.writeFileSync(__dirname+'/archive-applied.json',JSON.stringify(results,null,2));
console.log({modules:results.length,changed:results.filter(x=>x.applied.length).length,applied:results.reduce((n,x)=>n+x.applied.length,0),unmatched:results.reduce((n,x)=>n+x.unmatched.length,0)});

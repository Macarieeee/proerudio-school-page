const fs=require('node:fs'),path=require('node:path'),ts=require('typescript');
const dir=__dirname,read=n=>JSON.parse(fs.readFileSync(path.join(dir,n),'utf8').replace(/^\uFEFF/,''));
const ledger=read('root-applied.json'),out=[];
const normalize=s=>s.replace(/\s+/g,' ').trim();
function plain(node){
 if(ts.isJsxText(node))return /^\s*$/.test(node.text)?'':node.text;
 if(ts.isJsxExpression(node)&&node.expression&&ts.isStringLiteral(node.expression))return node.expression.text;
 if(ts.isJsxElement(node)&&/^(p|span|strong|b|em|i|h[2-6])$/.test(node.openingElement.tagName.getText())){const children=node.children.map(plain);return children.some(v=>v===null)?null:children.join('');}
 return null;
}
for(const p of ledger){
 let source=fs.readFileSync(p.file,'utf8'),sf=ts.createSourceFile(p.file,source,99,true,4),edits=[],actions=[];
 function visit(n){
  if(ts.isJsxElement(n)){
   const tag=n.openingElement.tagName.getText(sf),value=plain(n);
   if(/^(p|h[2-6])$/.test(tag)&&value!==null){
    let updated=normalize(value);
    for(const i of p.unmatched||[]){const before=normalize(i.before);if(before&&updated.includes(before)){updated=updated.split(before).join(i.after);actions.push({before:i.before,after:i.after,kind:'inline-boundary'});}}
    if(updated!==normalize(value)){edits.push({start:n.openingElement.end,end:n.closingElement.getStart(sf),text:'{'+JSON.stringify(updated)+'}'});return;}
   }
   if(/^h[2-6]$/.test(tag)&&value!==null&&!normalize(value)){edits.push({start:n.getStart(sf),end:n.end,text:''});actions.push({kind:'empty-heading'});return;}
  }
  if(ts.isJsxAttribute(n)&&(/^data-wpcf7/.test(n.name.getText(sf))||n.name.getText(sf)==='id'&&n.getText(sf).includes('wpcf7'))){edits.push({start:n.getStart(sf),end:n.end,text:''});actions.push({kind:'obsolete-form-attribute'});return;}
  if(ts.isStringLiteral(n)&&ts.isJsxExpression(n.parent)&&n.text==='Pentru a completa formularul, accesează pagina originală.'){
   edits.push({start:n.getStart(sf),end:n.end,text:JSON.stringify('Pentru informații despre înscriere, contactează secretariatul Pro Erudio.')});actions.push({kind:'obsolete-form-message'});
  }
  ts.forEachChild(n,visit);
 }
 visit(sf);
 for(const e of edits.sort((a,b)=>b.start-a.start))source=source.slice(0,e.start)+e.text+source.slice(e.end);
 if(ts.createSourceFile(p.file,source,99,true,4).parseDiagnostics.length)throw Error(p.file);
 if(edits.length)fs.writeFileSync(p.file,source);
 out.push({file:p.file,actions});
}
fs.writeFileSync(path.join(dir,'root-structural-applied.json'),JSON.stringify(out,null,2));
console.log({files:out.filter(x=>x.actions.length).length,actions:out.reduce((s,x)=>s+x.actions.length,0)});

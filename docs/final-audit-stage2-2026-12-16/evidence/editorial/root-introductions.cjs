const fs=require('node:fs'),ts=require('typescript');
const pages=JSON.parse(fs.readFileSync(__dirname+'/root-active.json','utf8')),report=[];
const norm=s=>s.replace(/\s+/g,' ').trim();
function text(n){if(ts.isJsxText(n))return /^\s*$/.test(n.text)?'':n.text;if(ts.isJsxExpression(n)&&n.expression&&ts.isStringLiteral(n.expression))return n.expression.text; if(ts.isJsxElement(n))return n.children.map(text).join('');return '';}
for(const p of pages){const file='src/pages/'+p.folder+'/index.tsx';let source=fs.readFileSync(file,'utf8');const sf=ts.createSourceFile(file,source,99,true,4),intros=[],paras=[],edits=[],actions=[];
 function visit(n){if(ts.isJsxElement(n)){const tag=n.openingElement.tagName.getText(sf);if(tag==='ArticleIntroduction')intros.push(n);if(tag==='p')paras.push(n);}ts.forEachChild(n,visit);}visit(sf);
 for(const intro of intros){const lead=norm(text(intro)),next=paras.find(p=>p.pos>=intro.end),body=next&&norm(text(next));if(!body||lead.length<20)continue;
  const prefix=lead.replace(/(?:…|\.{3}|\[.*\])$/,'').trim();
  if(body.startsWith(prefix)&&!intro.getText(sf).includes('<a ')){
   edits.push({start:intro.openingElement.end,end:intro.closingElement.getStart(sf),text:next.getText(sf)},{start:next.getStart(sf),end:next.end,text:''});actions.push({kind:'duplicate-prefix',before:lead,after:body});
  }
 }
 for(const e of edits.sort((a,b)=>b.start-a.start))source=source.slice(0,e.start)+e.text+source.slice(e.end);
 if(edits.length)fs.writeFileSync(file,source);report.push({file,actions});
}
fs.writeFileSync(__dirname+'/root-introductions-applied.json',JSON.stringify(report,null,2));console.log({fixed:report.filter(p=>p.actions.length).length});

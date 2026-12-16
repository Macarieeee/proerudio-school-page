const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const dir = __dirname;
const read = name => JSON.parse(fs.readFileSync(path.join(dir,name),'utf8').replace(/^\uFEFF/,''));
const packs = [...read('root-active.json'), ...read('performance-active.json')];
const reviews = [...read('root-findings.json'), ...read('root-additional.json'), ...read('performance-review.json')];
const ledger=[];
for(const page of packs){
 const file=path.join('src/pages',page.folder,'index.tsx');
 if(!fs.existsSync(file)){ledger.push({path:page.path,file,status:'missing-source'});continue;}
 const review=reviews.find(r=>r.path===page.path);
 const issues=[...(review?.issues||[]), ...(review?.pairs||[]).map(([before,after])=>({before,after,certainty:'confirmed'}))].filter(i=>i.certainty==='confirmed'&&!String(i.target).startsWith('metadata')).sort((a,b)=>b.before.length-a.before.length);
 let source=fs.readFileSync(file,'utf8');
 const sf=ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
 const edits=[]; const counts=new Map();
 function visit(node){
  const isText=ts.isJsxText(node);
  const isString=ts.isStringLiteral(node) && (ts.isJsxExpression(node.parent) || ts.isJsxAttribute(node.parent) && /^(title|alt|placeholder|aria-label)$/.test(node.parent.name.text));
  if(isText||isString){
   let value=isText?node.getText(sf):node.text; const before=value;
   for(const issue of issues) if(issue.before&&value.includes(issue.before)){
    counts.set(issue,(counts.get(issue)||0)+value.split(issue.before).length-1);
    value=value.split(issue.before).join(issue.after);
   }
   if(value!==before) edits.push({start:node.getStart(sf),end:node.end,text:isText?value:JSON.stringify(value)});
  }
  ts.forEachChild(node,visit);
 }
 visit(sf);
 for(const e of edits.sort((a,b)=>b.start-a.start)) source=source.slice(0,e.start)+e.text+source.slice(e.end);
 const parsed=ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
 if(parsed.parseDiagnostics.length)throw Error('Invalid TSX '+file);
 if(edits.length)fs.writeFileSync(file,source);
 ledger.push({path:page.path,file,changedNodes:edits.length,applied:issues.filter(i=>counts.has(i)).map(i=>({...i,occurrences:counts.get(i)})),unmatched:issues.filter(i=>!counts.has(i)),confirmationNeeded:review?.confirmationNeeded||[]});
}
fs.writeFileSync(path.join(dir,'root-applied.json'),JSON.stringify(ledger,null,2)+'\n');
console.log(JSON.stringify({pages:ledger.length,changed:ledger.filter(p=>p.changedNodes).length,applied:ledger.reduce((n,p)=>n+(p.applied?.length||0),0),unmatched:ledger.reduce((n,p)=>n+(p.unmatched?.length||0),0)}));

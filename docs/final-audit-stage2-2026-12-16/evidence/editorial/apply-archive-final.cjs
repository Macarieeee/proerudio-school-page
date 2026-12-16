const fs=require('node:fs'),path=require('node:path'),ts=require('typescript'),crypto=require('node:crypto');
const dir=__dirname,groups=['frontend','backend','ui','qa'];
const reports=groups.flatMap(g=>JSON.parse(fs.readFileSync(path.join(dir,'archive-final-'+g+'-review.json'),'utf8').replace(/^\uFEFF/,'')));
const allowed=new Set(JSON.parse(fs.readFileSync(path.join(dir,'root-archive.json'),'utf8')).map(x=>x.file));
const apply=process.argv.includes('--apply'),log=[];const planned=[];
for(const r of reports){
 if(!allowed.has(r.file))throw Error('Out of scope '+r.file);
 const source=fs.readFileSync(r.file,'utf8'),sf=ts.createSourceFile(r.file,source,99,true,4),nodes=[];
 const editorialAttribute=n=>ts.isJsxAttribute(n)&&['alt','title','aria-label'].includes(n.name.getText(sf));
 function visit(n){if(ts.isJsxText(n)&&n.text.trim())nodes.push({start:n.getStart(sf),end:n.end,text:n.getText(sf),literal:false});else if(ts.isStringLiteral(n)&&(editorialAttribute(n.parent)||(ts.isJsxExpression(n.parent)&&(!ts.isJsxAttribute(n.parent.parent)||editorialAttribute(n.parent.parent)))))nodes.push({start:n.getStart(sf),end:n.end,text:n.text,literal:true});ts.forEachChild(n,visit);}visit(sf);
 const edits=r.edits||[],counts=edits.map(()=>0);
 for(const n of nodes){let value=n.text;for(let i=0;i<edits.length;i++){const e=edits[i];if(!e.before||e.before===e.after)continue;if(e.match==='literal'){if(value===e.before){value=e.after;counts[i]++;}continue;}const count=value.split(e.before).length-1;if(count){value=value.split(e.before).join(e.after);counts[i]+=count;}}n.after=value;}
 const unmatched=edits.filter((e,i)=>!counts[i]&&e.before!==e.after);
 if(unmatched.length){log.push({file:r.file,unmatched});continue;}
 let output=source;for(const n of nodes.filter(n=>n.text!==n.after).sort((a,b)=>b.start-a.start))output=output.slice(0,n.start)+(n.literal?JSON.stringify(n.after):n.after)+output.slice(n.end);
 const parsed=ts.createSourceFile(r.file,output,99,true,4);if(parsed.parseDiagnostics.length)throw Error('Parse failure '+r.file);
 const digits=s=>(s.match(/\d+/g)||[]).join('|');
 const numericEdits=edits.filter(e=>digits(e.before)!==digits(e.after));
 if(numericEdits.some(e=>!/card/i.test(e.reason)||((e.after.match(/\d+/g)||[]).some(n=>!(e.before.match(/\d+/g)||[]).includes(n)))))throw Error('Unapproved numeric text change '+r.file);
 if(digits(source)!==digits(output)&&!numericEdits.length)throw Error('Unexpected numeric change '+r.file);
 const attrs=s=>[...s.matchAll(/\b(?:href|src)=(?:"[^"]*"|'[^']*'|\{[^}]*\})/g)].map(x=>x[0]).join('\n');if(attrs(source)!==attrs(output))throw Error('Link/media attributes changed '+r.file);
 planned.push({file:r.file,output});log.push({file:r.file,edits:edits.length,replacements:counts.reduce((s,n)=>s+n,0),changed:source!==output,numericCardSummaries:numericEdits,bodyNumericSequencePreserved:digits(source)===digits(output),beforeSha256:crypto.createHash('sha256').update(source).digest('hex'),afterSha256:crypto.createHash('sha256').update(output).digest('hex'),unmatched:[]});
}
if(new Set(reports.map(r=>r.file)).size!==41||reports.length!==41)throw Error('Expected41 distinct reviewed modules');
const missing=log.filter(r=>r.unmatched.length);const result={mode:apply?'apply':'dry-run',reviewed:reports.length,changed:log.filter(r=>r.changed).length,edits:log.reduce((s,r)=>s+(r.edits||0),0),replacements:log.reduce((s,r)=>s+(r.replacements||0),0),unmatched:missing,status:missing.length?'FAIL':'PASS',files:log};
fs.writeFileSync(path.join(dir,apply?'archive-final-applied.json':'archive-final-dry-run.json'),JSON.stringify(result,null,2)+'\n');
if(missing.length){console.log(JSON.stringify({unmatched:missing},null,2));process.exitCode=1;}else{if(apply)for(const r of planned)fs.writeFileSync(r.file,r.output);console.log({reviewed:result.reviewed,changed:result.changed,edits:result.edits,replacements:result.replacements,status:result.status});}

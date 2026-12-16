const fs=require('node:fs'),ts=require('typescript');
const review=JSON.parse(fs.readFileSync(__dirname+'/remaining-ro.json','utf8')),report=[];
for(const p of review.pages){let source=fs.readFileSync(p.file,'utf8'),sf=ts.createSourceFile(p.file,source,99,true,4),edits=[],found=new Set();
 function visit(n){if(ts.isStringLiteral(n)&&ts.isJsxExpression(n.parent)){const correction=p.edits.find(e=>e.before===n.text);if(correction){edits.push({start:n.getStart(sf),end:n.end,text:JSON.stringify(correction.after.replaceAll('Pre-A1','Pre A1'))});found.add(correction);}}ts.forEachChild(n,visit);}visit(sf);
 for(const e of edits.sort((a,b)=>b.start-a.start))source=source.slice(0,e.start)+e.text+source.slice(e.end);
 if(ts.createSourceFile(p.file,source,99,true,4).parseDiagnostics.length)throw Error(p.file);
 fs.writeFileSync(p.file,source);report.push({file:p.file,applied:found.size,unmatched:p.edits.filter(e=>!found.has(e))});
}fs.writeFileSync(__dirname+'/remaining-ro-applied.json',JSON.stringify(report,null,2));console.log(report);

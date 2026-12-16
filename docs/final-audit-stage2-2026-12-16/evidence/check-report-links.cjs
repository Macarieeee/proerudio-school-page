const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),missing=[],checked=[];
for(const name of fs.readdirSync(root).filter(n=>n.endsWith('.md'))){
 const text=fs.readFileSync(path.join(root,name),'utf8');
 for(const match of text.matchAll(/\[[^\]\n]*\]\(([^)\n]+)\)/g)){
  let target=match[1].replace(/^<|>$/g,'');if(/^(https?:|mailto:|#)/i.test(target))continue;
  target=decodeURIComponent(target.split('#')[0]);if(!target)continue;
  if(/^\/C:\//i.test(target))target=target.slice(1);
  const resolved=path.resolve(root,target);checked.push({source:name,target});if(!fs.existsSync(resolved))missing.push({source:name,target,resolved});
 }
}
const result={documents:fs.readdirSync(root).filter(n=>n.endsWith('.md')).length,checked:checked.length,missing,status:missing.length?'FAIL':'PASS'};
fs.writeFileSync(path.join(__dirname,'report-links.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));if(missing.length)process.exitCode=1;

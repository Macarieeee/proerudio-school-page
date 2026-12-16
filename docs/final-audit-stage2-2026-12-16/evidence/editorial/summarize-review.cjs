const fs=require('node:fs'),path=require('node:path');
const dir=__dirname,read=n=>JSON.parse(fs.readFileSync(path.join(dir,n),'utf8').replace(/^\uFEFF/,''));
const inventory=read('inventory.json');
const groups=['root','frontend','backend','ui','performance'];
const packs=groups.flatMap(g=>read(g+'-active.json'));
const reviews=[...read('root-findings.json'),...read('root-additional.json'),...groups.filter(g=>g!=='root').flatMap(g=>read(g+'-review.json'))];
const archives=read('archive-review.json');
const byPath=new Map();for(const r of reviews){if(byPath.has(r.path))throw Error('Duplicate review '+r.path);byPath.set(r.path,r);}
const missing=packs.filter(p=>!byPath.has(p.path));if(missing.length)throw Error('Missing reviews '+missing.map(p=>p.path));
const confirmations=[];for(const p of packs){const r=byPath.get(p.path);const flags=[...(r.confirmationNeeded||r.flags||[]),...(r.issues||r.edits||[]).filter(i=>i.certainty==='requires-confirmation').map(i=>({before:i.before,question:i.after,reason:i.reason}))];if(flags.length)confirmations.push({path:p.path,title:p.title,flags});}
const archiveFlags=archives.entries.filter(e=>e.factualOrSourceFlags?.length).map(e=>({file:e.module,flags:e.factualOrSourceFlags}));
const summary={activeReviewed:packs.length,archiveReviewed:archives.modules,archiveWithText:40,archiveAliases:1,archiveBlocks:archives.blocks,archiveDistinctBlocks:archives.uniqueBlocks,activeBodyBlocks:packs.reduce((s,p)=>s+p.blocks.length,0),assignments:inventory.assignments,missingReviews:missing,confirmedProposals:reviews.reduce((s,r)=>s+(r.pairs?.length||0)+(r.issues||r.edits||[]).filter(i=>['confirmed','certain','certain-rendered'].includes(i.certainty)).length,0),activeWithConfirmation:confirmations.length,archiveWithConfirmation:archiveFlags.length};
fs.writeFileSync(path.join(dir,'review-summary.json'),JSON.stringify(summary,null,2)+'\n');fs.writeFileSync(path.join(dir,'editorial-confirmations.json'),JSON.stringify({active:confirmations,archive:archiveFlags},null,2)+'\n');
const lines=['# Informații care necesită confirmare','', 'Acest inventar păstrează observațiile din lectura integrală. Datele comerciale, istorice și calificările nu au fost actualizate prin presupunere. Head for Key/Preliminary rămâne 12–14 ani, conform aprobării existente. Emailul și trackingul de producție rămân amânate conform deciziei utilizatorului.','', '## Pagini active',''];
for(const p of confirmations){lines.push('### '+p.path,'');for(const f of p.flags)lines.push('- '+(typeof f==='string'?f:[f.before,f.question,f.reason].filter(Boolean).join(' — ')));lines.push('');}
lines.push('## Arhive nepublicate','');for(const p of archiveFlags){lines.push('### '+p.file,'');for(const f of p.flags)lines.push('- '+(typeof f==='string'?f:JSON.stringify(f)));lines.push('');}
fs.writeFileSync(path.join(dir,'../../CLIENT_CONFIRMATIONS.md'),lines.join('\n')+'\n');console.log({...summary,assignments:undefined});

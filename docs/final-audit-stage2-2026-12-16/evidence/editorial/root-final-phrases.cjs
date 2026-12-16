const fs=require('node:fs');
const changes={
 'puppet-theatre-copii-4-6-ani':[['"\\nncă de la','"ncă de la'],['secvențedin','secvențe din'],['citeste mai multe','citește mai multe'],['Număr participanți:','Număr de participanți:']],
 'storytime-copii-8-11-ani':[['"\\\\nAlice','"Alice']],
 'ioana-marin':[['Learning Day –"','Learning Day – "']],
 'calatorie-in-pasi-de-dans':[['60 minute','60 de minute']],
 'cursuri-de-limba-spaniola-pentru-copii':[['ca primă sau a doua limba','ca primă sau a doua limbă']],
 'structura-anului-scolar-2024-2025':[['{" "}{"etrecerea','{"etrecerea'],['{"si"}','{"și"}']],
};
const report=[];
for(const [folder,pairs] of Object.entries(changes)){const file='src/pages/'+folder+'/index.tsx';let source=fs.readFileSync(file,'utf8');const applied=[];for(const [a,b]of pairs)if(source.includes(a)){source=source.split(a).join(b);applied.push([a,b]);}fs.writeFileSync(file,source);report.push({file,applied});}
fs.writeFileSync(__dirname+'/root-final-phrases-applied.json',JSON.stringify(report,null,2));

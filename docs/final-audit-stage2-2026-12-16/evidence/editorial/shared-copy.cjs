const fs=require('node:fs'),path=require('node:path'),ts=require('typescript');
const seo=JSON.parse(fs.readFileSync('src/data/editorial-seo.json','utf8')),aliases=JSON.parse(fs.readFileSync('src/data/route-aliases.json','utf8'));
const files=fs.readdirSync('src/pages',{withFileTypes:true}).filter(x=>x.isDirectory()).map(x=>`src/pages/${x.name}/index.tsx`).filter(fs.existsSync),report=[];
const attr=(n,key)=>{const a=n.attributes.properties.find(p=>ts.isJsxAttribute(p)&&p.name.getText()===key);if(!a?.initializer)return '';const v=ts.isJsxExpression(a.initializer)?a.initializer.expression:a.initializer;return v&&ts.isStringLiteral(v)?v.text:'';};
for(const file of files){let source=fs.readFileSync(file,'utf8'),sf=ts.createSourceFile(file,source,99,true,4),edits=[],actions=[];
 function visit(n,inLink=false){
  if(ts.isJsxElement(n)){
   const opening=n.openingElement,tag=opening.tagName.getText(sf);
   if(tag==='a'&&attr(opening,'className').split(' ').includes('related-content-card')){
    const href=attr(opening,'href'),route=aliases[href]||href,copy=seo[route];
    if(copy){const paragraphs=[];function find(x){if(ts.isJsxElement(x)&&x.openingElement.tagName.getText(sf)==='p')paragraphs.push(x);ts.forEachChild(x,find);}find(n);
     for(const p of paragraphs){if(p.getText(sf).includes('<a ')||p.getText(sf).includes('<img'))continue;const text='{'+JSON.stringify(copy.description)+'}';if(source.slice(p.openingElement.end,p.closingElement.getStart(sf)).trim()!==text){edits.push({start:p.openingElement.end,end:p.closingElement.getStart(sf),text});actions.push({kind:'card-description',href,after:copy.description});}}
    }
    // Titles and badge labels still receive safe nomenclature cleanup below.
   }
   inLink=inLink||tag==='a';
  }
  const isText=ts.isJsxText(n),isString=ts.isStringLiteral(n)&&ts.isJsxExpression(n.parent);
  if((isText||isString)&&!edits.some(e=>n.getStart(sf)>=e.start&&n.end<=e.end)){
   const old=isText?n.getText(sf):n.text;let value=old.normalize('NFC').replaceAll('Linkedin','LinkedIn').replaceAll('Share this...','Distribuie').replaceAll('citeste mai multe','citește mai multe').replaceAll('Pre-A1','Pre A1');
   if(!inLink&&/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(value)){
    const parts=value.split(/([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/ig);const text=parts.map((v,i)=>i%2?`<a href={${JSON.stringify('mailto:'+v.toLowerCase())}}>{${JSON.stringify(v)}}</a>`:`{${JSON.stringify(v)}}`).join('');
    const replaceNode=isString?n.parent:n;edits.push({start:replaceNode.getStart(sf),end:replaceNode.end,text});actions.push({kind:'email-link'});
   }else if(value!==old){edits.push({start:n.getStart(sf),end:n.end,text:isText?value:JSON.stringify(value)});actions.push({kind:'nomenclature',before:old,after:value});}
  }
  ts.forEachChild(n,c=>visit(c,inLink));
 }
 visit(sf);
 for(const e of edits.sort((a,b)=>b.start-a.start))source=source.slice(0,e.start)+e.text+source.slice(e.end);
 if(ts.createSourceFile(file,source,99,true,4).parseDiagnostics.length)throw Error('Invalid TSX '+file);
 if(edits.length)fs.writeFileSync(file,source);report.push({file,actions});
}
fs.writeFileSync(__dirname+'/shared-copy-applied.json',JSON.stringify(report,null,2));console.log({files:report.filter(x=>x.actions.length).length,changes:report.reduce((s,p)=>s+p.actions.length,0)});

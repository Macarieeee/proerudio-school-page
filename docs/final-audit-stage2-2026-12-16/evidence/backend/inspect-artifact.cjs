const {readFileSync,readdirSync,existsSync}=require('node:fs');
const {join,relative,extname}=require('node:path');
const {createHash}=require('node:crypto');
const root='dist';
const hash=path=>createHash('sha256').update(readFileSync(path)).digest('hex');
function files(dir) {
  return readdirSync(dir,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()
    ? files(join(dir,entry.name)) : [relative(root,join(dir,entry.name)).replaceAll('\\','/')]);
}
const publicFiles=files(root);
const privateCandidates=publicFiles.filter(path=>/(?:^|\/)(?:\.env(?:\..*)?|service\.php|worker\.php|[^/]*\.sqlite(?:-wal|-shm|-journal)?|[^/]*\.log|[^/]*\.bak)$/i.test(path));
const publicPhp=publicFiles.filter(path=>extname(path)==='.php');
const must=['index.html','404.html','410.html','.htaccess','robots.txt','sitemap.xml','api/registration.php'];
const required=Object.fromEntries(must.map(name=>[name,existsSync(join(root,name))]));
const adapterSame=hash('public/api/registration.php')===hash('dist/api/registration.php');
const catalog=JSON.parse(readFileSync('backend/registration/course-catalog.json','utf8'));
const ids=new Set(catalog.map(course=>course.id));
const result={required,privateCandidates,publicPhp,adapterSame,catalogSize:catalog.length,uniqueIds:ids.size,
  adapterSha256:hash('dist/api/registration.php'),serviceSha256:hash('backend/registration/service.php'),
  workerSha256:hash('backend/registration/worker.php'),catalogSha256:hash('backend/registration/course-catalog.json')};
const ok=Object.values(required).every(Boolean)&&!privateCandidates.length&&publicPhp.length===1&&publicPhp[0]==='api/registration.php'&&adapterSame&&ids.size===catalog.length;
console.log(JSON.stringify({result:ok?'PASS':'FAIL',...result},null,2));
process.exitCode=ok?0:1;

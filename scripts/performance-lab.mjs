import { createServer } from 'node:http';
import { readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { gzipSync } from 'node:zlib';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

// Keep the measurement toolchain outside the site's runtime dependency tree.
const toolRequire = process.env.LIGHTHOUSE_TOOLS_DIR
  ? createRequire(resolve(process.env.LIGHTHOUSE_TOOLS_DIR, 'package.json'))
  : createRequire(import.meta.url);
const { default: lighthouse } = await import(pathToFileURL(toolRequire.resolve('lighthouse')).href);
const { launch } = await import(pathToFileURL(toolRequire.resolve('chrome-launcher')).href);

const [directory = 'dist', output = 'performance.json', ...selected] = process.argv.slice(2);
const root = resolve(directory);
const pages = JSON.parse(await readFile('src/data/pages.json', 'utf8'));
const urls = selected.length ? selected : [
  '/', '/contact/', '/inscriere-cursuri-pro-erudio/', '/inscriere-cursuri-pentru-copii-si-adolescenti/',
  pages.find(p => p.folder === 'curs-de-limba-engleza-join-us-in-englishland').path,
  '/cambridge-mock-tests/', '/file-de-poveste/', '/examen-cambridge-english-de-ce-sa-il-sustii/',
];
const types = {'.html':'text/html;charset=utf-8','.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.avif':'image/avif','.jpg':'image/jpeg','.webp':'image/webp','.jpeg':'image/jpeg','.png':'image/png','.woff2':'font/woff2'};
const gzipText = process.env.PERFORMANCE_LAB_GZIP === '1';
const server = createServer(async (req,res) => {
  try {
    let path=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
    if (path!==root && !path.startsWith(root+sep)) throw Error('invalid path');
    if ((await stat(path)).isDirectory()) path=resolve(path,'index.html');
    if (gzipText && /\.(?:html|css|js|json|svg)$/.test(path) && /\bgzip\b/.test(req.headers['accept-encoding'] ?? '')) {
      const body=gzipSync(await readFile(path));
      res.writeHead(200,{'Content-Type':types[extname(path)] ?? 'application/octet-stream','Content-Encoding':'gzip','Vary':'Accept-Encoding','Content-Length':body.length});
      res.end(body);
      return;
    }
    const info=await stat(path);
    res.writeHead(200,{'Content-Type':types[extname(path)] ?? 'application/octet-stream','Content-Length':info.size});
    createReadStream(path).pipe(res);
  } catch {res.writeHead(404);res.end();}
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const port=server.address().port;
const records={source:directory, conditions:`Static localhost HTTP, ${gzipText ? 'gzip for text resources' : 'no compression'}, Lighthouse mobile defaults (simulated), fresh Chrome profile per URL, one run per page. Synthetic measurements, field INP unavailable.`, routes:{},assets:{}};
for (const name of await readdir(resolve(root,'assets'))) {
  const size=(await stat(resolve(root,'assets',name))).size;
  const type=extname(name);
  if (!records.assets[type]) records.assets[type]={count:0,bytes:0};
  records.assets[type].count++; records.assets[type].bytes+=size;
}
const html=await readFile(resolve(root,'index.html'),'utf8');
const entry=html.match(/<script[^>]+src="([^"]+\.js)"/)?.[1];
if(entry) {
  const code=await readFile(resolve(root,'.'+entry));
  records.entry={path:entry,bytes:code.length,gzip:gzipSync(code).length};
}
try {
  for (const route of urls) {
    let browser;
    try {
      browser=await launch({chromePath:process.env.CHROME_PATH,chromeFlags:['--headless=new','--disable-gpu','--disable-extensions','--no-first-run']});
      const {lhr}=await lighthouse('http://127.0.0.1:'+port+route,{port:browser.port,logLevel:'error',onlyCategories:['performance','seo','accessibility','best-practices'],maxWaitForLoad:18000});
      const a=lhr.audits;
      if (process.env.PERFORMANCE_TRACE_DIR) {
        const trace = Object.fromEntries(Object.entries(a).filter(([id]) => /largest-contentful-paint-element|lcp-|render-blocking|network-requests|critical-request-chains|unused-css-rules|unused-javascript|font-display|uses-text-compression/.test(id)));
        const name = route.replace(/^\/+|\/+$/g, '').replaceAll('/', '_') || 'homepage';
        await writeFile(resolve(process.env.PERFORMANCE_TRACE_DIR, name+'.json'), JSON.stringify(trace, null, 2));
      }
      records.routes[route]={version:lhr.lighthouseVersion,device:lhr.configSettings.formFactor,scores:Object.fromEntries(Object.entries(lhr.categories).map(([k,v])=>[k,v.score])),metrics:Object.fromEntries(['largest-contentful-paint','cumulative-layout-shift','total-blocking-time','first-contentful-paint','server-response-time'].map(k=>[k,a[k]?.numericValue])), requests:a['network-requests']?.details?.items?.length,bytes:a['total-byte-weight']?.numericValue,errors:lhr.runtimeError?.code,warnings:lhr.runWarnings};
    } catch (e) { records.routes[route]={error:e.message}; }
    finally { if(browser) await Promise.resolve(browser.kill()).catch(()=>{}); }
    console.log(route,JSON.stringify(records.routes[route]));
    await writeFile(output,JSON.stringify(records,null,2)+'\n');
  }
} finally {server.closeAllConnections();server.close();}

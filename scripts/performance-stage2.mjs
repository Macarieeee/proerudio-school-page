import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { access, mkdir, readFile, readdir, rename, stat, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { cpus, freemem, release, totalmem } from 'node:os';
import { extname, join, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { gunzipSync, gzipSync } from 'node:zlib';
import { parseHTML } from 'linkedom';

const [directory, phase, mode = 'measure'] = process.argv.slice(2);
if (!directory || !/^(baseline|final)$/.test(phase) || !['measure', 'inventory'].includes(mode)) {
  throw new Error('Usage: node scripts/performance-stage2.mjs <dist> <baseline|final> [measure|inventory]');
}
const root = resolve(directory);
const output = resolve('docs/final-audit-stage2-2026-12-16/evidence/performance', phase);
await mkdir(output, { recursive: true });

const routes = {
  home: '/',
  contact: '/contact/',
  annual: '/inscriere-cursuri-pro-erudio/',
  summer: '/inscriere-cursuri-pentru-copii-si-adolescenti/',
  englishland: '/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani/curs-de-limba-engleza-join-us-in-englishland/',
  mock: '/cambridge-mock-tests/',
  gallery: '/file-de-poveste/',
  article: '/examen-cambridge-english-de-ce-sa-il-sustii/',
  summerDirectory: '/cursuri-de-vara/',
};
// Principal routes have three cold samples. The supplemental routes exercise
// additional indexable families once on each device. QA checks error responses.
const additional = {
  team: '/echipa-pro-erudio/',
  profile: '/cine-suntem/roxana-popescu/',
  calendar: '/structura-anului-scolar-2026-2027/',
  legal: '/regulament-de-ordine-interioara/',
  event: '/evenimente/atelierul-lui-mos-craciun/',
  album: '/atelierele-lui-mos-craciun-9-si-10-decembrie-2017/',
  editorialDirectory: '/articole-pro-erudio/',
  organization: '/cine-suntem/',
  summerCourse: '/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/arts-and-crafts/',
};
const metrics = ['largest-contentful-paint', 'cumulative-layout-shift', 'total-blocking-time', 'first-contentful-paint', 'server-response-time'];
const categories = ['performance', 'accessibility', 'best-practices', 'seo'];
const mime = { '.js':'application/javascript', '.css':'text/css', '.html':'text/html;charset=utf-8', '.webp':'image/webp', '.avif':'image/avif', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.png':'image/png', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.pdf':'application/pdf', '.json':'application/json' };
const json = value => JSON.stringify(value, null, 2) + '\n';
async function save(name, value) {
  const file = join(output, name);
  const temporary = file + '.' + process.pid + '.tmp';
  await writeFile(temporary, json(value));
  await rename(temporary, file);
}
const digest = value => createHash('sha256').update(value).digest('hex');
function local(url) {
  const path = resolve(root, '.' + decodeURIComponent(url));
  if (path !== root && !path.startsWith(root + sep)) throw Error('Outside build root');
  return path;
}

async function inventory() {
  const files = [];
  for (const name of await readdir(join(root, 'assets'))) {
    const data = await readFile(join(root, 'assets', name));
    const extension = extname(name);
    files.push({ name, extension, bytes: data.length, gzip: ['.js', '.css', '.svg'].includes(extension) ? gzipSync(data).length : null });
  }
  const sitemap = await readFile(join(root, 'sitemap.xml'), 'utf8');
  const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]).pathname);
  const pages = [];
  const sizes = new Map();
  for (const path of paths) {
    const html = await readFile(join(local(path), 'index.html'), 'utf8');
    const { document } = parseHTML(html);
    const images = [...document.querySelectorAll('img')];
    const backgrounds = [...document.querySelectorAll('[style]')].flatMap(element =>
      [...element.getAttribute('style').matchAll(/url\(["']?(\/[^"')]+)["']?\)/g)].map(match => match[1]));
    const allMedia = new Set([...images.map(image => image.getAttribute('src')), ...backgrounds].filter(url => url?.startsWith('/')));
    let declaredImageBytes = 0;
    for (const url of allMedia) {
      if (!sizes.has(url)) sizes.set(url, await stat(local(url)).then(file => file.size, () => 0));
      declaredImageBytes += sizes.get(url);
    }
    const script = document.querySelector('script[src]')?.getAttribute('src');
    const hero = document.querySelector('.friendly-photo-frame img, .page-hero img');
    pages.push({ path, htmlBytes: Buffer.byteLength(html), gzipHtml: gzipSync(html).length, htmlHash: digest(html), entry: script,
      stylesheets: [...document.querySelectorAll('link[rel=stylesheet]')].map(link => link.getAttribute('href')),
      modulePreloads: [...document.querySelectorAll('link[rel=modulepreload]')].map(link => link.getAttribute('href')),
      fontLinks: document.querySelectorAll('link[as=font]').length, images: images.length, eagerImages: images.filter(image => image.getAttribute('loading') !== 'lazy').length,
      responsiveImages: images.filter(image => image.hasAttribute('srcset') || image.hasAttribute('srcSet')).length,
      unsizedImages: images.filter(image => !image.hasAttribute('width') || !image.hasAttribute('height')).length,
      cssBackgrounds: backgrounds.length, declaredImageBytes, hero: hero?.getAttribute('src'), heroPriority: hero?.getAttribute('fetchPriority') || hero?.getAttribute('fetchpriority'),
      externalResources: [...document.querySelectorAll('img[src],script[src],iframe[src],link[rel=stylesheet]')].map(el => el.getAttribute('src') || el.getAttribute('href')).filter(url => /^https?:\/\//i.test(url || '')),
    });
  }
  if ([...Object.values(routes), ...Object.values(additional)].some(path => !paths.includes(path))) throw Error('A representative route is missing from this build.');
  const fingerprint = digest(json(pages.map(page => [page.path, page.htmlHash])));
  try {
    const previous = JSON.parse(await readFile(join(output, 'runs.json'), 'utf8'));
    if (previous.some(run => run.fingerprint !== fingerprint)) throw Error('A different build already has measurements in this output directory.');
  } catch (error) { if (error.code !== 'ENOENT') throw error; }
  const redirects = (await readFile(join(root, '_redirects'), 'utf8')).trim().split(/\r?\n/).map(line => line.split(/\s+/)[0]);
  const apache = await readFile(join(root, '.htaccess'), 'utf8');
  const retired = [...apache.matchAll(/^RewriteRule \^(.+?)\/\?\$ - \[G,L\]$/gm)].map(match => '/' + match[1] + '/');
  const statusDocuments = [];
  for (const [kind, urls] of [['redirect', redirects], ['retired', retired], ['error', ['/404.html', '/410.html']]]) {
    for (const url of urls) {
      const file = url.endsWith('/') ? join(local(url), 'index.html') : local(url);
      const body = await readFile(file, 'utf8');
      const { document } = parseHTML(body);
      statusDocuments.push({ kind, url, bytes:Buffer.byteLength(body), gzip:gzipSync(body).length, images:document.querySelectorAll('img').length, scripts:document.querySelectorAll('script[src]').length });
    }
  }
  await save('non-indexable.json', statusDocuments);
  await save('bundle.json', files.sort((a, b) => b.bytes - a.bytes));
  await save('all-routes.json', { fingerprint, pages, definition: 'Declared media counts unique default src and CSS backgrounds, including hidden/lazy. It is an upper-bound indicator, not actual transfer or srcset selection.' });
  return fingerprint;
}

function cpuSnapshot() {
  return cpus().reduce((sum, cpu) => {
    sum.idle += cpu.times.idle;
    sum.total += Object.values(cpu.times).reduce((a, b) => a + b, 0);
    return sum;
  }, { idle: 0, total: 0 });
}
function summarize(runs) {
  const rows = [];
  function median(values) {
    const ordered = [...values].sort((a, b) => a - b);
    return ordered[Math.floor(ordered.length / 2)];
  }
  for (const [page, route] of Object.entries({ ...routes, ...additional })) {
    for (const device of ['mobile', 'desktop']) {
      const sample = runs.filter(row => row.route === route && row.device === device && row.status === 'PASS');
      const required = page in additional ? 1 : 3;
      if (sample.length !== required) throw Error('Incomplete sample: ' + page + ' ' + device);
      rows.push({ page, route, device, samples:required,
        scores:Object.fromEntries(categories.map(id => [id, 100 * median(sample.map(row => row.scores[id]))])),
        metrics:Object.fromEntries(metrics.map(id => [id, median(sample.map(row => row.metrics[id]))])),
        requests:median(sample.map(row => row.requests)), transfer:median(sample.map(row => row.bytes)),
      });
    }
  }
  const scorecard = {};
  for (const device of ['mobile', 'desktop']) {
    const principal = rows.filter(row => row.device === device && row.samples === 3);
    const pass = {
      performance:principal.filter(row => row.scores.performance >= (device === 'desktop' ? 95 : 90)).length,
      lcp:principal.filter(row => row.metrics['largest-contentful-paint'] <= 2500).length,
      cls:principal.filter(row => row.metrics['cumulative-layout-shift'] <= .1).length,
      tbt:principal.filter(row => row.metrics['total-blocking-time'] <= 200).length,
    };
    scorecard[device] = { routes:principal.length, pass, weightedScore:100 * Object.values(pass).reduce((a, b) => a+b, 0) / (4 * principal.length) };
  }
  return { rows, scorecard, fieldINP:null };
}
async function diagnostics(runs, summary) {
  const result = [];
  for (const row of summary.rows) {
    const candidates = runs.filter(run => run.route === row.route && run.device === row.device);
    candidates.sort((a, b) => Math.abs(100 * a.scores.performance - row.scores.performance) - Math.abs(100 * b.scores.performance - row.scores.performance) || a.repeat - b.repeat);
    const representative = candidates[0];
    const lhr = JSON.parse(gunzipSync(await readFile(join(output, representative.key + '.json.gz'))));
    const audits = lhr.audits;
    const network = audits['network-requests'].details.items;
    const origin = new URL(lhr.requestedUrl).origin;
    const urlLabel = url => url?.startsWith(origin) ? url.slice(origin.length) : url;
    function savings(id) {
      return (audits[id]?.details?.items || []).map(item => ({url:urlLabel(item.url), total:item.totalBytes, wasted:item.wastedBytes, delay:item.wastedMs}));
    }
    const lcpTables = audits['largest-contentful-paint-element']?.details?.items || [];
    result.push({ route:row.route, device:row.device, source:representative.key,
      topTransfers:[...network].sort((a, b) => b.transferSize-a.transferSize).slice(0, 10).map(item => ({url:urlLabel(item.url), bytes:item.transferSize, type:item.resourceType, priority:item.priority})),
      javascript:network.filter(item => item.resourceType === 'Script').map(item => ({url:urlLabel(item.url), bytes:item.transferSize, start:item.rendererStartTime, end:item.networkEndTime})),
      fonts:network.filter(item => item.resourceType === 'Font').map(item => urlLabel(item.url)),
      external:[...new Set(network.filter(item => /^https?:/.test(item.url) && new URL(item.url).origin !== origin).map(item => new URL(item.url).origin))],
      unusedJS:savings('unused-javascript'), unusedCSS:savings('unused-css-rules'), blocking:savings('render-blocking-resources'),
      lcpElement:lcpTables[0]?.items?.[0]?.node?.selector, lcpPhases:lcpTables[1]?.items,
      mainThread:audits['mainthread-work-breakdown']?.details?.items?.map(item => ({label:item.group, milliseconds:item.duration})),
    });
  }
  return result;
}
const fingerprint = await inventory();
if (mode === 'inventory') process.exit(0);
const toolRequire = process.env.LIGHTHOUSE_TOOLS_DIR ? createRequire(resolve(process.env.LIGHTHOUSE_TOOLS_DIR, 'package.json')) : createRequire(import.meta.url);
const { default: lighthouse } = await import(pathToFileURL(toolRequire.resolve('lighthouse')).href);
const { default: desktop } = await import(pathToFileURL(toolRequire.resolve('lighthouse/core/config/desktop-config.js')).href);
const { launch } = await import(pathToFileURL(toolRequire.resolve('chrome-launcher')).href);

const server = createServer(async (req, res) => {
  try {
    let path = local(new URL(req.url, 'http://localhost').pathname);
    if ((await stat(path)).isDirectory()) path = join(path, 'index.html');
    const type = mime[extname(path)] || 'application/octet-stream';
    const head = { 'Content-Type': type };
    if (/\.(html|css|js|json|svg)$/.test(path) && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
      const body = gzipSync(await readFile(path));
      res.writeHead(200, { ...head, 'Content-Encoding':'gzip', Vary:'Accept-Encoding', 'Content-Length':body.length });
      return res.end(body);
    }
    res.writeHead(200, { ...head, 'Content-Length':(await stat(path)).size });
    createReadStream(path).pipe(res);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise(ok => server.listen(0, '127.0.0.1', ok));
const progressFile = join(output, 'runs.json');
let runs = [];
try { runs = JSON.parse(await readFile(progressFile, 'utf8')); }
catch (error) { if (error.code !== 'ENOENT') throw error; }
if (runs.some(run => run.fingerprint !== fingerprint)) throw Error('Output already contains measurements of a different build.');
await save('environment.json', { phase, fingerprint, node:process.version, platform:process.platform, kernel:release(), processor:cpus()[0].model, logicalCpus:cpus().length, memoryBytes:totalmem(), principalRepeats:3, additionalRepeats:1, routes, additional, categories, edgeFlags:['--headless=new','--disable-gpu','--disable-extensions','--no-first-run'], profiles:'Lighthouse mobile defaults and official desktop-config, simulated throttling, fresh browser profile each run, gzip for text. Full resolved settings and user agent in every raw report.' });
const cohorts = [routes, routes, routes, additional];
try {
  for (const [index, cohort] of cohorts.entries()) for (const [page, route] of Object.entries(cohort)) for (const device of ['mobile', 'desktop']) {
    const repeat = cohort === additional ? 1 : index+1;
    const key = page + '-' + device + '-' + repeat;
    if (runs.some(run => run.key === key && run.status === 'PASS')) {
      await Promise.all(['json', 'html'].map(ext => access(join(output, key + '.' + ext + '.gz'))));
      continue;
    }
    const browser = await launch({chromePath:process.env.CHROME_PATH, chromeFlags:['--headless=new','--disable-gpu','--disable-extensions','--no-first-run']});
    const before = cpuSnapshot();
    const run = { key, route, device, repeat, fingerprint, started:new Date().toISOString(), freeMemory:freemem() };
    try {
      const flags = { port:browser.port, logLevel:'error', output:'html', onlyCategories:categories, throttlingMethod:'simulate', maxWaitForLoad:30000 };
      const { lhr, report } = await lighthouse('http://127.0.0.1:' + server.address().port + route, flags, device === 'desktop' ? desktop : undefined);
      await Promise.all([writeFile(join(output, key+'.json.gz'), gzipSync(JSON.stringify(lhr))), writeFile(join(output, key+'.html.gz'), gzipSync(report))]);
      const scoreValues = Object.fromEntries(categories.map(category => [category, lhr.categories[category]?.score]));
      if (lhr.runtimeError || Object.values(scoreValues).some(score => typeof score !== 'number')) throw Error(lhr.runtimeError?.message || 'Missing category score');
      Object.assign(run, {status:'PASS', lighthouse:lhr.lighthouseVersion, userAgent:lhr.userAgent, scores:scoreValues, metrics:Object.fromEntries(metrics.map(id => [id, lhr.audits[id]?.numericValue])), requests:lhr.audits['network-requests'].details.items.length, bytes:lhr.audits['total-byte-weight'].numericValue, warnings:lhr.runWarnings});
    } catch (error) { Object.assign(run, {status:'FAIL', error:error.message}); }
    finally { await Promise.resolve(browser.kill()).catch(() => {}); }
    const after = cpuSnapshot();
    run.cpuUsePercent = +(100 * (1 - (after.idle-before.idle) / (after.total-before.total))).toFixed(1);
    run.ended = new Date().toISOString();
    runs = [...runs.filter(existing => existing.key !== key), run];
    await save('runs.json', runs);
    console.log(key, run.status, run.scores?.performance, run.error || '');
    if (run.status === 'FAIL') throw Error('Measurement failed: ' + key + ' ' + run.error);
  }
  const summary = summarize(runs);
  await save('medians.json', summary);
  await save('diagnostics.json', await diagnostics(runs, summary));
} finally { server.closeAllConnections(); server.close(); }

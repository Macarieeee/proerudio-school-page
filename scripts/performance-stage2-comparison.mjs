import { readdir, readFile, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const directory = fileURLToPath(new URL('../docs/final-audit-stage2-2026-12-16/evidence/performance/', import.meta.url));
async function load(phase, file) {
  return JSON.parse(await readFile(join(directory, phase, file + '.json'), 'utf8'));
}
function bundleGroup(files) {
  return {
    count: files.length,
    bytes: files.reduce((total, file) => total + file.bytes, 0),
    gzip: files.every(file => Number.isFinite(file.gzip)) ? files.reduce((total, file) => total + file.gzip, 0) : null,
  };
}
async function summarize(phase) {
  const [results, inventory, files, runs] = await Promise.all(['medians', 'all-routes', 'bundle', 'runs'].map(file => load(phase, file)));
  if (runs.length !== 72 || runs.some(run => run.status !== 'PASS' || run.fingerprint !== inventory.fingerprint)) {
    throw Error('Incomplete or inconsistent evidence for ' + phase);
  }
  const home = inventory.pages.find(page => page.path === '/');
  const principal = results.rows.filter(row => row.samples === 3);
  const lcp = principal.filter(row => row.metrics['largest-contentful-paint'] <= 2500).length;
  const cls = principal.filter(row => row.metrics['cumulative-layout-shift'] <= .1).length;
  const eligible = principal.length;
  const resources = {
    initialJs: files.find(file => file.name === basename(home.entry)),
    commonCss: files.find(file => file.name === basename(home.stylesheets[0])),
    allJs: bundleGroup(files.filter(file => file.extension === '.js')),
    allCss: bundleGroup(files.filter(file => file.extension === '.css')),
    bundledRasterImages: bundleGroup(files.filter(file => /\.(avif|gif|webp|jpe?g|png)$/i.test(file.extension))),
  };
  const pages = inventory.pages;
  return {
    fingerprint: inventory.fingerprint, resourceGroups: resources,
    routes: { total:pages.length, externalInitialResources:pages.filter(page => page.externalResources.length).length,
      withBackgroundDeclarations:pages.filter(page => page.cssBackgrounds > 0).length,
      highPriorityHeroes:pages.filter(page => page.heroPriority === 'high').length,
      responsiveImgElements:pages.reduce((total, page) => total + page.responsiveImages, 0),
      htmlBytes:pages.reduce((total, page) => total + page.htmlBytes, 0),
      htmlGzip:pages.reduce((total, page) => total + page.gzipHtml, 0) },
    scores: { C08:results.scorecard.mobile, C09:results.scorecard.desktop,
      C10: { eligibleLabRoutes:eligible, lcpLabPass:lcp, clsLabPass:cls, fieldINP:null, fieldLCP:null, fieldCLS:null,
        implementation:100 * (lcp+cls)/(2*eligible), coverage:50, conservative:100*(lcp+cls)/(4*eligible) } },
    rows: results.rows,
  };
}
function criteria(baseline, final) {
  const rows = [];
  function result(phase, value, total) {
    return { status:value === total ? 'PASS' : 'FAIL', numerator:value, denominator:total,
      evidence:['evidence/performance/' + phase + '/medians.json', 'evidence/performance/' + phase + '/runs.json'] };
  }
  for (const [category, device] of [['C08', 'mobil'], ['C09', 'desktop']]) {
    const labels = [['performance', 'Performance ≥' + (device === 'mobil' ? 90 : 95)],
      ['lcp', 'LCP ≤2,5 s'], ['cls', 'CLS ≤0,1'], ['tbt', 'TBT ≤200 ms']];
    for (const [index, [metric, label]] of labels.entries()) {
      rows.push({ id:category + '.' + (index + 1), criterion:label + ' pe ' + device,
        baseline:result('baseline', baseline.scores[category].pass[metric], baseline.scores[category].routes),
        final:result('final', final.scores[category].pass[metric], final.scores[category].routes),
        confidence:'ridicată', limitations:'Nouă rute principale, mediana a trei navigări la rece pe rută și profil Lighthouse. Date de laborator.' });
    }
  }
  for (const [index, [key, label]] of [['lcpLabPass', 'LCP de laborator ≤2,5 s'], ['clsLabPass', 'CLS de laborator ≤0,1']].entries()) {
    rows.push({ id:'C10.' + (index + 1), criterion:label,
      baseline:result('baseline', baseline.scores.C10[key], baseline.scores.C10.eligibleLabRoutes),
      final:result('final', final.scores.C10[key], final.scores.C10.eligibleLabRoutes),
      confidence:'ridicată', limitations:'Proxy de laborator pentru 18 combinații rută–dispozitiv, trei navigări pentru fiecare combinație.' });
  }
  for (const [id, label] of [['C10.3', 'INP field cu trafic suficient'], ['C10.4', 'LCP și CLS field cu populație și interval documentate']]) {
    rows.push({ id, criterion:label,
      baseline:{ status:'BLOCKED', evidence:['FINAL_PERFORMANCE_REPORT.md'] },
      final:{ status:'BLOCKED', evidence:['FINAL_PERFORMANCE_REPORT.md'] },
      confidence:'N/A', limitations:'Sursa locală nu furnizează trafic real pentru acest build.' });
  }
  return { criteria:rows };
}
const [baseline, final] = await Promise.all(['baseline', 'final'].map(summarize));
if ((await load('final-first','environment')).fingerprint !== final.fingerprint) throw Error('Final cohorts have different builds.');
const comparisons = baseline.rows.map(before => {
  const after = final.rows.find(row => row.route === before.route && row.device === before.device && row.samples === before.samples);
  if (!after) throw Error('Missing comparable route ' + before.route + ' ' + before.device);
  const failed = [];
  if (after.scores.performance < (after.device === 'desktop' ? 95 : 90)) failed.push('performance');
  if (after.metrics['largest-contentful-paint'] > 2500) failed.push('largest-contentful-paint');
  if (after.metrics['cumulative-layout-shift'] > .1) failed.push('cumulative-layout-shift');
  if (after.metrics['total-blocking-time'] > 200) failed.push('total-blocking-time');
  return { route:before.route, device:before.device, samples:before.samples, before, after, failed };
});
const summary = { baseline, final, comparisons };
await writeFile(join(directory, 'comparison.json'), JSON.stringify(summary, null, 2) + '\n');

const loadPhases = ['baseline','final-first','final'];
const cpu = {};
for (const phase of loadPhases) {
  const runs = await load(phase,'runs');
  const ordered = runs.map(run => run.cpuUsePercent).sort((a,b) => a-b);
  const quantile = fraction => {
    const position = fraction * (ordered.length-1);
    const lower = Math.floor(position);
    return ordered[lower] + (ordered[Math.ceil(position)]-ordered[lower]) * (position-lower);
  };
  cpu[phase] = { samples:ordered.length, min:ordered[0], median:quantile(.5), q3:quantile(.75), max:ordered[ordered.length-1],
    withinBaselineMax:ordered.filter(value => value <= (cpu.baseline?.max ?? ordered[ordered.length-1])).length,
    started:runs[0].started, ended:runs[runs.length-1].ended };
}
for (const phase of loadPhases) {
  const values = cpu[phase];
  values.comparable = values.median <= cpu.baseline.q3 && values.withinBaselineMax / values.samples >= .95;
}
await writeFile(join(directory,'host-comparability.json'),JSON.stringify(cpu,null,2)+'\n');
const idleFiles = (await readdir(directory)).filter(filename => /^idle-before-repeat-.*\.json$/.test(filename)).sort();
const idleProbes = [];
for (const filename of idleFiles) {
  const record = JSON.parse(await readFile(join(directory,filename),'utf8'));
  idleProbes.push({ filename, ...record });
}
const ready = idleProbes.filter(probe => probe.status === 'PASS' && probe.ended <= cpu.final.started).pop();
const comparable = !!ready && cpu.final.comparable;
const environment = { precondition:ready ?? null, idleAttempts:idleProbes.map(probe => ({ filename:probe.filename,status:probe.status })),
  protocol:'Entire final cohort selected before repeat, with same build fingerprint, nine principal routes × three repeats × two devices and nine supplemental routes × one repeat × two devices.',
  criteria:{preflightAverageMax:10, preflightEach10sMax:15,runMedianMax:cpu.baseline.q3,
    observedReferenceMaximum:cpu.baseline.max, fractionUnderOrEqualReferenceMaximumMin:.95},
  baseline:cpu.baseline, first:cpu['final-first'], official:cpu.final,
  fractionUnderOrEqualReferenceMaximum:cpu.final.withinBaselineMax/cpu.final.samples,
  status:comparable ? 'PASS' : 'FAIL',
  deltaStatus:comparable ? 'Comparable within documented local lab protocol' : 'N/A; noncomparable before/after delta because host-load criterion failed',
  limitations:'Host CPU includes browser, operating system and other processes. Three cold samples per principal route; supplemental single navigations have higher uncertainty. This is not a field CWV sample.' };
await writeFile(join(directory,'environment-comparability.json'),JSON.stringify(environment,null,2)+'\n');
const rubric = criteria(baseline,final);
rubric.comparisonStatus = environment.status;
if (!comparable) {
  for (const criterion of rubric.criteria.filter(item => item.final.status !== 'BLOCKED')) {
    criterion.confidence = 'redusă pentru viteza intrinsecă';
    criterion.limitations += ' Delta înainte/după este N/A deoarece încărcarea gazdei nu a îndeplinit pragul de comparabilitate.';
  }
}
await writeFile(join(directory,'score-criteria.json'),JSON.stringify(rubric,null,2)+'\n');

const labels = {
  home:'Homepage', contact:'Contact', annual:'Înscriere anuală', summer:'Înscriere de vară',
  englishland:'Englishland', mock:'Cambridge Mock Tests', gallery:'File de poveste', article:'Articol examen Cambridge',
  summerDirectory:'Director cursuri de vară', team:'Echipa', profile:'Profil Roxana Popescu',
  calendar:'Calendar școlar 2026–2027', legal:'Regulament', event:'Atelierul lui Moș Crăciun',
  album:'Album Crăciun 2017', editorialDirectory:'Director articole', organization:'Cine suntem', summerCourse:'Arts and Crafts',
};
const format = (number, digits = 0) => new Intl.NumberFormat('ro-RO', {minimumFractionDigits:digits, maximumFractionDigits:digits}).format(number);
const pair = (a, b, digits = 0, divisor = 1) => format(a / divisor, digits) + ' / ' + format(b / divisor, digits);
const output = ['## Rezultatele oficiale observate înainte și după', '',
  'Fiecare celulă arată valoarea de referință urmată de valoarea finală. Transferul folosește KB zecimali. Pragurile se verifică înainte de rotunjire. Fișierele păstrează și FCP, TTFB, Accessibility, Best Practices și SEO. [Toate rutele și valorile exacte](evidence/performance/comparison.json) · [Mediane finale](evidence/performance/final/medians.json) · [Waterfall-uri finale](evidence/performance/final/diagnostics.json).'];
output.push('', '| Serie | CPU minim / median / maxim | Probe la sau sub maximul CPU de referință | Comparabilitate conform regulii stabilite |',
  '|---|---:|---:|---|');
for (const [phase, label] of [['baseline','Referință'],['final-first','Prima cohortă finală, păstrată pentru verificare'],['final','Cohorta finală aleasă înaintea repetării']]) {
  const c = cpu[phase];
  output.push('| ' + [label,[c.min,c.median,c.max].map(value => format(value,1)+'%').join(' / '),
    c.withinBaselineMax+'/'+c.samples, c.comparable ? 'PASS' : 'FAIL'].join(' | ') + ' |');
}
output.push('', 'Cele două serii finale utilizează același artefact de producție. Toate rulările sunt păstrate, inclusiv cele cu CPU ridicat. [Condiții măsurate](evidence/performance/host-comparability.json) · [Prima serie completă](evidence/performance/final-first/medians.json) · [Seria oficială](evidence/performance/final/medians.json).');
output.push('',comparable
  ? 'Comparabilitatea gazdei a trecut criteriile prestabilite pentru cohorta oficială. [Precondiție și praguri](evidence/performance/environment-comparability.json).'
  : '**Delta înainte/după este N/A pentru efectul asupra performanței.** Încărcarea gazdei a depășit criteriul de comparabilitate. Tabelele prezintă valorile brute măsurate în cele două ferestre. [Precondiție și praguri](evidence/performance/environment-comparability.json).');
for (const samples of [3, 1]) {
  for (const [device, deviceLabel] of [['mobile', 'Mobil'], ['desktop', 'Desktop']]) {
    output.push('', '### ' + deviceLabel + (samples === 3 ? ' pe rutele principale, mediana a trei navigări' : ' pe familiile suplimentare, o navigare'), '',
      '| Rută | Performance | LCP (s) | CLS | TBT (ms) | Cereri | Transfer (KB) |',
      '|---|---:|---:|---:|---:|---:|---:|');
    for (const {before:a, after:b} of comparisons.filter(row => row.samples === samples && row.device === device)) {
      const m = (name, digits, divisor = 1) => pair(a.metrics[name], b.metrics[name], digits, divisor);
      output.push('| ' + [labels[a.page], pair(a.scores.performance, b.scores.performance),
        m('largest-contentful-paint',3,1000), m('cumulative-layout-shift',4), m('total-blocking-time',0),
        pair(a.requests, b.requests), pair(a.transfer, b.transfer, 1, 1000)].join(' | ') + ' |');
    }
  }
}
output.push('', '### Criterii de performanță', '',
  '| Criteriu | Mobil, înainte / după | Desktop, înainte / după |',
  '|---|---:|---:|');
for (const [key, label] of [['performance','Performance la prag'],['lcp','LCP ≤2,5 s'],['cls','CLS ≤0,1'],['tbt','TBT ≤200 ms']]) {
  const cells = ['C08','C09'].map(id => baseline.scores[id].pass[key] + ' din 9 / ' + final.scores[id].pass[key] + ' din 9');
  output.push('| ' + [label, ...cells].join(' | ') + ' |');
}
output.push('| Nota laborator | ' + pair(baseline.scores.C08.weightedScore, final.scores.C08.weightedScore, 2) + ' | ' +
  pair(baseline.scores.C09.weightedScore, final.scores.C09.weightedScore, 2) + ' |', '',
  'Pentru C10, observația inițială este ' + format(baseline.scores.C10.implementation,2) + '/100, iar observația finală este ' + format(final.scores.C10.implementation,2) +
  '/100. Acoperirea este 50% în ambele etape. Cele două criterii de teren rămân BLOCKED. LCP de laborator trece pe ' +
  final.scores.C10.lcpLabPass + '/18 combinații principale rută–dispozitiv, iar CLS pe ' + final.scores.C10.clsLabPass +
  '/18. [Cele 12 criterii cu numărător și numitor](evidence/performance/score-criteria.json).');

const misses = comparisons.filter(row => row.failed.length > 0);
if (misses.length) {
  const traces = await load('final', 'diagnostics');
  const followup = {
    home:'Verificarea componentelor interactive de sub primul ecran și a CSS-ului critic al homepage-ului.',
    contact:'Verificarea CSS-ului critic pentru portret și a încărcării formularului după primul ecran.',
    annual:'Separarea stilurilor necesare primului ecran de cele pentru completarea formularului și verificarea posterului la scroll.',
    summer:'Testarea variantei cu încărcarea fotografiilor recomandărilor laterale mai aproape de viewport și cu fallback pentru HTML fără JavaScript.',
    englishland:'Compararea unei decupări a bannerului pentru mobil cu fotografia completă și verificarea stilurilor critice ale paginii de curs.',
    mock:'Verificarea separată a bannerului, a stilurilor paginii de examen și a recomandărilor încărcate la prima navigare.',
    gallery:'Testarea miniaturilor decupate pentru raportul cardului și a încărcării grilelor aflate mai departe de zona vizibilă.',
    article:'Verificarea imaginilor articolului și încărcarea separată a recomandărilor, cu păstrarea ambelor certificate.',
    summerDirectory:'Testarea unei foi de stil inițiale dedicate directorului și verificarea pragului de încărcare a cardurilor.',
    team:'Verificarea stilurilor critice ale listei și a raportului dintre banner și portretele de 112 px.',
    profile:'Verificarea decupării bannerului pentru profil și a resurselor necesare portretului la prima afișare.',
    calendar:'Testarea dimensiunilor servite pentru coloana posterului și a încărcării recomandărilor din ceilalți ani.',
    legal:'Separarea stilurilor critice ale conținutului legal și verificarea primei afișări a textului prerandat.',
    event:'Testarea încărcării grilei de evenimente asociate mai aproape de viewport.',
    album:'Măsurarea pragului de încărcare pentru miniaturi și recomandări, păstrând accesul la toate cele 171 de fotografii.',
    editorialDirectory:'Verificarea încărcării primului grup de carduri și a CSS-ului necesar previzualizărilor editoriale.',
    organization:'Separarea costului bannerului de costul portretelor deja redimensionate și verificarea stilurilor critice.',
    summerCourse:'Testarea livrării diferențiate a bannerului și a fotografiilor secțiunilor asociate la apropierea de ecran.',
  };
  output.push('', '### Praguri încă depășite', '',
    'Sunt incluse toate combinațiile care depășesc cel puțin un prag, inclusiv probele suplimentare. Tabelul anterior conține valorile finale CLS și TBT. Faza LCP provine din rularea cu scor Performance cel mai apropiat de mediana rutei. Soluțiile propuse necesită comparații separate și verificarea navigării, imaginilor și formularelor.',
    '', '| Rută și profil | Prag depășit și impact | Faza LCP cea mai lungă în rularea reprezentativă | Verificare suplimentară |',
    '|---|---|---|---|');
  const phaseNames = { 'TTFB':'răspuns inițial', 'Load Delay':'așteptarea cererii', 'Load Time':'transferul resursei', 'Render Delay':'afișarea după transfer' };
  for (const {after:b, failed} of misses) {
    const trace = traces.find(row => row.route === b.route && row.device === b.device);
    const phases = [...(trace.lcpPhases ?? [])].filter(phase => Number.isFinite(phase.timing)).sort((a,b) => b.timing-a.timing);
    const facts = [];
    if (failed.includes('performance')) facts.push('Performance ' + b.scores.performance + ', prag ' + (b.device === 'desktop' ? 95 : 90));
    if (failed.includes('largest-contentful-paint')) facts.push('LCP ' + format(b.metrics['largest-contentful-paint']/1000,3) + ' s, cu ' + format((b.metrics['largest-contentful-paint']-2500)/1000,3) + ' s peste țintă');
    if (failed.includes('cumulative-layout-shift')) facts.push('CLS ' + format(b.metrics['cumulative-layout-shift'],4) + ', peste 0,1');
    if (failed.includes('total-blocking-time')) facts.push('TBT ' + format(b.metrics['total-blocking-time']) + ' ms, peste 200 ms');
    const phaseText = phases.length ? (phaseNames[phases[0].phase] ?? phases[0].phase) + ', ' + format(phases[0].timing) + ' ms' : 'element textual sau fără defalcare pe faze';
    const evidence = '[raport](evidence/performance/final/' + trace.source + '.html.gz)';
    output.push('| ' + [labels[b.page] + ', ' + (b.device === 'mobile' ? 'mobil' : 'desktop') + ' (n=' + b.samples + ')',
      facts.join(' · '), phaseText + ' · ' + evidence, followup[b.page]].join(' | ') + ' |');
  }
}

const report = join(directory, '../../FINAL_PERFORMANCE_REPORT.md');
const startMarker = '<!-- performance-stage2-tables:start -->';
const endMarker = '<!-- performance-stage2-tables:end -->';
const initial = await readFile(report, 'utf8');
const start = initial.indexOf(startMarker);
const end = initial.indexOf(endMarker);
if ((start < 0) !== (end < 0) || end < start) throw Error('Incomplete table markers in performance report.');
const block = startMarker + '\n\n' + output.join('\n') + '\n\n' + endMarker;
const updated = start < 0 ? initial.trimEnd() + '\n\n' + block + '\n' : initial.slice(0,start) + block + initial.slice(end + endMarker.length);
await writeFile(report, updated);
console.log(JSON.stringify({ baseline:baseline.scores, final:final.scores }));

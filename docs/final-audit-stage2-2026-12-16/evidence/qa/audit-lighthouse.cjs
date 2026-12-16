const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const { join } = require('node:path');
const { gunzipSync } = require('node:zlib');
const { createHash } = require('node:crypto');

const directory = process.argv[2];
assert(directory, 'Pass the completed Lighthouse phase directory.');
const json = file => JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
const read = name => json(join(directory, name));
const protocol = read('environment.json');
const recorded = read('runs.json');
const published = read('medians.json');
const inventory = read('all-routes.json');
const fingerprint = createHash('sha256')
  .update(JSON.stringify(inventory.pages.map(page => [page.path, page.htmlHash]), null, 2) + '\n')
  .digest('hex');
assert.equal(inventory.fingerprint, fingerprint);
assert.equal(protocol.fingerprint, fingerprint);
const home = inventory.pages.find(page => page.path === '/')?.htmlHash;
if (process.argv[3]) {
  const qa = json(process.argv[3]);
  const hash = Array.isArray(qa)
    ? qa.find(file => file.Path.replace(/\\/g, '/') === 'dist/index.html')?.Hash
    : qa['index.html'];
  assert(hash, 'The QA artifact identity must include index.html.');
  assert.equal(home, hash.toLowerCase(), 'Lighthouse and browser QA used different builds.');
}
const phases = [
  { routes: protocol.routes, repetitions: 3 },
  { routes: protocol.additional, repetitions: 1 },
];
const devices = ['mobile', 'desktop'];
const categories = ['performance', 'accessibility', 'best-practices', 'seo'];
const measures = ['largest-contentful-paint', 'cumulative-layout-shift', 'total-blocking-time', 'first-contentful-paint', 'server-response-time'];
const files = readdirSync(directory);
const expectedPaths = new Set();
const checks = [];
const computed = [];
const profiles = new Map();

function middle(values) {
  assert(values.length % 2 === 1 && values.every(Number.isFinite));
  return values.toSorted((a, b) => a - b).at((values.length - 1) / 2);
}

for (const { routes, repetitions } of phases) {
  for (const [page, route] of Object.entries(routes)) {
    for (const device of devices) {
      const matches = recorded.filter(run => run.route === route && run.device === device);
      assert.equal(matches.length, repetitions, `Sample count: ${route} ${device}`);
      assert.equal(new Set(matches.map(run => run.repeat)).size, repetitions, `Repeat IDs: ${route} ${device}`);
      const samples = matches.map(run => {
        assert.equal(run.status, 'PASS', run.key);
        assert.equal(run.fingerprint, protocol.fingerprint, run.key);
        const jsonFile = run.key + '.json.gz';
        const htmlFile = run.key + '.html.gz';
        for (const file of [jsonFile, htmlFile]) {
          assert(!expectedPaths.has(file), 'Raw report reused: ' + file);
          expectedPaths.add(file);
        }
        const lhr = JSON.parse(gunzipSync(readFileSync(join(directory, jsonFile))).toString());
        const html = gunzipSync(readFileSync(join(directory, htmlFile))).toString();
        assert(/<!doctype html>/i.test(html) && html.includes('Lighthouse'), 'Incomplete HTML report ' + htmlFile);
        assert(html.includes(lhr.fetchTime), 'HTML report does not match the paired JSON ' + run.key);
        assert.equal(new URL(lhr.requestedUrl).pathname, route, run.key);
        assert.equal(lhr.configSettings.formFactor, device, run.key);
        assert.equal(lhr.configSettings.throttlingMethod, 'simulate', run.key);
        assert(!lhr.runtimeError, run.key);
        assert.equal(lhr.lighthouseVersion, run.lighthouse, run.key);
        const { screenEmulation, throttling, emulatedUserAgent, maxWaitForLoad } = lhr.configSettings;
        const profile = JSON.parse(JSON.stringify({
          screenEmulation, throttling, emulatedUserAgent, maxWaitForLoad, lighthouse: lhr.lighthouseVersion, browser: lhr.userAgent,
        }));
        if (profiles.has(device)) assert.deepEqual(profiles.get(device), profile, 'Lighthouse profile changed within ' + device);
        else profiles.set(device, profile);
        checks.push({ run: run.key, route, device, repeat: run.repeat, fetchTime: lhr.fetchTime });
        return lhr;
      });
      computed.push({
        page, route, device, samples: repetitions,
        scores: Object.fromEntries(categories.map(id => [id, 100 * middle(samples.map(lhr => lhr.categories[id].score))])),
        metrics: Object.fromEntries(measures.map(id => [id, middle(samples.map(lhr => lhr.audits[id].numericValue))])),
        requests: middle(samples.map(lhr => lhr.audits['network-requests'].details.items.length)),
        transfer: middle(samples.map(lhr => lhr.audits['total-byte-weight'].numericValue)),
      });
    }
  }
}

assert.equal(recorded.length, checks.length, 'Unexpected run rows');
assert.deepEqual(files.filter(name => /\.(json|html)\.gz$/.test(name)).sort(), [...expectedPaths].sort());
assert.equal(published.rows.length, computed.length);
for (const entry of computed) {
  assert.deepEqual(published.rows.find(row => row.page === entry.page && row.device === entry.device), entry);
}

const scorecard = {};
for (const device of devices) {
  const principal = computed.filter(row => row.device === device && row.samples === 3);
  const pass = { performance: 0, lcp: 0, cls: 0, tbt: 0 };
  for (const row of principal) {
    if (row.scores.performance >= (device === 'desktop' ? 95 : 90)) pass.performance++;
    if (row.metrics['largest-contentful-paint'] <= 2_500) pass.lcp++;
    if (row.metrics['cumulative-layout-shift'] <= 0.1) pass.cls++;
    if (row.metrics['total-blocking-time'] <= 200) pass.tbt++;
  }
  scorecard[device] = {
    routes: principal.length, pass,
    weightedScore: 100 * Object.values(pass).reduce((sum, count) => sum + count, 0) / (4 * principal.length),
  };
}
assert.deepEqual(scorecard, published.scorecard);
const comparedTo = process.argv[4] && json(process.argv[4]);
if (comparedTo) {
  const sampleIds = rows => rows.map(({ run, route, device, repeat }) => [run, route, device, repeat]);
  assert.deepEqual(sampleIds(checks), sampleIds(comparedTo.checks), 'Lighthouse route cohorts changed');
  assert.deepEqual(Object.fromEntries(profiles), comparedTo.profiles, 'Lighthouse browser profiles changed');
}
const cpu = recorded.map(run => run.cpuUsePercent).sort((a, b) => a - b);
assert(cpu.every(Number.isFinite), 'Incomplete host CPU samples');
const middleIndex = Math.floor(cpu.length / 2);
const hostCpuPercent = {
  min: cpu[0],
  median: cpu.length % 2 ? cpu[middleIndex] : (cpu[middleIndex - 1] + cpu[middleIndex]) / 2,
  max: cpu.at(-1),
};
console.log(JSON.stringify({
  status: 'PASS', phase: protocol.phase, fingerprint, home,
  comparedTo: comparedTo?.fingerprint,
  rawPairs: checks.length, rows: computed.length, profiles: Object.fromEntries(profiles), hostCpuPercent, scorecard, checks,
}, null, 2));

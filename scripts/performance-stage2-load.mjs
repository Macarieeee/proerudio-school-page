import { cpus } from 'node:os';
import { setTimeout as delay } from 'node:timers/promises';
import { readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const directory = fileURLToPath(new URL('../docs/final-audit-stage2-2026-12-16/evidence/performance/', import.meta.url));
const attempts = (await readdir(directory)).filter(filename => /^idle-before-repeat-.*\.json$/.test(filename));
if (attempts.length >= 5) {
  console.log('Five idle windows recorded; await coordination before another run.');
  process.exit(3);
}
function snapshot() {
  return cpus().reduce((sum, cpu) => ({
    idle:sum.idle + cpu.times.idle,
    total:sum.total + Object.values(cpu.times).reduce((a,b) => a+b, 0)
  }), {idle:0, total:0});
}
const usage = (before, after) => 100 * (1 - (after.idle-before.idle)/(after.total-before.total));
const started = new Date();
const first = snapshot();
let before = first;
const intervals = [];
for (let index = 0; index < 6; index++) {
  await delay(10000);
  const after = snapshot();
  intervals.push(usage(before, after));
  before = after;
}
const average = usage(first, before);
const acceptable = average <= 10 && intervals.every(value => value <= 15);
const evidence = { started:started.toISOString(), ended:new Date().toISOString(), average, intervals,
  limits:{ average:10, eachTenSeconds:15 }, status:acceptable ? 'PASS' : 'WAIT' };
const filename = 'idle-before-repeat-' + started.toISOString().replaceAll(':','-') + '.json';
await writeFile(path.join(directory,filename),JSON.stringify(evidence,null,2)+'\n');
console.log(filename, JSON.stringify(evidence));
if (!acceptable) process.exitCode = 2;

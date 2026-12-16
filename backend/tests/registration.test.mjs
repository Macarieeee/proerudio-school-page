import assert from 'node:assert/strict';
import { test } from 'node:test';
import { spawn, execFileSync } from 'node:child_process';
import { mkdtemp, chmod, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { randomUUID, randomBytes } from 'node:crypto';
import { setTimeout as delay } from 'node:timers/promises';

test('registration HTTP, validation, durable concurrent retries and isolated email worker', async t => {
  const data = await mkdtemp(join(tmpdir(), 'proerudio-qa-'));
  await chmod(data, 0o700);
  const php = process.env.PHP_BINARY || 'php';
  const args = process.env.PHP_EXTENSION_DIR ? ['-d','extension_dir='+process.env.PHP_EXTENSION_DIR,'-d','extension=pdo_sqlite'] : [];
  const env = { ...process.env, REGISTRATION_ORIGIN:'http://school.test', REGISTRATION_DATA_DIR:data,
    REGISTRATION_APP_DIR:resolve('backend/registration'), REGISTRATION_DOCUMENT_ROOT:resolve('public'),
    REGISTRATION_RETENTION_DAYS:'7', REGISTRATION_SECRET:randomBytes(32).toString('hex') };
  const servers = [];
  t.after(async () => {
    await Promise.all(servers.map(async child => { if (child.exitCode === null && child.signalCode === null) { const done=once(child,'exit'); child.kill(); await done; } }));
    await rm(data, { force:true, recursive:true });
  });
  async function server() {
    const probe = createServer().listen(0,'127.0.0.1');
    await once(probe,'listening');
    const port=probe.address().port;
    await new Promise(resolve => probe.close(resolve));
    const child=spawn(php,[...args,'-S','127.0.0.1:'+port,'-t','public'],{env,stdio:'ignore',windowsHide:true});
    servers.push(child);
    const url='http://127.0.0.1:'+port+'/api/registration.php';
    for (let retry=0;retry<60;retry++) {
      if (await fetch(url).then(r=>r.status===405).catch(()=>false)) return url;
      await delay(50);
    }
    throw Error('PHP test server unavailable');
  }
  const [url1,url2]=await Promise.all([server(),server()]);
  const fixture={kind:'annual',course:'curs-de-limba-engleza-head-for-ketpet',group:'grupa-2',site:'Online',parent:'QA Adult',phone:'+40 770 000 000',email:'qa@example.invalid',schedule:'',consent:true,rules:true};
  const submit=(body=fixture,key=randomUUID(),url=url1,origin=env.REGISTRATION_ORIGIN)=>fetch(url,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json','Idempotency-Key':key},body:JSON.stringify(body)});
  const inspect=mode=>execFileSync(php,[...args,'backend/tests/registration-worker.php',mode],{env,encoding:'utf8'}).trim();
  await t.test('reject wrong origin and invalid identifiers',async()=>{
    assert.equal((await submit(fixture,randomUUID(),url1,'http://other.test')).status,403);
    assert.equal((await submit(fixture,'invalid')).status,400);
  });
  await t.test('validates contact, course, group, site and confirmations server-side',async()=>{
    const res=await submit({...fixture,email:'x',phone:'123',parent:'',kind:'summer',group:'invalid',site:'',consent:false,rules:false});
    assert.equal(res.status,422);
    assert.deepEqual(Object.keys((await res.json()).errors).sort(),['consent','course','email','group','parent','phone','rules','site']);
    assert.equal(inspect('count'),'0');
  });
  const key=randomUUID();
  await t.test('simultaneous duplicate across two PHP processes creates one record',async()=>{
    const responses=await Promise.all([submit(fixture,key,url1),submit(fixture,key,url2)]);
    assert.deepEqual(responses.map(r=>r.status).sort(),[200,201]);
    assert.equal(inspect('count'),'1');
  });
  await t.test('lost response can be replayed and changed data conflicts',async()=>{
    assert.equal((await submit(fixture,key)).status,200);
    assert.equal((await submit({...fixture,phone:'0770000001'},key)).status,409);
    assert.equal(inspect('count'),'1');
  });
  await t.test('controlled email transport retries safely and removes delivered payload',()=>assert.equal(inspect('delivery'),'ok'));
  await t.test('summer request accepted with its own course',async()=>assert.equal((await submit({...fixture,kind:'summer',course:'storytime-copii-4-7-ani',group:''})).status,201));
  await t.test('quota blocks further requests but permits retry of a known key',async()=>{
    let status;
    for(let i=0;i<11 && status!==429;i++) status=(await submit({...fixture,rules:false})).status;
    assert.equal(status,429);
    assert.equal((await submit(fixture,key)).status,200);
  });
});


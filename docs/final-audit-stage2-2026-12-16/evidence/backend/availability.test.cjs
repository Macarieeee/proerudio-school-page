const { test }=require('node:test');
const assert=require('node:assert/strict');
const { spawn }=require('node:child_process');
const { createServer }=require('node:net');
const { once }=require('node:events');
const { mkdtemp,mkdir,rm,readdir,copyFile }=require('node:fs/promises');
const { tmpdir }=require('node:os');
const { join,resolve }=require('node:path');
const { randomUUID,randomBytes }=require('node:crypto');
const { setTimeout:delay }=require('node:timers/promises');

test('PHP returns JSON errors without confirming an unavailable submission',async t=>{
  const account=await mkdtemp(join(tmpdir(),'proerudio-availability-'));
  const storage=join(account,'private');
  await mkdir(storage,{mode:0o700});
  const servers=[];
  t.after(async()=>{
    for(const child of servers) if(child.exitCode===null&&child.signalCode===null) {
      const closed=once(child,'exit');child.kill();await closed;
    }
    await rm(account,{recursive:true,force:true});
  });
  const release=resolve(process.env.REGISTRATION_QA_RELEASE||'.');
  const app=join(release,'backend/registration');
  const root=join(account,'public_html');
  await mkdir(join(root,'api'),{recursive:true});
  await copyFile(join(release,'public/api/registration.php'),join(root,'api','registration.php'));
  const php=process.env.PHP_BINARY||'php';
  const baseArgs=['-d','display_errors=0','-d','disable_functions=mail'];
  if(process.env.PHP_EXTENSION_DIR) baseArgs.push('-d','extension_dir='+process.env.PHP_EXTENSION_DIR,'-d','extension=pdo_sqlite');
  const origin='https://school.test';
  async function endpoint(extra) {
    const probe=createServer().listen(0,'127.0.0.1');
    await once(probe,'listening');
    const address='127.0.0.1:'+probe.address().port;
    await new Promise(resolve=>probe.close(resolve));
    const env={...process.env,REGISTRATION_APP_DIR:app,REGISTRATION_DOCUMENT_ROOT:root,
      REGISTRATION_ORIGIN:origin, REGISTRATION_DATA_DIR:storage,REGISTRATION_RETENTION_DAYS:'7',
      REGISTRATION_SECRET:randomBytes(32).toString('hex'),...extra};
    const child=spawn(php,[...baseArgs,'-S',address,'-t',root],{env,stdio:'ignore',windowsHide:true});
    servers.push(child);
    const url='http://'+address+'/api/registration.php';
    for(let n=0;n<60;n++){
      if(await fetch(url).then(r=>r.status===405).catch(()=>false)) return url;
      await delay(50);
    }
    throw Error('PHP unavailable');
  }
  const fixture={kind:'summer',course:'storytime-copii-4-7-ani',group:'',site:'Online',parent:'QA Adult',phone:'0770000000',email:'qa@example.invalid',schedule:'',consent:true,rules:true};
  const post=(url,body=JSON.stringify(fixture),type='application/json')=>fetch(url,{method:'POST',
    headers:{Origin:origin,'Content-Type':type,'Idempotency-Key':randomUUID()},body});
  const url=await endpoint({});
  await t.test('method and format return the advertised errors',async()=>{
    const wrong=await fetch(url);
    assert.equal(wrong.status,405);
    assert.equal(wrong.headers.get('allow'),'POST');
    assert.equal(wrong.headers.get('cache-control'),'no-store');
    assert.equal((await post(url,'','text/plain')).status,415);
    assert.equal((await post(url,'[]')).status,400);
    assert.equal((await post(url,JSON.stringify({...fixture,schedule:'x'.repeat(8200)}))).status,413);
  });
  await t.test('missing retention returns 503 without creating a database',async()=>{
    const disabled=await endpoint({REGISTRATION_RETENTION_DAYS:''});
    const result=await post(disabled);
    assert.equal(result.status,503);
    assert.equal((await result.json()).status,undefined);
    assert.deepEqual(await readdir(storage),[]);
  });
  await t.test('missing directory returns a generic 503 without personal or filesystem data',async()=>{
    const disabled=await endpoint({REGISTRATION_DATA_DIR:join(account,'missing')});
    const result=await post(disabled);
    assert.equal(result.status,503);
    const data=await result.json();
    assert.deepEqual(Object.keys(data),['error']);
    assert.ok(!data.error.includes(account)&&!data.error.includes(fixture.email));
  });
  await t.test('HTTP uses its actual web root even if the CLI setting points elsewhere',async()=>{
    const unsafe=join(root,'data');
    await mkdir(unsafe);
    const guarded=await endpoint({REGISTRATION_DATA_DIR:unsafe,REGISTRATION_DOCUMENT_ROOT:storage});
    assert.equal((await post(guarded)).status,503);
    assert.deepEqual(await readdir(unsafe),[]);
  });
});

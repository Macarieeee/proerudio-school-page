// Run from the repository root with a built dist and a local PHP CLI (PDO SQLite).
// All inputs are synthetic. No network request can leave loopback.
const { chromium } = require('playwright');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { spawn, execFileSync } = require('node:child_process');
const { createServer } = require('node:net');
const { mkdtemp, mkdir, rm } = require('node:fs/promises');
const { join, resolve } = require('node:path');
const { randomBytes } = require('node:crypto');
const { tmpdir } = require('node:os');
const { setTimeout: delay } = require('node:timers/promises');

test('staging simulation: prerendered pages, actual PHP HTTP intake and SQLite', async t => {
  const temp = await mkdtemp(join(tmpdir(), 'proerudio-staging-test-'));
  const storage = join(temp, 'requests');
  await mkdir(storage, {mode:0o700});
  const probe = createServer().listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const port = probe.address().port;
  await new Promise(resolve => probe.close(resolve));
  const origin = 'http://127.0.0.1:' + port;
  const php = process.env.PHP_BINARY || 'php';
  const release = resolve(process.env.REGISTRATION_QA_RELEASE || '.');
  const publicDir = join(release,'dist');
  const args = process.env.PHP_EXTENSION_DIR ? ['-d','extension_dir='+process.env.PHP_EXTENSION_DIR,'-d','extension=pdo_sqlite'] : [];
  const env = {...process.env, REGISTRATION_ORIGIN:origin, REGISTRATION_APP_DIR:join(release,'backend/registration'),
    REGISTRATION_DATA_DIR:storage, REGISTRATION_DOCUMENT_ROOT:publicDir, REGISTRATION_RETENTION_DAYS:'7',
    REGISTRATION_SECRET:randomBytes(32).toString('hex')};
  const server = spawn(php,[...args,'-S','127.0.0.1:'+port,'-t',publicDir],{stdio:'ignore',env,windowsHide:true});
  t.after(async () => {
    if (server.exitCode===null && server.signalCode===null) {const closed=once(server,'exit');server.kill();await closed;}
    await rm(temp,{recursive:true,force:true});
  });
  let ready=false;
  for(let i=0;i<80;i++) {
    if(await fetch(origin+'/api/registration.php').then(r=>r.status===405).catch(()=>false)) {ready=true;break;}
    await delay(50);
  }
  assert.ok(ready);
  const browser = await chromium.launch({headless:true});
  t.after(()=>browser.close());
  for(const [name,path,course] of [
    ['annual','inscriere-cursuri-pro-erudio','curs-de-limba-engleza-head-for-ketpet'],
    ['summer','inscriere-cursuri-pentru-copii-si-adolescenti','storytime-copii-4-7-ani']
  ]) await t.test(name+' posts to the real adapter', async () => {
    const page=await browser.newPage();
    try {
      await page.route('**/*',route=>new URL(route.request().url()).origin===origin?route.continue():route.abort());
      await page.goto(origin+'/'+path+'/?course='+course);
      await page.waitForFunction(id=>document.querySelector('form [name=course]')?.value===id,course);
      const form=page.locator('form.course-registration-form');
      const requests=[];
      page.on('request',req=>{if(req.url()===origin+'/api/registration.php') requests.push(req);});
      await form.locator('button[type=submit]').click();
      await form.getByRole('alert').waitFor();
      assert.equal(await form.locator('[name=site]').getAttribute('aria-invalid'),'true');
      assert.equal(requests.length,0);
      await form.locator('[name=site]').selectOption('Online');
      await form.locator('[name=parent]').fill('  ');
      await form.locator('[name=phone]').fill('0770000000');
      await form.locator('[name=email]').fill('qa@example.invalid');
      await form.locator('[name=consent]').check();
      await form.locator('[name=rules]').check();
      const rejected=page.waitForResponse(r=>r.url()===origin+'/api/registration.php');
      await form.locator('button[type=submit]').click();
      assert.equal((await rejected).status(),422);
      await form.locator('[name=parent][aria-invalid=true]').waitFor();
      await form.locator('[name=parent]').fill('QA Adult');
      const confirmation=page.waitForResponse(r=>r.url()===origin+'/api/registration.php');
      await form.locator('button[type=submit]').click();
      assert.equal((await confirmation).status(),201);
      await form.getByRole('status').waitFor();
      assert.equal(requests.length,2);
    } finally {await page.close();}
  });
  const sql='require getenv("REGISTRATION_APP_DIR")."/service.php"; $db=ProErudio\\Registration\\database();echo $db->query("SELECT COUNT(*) FROM requests")->fetchColumn();';
  assert.equal(execFileSync(php,[...args,'-r',sql],{env,encoding:'utf8'}).trim(),'2');

  if(process.env.REGISTRATION_QA_HYDRATION==='1') await t.test('values entered before hydration survive; Enter sends no native POST; one JSON request is accepted after hydration',async()=>{
    const page=await browser.newPage();
    let releaseScripts;
    const gate=new Promise(resolve=>{releaseScripts=resolve;});
    const submitted=[];
    page.on('request',req=>{if(req.url()===origin+'/api/registration.php')submitted.push(req);});
    try {
      await page.route('**/*',async route=>{
        if(new URL(route.request().url()).origin!==origin)return route.abort();
        if(route.request().resourceType()==='script')await gate;
        return route.continue().catch(()=>{});
      });
      await page.goto(origin+'/inscriere-cursuri-pro-erudio/?course=curs-de-limba-engleza-head-for-ketpet&group=grupa-2',{waitUntil:'commit'});
      const form=page.locator('form.course-registration-form');
      const submit=form.locator('button[type=submit]');
      await submit.waitFor();
      assert.equal(await submit.isDisabled(),true);
      const values={course:'curs-de-limba-engleza-head-for-ielts',site:'Online',parent:'QA Hydrated Adult',
        phone:'0770000011',email:'hydration@example.invalid',schedule:'După-amiază'};
      await form.locator('[name=course]').selectOption(values.course);
      await form.locator('[name=site]').selectOption(values.site);
      for(const field of ['parent','phone','email','schedule'])await form.locator('[name='+field+']').fill(values[field]);
      for(const field of ['consent','rules']) await form.locator('[name='+field+']').check();
      await form.locator('[name=email]').press('Enter');
      assert.equal(submitted.length,0);
      assert.equal(await submit.isDisabled(),true);
      releaseScripts();
      await page.waitForFunction(()=>document.querySelector('form.course-registration-form button[type=submit]')?.disabled===false);
      for(const [field,value] of Object.entries(values))assert.equal(await form.locator('[name='+field+']').inputValue(),value,field);
      for(const field of ['consent','rules'])assert.equal(await form.locator('[name='+field+']').isChecked(),true,field);
      const ack=page.waitForResponse(r=>r.url()===origin+'/api/registration.php');
      await submit.click();
      assert.equal((await ack).status(),201);
      await form.getByRole('status').waitFor();
      assert.equal(submitted.length,1);
      assert.match(submitted[0].headers()['content-type'],/^application\/json/);
      assert.equal(submitted[0].postDataJSON().course,values.course);
      assert.equal(execFileSync(php,[...args,'-r',sql],{env,encoding:'utf8'}).trim(),'3');
    } finally {releaseScripts();await page.close();}
  });

  async function consentContext() {
    const context=await browser.newContext();
    await context.route('**/*',route=>new URL(route.request().url()).origin===origin
      ? route.continue()
      : route.fulfill({status:200,contentType:'text/html',body:'<!doctype html><title>Local media fixture</title>'}));
    return context;
  }
  async function trackingState(page,status) {
    await page.waitForFunction(expected=>{
      const updates=(window.dataLayer||[]).filter(command=>command[0]==='consent'&&command[1]==='update');
      const last=updates.at(-1)?.[2];
      return last?.analytics_storage===expected&&last?.ad_storage===expected;
    },status);
  }
  await t.test('consent: a real storage event propagates grant and withdrawal to a second tab',async()=>{
    const context=await consentContext();
    try {
      const first=await context.newPage(),second=await context.newPage();
      await Promise.all([first.goto(origin+'/contact/'),second.goto(origin+'/contact/')]);
      await Promise.all([trackingState(first,'denied'),trackingState(second,'denied')]);
      await first.getByRole('button',{name:'Acceptă toate'}).click();
      await trackingState(second,'granted');
      await first.evaluate(()=>window.dispatchEvent(new Event('open-privacy-settings')));
      await first.getByRole('dialog').getByRole('button',{name:'Refuză toate'}).click();
      await trackingState(second,'denied');
      assert.equal(await second.locator('iframe[src*="google."]').count(),0);
    } finally {await context.close();}
  });
  await t.test('consent: when localStorage writes fail, tracking remains denied after accepting and reloading',async()=>{
    const context=await consentContext();
    try {
      await context.addInitScript(()=>{
        const write=Storage.prototype.setItem;
        Storage.prototype.setItem=function(key,value){
          if(this===window.localStorage)throw new DOMException('Unavailable local storage','SecurityError');
          return write.call(this,key,value);
        };
      });
      const page=await context.newPage();
      await page.goto(origin+'/contact/');
      await trackingState(page,'denied');
      await page.getByRole('button',{name:'Acceptă toate'}).click();
      await page.getByRole('button',{name:'Acceptă toate'}).waitFor({state:'hidden'});
      await trackingState(page,'denied');
      assert.equal(await page.evaluate(()=>localStorage.getItem('proerudio-consent-v1')),null);
      await page.reload();
      await trackingState(page,'denied');
      await page.getByRole('button',{name:'Refuză toate'}).waitFor();
    } finally {await context.close();}
  });
});


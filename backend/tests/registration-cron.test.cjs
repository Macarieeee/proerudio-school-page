const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { mkdtempSync, mkdirSync, rmSync, existsSync } = require('node:fs');
const { resolve, join } = require('node:path');
const { tmpdir } = require('node:os');

test('cron sees the real public_html independently of its working directory and applies retention', t => {
  const account=mkdtempSync(join(tmpdir(),'proerudio-cron-'));
  t.after(()=>rmSync(account,{recursive:true,force:true}));
  const root=join(account,'public_html');
  const storage=join(account,'private');
  mkdirSync(root);
  mkdirSync(storage,{mode:0o700});
  const app=resolve('backend/registration');
  const env={...process.env, REGISTRATION_DOCUMENT_ROOT:root, REGISTRATION_DATA_DIR:storage,
    REGISTRATION_APP_DIR:app, REGISTRATION_RETENTION_DAYS:'7', REGISTRATION_MAIL_FROM:'worker@example.invalid',
    REGISTRATION_MAIL_TO:'qa@example.invalid'};
  const php=process.env.PHP_BINARY || 'php';
  const baseArgs=['-d','disable_functions=mail'];
  if(process.env.PHP_EXTENSION_DIR) baseArgs.push('-d','extension_dir='+process.env.PHP_EXTENSION_DIR,'-d','extension=pdo_sqlite');
  function run(args,cwd,settings=env) {
    return spawnSync(php,[...baseArgs,...args],{env:settings,cwd,encoding:'utf8',windowsHide:true});
  }
  const fixture=`require getenv("REGISTRATION_APP_DIR")."/service.php";
$db=ProErudio\\Registration\\database();
$q=$db->prepare("INSERT INTO requests VALUES(?,?,NULL,?,'sent',NULL,0)");
$q->execute(['old','a',time()-8*86400]);
$q->execute(['current','b',time()]);
$db->exec("INSERT INTO limits VALUES('expired',0,1)");`;
  assert.equal(run(['-r',fixture],process.cwd()).status,0,'create synthetic fixtures');
  const worker=run([join(app,'worker.php')],account);
  assert.equal(worker.status,0,worker.stderr.trim());
  const inspect=`$db=new PDO('sqlite:'.getenv('REGISTRATION_DATA_DIR').'/registrations.sqlite');
echo json_encode([$db->query('SELECT request_key FROM requests')->fetchAll(PDO::FETCH_COLUMN),
(int)$db->query('SELECT count(*) FROM limits')->fetchColumn()]);`;
  assert.deepEqual(JSON.parse(run(['-r',inspect],account).stdout),[['current'],0]);
  const nested=join(root,'exposed');
  mkdirSync(nested);
  const illegal=run([join(app,'worker.php')],account,{...env,REGISTRATION_DATA_DIR:nested});
  assert.equal(illegal.status,1);
  assert.equal(existsSync(join(nested,'registrations.sqlite')),false);
  const unset={...env};
  delete unset.REGISTRATION_DOCUMENT_ROOT;
  assert.equal(run([join(app,'worker.php')],process.cwd(),unset).status,1,'missing CLI root must fail closed');
});

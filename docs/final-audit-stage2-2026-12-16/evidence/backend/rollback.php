<?php
declare(strict_types=1);
// Isolated fixture. Usage: run through rollback.test.cjs, which supplies a fresh account.
use function ProErudio\Registration\accept;
use function ProErudio\Registration\database;
use function ProErudio\Registration\deliverOne;

require getenv('REGISTRATION_APP_DIR') . '/worker.php';
function check(bool $value, string $message): void {
    if (!$value) throw new RuntimeException($message);
}
$db = database();
$data = [
    'kind'=>'annual', 'course'=>'curs-de-limba-engleza-head-for-ketpet', 'group'=>'',
    'site'=>'Online', 'parent'=>'QA Adult', 'phone'=>'0770000000', 'email'=>'qa@example.invalid',
    'schedule'=>'', 'consent'=>true, 'rules'=>true,
];
$first = '50000000-0000-4000-8000-000000000001';
$next = '50000000-0000-4000-8000-000000000002';
$secret = getenv('REGISTRATION_SECRET');
$now = time();
check(accept($db,$data,$first,'127.0.0.1',$secret,$now)[0] === 201, 'Initial intake');
$snapshot = getenv('REGISTRATION_DATA_DIR') . '/pre-release.sqlite';
$db->exec('VACUUM INTO ' . $db->quote($snapshot));
$copy = new PDO('sqlite:' . $snapshot);
check($copy->query('PRAGMA integrity_check')->fetchColumn() === 'ok', 'Snapshot integrity');
check((int)$copy->query('SELECT count(*) FROM requests')->fetchColumn() === 1, 'Snapshot includes initial intake');
$copy = null;
check(deliverOne($db,static fn(string $message): bool => true,$now+1), 'Simulated handoff');
check(accept($db,$data,$next,'127.0.0.1',$secret,$now+2)[0] === 201,'Post-backup intake');
$db = null;

// App rollback reconnects a compatible service release to CURRENT private storage.
$db = database();
check($db->query('PRAGMA integrity_check')->fetchColumn() === 'ok', 'Retained database integrity');
check(accept($db,$data,$next,'127.0.0.1',$secret,$now+3)[0] === 200,'Replayed receipt');
check((int)$db->query('SELECT count(*) FROM requests')->fetchColumn() === 2, 'Both submissions preserved');
check((int)$db->query("SELECT count(*) FROM requests WHERE state='sent' AND payload IS NULL")->fetchColumn() === 1,'Delivered submission kept');
check((int)$db->query("SELECT count(*) FROM requests WHERE state='queued'")->fetchColumn() === 1,'New submission kept');

// Independently restore to a third private file and reconcile the two known keys.
// The fixture has a consistent, complete post-incident snapshot with unambiguous states.
$post = getenv('REGISTRATION_DATA_DIR') . '/post-incident.sqlite';
$db->exec('VACUUM INTO ' . $db->quote($post));
$restored = getenv('REGISTRATION_DATA_DIR') . '/restored.sqlite';
check(copy($snapshot,$restored), 'Restore an offline copy');
$recovery = new PDO('sqlite:' . $restored);
$recovery->exec('ATTACH DATABASE ' . $recovery->quote($post) . ' AS recent');
$different = (int)$recovery->query('SELECT count(*) FROM requests AS a JOIN recent.requests AS b USING(request_key) WHERE a.digest <> b.digest')->fetchColumn();
check($different===0, 'No conflicting keys in synthetic fixture');
$recovery->exec('BEGIN IMMEDIATE');
$recovery->exec('INSERT OR REPLACE INTO requests SELECT * FROM recent.requests');
$recovery->exec('INSERT OR REPLACE INTO limits SELECT * FROM recent.limits');
$recovery->exec('COMMIT');
$recovery->exec('DETACH DATABASE recent');
check($recovery->query('PRAGMA integrity_check')->fetchColumn()==='ok','Recovered snapshot integrity');
check((int)$recovery->query('SELECT count(*) FROM requests')->fetchColumn()===2,'Restored both requests');
check((int)$recovery->query("SELECT count(*) FROM requests WHERE state='sent' AND payload IS NULL")->fetchColumn()===1,'Restored handoff state');
check(accept($recovery,$data,$next,'127.0.0.1',$secret,$now+4)[0]===200,'Recovered receipt still idempotent');
echo 'ok';

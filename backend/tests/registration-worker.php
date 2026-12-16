<?php
declare(strict_types=1);

use function ProErudio\Registration\{database,deliverOne};

require dirname(__DIR__).'/registration/worker.php';
$db=database();
$mode=$argv[1];
if ($mode === 'count') { echo $db->query('SELECT COUNT(*) FROM requests')->fetchColumn(); exit; }
if ($mode === 'delivery') {
    $sent=0;
    $now=time();
    $once=static function(string $body) use (&$sent):bool {
        if (!str_contains($body,'qa@example.invalid') || !str_contains($body,'Curs:')) throw new RuntimeException('Unexpected email body');
        $sent++;
        return true;
    };
    if (!deliverOne($db,static fn()=>false,$now)) exit(2);
    if (deliverOne($db,$once,$now+60)) exit(3);
    if (!deliverOne($db,$once,$now+601)) exit(4);
    if (deliverOne($db,$once,$now+603)) exit(5);
    if ($sent!==1 || $db->query("SELECT COUNT(*) FROM requests WHERE state='sent' AND payload IS NULL")->fetchColumn()!=1) exit(6);
    echo 'ok';
    exit;
}
exit(1);


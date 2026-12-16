<?php
declare(strict_types=1);

namespace ProErudio\Registration;

use PDO;
use Throwable;

require_once __DIR__ . '/service.php';

// Persist a claim before handing mail to the MTA. A crash during handoff leaves
// a 'sending' record for operator reconciliation, never an automatic duplicate.
function deliverOne(PDO $db, callable $send, int $now): bool {
    $db->exec('BEGIN IMMEDIATE');
    try {
        $query=$db->prepare("SELECT * FROM requests WHERE state='queued' AND (attempted IS NULL OR attempted<=?) ORDER BY created LIMIT 1");
        $query->execute([$now-600]);
        $row=$query->fetch(PDO::FETCH_ASSOC);
        if ($row) {
            $update=$db->prepare("UPDATE requests SET state='sending',attempted=?,attempts=attempts+1 WHERE request_key=?");
            $update->execute([$now,$row['request_key']]);
        }
        $db->exec('COMMIT');
    } catch (Throwable $e) { $db->exec('ROLLBACK'); throw $e; }
    if (!$row) return false;
    $payload=json_decode($row['payload'],true,flags:JSON_THROW_ON_ERROR);
    $course=catalog()[$payload['course']] ?? ['title'=>$payload['course'],'groups'=>[]];
    $groups=array_column($course['groups'],'label','id');
    $message=implode("\n",[
        'Cerere: '.$row['request_key'], 'Program: '.$payload['kind'], 'Curs: '.$course['title'],
        'Grupă: '.($groups[$payload['group']] ?? 'Fără preferință'), 'Sediu: '.$payload['site'],
        'Preferințe orar: '.$payload['schedule'], 'Adult de contact: '.$payload['parent'],
        'Telefon: '.$payload['phone'], 'Email: '.$payload['email'], 'Adultul a confirmat folosirea datelor sale pentru răspuns și citirea regulamentului.',
    ]);
    if ($send($message)) {
        $update=$db->prepare("UPDATE requests SET state='sent',payload=NULL WHERE request_key=?");
    } else {
        $state=(int)$row['attempts']>=4?'failed':'queued';
        $update=$db->prepare("UPDATE requests SET state='$state' WHERE request_key=?");
    }
    $update->execute([$row['request_key']]);
    return true;
}

if (PHP_SAPI === 'cli' && realpath($_SERVER['SCRIPT_FILENAME']) === __FILE__) {
    try {
        $db=database();
        $now=time();
        $retention=retentionDays();
        $db->prepare('DELETE FROM requests WHERE created < ?')->execute([$now-86400*$retention]);
        $db->prepare('DELETE FROM limits WHERE window_start < ?')->execute([$now-3600]);
        $recipient=setting('REGISTRATION_MAIL_TO');
        $sender=setting('REGISTRATION_MAIL_FROM');
        foreach ([$recipient,$sender] as $address) if (!filter_var($address,FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/',$address)) throw new \RuntimeException('Configure email');
        for ($i=0;$i<30;$i++) {
            if (!deliverOne($db,static fn(string $text): bool => mail($recipient,'Solicitare inscriere Pro Erudio',$text,[
                'From'=>$sender, 'Content-Type'=>'text/plain; charset=UTF-8',
            ]),$now)) break;
        }
        $pending=(int)$db->query("SELECT COUNT(*) FROM requests WHERE state IN ('sending','failed')")->fetchColumn();
        if ($pending) { fwrite(STDERR,"Registration queue needs operator review: $pending\n"); exit(2); }
    } catch (Throwable) { fwrite(STDERR,"Registration worker unavailable; verify configuration and storage.\n"); exit(1); }
}


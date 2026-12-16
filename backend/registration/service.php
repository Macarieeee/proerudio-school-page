<?php
declare(strict_types=1);

namespace ProErudio\Registration;

use PDO;
use RuntimeException;
use Throwable;

function setting(string $name): string {
    $value = getenv($name);
    if ($value === false || $value === '') throw new RuntimeException("Missing registration configuration");
    return $value;
}

function database(): PDO {
    $dir = realpath(setting('REGISTRATION_DATA_DIR'));
    // Cron has no web server request context and can start in the account's home.
    $documentRoot = PHP_SAPI === 'cli'
        ? setting('REGISTRATION_DOCUMENT_ROOT')
        : ($_SERVER['DOCUMENT_ROOT'] ?? '');
    $root = $documentRoot !== '' ? realpath($documentRoot) : false;
    if (!$dir || !is_dir($dir) || !$root || !is_dir($root)) {
        throw new RuntimeException('Configure private storage and the public document root');
    }
    $storagePath = DIRECTORY_SEPARATOR === '\\' ? strtolower($dir) : $dir;
    $publicPath = DIRECTORY_SEPARATOR === '\\' ? strtolower($root) : $root;
    if ($storagePath === $publicPath || str_starts_with($storagePath, rtrim($publicPath, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR)) {
        throw new RuntimeException('Registration data needs a private directory');
    }
    $filename = $dir . DIRECTORY_SEPARATOR . 'registrations.sqlite';
    if (is_link($filename)) {
        throw new RuntimeException('Registration data needs a private directory');
    }
    umask(0077);
    $db = new PDO('sqlite:' . $filename, null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
    $db->exec('PRAGMA busy_timeout = 5000');
    $db->exec('PRAGMA secure_delete = ON');
    $db->exec('CREATE TABLE IF NOT EXISTS requests (
        request_key TEXT PRIMARY KEY, digest TEXT NOT NULL, payload TEXT,
        created INTEGER NOT NULL, state TEXT NOT NULL, attempted INTEGER, attempts INTEGER NOT NULL DEFAULT 0
    )');
    $db->exec('CREATE TABLE IF NOT EXISTS limits (client TEXT PRIMARY KEY, window_start INTEGER NOT NULL, hits INTEGER NOT NULL)');
    return $db;
}

function retentionDays(): int {
    $days = filter_var(setting('REGISTRATION_RETENTION_DAYS'), FILTER_VALIDATE_INT, ['options'=>['min_range'=>1,'max_range'=>365]]);
    if (!$days) throw new RuntimeException('Configure registration retention');
    return $days;
}

function catalog(): array {
    return array_column(json_decode(file_get_contents(__DIR__ . '/course-catalog.json'), true, flags: JSON_THROW_ON_ERROR), null, 'id');
}

function validate(array $body, array $courses): array {
    $data = [];
    foreach (['kind','course','group','site','parent','phone','email','schedule'] as $name) {
        $data[$name] = is_string($body[$name] ?? null) ? trim($body[$name]) : '';
    }
    $errors = [];
    if (!in_array($data['kind'], ['annual','summer'], true)) $errors['kind'] = 'Tip de cerere necunoscut.';
    $course = $courses[$data['course']] ?? null;
    if (!$course || $course['kind'] !== $data['kind']) $errors['course'] = 'Alege un curs din listă.';
    if ($data['group'] !== '' && !in_array($data['group'], array_column($course['groups'] ?? [], 'id'), true)) $errors['group'] = 'Alege o grupă din listă.';
    if (!in_array($data['site'], ['Coșbuc','Orizont','Online','Fără preferință'], true)) $errors['site'] = 'Alege sediul preferat.';
    if (!preg_match('/\A[^\p{C}]{2,100}\z/u', $data['parent'])) $errors['parent'] = 'Completează numele adultului de contact.';
    if (!preg_match('/\A\+?[0-9 ()-]{7,28}\z/', $data['phone']) || !preg_match('/\A\d{7,15}\z/', preg_replace('/\D/', '', $data['phone']))) $errors['phone'] = 'Introdu un număr de telefon valid.';
    if (strlen($data['email']) > 254 || !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) $errors['email'] = 'Introdu o adresă de e-mail validă.';
    if (!preg_match('/\A[^\p{C}]{0,180}\z/u', $data['schedule'])) $errors['schedule'] = 'Folosește cel mult 180 de caractere pentru preferințele de orar.';
    foreach (['consent','rules'] as $name) {
        $data[$name] = ($body[$name] ?? false) === true;
        if (!$data[$name]) $errors[$name] = 'Confirmarea este necesară.';
    }
    return [$data,$errors];
}

// One SQLite write transaction reserves the key, consumes the IP quota and creates
// the private outbox item. A lost HTTP response can be replayed after commit.
function accept(PDO $db, array $body, string $key, string $ip, string $secret, int $now): array {
    if (strlen($secret) < 32) throw new RuntimeException('Configure registration secret');
    if (!preg_match('/\A[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}\z/i', $key)) return [400, ['error'=>'Cerere invalidă.']];
    if (($body['website'] ?? '') !== '') return [422,['error'=>'Cererea nu a fost acceptată.']];
    [$data,$errors] = validate($body, catalog());
    $json = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    $digest = hash_hmac('sha256', $json, $secret);
    $client = hash_hmac('sha256',$ip,$secret);
    $db->exec('BEGIN IMMEDIATE');
    try {
        $query = $db->prepare('SELECT digest FROM requests WHERE request_key=?');
        $query->execute([$key]);
        $previous = $query->fetchColumn();
        if ($previous !== false) {
            $result = hash_equals($previous,$digest) ? [200,['status'=>'received']] : [409,['error'=>'Datele cererii s-au schimbat. Verifică formularul.']];
        } else {
            $quota = $db->prepare('INSERT INTO limits VALUES(?,?,1) ON CONFLICT(client) DO UPDATE SET
                hits=CASE WHEN window_start <= ? THEN 1 ELSE hits+1 END,
                window_start=CASE WHEN window_start <= ? THEN excluded.window_start ELSE window_start END');
            $quota->execute([$client,$now,$now-3600,$now-3600]);
            $query = $db->prepare('SELECT hits FROM limits WHERE client=?');
            $query->execute([$client]);
            if ((int)$query->fetchColumn() > 10) $result = [429,['error'=>'Ai trimis mai multe cereri. Încearcă din nou peste o oră.']];
            elseif ($errors) $result = [422,['errors'=>$errors]];
            else {
                $insert=$db->prepare("INSERT INTO requests(request_key,digest,payload,created,state) VALUES(?,?,?,?,'queued')");
                $insert->execute([$key,$digest,$json,$now]);
                $result = [201,['status'=>'received']];
            }
        }
        $db->exec('COMMIT');
        return $result;
    } catch (Throwable $e) {
        $db->exec('ROLLBACK');
        throw $e;
    }
}


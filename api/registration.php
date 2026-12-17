<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
function respond(int $status, array $data): never {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST'); respond(405,['error'=>'Folosește formularul de înscriere.']);
}
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') respond(415,['error'=>'Format neacceptat.']);
try {
    $origin = getenv('REGISTRATION_ORIGIN');
    $app = getenv('REGISTRATION_APP_DIR');
    if (!$app || !$origin) respond(503,['error'=>'Formularul este temporar indisponibil. Contactează secretariatul.']);
    if (($_SERVER['HTTP_ORIGIN'] ?? '') !== $origin) respond(403,['error'=>'Originea cererii nu este permisă.']);
    if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 8192) respond(413,['error'=>'Cererea este prea mare.']);
    $raw = file_get_contents('php://input',false,null,0,8193);
    if ($raw === false || strlen($raw)>8192) respond(413,['error'=>'Cererea este prea mare.']);
    $body = json_decode($raw,true,8);
    if (!is_array($body) || array_is_list($body)) respond(400,['error'=>'Date invalide.']);
    require $app . '/service.php';
    ProErudio\Registration\retentionDays();
    [$code,$data] = ProErudio\Registration\accept(ProErudio\Registration\database(),$body,$_SERVER['HTTP_IDEMPOTENCY_KEY'] ?? '',$_SERVER['REMOTE_ADDR'] ?? '',ProErudio\Registration\setting('REGISTRATION_SECRET'),time());
    if ($code === 429) header('Retry-After: 3600');
    respond($code,$data);
} catch (Throwable) {
    error_log('registration: storage or configuration unavailable');
    respond(503,['error'=>'Cererea nu a putut fi confirmată. Poți reîncerca.']);
}


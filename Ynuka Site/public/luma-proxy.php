<?php
/**
 * Relais vers l'agenda public Luma pour l'hébergement Apache (équivalent du
 * rewrite « /luma-api » de vercel.json). Appelé via .htaccess :
 *   /luma-api/calendar/get-items?calendar_api_id=…&period=future
 * Seul cet agenda, en lecture, est accessible.
 */
declare(strict_types=1);

const CALENDAR_ID = 'cal-wd1NdDJfLuRoIBV'; // même valeur que src/config/luma.ts
const CACHE_SECONDS = 300;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=' . CACHE_SECONDS);

function fail(int $status, string $message): void
{
    http_response_code($status);
    header('Cache-Control: no-store');
    echo json_encode(['error' => $message]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    fail(405, 'Method not allowed');
}

$param = static fn (string $key): string => is_string($_GET[$key] ?? null) ? $_GET[$key] : '';

$query = [
    'calendar_api_id' => CALENDAR_ID,
    'period' => $param('period') === 'past' ? 'past' : 'future',
    'pagination_limit' => max(1, min(50, (int) ($param('pagination_limit') ?: 50))),
];
$cursor = $param('pagination_cursor');
if ($cursor !== '') {
    if (!preg_match('/^[\w\-=+\/.:]{1,300}$/', $cursor)) {
        fail(400, 'Invalid cursor');
    }
    $query['pagination_cursor'] = $cursor;
}

$url = 'https://api.luma.com/calendar/get-items?' . http_build_query($query);
$cacheFile = sys_get_temp_dir() . '/ynuka-luma-' . md5($url) . '.json';

if (is_file($cacheFile) && time() - filemtime($cacheFile) < CACHE_SECONDS) {
    readfile($cacheFile);
    exit;
}

$curl = curl_init($url);
curl_setopt_array($curl, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 10,
    CURLOPT_CONNECTTIMEOUT => 5,
    CURLOPT_HTTPHEADER => ['Accept: application/json'],
    CURLOPT_USERAGENT => 'YnukaLabs-Site/1.0 (+https://ynukalabs.com)',
]);
$body = curl_exec($curl);
$status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);

if (is_string($body) && $status === 200 && is_array(json_decode($body, true))) {
    @file_put_contents($cacheFile, $body, LOCK_EX);
    echo $body;
    exit;
}

// Luma indisponible : mieux vaut un agenda un peu ancien que rien.
if (is_file($cacheFile)) {
    readfile($cacheFile);
    exit;
}
fail(502, 'Luma is unavailable');

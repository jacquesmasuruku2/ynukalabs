<?php
/**
 * Aperçu de partage des pages de détail (WhatsApp, Facebook, LinkedIn, Telegram, X…).
 * Ces robots n'exécutent pas JavaScript : .htaccess les envoie ici, et eux seuls.
 * On lit le contenu publié dans l'API, puis on remplace les métadonnées de index.html.
 * En cas de problème, la page normale est servie telle quelle.
 */
declare(strict_types=1);

const SITE = 'https://ynukalabs.com';
const API = 'https://admin.ynukalabs.com/api/';
const CACHE_SECONDS = 600;

/** type => [ressource, paramètre, champ image] */
const TYPES = [
    'blog' => ['articles', 'id', 'mainImageUrl'],
    'projects' => ['projects', 'slug', 'featuredImage'],
    'events' => ['events', 'id', 'imageUrl'],
    'opportunities' => ['opportunities', 'id', 'coverUrl'],
];

header('Content-Type: text/html; charset=utf-8');
header('Vary: User-Agent');

$html = (string) @file_get_contents(__DIR__ . '/index.html');
$type = is_string($_GET['type'] ?? null) ? $_GET['type'] : '';
$key = is_string($_GET['key'] ?? null) ? $_GET['key'] : '';

if (!isset(TYPES[$type]) || !preg_match('/^[\w-]{1,200}$/', $key)) {
    echo $html;
    exit;
}

function fetchItem(string $resource, string $param, string $key): ?array
{
    $url = API . $resource . '?' . http_build_query([$param => $key]);
    $cache = sys_get_temp_dir() . '/ynuka-share-' . md5($url) . '.json';
    $body = is_file($cache) && time() - filemtime($cache) < CACHE_SECONDS ? file_get_contents($cache) : false;

    if ($body === false) {
        $curl = curl_init($url);
        curl_setopt_array($curl, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 6,
            CURLOPT_CONNECTTIMEOUT => 3,
            CURLOPT_HTTPHEADER => ['Accept: application/json'],
        ]);
        $body = curl_exec($curl);
        if (!is_string($body) || curl_getinfo($curl, CURLINFO_RESPONSE_CODE) !== 200) {
            return null;
        }
        @file_put_contents($cache, $body, LOCK_EX);
    }

    $data = json_decode($body, true);
    if (is_array($data) && isset($data[0]) && is_array($data[0])) {
        $data = $data[0];
    }
    return is_array($data) && is_string($data['title'] ?? null) && $data['title'] !== '' ? $data : null;
}

function plainText(mixed $value, int $max): string
{
    if (!is_string($value)) {
        return '';
    }
    $text = html_entity_decode(strip_tags(str_replace('<', ' <', $value)), ENT_QUOTES | ENT_HTML5, 'UTF-8');
    $text = trim((string) preg_replace('/\s+/u', ' ', $text));
    if (preg_match('/^.{' . $max . '}/us', $text, $m) && $m[0] !== $text) {
        return rtrim($m[0]) . '…';
    }
    return $text;
}

[$resource, $param, $imageField] = TYPES[$type];
$item = fetchItem($resource, $param, $key);
if ($item === null) {
    echo $html;
    exit;
}

$values = ['title' => plainText($item['title'], 140) . ' | Ynuka Labs'];
$description = plainText(($item['excerpt'] ?? null) ?: ($item['description'] ?? null) ?: ($item['content'] ?? null), 200);
if ($description !== '') {
    $values['description'] = $description;
}
$image = $item[$imageField] ?? null;
if (is_string($image) && $image !== '') {
    $image = str_starts_with($image, '/') ? SITE . $image : $image;
    if (preg_match('#^https://#', $image)) {
        $values['image'] = $image;
    }
}
$values['url'] = SITE . "/$type/$key";
$values['type'] = $type === 'blog' ? 'article' : 'website';

foreach ($values as $name => $value) {
    $safe = htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $html = (string) preg_replace_callback(
        '/(<meta (?:property="og:|name="twitter:|name=")' . $name . '" content=")[^"]*(")/',
        static fn (array $m): string => $m[1] . $safe . $m[2],
        $html
    );
    if ($name === 'title') {
        $html = (string) preg_replace_callback('/(<title>)[^<]*(<\/title>)/', static fn (array $m): string => $m[1] . $safe . $m[2], $html);
    }
    if ($name === 'url') {
        $html = (string) preg_replace_callback('/(<link rel="canonical" href=")[^"]*(")/', static fn (array $m): string => $m[1] . $safe . $m[2], $html);
    }
}

echo $html;

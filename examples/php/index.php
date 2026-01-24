<?php
// Simple PHP example to serve index and provide a sample API
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if ($uri === '/api/health') {
    header('Content-Type: application/json');
    echo json_encode(['status' => 'ok', 'service' => 'passionis-examples-php']);
    exit();
}
// Otherwise serve the static file from project root
$root = realpath(__DIR__ . '/../');
$path = $root . $uri;
if (is_dir($path)) {
    $path = rtrim($path, '/') . '/index.html';
}
if (file_exists($path)) {
    $mime = mime_content_type($path);
    header('Content-Type: ' . $mime);
    readfile($path);
    exit();
}
http_response_code(404);
echo "404 Not Found";
?>

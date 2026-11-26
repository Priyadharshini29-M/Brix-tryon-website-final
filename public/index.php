<?php
declare(strict_types=1);

// php -S: let the built-in server serve real files (css, js, images) itself.
if (PHP_SAPI === 'cli-server') {
    $file = __DIR__ . rawurldecode(parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH));
    if (is_file($file) && realpath($file) !== __FILE__) {
        return false;
    }
}

require __DIR__ . '/../app/helpers.php';
require __DIR__ . '/../app/ui.php';

$path = rtrim(parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/', '/') ?: '/';
$GLOBALS['current_path'] = $path;

// Lead capture / newsletter endpoint.
if ($path === '/api/lead') {
    require __DIR__ . '/../app/lead.php';
    exit;
}

// path => [view, <title>, <meta description>]
$routes = [
    '/' => ['pages/home', 'Brix Try-On | AI virtual try-on for Shopify fashion stores', 'Shoppers upload one photo and see your clothes on themselves. AI virtual try-on for Shopify fashion stores.'],
    '/pricing' => ['pages/pricing', 'Pricing | Brix Try-On', 'Simple credit-based pricing for AI virtual try-on.'],
    '/examples' => ['pages/examples', 'Examples | Brix Try-On', 'See real garments on real shoppers with Brix Try-On.'],
    '/merchant-controls' => ['pages/merchant-controls', 'Merchant solutions | Brix Try-On', 'Merchant controls, analytics and lead capture for Brix Try-On.'],
    '/integrations' => ['pages/integrations', 'Integrations | Brix Try-On', 'Connect Brix Try-On with your Shopify store and tools.'],
    '/terms-of-service' => ['pages/terms-of-service', 'Terms of Use | Brix Try-On', 'Terms of Use for Brix Try-On.'],
    '/privacy-policy' => ['pages/privacy-policy', 'Privacy Policy | Brix Try-On', 'Privacy Policy for Brix Try-On.'],
];

if (!isset($routes[$path])) {
    http_response_code(404);
    $view = 'pages/404';
    $page_title = 'Page not found | Brix Try-On';
    $page_desc = '';
} else {
    [$view, $page_title, $page_desc] = $routes[$path];
}

$content = render($view);
require __DIR__ . '/../app/views/layout/main.php';

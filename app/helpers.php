<?php
declare(strict_types=1);

/** Core helpers shared by every view. */

const SUPPORT_EMAIL = 'support@tryon.thebrix.io';
const SHOPIFY_URL = 'https://apps.shopify.com/brix-tryon?search_id=9da4d079-2a42-49ea-a952-d409ea67ee0d&surface_detail=brix+try+on&surface_inter_position=1&surface_intra_position=5&surface_type=search';
const REVIEWS_URL = SHOPIFY_URL . '#adp-reviews';

/** HTML-escape a value. */
function e(mixed $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/** Site-relative URL. url('/pricing'), url('/#faq'). */
function url(string $path = '/'): string
{
    return $path === '' ? '/' : $path;
}

/** Path to a file under public/assets. */
function asset(string $path): string
{
    $file = __DIR__ . '/../public/assets/' . ltrim($path, '/');
    $v = is_file($file) ? '?v=' . filemtime($file) : '';
    return '/assets/' . ltrim($path, '/') . $v;
}

/** Path to an image under public/assets/img (no cache-busting query). */
function img(string $path): string
{
    return '/assets/img/' . ltrim($path, '/');
}

/** Load a data file from app/data (returns whatever the file returns). */
function data(string $name): mixed
{
    static $cache = [];
    return $cache[$name] ??= require __DIR__ . '/data/' . $name . '.php';
}

/** Inline Lucide icon. $name is the lucide-react component name, e.g. 'ArrowRight', 'CheckCircle2'. */
function icon(string $name, int $size = 24, string $class = '', float $stroke = 2): string
{
    $icons = data('icons');
    $inner = $icons[$name] ?? '';
    $cls = $class !== '' ? ' class="' . e($class) . '"' : '';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' . $stroke . '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' . $cls . '>' . $inner . '</svg>';
}

/** Render a view file from app/views with variables extracted. Returns the HTML. */
function render(string $view, array $vars = []): string
{
    extract($vars, EXTR_SKIP);
    ob_start();
    require __DIR__ . '/views/' . $view . '.php';
    return (string) ob_get_clean();
}

/** Echo a view (partial/section) in place. */
function partial(string $view, array $vars = []): void
{
    echo render($view, $vars);
}

/** Attribute string enabling the scroll-reveal animation (replaces framer-motion whileInView). */
function reveal(int|float $delay = 0, string $dir = 'up'): string
{
    $d = $delay > 0 ? ' data-reveal-delay="' . (int) round($delay * 1000) . '"' : '';
    return ' data-reveal="' . e($dir) . '"' . $d;
}

/** Whether $path is the current request path (for nav highlighting). */
function is_current(string $path): bool
{
    return ($GLOBALS['current_path'] ?? '/') === $path;
}

<?php
/**
 * Site configuration. Values come from environment variables, or from app/config.local.php
 * (git-ignored; copy config.local.php.example).
 *
 * LEADS_SHEET_URL  Google Apps Script web-app URL (https://script.google.com/macros/s/.../exec)
 * LEADS_SHEET_KEY  optional: the SECRET set in the Apps Script (sent as ?key=...)
 * LEAD_NOTIFY_EMAIL optional: also email every lead
 */
$config = [
    'LEADS_SHEET_URL' => getenv('LEADS_SHEET_URL') ?: '',
    'LEADS_SHEET_KEY' => getenv('LEADS_SHEET_KEY') ?: '',
    'LEAD_NOTIFY_EMAIL' => getenv('LEAD_NOTIFY_EMAIL') ?: '',
];

$local = __DIR__ . '/config.local.php';
if (is_file($local)) {
    $config = array_merge($config, array_filter((array) require $local, fn($v) => $v !== '' && $v !== null));
}

return $config;

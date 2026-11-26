# Brix Try-On website (PHP)

Server-rendered PHP site styled with Tailwind CSS v4, with small vanilla-JS behaviours (no React).

## Layout
- `public/` – web root: `index.php` (router), `.htaccess`, `assets/` (img, built `css/app.css`, `js/app.js`, `js/modules/*.js`)
- `app/helpers.php`, `app/ui.php` – helpers and UI components (btn, badge, accordion, pricing_card, icon…)
- `app/views/{layout,sections,pages}` – templates; routes are defined in `public/index.php`
- `app/data/` – shared data (assets, examples, icons, legal)
- `app/lead.php` – `POST /api/lead` stores sign-ups in `storage/leads.jsonl` (set `LEAD_NOTIFY_EMAIL` to also email them)
- `resources/css/app.css` – Tailwind source

## Develop
    npm install
    npm run css:watch      # rebuild CSS on change
    npm run serve          # php -S localhost:8000 -t public public/index.php

Run `npm run build` before deploying (Node is only needed at build time). Point Apache/Nginx at `public/`.

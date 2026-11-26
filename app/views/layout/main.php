<!doctype html>
<html lang="en" class="no-js">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title><?= e($page_title) ?></title>
  <?php if (!empty($page_desc)): ?><meta name="description" content="<?= e($page_desc) ?>" /><?php endif; ?>
  <link rel="icon" type="image/png" href="/assets/img/logo/brix-logo.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500;1,600;1,700&display=swap" />
  <link rel="stylesheet" href="<?= e(asset('css/app.css')) ?>" />
  <script>document.documentElement.classList.remove('no-js')</script>
</head>
<body>
  <?php partial('layout/navbar'); ?>
  <main id="top"><?= $content ?></main>
  <?php partial('layout/footer'); ?>
  <?php partial('layout/access-modal'); ?>
  <script src="<?= e(asset('js/app.js')) ?>" defer></script>
  <?php foreach (glob(__DIR__ . '/../../../public/assets/js/modules/*.js') ?: [] as $mod): ?>
  <script src="<?= e(asset('js/modules/' . basename($mod))) ?>" defer></script>
  <?php endforeach; ?>
</body>
</html>

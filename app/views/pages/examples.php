<?php
$ex = data('examples');
$CATEGORIES = $ex['categories'];
$examples = $ex['examples'];
$PAGE_SIZE = 20;

$op = function (string $sym, float $delay, string $cls): string {
    return '<span aria-hidden="true" class="pointer-events-none absolute z-10 ' . $cls . '"><span' . reveal($delay, 'scale') . ' class="flex h-7 w-7 items-center justify-center rounded-full bg-[#C93B83] text-sm font-bold leading-none text-white shadow-md ring-2 ring-white">' . $sym . '</span></span>';
};
$img = function (string $src, string $alt, string $cls): string {
    return '<img src="' . e($src) . '" alt="' . e($alt) . '" loading="lazy" data-ex-img class="object-cover ' . $cls . '" />';
};
$chip = 'rounded-full border border-[#C93B83]/20 bg-white px-3 py-1 text-xs font-semibold text-[#2B2440]';
$opCls = 'flex h-6 w-6 items-center justify-center rounded-full bg-[#C93B83] text-xs font-bold text-white';
?>
<div data-examples-page class="relative overflow-hidden bg-gradient-to-b from-[#C93B83]/12 via-white to-[#C93B83]/10">
  <div aria-hidden="true" class="animate-float pointer-events-none absolute -left-40 top-20 h-[460px] w-[460px] rounded-full bg-[#C93B83]/20 blur-3xl"></div>
  <div aria-hidden="true" class="animate-float pointer-events-none absolute -right-40 top-[30%] h-[520px] w-[520px] rounded-full bg-[#bf5c8e]/20 blur-3xl [animation-delay:-5s]"></div>
  <div aria-hidden="true" class="animate-float pointer-events-none absolute -left-20 top-[65%] h-[420px] w-[420px] rounded-full bg-[#bf5c8e]/20 blur-3xl [animation-delay:-8s]"></div>

  <section class="relative py-8 sm:py-10 bg-[#F8F7FB] to-white text-white">
    <?php container_open(); ?>
      <div class="mx-auto max-w-3xl text-center">
        <span<?= reveal() ?> class="inline-flex items-center gap-2 rounded-full border border-[#C93B83]/25 bg-white/70 px-4 py-1.5 text-xs font-bold uppercase tracking-[.18em] text-[#C93B83] backdrop-blur"><?= icon('Sparkles', 13) ?> Examples</span>
        <h1<?= reveal(0.1) ?> class="mt-4 text-3xl leading-tight text-[#2B2440] sm:text-4xl lg:text-5xl ">
          Real garments. Real people.
          <span class="text-[#c93b83] font-bold italic font-['Poppins']">Nothing retouched.</span>
        </h1>
      </div>
    <?php container_close(); ?>
  </section>

  <section class="relative pb-8 bg-[#F8F7FB] to-white text-white">
    <?php container_open(); ?>
      <h2<?= reveal() ?> class="text-center text-xl font-bold text-[#2B2440]">All examples</h2>

      <div<?= reveal() ?> class="mx-auto mt-2 max-w-2xl text-center">
        <p class="text-[13px] leading-7 text-[#5C5675]">Every card shows the same three things: the brand’s garment photo, the shopper’s own photo, and the try-on made from them.</p>
        <div class="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span class="<?= $chip ?>">Garment</span>
          <span class="<?= $opCls ?>">+</span>
          <span class="<?= $chip ?>">Shopper photo</span>
          <span class="<?= $opCls ?>">=</span>
          <span class="<?= $chip ?> border-[#C93B83] text-[#C93B83]">AI try-on</span>
        </div>
      </div>

      <div data-ex-tabs role="tablist" class="-mx-4 mt-6 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 py-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
        <?php foreach ($CATEGORIES as $i => $c): $on = $i === 0; ?>
          <button type="button" role="tab" data-ex-tab="<?= e($c) ?>" aria-selected="<?= $on ? 'true' : 'false' ?>" class="relative shrink-0 snap-start whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition <?= $on ? 'border-transparent text-white' : 'border-[#2B2440]/15 bg-white/80 text-[#2B2440] hover:border-[#C93B83]/50' ?>">
            <span data-ex-pill class="absolute inset-0 rounded-full bg-gradient-to-r from-[#C93B83] to-[#bf5c8e] shadow-[0_10px_24px_-10px_rgba(201,59,131,0.8)] <?= $on ? '' : 'hidden' ?>"></span>
            <span class="relative"><?= e($c) ?></span>
          </button>
        <?php endforeach; ?>
      </div>

      <div data-ex-grid data-page-size="<?= $PAGE_SIZE ?>" class="mt-6 grid gap-6 lg:grid-cols-2">
        <?php foreach ($examples as $item): $look = $item['looks'][0]; ?>
          <div data-ex-card data-category="<?= e($item['category']) ?>"<?= reveal() ?> class="group rounded-3xl bg-gradient-to-br from-[#C93B83]/30 to-[#bf5c8e]/30 p-[1.5px] shadow-[0_18px_44px_-24px_rgba(63,148,236,0.55)] transition-[background,box-shadow,transform] duration-500 hover:-translate-y-2 hover:from-[#C93B83] hover:to-[#bf5c8e] hover:shadow-[0_28px_60px_-24px_rgba(201,59,131,0.55)]">
            <article class="h-full overflow-hidden rounded-[22px] bg-white p-4 sm:p-5">
              <div class="mb-4 flex items-baseline justify-between gap-3">
                <h3 class="text-base font-bold text-[#2B2440]"><?= e($item['title']) ?></h3>
                <p class="shrink-0 text-[11px] text-[#5C5675]">Try on · Size <?= e($item['size']) ?></p>
              </div>

              <div class="grid grid-cols-2 gap-5 sm:grid-cols-[1fr_1fr_1.3fr]">
                <figure>
                  <div class="overflow-hidden rounded-2xl bg-[#F3F0F7]">
                    <div<?= reveal(0.1, 'scale') ?>><?= $img($item['garment'], $item['title'] . ' garment', 'aspect-[3/4] w-full') ?></div>
                  </div>
                  <figcaption class="mt-2 text-center text-[11px] font-semibold text-[#5C5675]">Garment</figcaption>
                </figure>

                <figure class="relative">
                  <div class="overflow-hidden rounded-2xl bg-[#F3F0F7]">
                    <div<?= reveal(0.5) ?>><?= $img($look['shopper'], 'Shopper photo', 'aspect-[3/4] w-full') ?></div>
                  </div>
                  <figcaption class="mt-2 text-center text-[11px] font-semibold text-[#5C5675]">Shopper</figcaption>
                  <?= $op('+', 0.4, '-left-[24px] top-[calc(50%-14px)]') ?>
                </figure>

                <figure class="relative col-span-2 mx-auto w-full max-w-[240px] sm:col-span-1 sm:max-w-none">
                  <div class="relative overflow-hidden rounded-2xl bg-[#F3F0F7] ring-2 ring-[#C93B83]/60 shadow-[0_18px_40px_-20px_rgba(201,59,131,0.6)]">
                    <div<?= reveal(0.9, 'scale') ?>><?= $img($look['tryon'], $item['title'] . ' try-on result', 'aspect-[3/4] w-full transition-transform duration-700 group-hover:scale-105') ?></div>
                    <span<?= reveal(1.2, 'scale') ?> class="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-bold text-[#C93B83] shadow-sm"><?= icon('Sparkles', 10) ?> AI preview</span>
                  </div>
                  <figcaption class="mt-2 text-center text-[11px] font-bold text-[#C93B83]">Try on</figcaption>
                  <?= $op('=', 0.8, '-top-[18px] left-1/2 -translate-x-1/2 sm:-left-[24px] sm:top-[calc(50%-14px)] sm:translate-x-0') ?>
                </figure>
              </div>
            </article>
          </div>
        <?php endforeach; ?>
      </div>

      <div data-ex-more class="mt-6 text-center" hidden>
        <?= btn('Show all <span data-ex-count></span> examples', ['variant' => 'outline', 'attrs' => ['data-ex-showall' => true]]) ?>
      </div>

      <p<?= reveal() ?> class="mx-auto mt-8 max-w-2xl text-center text-sm leading-7 text-[#5C5675]">The way a product photo is shot can affect results, so try-on is enabled only where results hold up.</p>
    <?php container_close(); ?>
  </section>

  <section class="relative pb-10 pt-4 sm:pb-12">
    <?php container_open(); ?>
      <div<?= reveal() ?> class="relative mx-auto max-w-3xl overflow-hidden rounded-[32px] border border-white/60 p-6 text-center shadow-[0_30px_80px_-40px_rgba(201,59,131,0.6)] sm:p-8">
        <div aria-hidden="true" class="animate-gradient absolute inset-0" style="background-image:linear-gradient(120deg,#C93B83,#bf5c8e,#C93B83);background-size:300% 300%"></div>
        <div class="relative">
          <h2 class="text-3xl font-semibold tracking-tight text-[#2B2440]">Want to see your own products?</h2>
          <p class="mx-auto mt-3 max-w-xl text-[13px] leading-7 text-[#2B2440]/80">Get a try-on portfolio of your bestsellers and new arrivals, or start a 7-day free trial on Shopify.</p>
          <div class="mt-6 flex flex-wrap justify-center gap-3">
            <div class="rounded-xl"><?= btn('Get Access', ['open_access' => true]) ?></div>
            <?= btn('Client Login', ['variant' => 'outline', 'class' => 'bg-white/70', 'href' => 'https://tryon.thebrix.io/app/auth/login']) ?>
          </div>
        </div>
      </div>
    <?php container_close(); ?>
  </section>
</div>

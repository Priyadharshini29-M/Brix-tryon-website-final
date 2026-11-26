/* Hero: garment picker, auto-rotate, compare toggle. No-op when the hero is absent. */
(function () {
  'use strict';
  var root = document.querySelector('[data-hero]');
  var dataEl = root && root.querySelector('[data-hero-data]');
  if (!root || !dataEl) return;

  var cfg;
  try { cfg = JSON.parse(dataEl.textContent); } catch (e) { return; }
  var list = cfg.list || [];
  if (!list.length) return;

  var AUTO_MS = 5500, IDLE_MS = 6000;
  var selected = 0, compare = false, paused = false, resumeTimer = null, hisOk = true;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var $ = function (s) { return root.querySelector(s); };
  var nameEl = $('[data-hero-name]');
  var garmentEl = $('[data-hero-garment]');
  var shopperEl = $('[data-hero-shopper]');
  var tryonEl = $('[data-hero-tryon]');
  var badges = $('[data-hero-badges]');
  var cmpWrap = $('[data-hero-compare]');
  var cmpBtn = $('[data-hero-compare-btn]');
  var thumbs = Array.prototype.slice.call(root.querySelectorAll('[data-hero-thumb]'));

  var probe = new Image();
  probe.onerror = function () { hisOk = false; render(false); };
  probe.src = cfg.shopperHis;

  function shopperFor(g) { return g.who === 'her' ? cfg.shopper : (hisOk ? cfg.shopperHis : cfg.shopper); }

  function replay() {
    root.classList.remove('hero-play');
    void root.offsetWidth;
    root.classList.add('hero-play');
  }

  function render(animate) {
    var g = list[selected], sh = shopperFor(g);
    if (nameEl) nameEl.textContent = g.name;
    if (garmentEl) { garmentEl.dataset.fb = g.tryon; garmentEl.src = g.garment; garmentEl.alt = g.name + " on the brand's product photo"; }
    if (shopperEl) shopperEl.src = sh;
    if (tryonEl) { tryonEl.src = g.tryon; tryonEl.alt = g.name + ' on the shopper, AI-generated preview'; }
    if (cmpWrap) {
      var imgs = cmpWrap.querySelectorAll('img');
      if (imgs[0]) imgs[0].src = sh;
      if (imgs[1]) imgs[1].src = g.tryon;
    }
    thumbs.forEach(function (b, i) {
      var on = i === selected;
      b.classList.toggle('border-brix-pink', on);
      b.classList.toggle('border-transparent', !on);
      b.classList.toggle('opacity-70', !on);
      b.classList.toggle('hover:opacity-100', !on);
    });
    if (animate) replay();
  }

  function setCompare(on) {
    compare = on;
    if (cmpWrap) cmpWrap.hidden = !on;
    if (badges) badges.hidden = on;
    if (cmpBtn) cmpBtn.textContent = on ? 'Back to try on' : 'Compare';
  }

  function touch() {
    paused = true;
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(function () { paused = false; }, IDLE_MS);
  }

  thumbs.forEach(function (b, i) {
    b.addEventListener('click', function () {
      touch(); selected = i; setCompare(false); render(true);
    });
  });
  if (cmpBtn) cmpBtn.addEventListener('click', function () { touch(); setCompare(!compare); });

  if (!reduce) {
    setInterval(function () {
      if (paused || compare) return;
      selected = (selected + 1) % list.length;
      render(true);
    }, AUTO_MS);
  }
})();

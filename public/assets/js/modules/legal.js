/* Legal pages: scroll progress bar, ToC scroll-spy, section "reached" state, timeline fill, back-to-top. */
(function () {
  'use strict';
  var root = document.querySelector('[data-legal]');
  if (!root) return;
  var main = root.querySelector('[data-legal-main]');
  var bar = root.querySelector('[data-legal-bar]');
  var top = root.querySelector('[data-legal-top]');
  var links = Array.prototype.slice.call(root.querySelectorAll('[data-legal-link]'));
  var secs = Array.prototype.slice.call(main.querySelectorAll('.lg-sec'));
  var raf = 0;

  function update() {
    raf = 0;
    var vh = window.innerHeight, marker = vh * 0.55, mainTop = main.getBoundingClientRect().top;
    var fill = Math.max(0, Math.min(main.offsetHeight - 44, marker - mainTop - 22));
    main.style.setProperty('--fill', fill + 'px');

    var current = null;
    secs.forEach(function (s) {
      var reached = s.getBoundingClientRect().top <= marker;
      s.classList.toggle('reached', reached);
      if (reached) current = s.id;
    });
    if (!current && secs[0]) current = secs[0].id;
    links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + current); });

    var doc = document.documentElement, max = doc.scrollHeight - vh;
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? doc.scrollTop / max : 0) + ')';
    if (top) top.classList.toggle('show', window.scrollY > 700);
  }
  function onScroll() { if (!raf) raf = requestAnimationFrame(update); }

  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var t = document.getElementById(a.getAttribute('href').slice(1));
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
})();

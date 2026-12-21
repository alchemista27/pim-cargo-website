/* PIM Cargo - Shared UI Scripts */
function waSend(lines) {
  window.open(
    'https://wa.me/628111031019?text=' + encodeURIComponent(lines.join('\n')),
    '_blank',
    'noopener'
  );
}

function toggleMenu() {
  var open = document.body.classList.toggle('open');
  var btn = document.querySelector('.burger');
  if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function closeMenu() {
  document.body.classList.remove('open');
  var btn = document.querySelector('.burger');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

(function () {
  var menu = document.querySelector('.nav .menu') || document.querySelector('body > .menu');
  var scrim = document.querySelector('.nav .scrim') || document.querySelector('body > .scrim');
  if (menu && menu.parentNode !== document.body) document.body.appendChild(menu);
  if (scrim && scrim.parentNode !== document.body) document.body.appendChild(scrim);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });
  document.querySelectorAll('.menu a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });
  if (scrim) scrim.addEventListener('click', closeMenu);
})();

/* Home services: paged grid (3 desktop, 6 tablet, 2 mobile) */
(function () {
  function init() {
    var grid = document.querySelector('#services .sgrid');
    if (!grid) return;
    var existingPager = document.querySelector('#services .spager');
    if (existingPager) existingPager.remove();
    var cards = [].slice.call(grid.querySelectorAll('.svc'));
    if (!cards.length) return;
    var pager = document.createElement('nav');
    pager.className = 'spager';
    pager.setAttribute('aria-label', 'Services pages');
    grid.insertAdjacentElement('afterend', pager);
    var per = 0, cur = 0;
    function perPage() {
      var w = window.innerWidth;
      return w <= 560 ? 2 : (w <= 900 ? 6 : 3);
    }
    function draw() {
      var pages = Math.ceil(cards.length / per);
      if (cur >= pages) cur = pages - 1;
      var s = cur * per, e = s + per;
      cards.forEach(function (c, i) {
        c.style.display = (i >= s && i < e) ? '' : 'none';
      });
      pager.innerHTML = '';
      for (var p = 0; p < pages; p++) {
        (function (pageIdx) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'spg';
          b.setAttribute('aria-label', 'Page ' + (pageIdx + 1));
          if (pageIdx === cur) b.setAttribute('aria-current', 'true');
          b.addEventListener('click', function () {
            cur = pageIdx;
            draw();
          });
          pager.appendChild(b);
        })(p);
      }
      pager.style.display = pages > 1 ? '' : 'none';
    }
    function sync() {
      var n = perPage();
      if (n !== per) {
        var first = per ? cur * per : 0;
        per = n;
        cur = Math.floor(first / per);
        draw();
      }
    }
    sync();
    window.addEventListener('resize', sync);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* Stats count-up animation when scrolled into view */
(function () {
  function run(el) {
    var target = parseFloat(el.getAttribute('data-n')) || 0;
    var suffix = el.getAttribute('data-s') || '';
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      el.textContent = target + suffix;
      return;
    }
    var start = null, dur = 1600;
    function step(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function init() {
    var nums = [].slice.call(document.querySelectorAll('[data-n]'));
    if (!nums.length) return;
    if (!('IntersectionObserver' in window)) {
      nums.forEach(run);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          run(en.target);
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.3 });
    nums.forEach(function (n) { io.observe(n); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* Back to top button */
(function () {
  var b = document.querySelector('.totop');
  if (!b) return;
  function u() { b.classList.toggle('show', window.scrollY > 600); }
  window.addEventListener('scroll', u, { passive: true });
  u();
})();

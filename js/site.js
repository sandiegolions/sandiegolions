/* San Diego Lions site script: phone menu + schedule filter. No dependencies. */
(function () {
  // Phone / tablet menu
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    var iconOpen = btn.querySelector('.icon-open');
    var iconClose = btn.querySelector('.icon-close');
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var anim = null;
    // Slide the menu open and closed instead of snapping
    var slide = function (open) {
      if (anim) anim.cancel();
      if (reduceMotion || !menu.animate) { menu.hidden = !open; return; }
      menu.hidden = false;
      var h = menu.scrollHeight;
      menu.style.overflow = 'hidden';
      anim = menu.animate(
        open ? [{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }]
             : [{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }],
        { duration: open ? 380 : 260, easing: 'cubic-bezier(.22,.8,.3,1)' });
      if (open) {
        [].forEach.call(menu.children, function (el, i) {
          el.animate([{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'none' }],
            { duration: 320, delay: 60 + i * 35, easing: 'ease-out', fill: 'backwards' });
        });
      }
      anim.onfinish = function () { menu.style.overflow = ''; anim = null; if (!open) menu.hidden = true; };
    };
    var first = true;
    var setMenu = function (open) {
      if (first) { menu.hidden = !open; first = false; } else slide(open);
      var h = btn.closest('header'); if (h) h.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (iconOpen) iconOpen.style.display = open ? 'none' : '';
      if (iconClose) iconClose.style.display = open ? '' : 'none';
    };
    setMenu(false);
    btn.addEventListener('click', function () { setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1100) setMenu(false); });
  }

  // Sticky nav over the hero: goes solid once you scroll, and tells the page how tall it is
  var head = document.querySelector('header.site');
  if (head) {
    var fit = function () { document.documentElement.style.setProperty('--hdr', head.offsetHeight + 'px'); };
    var solid = function () { head.classList.toggle('scrolled', window.scrollY > 24); };
    fit(); solid();
    window.addEventListener('resize', fit);
    window.addEventListener('scroll', solid, { passive: true });
  }

  // Schedule filter (All / Games / Socials)
  var chips = document.querySelectorAll('[data-filter]');
  if (chips.length) {
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var filter = chip.getAttribute('data-filter');
        chips.forEach(function (c) {
          var on = c === chip;
          c.classList.toggle('on', on);
          c.setAttribute('aria-pressed', String(on));
        });
        document.querySelectorAll('.events [data-type]').forEach(function (ev) {
          ev.hidden = !(filter === 'all' || ev.getAttribute('data-type') === filter);
        });
      });
    });
  }
  // Photo compare slider: drag (or use arrow keys) to reveal more of one photo or the other.
  document.querySelectorAll('[data-compare]').forEach(function (box) {
    var range = box.querySelector('input[type=range]');
    var set = function (v) { box.style.setProperty('--pos', v + '%'); };
    range.addEventListener('input', function () { box.classList.add('touched'); set(range.value); });
    set(range.value);
    // A gentle nudge the first time it comes on screen, so people know it moves.
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        io.disconnect();
        // One smooth sway left and right, easing in and out, then back to the middle.
        var start = null, dur = 2600;
        var frame = function (now) {
          if (box.classList.contains('touched')) return;
          if (start === null) start = now;
          var t = Math.min((now - start) / dur, 1);
          var v = 50 + 16 * Math.sin(2 * Math.PI * t) * Math.sin(Math.PI * t);
          range.value = v; set(v.toFixed(2));
          if (t < 1) requestAnimationFrame(frame);
        };
        setTimeout(function () { requestAnimationFrame(frame); }, 400);
      }, { threshold: 0.6 });
      io.observe(box);
    }
  });
})();

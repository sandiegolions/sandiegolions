/* San Diego Lions homepage: hero media, skill clips, reels and the season block. No dependencies. */
(function () {
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Sound buttons ----------
  function setSoundBtn(btn, on) {
    btn.classList.toggle('on', on);
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? 'Mute' : 'Turn sound on');
  }
  var soundTargets = []; // { btn, mute(), unmute() }
  function registerSound(btn, api) {
    btn.hidden = false;
    var entry = { btn: btn, api: api };
    soundTargets.push(entry);
    btn.addEventListener('click', function () {
      var turnOn = !btn.classList.contains('on');
      // only one thing plays sound at a time
      soundTargets.forEach(function (t) { t.api.mute(); setSoundBtn(t.btn, false); });
      if (turnOn) { api.unmute(); setSoundBtn(btn, true); }
    });
  }

  // play media only while it's on screen
  var watch = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var fn = e.isIntersecting ? e.target._lionsPlay : e.target._lionsPause;
      if (fn) fn();
    });
  }, { threshold: 0.35 }) : null;
  function onScreen(el, play, pause) {
    el._lionsPlay = play; el._lionsPause = pause;
    if (watch) watch.observe(el); else play();
  }

  function makeVideo(src, poster) {
    var v = document.createElement('video');
    v.muted = true; v.loop = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    v.preload = 'metadata';
    if (poster) v.poster = poster;
    v.src = src;
    return v;
  }

  // ---------- Hero ----------
  var hero = document.getElementById('hero');
  if (hero) {
    var pauseBtn = hero.querySelector('.pause-btn');
    var heroSrc = hero.getAttribute('data-video');
    var heroVideo = null;
    if (heroSrc) {
      heroVideo = makeVideo(heroSrc, hero.getAttribute('data-poster'));
      heroVideo.setAttribute('aria-hidden', 'true');
      hero.insertBefore(heroVideo, hero.firstChild);
      hero.classList.add('has-video');
      if (!reduceMotion) { heroVideo.autoplay = true; heroVideo.play().catch(function () {}); }
      registerSound(hero.querySelector('.sound-btn'), {
        mute: function () { heroVideo.muted = true; },
        unmute: function () { heroVideo.muted = false; if (heroVideo.paused) heroVideo.play(); }
      });
    }
    var setPaused = function (p) {
      pauseBtn.classList.toggle('on', p);
      pauseBtn.setAttribute('aria-pressed', String(p));
      pauseBtn.setAttribute('aria-label', p ? 'Play background' : 'Pause background');
      hero.classList.toggle('is-paused', p);
      if (heroVideo) { if (p) heroVideo.pause(); else heroVideo.play().catch(function () {}); }
    };
    if (reduceMotion) setPaused(true);
    pauseBtn.addEventListener('click', function () { setPaused(!pauseBtn.classList.contains('on')); });
    // Tapping the background of the hero (not its buttons or links) also pauses or plays it.
    hero.addEventListener('click', function (e) {
      if (e.target.closest('a, button, input, label')) return;
      pauseBtn.click();
    });
  }


  // ---------- Hero photo reel: starts slow, speeds up, slows down, settles on the last photo ----------
  // Each entry: [file in images/marquee/ without .jpg, phone focal x %, y %, desktop focal x %, y %]. Keep faces inside the frame. The last one is where it stops.
  var REEL = [
    ["2026-team-photo-white", 50, 30, 50, 30],
    ["women-tackle", 72, 20, 50, 20],
    ["2025-15ausvsd", 50, 50, 50, 50],
    ["women-handball", 50, 25, 50, 25],
    ["2019-postgame-mob", 45, 55, 50, 55],
    ["women-kick-2", 39, 30, 50, 30],
    ["2025-baltvssd-15", 65, 30, 55, 30],
    ["jl-extrassandiego-1-2", 50, 35, 50, 35],
    ["women-handshake", 50, 30, 50, 30],
    ["2026-fist-pump", 47, 40, 47, 40],
    ["women-tackle-2", 50, 30, 50, 30],
    ["2025-baltvssd-26", 25, 10, 50, 10],
    ["site-walkout", 43, 49, 56, 49],
    ["2026-women-celebrate", 42, 40, 42, 40],
    ["2026-run-yellow-ball", 60, 30, 60, 30],
    ["2025-10ausvsd", 30, 30, 35, 30],
    ["2021-ruck-leap", 11, 24, 11, 24],
    ["2026-black-high-five", 52, 35, 52, 35],
    ["2026-leap-contest", 40, 20, 40, 20],
    ["2025-baltvssd-6", 75, 30, 60, 30],
    ["women-break-tackle", 50, 30, 50, 30],
    ["2025-sdvssea-20", 59, 34, 50, 30],
    ["2026-huddle-women", 50, 35, 50, 35],
    ["women-mark", 48, 22, 48, 19],
    ["2025-dc-eagles-12", 64, 25, 50, 20],
    ["2025-4ausvsd", 60, 25, 50, 25],
    ["2025-baltvssd-30", 50, 25, 50, 25],
    ["women-kick-smother", 38, 20, 50, 20],
    ["2021-lineup", 45, 30, 50, 30],
    ["2025-2ausvsd", 45, 15, 50, 20]
  ];
  var media = hero && !hero.classList.contains('has-video') ? hero.querySelector('.hero-media') : null;
  if (media) {
    var hdr = document.querySelector('header.site');
    var fitHdr = function () { if (hdr) document.documentElement.style.setProperty('--hdr', hdr.offsetHeight + 'px'); };
    fitHdr(); window.addEventListener('resize', fitHdr);
    var finalImg = media.querySelector('img');
    if (!reduceMotion) {
      var flash = document.createElement('div'); flash.className = 'flash'; media.appendChild(flash);
      var imgs = REEL.slice(0, -1).map(function (r) {
        var i = new Image(); i.src = 'images/marquee/' + r[0] + '.jpg'; i.alt = ''; i.decoding = 'async';
        i.style.setProperty('--mx', r[1] + '%'); i.style.setProperty('--my', r[2] + '%'); i.style.setProperty('--dx', r[3] + '%'); i.style.setProperty('--dy', r[4] + '%');
        media.insertBefore(i, finalImg); return i;
      });
      imgs.push(finalImg);
      finalImg.classList.remove('on', 'settled');
      var n = imgs.length;
      // Slow, speeds up, a short burst of quick cuts, eases back the same way, then stops on the last photo.
      // One duration (ms) per photo before the last; extra photos repeat the middle (quickest) value.
      var T = [1800, 1600, 1350, 1100, 850, 650, 480, 380, 320, 300, 320, 380, 480, 650, 850, 1100, 1350, 1600, 1800];
      while (T.length < n - 1) T.splice(9, 0, 300);
      T.length = n - 1;
      var k = 0, timer = null;
      var show = function (j) {
        imgs.forEach(function (i) { i.classList.remove('on'); });
        var last = j === n - 1, img = imgs[j];
        img.classList.toggle('settled', last);
        img.style.setProperty('--d', (T[j] + 150) + 'ms');
        void img.offsetWidth; img.classList.add('on');
        flash.classList.remove('go'); void flash.offsetWidth;
        if (j && !last && T[j] < 400) flash.classList.add('go');
      };
      var step = function () {
        if (hero.classList.contains('is-paused')) { timer = null; return; }
        show(k);
        if (k < n - 1) timer = setTimeout(step, T[k++]);
      };
      hero.querySelector('.pause-btn').addEventListener('click', function () {
        if (!hero.classList.contains('is-paused') && !timer && k < n - 1) step();
      });
      step();
    }
  }

  // ---------- Cards (What is footy, How we play) ----------
  // One card plays at a time. Desktop: they play in order (kick, then handball...) while the section is on screen, once through.
  // Phone: reels-style, the card filling the screen plays once. The top-right button plays or pauses any card.
  // A card plays its MP4 (data-video), its part of the YouTube explainer (data-start / data-end), or else a slow zoom on its photo.
  var PHOTO_MS = 5000;
  var phone = window.matchMedia('(max-width:640px)');
  function toSeconds(t) {
    if (!t) return NaN;
    var parts = String(t).trim().split(':').map(Number);
    return parts.length === 2 ? parts[0] * 60 + parts[1] : parts[0];
  }
  // A card with several photos (class "multi") cross-fades through them, FRAME_MS each. One photo: slow zoom.
  var FRAME_MS = 1100;
  function photoMedia(card) {
    var imgs = Array.prototype.slice.call(card.querySelectorAll(':scope > img'));
    var n = Math.max(1, imgs.length), multi = n > 1, dur = multi ? n * FRAME_MS : PHOTO_MS;
    var t0 = 0, spent = 0, on = false, shown = 0, loaded = false;
    var prog = function () { return Math.min(1, (spent + (on ? performance.now() - t0 : 0)) / dur); };
    var loadAll = function () { if (loaded) return; loaded = true; imgs.forEach(function (im) { im.loading = 'eager'; if (im.decode) im.decode().catch(function () {}); }); };
    var show = function (k) {
      if (k === shown) return;
      imgs[k].classList.add('on');
      imgs[shown].classList.remove('on');
      shown = k;
    };
    if (multi && 'IntersectionObserver' in window) {
      var near = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { loadAll(); near.disconnect(); } }, { rootMargin: '600px 0px' });
      near.observe(card);
    }
    return {
      play: function () { if (!on) { on = true; t0 = performance.now(); if (multi) loadAll(); } },
      pause: function () { if (on) { spent += performance.now() - t0; on = false; } },
      reset: function () { spent = 0; t0 = performance.now(); if (multi) show(0); else if (imgs[0]) imgs[0].style.transform = ''; },
      progress: function () {
        var p = prog();
        if (multi) show(Math.min(n - 1, Math.floor(p * n)));
        else if (imgs[0]) imgs[0].style.transform = 'scale(' + (1 + 0.08 * p) + ')';
        return p;
      }
    };
  }
  function videoMedia(card, src) {
    var img = card.querySelector('img');
    var v = makeVideo(src, img ? img.getAttribute('src') : null);
    v.loop = false;
    card.insertBefore(v, card.querySelector('.v-shade'));
    card.classList.add('has-video');
    registerSound(card.querySelector('.sound-btn'), {
      mute: function () { v.muted = true; },
      unmute: function () { v.muted = false; }
    });
    return {
      play: function () { v.play().catch(function () {}); },
      pause: function () { v.pause(); },
      reset: function () { try { v.currentTime = 0; } catch (e) {} },
      progress: function () { return v.ended ? 1 : (v.duration ? v.currentTime / v.duration : 0); }
    };
  }
  var ytWanted = [];
  document.querySelectorAll('.vgrid').forEach(function (grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.vcard'));
    var cur = -1, playing = false, inView = false, userPaused = false, done = false, raf = null;
    cards.forEach(function (card, i) {
      var src = card.getAttribute('data-video');
      card._media = src ? videoMedia(card, src) : photoMedia(card);
      var st = toSeconds(card.getAttribute('data-start'));
      if (grid.hasAttribute('data-yt') && !isNaN(st)) ytWanted.push({ card: card, grid: grid, start: st, end: toSeconds(card.getAttribute('data-end')) });
      // Click or tap anywhere on the card (or its play button) to pause or play. The sound button keeps its own job.
      card.addEventListener('click', function (e) {
        if (e.target.closest('.sound-btn, a')) return;
        if (cur === i && playing) { userPaused = true; stop(); }
        else { userPaused = false; done = false; go(i, cur !== i || card._media.progress() >= 1); }
      });
    });
    function setBtn(card, on) {
      card.classList.toggle('playing', on);
      card.querySelector('.play-btn').setAttribute('aria-label', on ? 'Pause' : 'Play');
    }
    function tick() {
      raf = null;
      if (!playing || cur < 0) return;
      var card = cards[cur], p = card._media.progress();
      card.querySelector('.v-prog i').style.width = (p * 100) + '%';
      if (p >= 1) {
        card._played = true;
        // Plays through once, then stops. Tap or click a card to watch again.
        if (phone.matches || cur === cards.length - 1) {
          stop(); if (!phone.matches) done = true;
          // Settle back on the card's first photo/frame and stay there.
          card._media.reset(); card._media.progress();
          card.querySelector('.v-prog i').style.width = '0';
        }
        else { go(cur + 1, true); }
        return;
      }
      raf = requestAnimationFrame(tick);
    }
    function stop() {
      if (cur >= 0) { cards[cur]._media.pause(); setBtn(cards[cur], false); }
      playing = false;
    }
    function go(i, fromStart) {
      if (cur >= 0 && cur !== i) {
        var old = cards[cur];
        old._media.pause(); old._media.reset();
        old.querySelector('.v-prog i').style.width = '0';
        old.classList.remove('active'); setBtn(old, false);
      }
      cur = i;
      var card = cards[i];
      if (fromStart) card._media.reset();
      card.classList.add('active'); setBtn(card, true);
      card._media.play(); playing = true;
      if (!raf) raf = requestAnimationFrame(tick);
    }
    grid._go = go; grid._cards = cards;
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    // Desktop: start the sequence when the section comes into view
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        inView = e.isIntersecting;
        if (phone.matches) return;
        if (inView && !userPaused && !playing && !done) go(cur < 0 ? 0 : cur, false);
        if (!inView && playing) stop();
      });
    }, { threshold: 0.4 }).observe(grid);
    // Phone: play the card that fills the screen
    var cardObs = new IntersectionObserver(function (es) {
      if (!phone.matches) return;
      es.forEach(function (e) {
        var i = cards.indexOf(e.target);
        if (e.isIntersecting && !userPaused && !cards[i]._played) go(i, cur !== i);
        else if (!e.isIntersecting && i === cur && playing) stop();
      });
    }, { threshold: 0.65 });
    cards.forEach(function (c) { cardObs.observe(c); });
  });

  // Skill clips from the YouTube explainer, for cards with data-start set
  if (ytWanted.length) {
    var setupYT = function (w) {
      var card = w.card, start = w.start, end = w.end;
      if (isNaN(end) || end <= start) end = start + 8;
      var holder = document.createElement('div');
      holder.className = 'yt'; holder.setAttribute('aria-hidden', 'true');
      var slot = document.createElement('div'); holder.appendChild(slot);
      card.insertBefore(holder, card.querySelector('.v-shade'));
      var ready = false;
      var player = new YT.Player(slot, {
        videoId: w.grid.getAttribute('data-yt'),
        host: 'https://www.youtube-nocookie.com',
        playerVars: { autoplay: 0, mute: 1, controls: 0, playsinline: 1, start: Math.floor(start), end: Math.ceil(end), rel: 0, modestbranding: 1, disablekb: 1, iv_load_policy: 3 },
        events: { onReady: function () {
          ready = true; player.mute(); card.classList.add('has-video');
          var wasActive = card.classList.contains('playing');
          card._media = {
            play: function () { player.playVideo(); },
            pause: function () { player.pauseVideo(); },
            reset: function () { player.seekTo(start, true); },
            progress: function () { var t = player.getCurrentTime ? player.getCurrentTime() : start; return Math.max(0, Math.min(1, (t - start) / (end - start))); }
          };
          if (wasActive) card._media.play();
          registerSound(card.querySelector('.sound-btn'), { mute: function () { player.mute(); }, unmute: function () { player.unMute(); } });
        } }
      });
    };
    var prevYT = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () { if (prevYT) prevYT(); ytWanted.forEach(setupYT); };
    var tag = document.createElement('script'); tag.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(tag);
  }

  // ---------- Reach out links: bring the form to the middle of the screen ----------
  document.querySelectorAll('a[href="#join"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var join = document.getElementById('join');
      var form = join && join.querySelector('.form-card');
      if (!form) return;
      e.preventDefault();
      var hdrH = (document.querySelector('header.site') || {}).offsetHeight || 0;
      var r = form.getBoundingClientRect();
      var room = window.innerHeight - hdrH;
      var y = window.scrollY + r.top - hdrH - Math.max(16, (room - r.height) / 2);
      window.scrollTo({ top: Math.max(0, y), behavior: reduceMotion ? 'auto' : 'smooth' });
      if (history.replaceState) history.replaceState(null, '', '#join');
      if (window.matchMedia('(hover: hover)').matches) setTimeout(function () { var f = form.querySelector('input:not([type=hidden]):not([name=bot-field])'); if (f) f.focus({ preventScroll: true }); }, reduceMotion ? 0 : 700);
    });
  });

  // ---------- Pros break: load the YouTube player only when someone presses play ----------
  document.querySelectorAll('.pros-vid').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.classList.contains('on')) return;
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + b.getAttribute('data-yt-id') + '?autoplay=1&rel=0&playsinline=1';
      f.title = 'How Aussie rules works';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      b.appendChild(f); b.classList.add('on');
    });
  });

  // ---------- Where we're at ----------
  // Edit the copy for each phase here. Months are 0 = January ... 11 = December.
  var PHASES = [
    { key: 'off', headline: 'We’re in the <span class="hl">off-season</span>', body: 'No training until pre-season, but the socials keep going. Reach out now and we’ll let you know when the boots go back on.', when: 'Nov – Feb', where: 'Stay home. We’ll be back.', bring: 'When we’re back, bring' },
    { key: 'pre', headline: 'It’s <span class="hl">pre-season</span>', body: 'Casual kicks and drills to shake off the break. The easiest way into the game.', when: 'Saturdays in March', where: 'Bonita Cove, Mission Bay', bring: 'Your first session: bring' },
    { key: 'season', headline: 'We’re <span class="hl">in season</span>', body: 'Tuesdays and Thursdays, with Scratchys straight after. Metro League and tournaments through the year.', when: 'Tue & Thu · 5:30 – 7:30 PM', where: 'Nobel Athletic Area', bring: 'Your first session: bring' },
    { key: 'nationals', headline: 'It’s <span class="hl">Nationals month</span>', body: 'The squad heads to USAFL Nationals. Training keeps running, so you can still come down and start.', when: 'Tue & Thu · 5:30 – 7:30 PM', where: 'Nobel Athletic Area', bring: 'Your first session: bring' }
  ];
  function phaseForMonth(m) { return m === 2 ? 1 : (m >= 3 && m <= 8) ? 2 : m === 9 ? 3 : 0; }
  var season = document.getElementById('season');
  if (season) {
    var cur = phaseForMonth(new Date().getMonth());
    var q = (location.search.match(/[?&]season=([a-z]+)/) || [])[1];
    if (q) PHASES.forEach(function (p, i) { if (p.key === q) cur = i; });
    var p = PHASES[cur];
    // Off-season: no training, so hide the 'what to bring' list
    season.classList.toggle('no-bring', p.key === 'off');
    season.querySelectorAll('[data-season]').forEach(function (el) {
      var k = el.getAttribute('data-season');
      if (p[k] != null) { if (k === 'headline') el.innerHTML = p[k]; else el.textContent = p[k]; }
    });
    season.querySelectorAll('.ph').forEach(function (li) {
      var i = Number(li.getAttribute('data-phase'));
      li.classList.toggle('past', i < cur);
      li.classList.toggle('now', i === cur);
      if (i === cur) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
  }
})();

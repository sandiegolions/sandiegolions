/* San Diego Lions website forms: send to the club's Google Apps Script, then show the thanks page.
   Setup and the script itself: integrations/website-forms/ */
(function () {
  // The Apps Script web app address (Deploy → Web app URL). It's a public address, not a password.
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbzKgyJeTvFOLcDw7HcREuFNFu4_xC529hI65JqEyasFqnOeW28dylka1Ubyhrljfj-_Yg/exec';
  var CLUB_EMAIL = 'SanDiegoLionsAFC@gmail.com';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Swap one panel for another inside the same card: fade the old one out, ease the card
  // to its new height, then fade the new one in.
  function swap(from, to, done) {
    var card = from.parentNode;
    if (reduceMotion || !card.animate) { from.hidden = true; to.hidden = false; done && done(); return; }
    var h0 = card.offsetHeight;
    from.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-6px)' }], { duration: 180, easing: 'ease-in' })
      .onfinish = function () {
        from.hidden = true; to.hidden = false;
        var h1 = card.offsetHeight;
        card.style.overflow = 'hidden';
        card.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 380, easing: 'cubic-bezier(.22,.8,.3,1)' })
          .onfinish = function () { card.style.overflow = ''; };
        to.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: 120, easing: 'ease-out', fill: 'backwards' });
        done && done();
      };
  }

  document.querySelectorAll('form[data-lions-form]').forEach(function (form) {
    // The block that gets swapped out: the form, or a wrapper holding its heading too
    var panel = form.closest('[data-form-panel]') || form;
    var again = panel.parentNode.querySelector('[data-send-another]');
    if (again) again.addEventListener('click', function (e) {
      e.preventDefault();
      swap(again.closest('.sent'), panel, function () {
        var first = form.querySelector('input:not([type=hidden]):not([name=bot-field])'); if (first) first.focus({ preventScroll: true });
      });
    });
    var btn = form.querySelector('[type="submit"]');
    var label = btn ? btn.textContent : '';
    var msg = document.createElement('p');
    msg.className = 'form-error'; msg.setAttribute('role', 'alert'); msg.hidden = true;
    (btn ? btn.parentNode : form).insertBefore(msg, btn ? btn.nextSibling : null);

    function fail(text) {
      msg.innerHTML = text + ' Please email us at <a href="mailto:' + CLUB_EMAIL + '">' + CLUB_EMAIL + '</a>.';
      msg.hidden = false;
      if (btn) { btn.disabled = false; btn.textContent = label; }
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      msg.hidden = true;
      if (!ENDPOINT) { fail('Sorry, this form isn’t switched on yet.'); return; }
      if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
      var data = new URLSearchParams(new FormData(form));
      data.append('page', location.pathname);
      // no-cors: Apps Script doesn't send CORS headers. The request still arrives; we just can't read the reply.
      fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', body: data })
        .then(function () {
          var sent = form.hasAttribute('data-inline-thanks') && panel.parentNode.querySelector('.sent');
          if (!sent) { location.href = 'thanks.html'; return; }
          // Stay on this page: swap the form for a thank-you message
          swap(panel, sent, function () { form.reset(); sent.focus(); });
          if (btn) { btn.disabled = false; btn.textContent = label; }
        })
        .catch(function () { fail('Sorry, that didn’t send.'); });
    });
  });
})();

/* San Diego Lions website forms: send to the club's Google Apps Script, then show the thanks page.
   Setup and the script itself: integrations/website-forms/ */
(function () {
  // The Apps Script web app address (Deploy → Web app URL). It's a public address, not a password.
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbzKgyJeTvFOLcDw7HcREuFNFu4_xC529hI65JqEyasFqnOeW28dylka1Ubyhrljfj-_Yg/exec';
  var CLUB_EMAIL = 'SanDiegoLionsAFC@gmail.com';

  document.querySelectorAll('form[data-lions-form]').forEach(function (form) {
    var again = form.parentNode.querySelector('[data-send-another]');
    if (again) again.addEventListener('click', function () {
      again.closest('.sent').hidden = true; form.hidden = false;
      var first = form.querySelector('input:not([type=hidden]):not([name=bot-field])'); if (first) first.focus();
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
          var sent = form.hasAttribute('data-inline-thanks') && form.parentNode.querySelector('.sent');
          if (!sent) { location.href = 'thanks.html'; return; }
          // Stay on this page: swap the form for a thank-you message
          form.reset(); form.hidden = true; sent.hidden = false; sent.focus();
          if (btn) { btn.disabled = false; btn.textContent = label; }
        })
        .catch(function () { fail('Sorry, that didn’t send.'); });
    });
  });
})();

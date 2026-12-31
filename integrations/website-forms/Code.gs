/**
 * Website forms → Lions Recruitment Pool (People tab) + club email
 * ------------------------------------------------------------------
 * Handles both website forms: the Contact page form and the homepage "Reach out" form.
 * This is its own Apps Script project, separate from the Australia Day RSVP script,
 * so the RSVP keeps working untouched. Setup steps are in README.md next to this file.
 *
 * What it does on every enquiry:
 *   1. Finds the person on the People tab by email or phone. New person → adds them.
 *      Already there → tags them and updates "Last seen". No duplicate rows.
 *   2. Emails the club Gmail with their details, like the Australia Day RSVP alert.
 *
 * No names, emails or phones live in this file or in the repo.
 */

const CONFIG = {
  // Paste the Recruitment Pool sheet ID here in the Apps Script editor only (never in GitHub).
  // It's the long code in the sheet's web address, between /d/ and /edit.
  SHEET_ID: 'PASTE_SHEET_ID_HERE',
  PEOPLE_TAB: 'People',
  TAG: 'website-enquiry',
  // Team alert on every enquiry (internal, to the club only). CC addresses live in Script
  // Properties (Project Settings → Script Properties → NOTIFY_CC), not in this file.
  NOTIFY_TO: 'SanDiegoLionsAFC@gmail.com',
  NOTIFY_ON: true
};

const FORM_NAMES = { 'contact': 'Contact page form', 'reach-out': 'homepage "Reach out" form' };

/* ---------------- the web app endpoint ---------------- */
function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p['bot-field']) return ok_();                  // bot filled the hidden field
  const name = clean_(p.name, 80);
  const email = clean_(p.email, 120).toLowerCase();
  const phone = clean_(p.phone, 30);
  if (!name || (!email && !phone)) return ok_();

  const d = {
    name: name, email: email, phone: phone,
    interest: clean_(p.interest, 60),
    message: clean_(p.message, 2000),
    form: FORM_NAMES[p['form-name']] || 'website form'
  };

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
    const res = upsertPerson_(ss, d);
    try { notifyTeam_(ss, d, res); }
    catch (err) { console.error('Team alert failed: ' + err); } // never lose an enquiry over an email hiccup
  } finally {
    lock.releaseLock();
  }
  return ok_();
}

function doGet() { return ok_(); }

/* ---------------- People tab ---------------- */
function upsertPerson_(ss, d) {
  const sh = ss.getSheetByName(CONFIG.PEOPLE_TAB);
  if (!sh) throw new Error('No "' + CONFIG.PEOPLE_TAB + '" tab in the sheet');
  const data = sh.getDataRange().getValues();
  const h = data[0].map(String);
  const c = n => h.indexOf(n);                       // find columns by header name, not position
  const digits = s => String(s || '').replace(/\D/g, '').slice(-10);
  const ph = digits(d.phone);
  const note = 'Website enquiry (' + d.form + ')' + (d.interest ? '. Interested in: ' + d.interest : '') + (d.message ? '. Message: ' + d.message : '') + '.';

  let total = 0, found = 0;
  for (let i = 1; i < data.length; i++) {
    if (c('Mailchimp tags') > -1 && String(data[i][c('Mailchimp tags')] || '').indexOf(CONFIG.TAG) > -1) total++;
    if (found) continue;
    const row = data[i];
    const em = String(row[c('Email')] || '').trim().toLowerCase();
    if ((d.email && em === d.email) || (ph.length >= 10 && digits(row[c('Phone')]) === ph)) found = i + 1;
  }

  if (found) {
    const row = data[found - 1];
    if (c('Last seen') > -1) sh.getRange(found, c('Last seen') + 1).setValue(new Date());
    if (c('Mailchimp tags') > -1) {
      const tags = String(row[c('Mailchimp tags')] || '');
      if (tags.indexOf(CONFIG.TAG) === -1) { sh.getRange(found, c('Mailchimp tags') + 1).setValue(tags ? tags + ', ' + CONFIG.TAG : CONFIG.TAG); total++; }
    }
    if (c('Notes') > -1) {
      const old = String(row[c('Notes')] || '');
      sh.getRange(found, c('Notes') + 1).setValue((old ? old + '\n' : '') + Utilities.formatDate(new Date(), 'America/Los_Angeles', 'MMM d') + ': ' + note);
    }
    if (c('Next step') > -1) sh.getRange(found, c('Next step') + 1).setValue('Reply to website enquiry');
    return { returning: true, row: found, total: total };
  }

  // New person. They asked us to get back to them, so replying is fine, but the form
  // doesn't ask about newsletters, so "Email OK" / "Text OK" stay No.
  const out = h.map(() => '');
  const set = (n, v) => { if (c(n) > -1) out[c(n)] = v; };
  set('Name', d.name);
  set('Relationship', d.interest === 'Sponsoring the Lions' ? 'Sponsor prospect' : 'Prospect');
  set('Last seen', new Date());
  set('Email', d.email);
  set('Phone', d.phone);
  set('Source', 'Website form');
  set('Why they are a fit', note);
  set('Email OK', 'No');
  set('Text OK', 'No');
  set('Next step', 'Reply to website enquiry');
  set('Mailchimp tags', CONFIG.TAG);
  sh.appendRow(out);
  return { returning: false, row: sh.getLastRow(), total: total + 1 };
}

/* ---------------- team alert: "a new website enquiry just came in" ---------------- */
function notifyTeam_(ss, d, res) {
  if (!CONFIG.NOTIFY_ON || !CONFIG.NOTIFY_TO) return;
  const cc = (PropertiesService.getScriptProperties().getProperty('NOTIFY_CC') || '').trim();
  const sh = ss.getSheetByName(CONFIG.PEOPLE_TAB);
  const link = ss.getUrl() + '#gid=' + sh.getSheetId() + '&range=A' + res.row;
  const lines = [
    'Hey guys! Someone just filled out the ' + d.form + ' on the website!', '',
    'Name: ' + d.name,
    'Email: ' + (d.email || 'not given'),
    'Phone: ' + (d.phone || 'not given'),
    'Interested in: ' + (d.interest || 'not said'),
    'Message: ' + (d.message || 'no message'),
    (res.returning ? 'Already in our Recruitment Pool.' : 'New to our Recruitment Pool.'), '',
    'That makes ' + res.total + ' website enquir' + (res.total === 1 ? 'y' : 'ies') + ' so far.',
    d.email ? 'Reply to this email to answer them directly.' : 'No email given, so text or call them.',
    'Update their follow-up status in the sheet: ' + link
  ];
  const opts = { name: 'Lions website bot' };
  if (cc) opts.cc = cc;
  if (d.email) opts.replyTo = d.email;
  MailApp.sendEmail(CONFIG.NOTIFY_TO, 'New website enquiry: ' + d.name, lines.join('\n'), opts);
}

/* ---------------- helpers ---------------- */
function clean_(v, max) { return String(v || '').replace(/[\r\n\t]+/g, ' ').replace(/^[=+\-@]+/, '').trim().slice(0, max); }
function ok_() { return ContentService.createTextOutput('ok'); }

/* Test from the editor without touching the website: adds an obviously fake row you can delete. */
function testEnquiry() {
  doPost({ parameter: { 'form-name': 'contact', name: 'Test Person', email: 'test@example.com', phone: '555-0100',
    interest: 'New player', message: 'Test message, please delete this row.' } });
}

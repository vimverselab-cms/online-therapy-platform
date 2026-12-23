/* quiz.js: six preference questions, one at a time, and the result screen. Stores option IDs only. */
'use strict';
(function () {
  const { $, esc, icon, money } = UI, box = $('#quiz'), N = QUESTIONS.length; let a = Thera.matchResult, at = -1;
  const line = '<p class="plain">' + icon('info') + '<span>This helps you shortlist a therapist. It is not a diagnosis, an assessment or medical advice.</span></p>';
  const arc = (n) => '<svg class="arc" viewBox="0 0 120 66" aria-hidden="true"><path d="M8 60a52 52 0 0 1 104 0"/><path class="on" pathLength="100" style="stroke-dashoffset:' + (100 - (n / N) * 100) + '" d="M8 60a52 52 0 0 1 104 0"/><text x="60" y="56" text-anchor="middle">' + n + '/' + N + '</text></svg>';
  const show = (html, focus) => { box.innerHTML = '<div class="ease">' + html + '</div>'; UI.icons(); if (focus) { const h = $('h1,h2', box); h.tabIndex = -1; h.focus({ preventScroll: true }); scrollTo({ top: 0, behavior: UI.reduced() ? 'auto' : 'smooth' }); } };
  const begun = () => Object.keys(a).length;

  function start(focus) {
    at = -1;
    show('<div class="q-start"><div><h1>Find someone who fits</h1><p class="lead">Six short questions about topic, language, format, fee and time. It takes about two minutes, and you can go back at any point.</p>' + line + '<div class="btn-row"><button type="button" class="btn btn-primary" data-go>' + (begun() ? 'Continue where you left off' : 'Start matching') + '</button><a class="btn btn-ghost" href="/#therapists">Browse everyone instead</a></div></div>' +
      '<aside class="sheet-note"><h2>What we keep</h2><ul><li>' + icon('check') + '<span>Your answers stay in this browser as short codes, such as “evening”.</span></li><li>' + icon('check') + '<span>There is nowhere to type, so nothing personal is written down.</span></li><li>' + icon('check') + '<span>Your answers are never added to a WhatsApp message.</span></li></ul><button type="button" class="link" data-clear-all>Clear everything on this device</button></aside></div>', focus);
  }
  function ask(n, focus) {
    at = n; const q = QUESTIONS[n];
    show('<div class="q-card"><div class="q-top">' + arc(n + 1) + '<p aria-live="polite">Question ' + (n + 1) + ' of ' + N + '</p></div><h1 id="q-h">' + esc(q.label) + '</h1><p class="lead">' + esc(q.helper) + '</p><div class="q-opts' + (q.options.length > 5 ? ' pair' : '') + '" role="group" aria-labelledby="q-h">' +
      q.options.map((o) => '<button type="button" data-option="' + o.id + '" aria-pressed="' + (a[q.id] === o.id) + '"><span>' + esc(o.label) + '</span>' + icon('arrow-right') + '</button>').join('') + '</div><button type="button" class="btn btn-ghost btn-sm" data-back>' + icon('arrow-left') + ' Back</button></div>', focus);
  }
  function result(focus) {
    at = N; const r = TheraMatch.rank(a);
    const cards = r.list.map((x) => { const t = x.t, n = Slots.next(t), gaps = TheraMatch.gaps(t, a); return '<article class="rc">' + Thera.face(t, 420) + '<div><div class="tc-top"><div><h2><a href="/therapist?id=' + t.id + '">' + esc(t.name) + '</a></h2><p class="muted">' + esc(t.title) + '</p></div>' + Thera.saveBtn(t) + '</div>' +
      (CONFIG.matching.showReason ? '<h3>Why we suggest ' + esc(t.name.split(' ')[0]) + '</h3><ul class="why">' + TheraMatch.reason(t, a).map((w) => '<li>' + icon('check') + esc(w) + '</li>').join('') + gaps.map((w) => '<li class="no">' + icon('minus') + esc(w) + '</li>').join('') + '</ul>' : '') +
      '<p class="mono small">' + money(t.fee) + (n ? ' · next ' + Slots.label(n.key) : '') + '</p><div class="btn-row"><a class="btn btn-primary btn-sm" href="/therapist?id=' + t.id + '">See profile</a><a class="btn btn-ghost btn-sm" href="/book?therapist=' + t.id + '&amp;type=' + (t.intro ? 'intro' : 'individual') + '">' + (t.intro ? 'Book intro call' : 'Book a session') + '</a></div></div></article>'; }).join('');
    show('<div class="q-res"><h1>' + (r.exact ? 'People who fit what you told us' : 'Closest matches') + '</h1><p class="lead">' + (r.exact ? 'Each reason comes from your own answers. Read the profiles, and trust your own sense of the person.' : (r.full ? 'Only one person met every preference, so we added the next closest.' : 'We could not find an exact fit.') + ' The dash shows where someone differs from what you asked for.') + '</p><p class="sr" role="status">' + r.list.length + ' therapists suggested</p><div class="rc-list">' + cards + '</div>' +
      '<div class="q-end"><div><h2>Not sure about any of them?</h2><p>Tell us what you are looking for. A person at the practice reads WhatsApp messages during opening hours: ' + esc(CONFIG.contact.hours.toLowerCase()) + '.</p><div class="btn-row"><a class="btn btn-ghost" target="_blank" rel="noopener" href="' + esc(UI.waLink(CONFIG.whatsappHello)) + '">Talk to us on WhatsApp</a><a class="btn btn-ghost" href="/book?type=intro">Book any intro call</a><button type="button" class="btn btn-ghost" data-over>Start over</button></div></div><div class="sos-mini"><p>If you are in crisis, call <a data-sos href="tel:' + esc(CONFIG.emergency.number) + '">' + esc(CONFIG.emergency.number) + '</a>. <a href="/crisis">See crisis help</a></p></div></div>' + line + '</div>', focus);
  }
  box.addEventListener('click', (e) => {
    const o = e.target.closest('[data-option]');
    if (o) { a[QUESTIONS[at].id] = o.dataset.option; Thera.saveMatch(a); if (at + 1 < N) ask(at + 1, true); else result(true); }
    else if (e.target.closest('[data-go]')) { const n = QUESTIONS.findIndex((q) => !a[q.id]); ask(Math.max(0, n), true); }
    else if (e.target.closest('[data-back]')) { if (at > 0) ask(at - 1, true); else start(true); }
    else if (e.target.closest('[data-over]')) { a = {}; Thera.saveMatch(null); start(true); }
  });
  if (TheraMatch.complete(a)) result(); else start();
})();

/* book.js: four calm steps, then a WhatsApp message. A slot chosen here is a request and nothing is reserved. */
'use strict';
(function () {
  const { $, $$, esc, icon, money } = UI, form = $('#book-form'), steps = $$('.bstep', form), box = $('#errors'); let step = 0, done = false;
  const type = (id) => SESSION_TYPES.find((s) => s.id === id), offers = (t, s, f) => (s === 'intro' ? t.intro : s === 'couples' ? t.couples : true) && (!f || t.formats.includes(f));
  $('#types').innerHTML = SESSION_TYPES.map((s, i) => '<label class="pick"><input type="radio" name="type" value="' + s.id + '"' + (i ? '' : ' id="type-first"') + '><span><strong>' + esc(s.name) + '</strong><span>' + s.minutes + ' minutes</span></span><b class="mono">' + (s.price === null ? money(Math.min(...THERAPISTS.map((t) => t.fee))) + '+' : Thera.priceText(s)) + '</b></label>').join('');
  $('#district').insertAdjacentHTML('beforeend', UI.DISTRICTS.map((d) => '<option>' + esc(d) + '</option>').join(''));

  /* The draft keeps the choices and contact details. The note is left out on purpose. */
  const d = Thera.draft, S = { type: 'individual', format: 'online', therapist: '', slot: '' };
  if (type(d.type)) S.type = d.type; if (['online', 'inperson'].includes(d.format)) S.format = d.format; if (Thera.find(d.therapist)) S.therapist = d.therapist; if (typeof d.slot === 'string') S.slot = d.slot;
  UI.fill(form, Object.assign({}, Thera.profile, d.contact && typeof d.contact === 'object' ? d.contact : {}));
  const wt = Thera.find(UI.param('therapist')), wy = type(UI.param('type')); if (wt) S.therapist = wt.id; if (wy) S.type = wy.id; if (wt && !wt.formats.includes(S.format)) S.format = wt.formats[0];

  const who = () => Thera.find(S.therapist), pool = () => (who() ? [who()] : THERAPISTS.filter((t) => offers(t, S.type, S.format)));
  function fee() { const s = type(S.type), t = who(), p = Thera.price(s, t); return p === null ? money(CONFIG.fees.individual) + ' guide (' + Thera.range + ')' : p === 0 ? 'Free' : money(p); }
  const contact = () => { const v = UI.values(form); return { name: v.name, phone: v.phone, email: v.email, district: v.district, area: v.area, language: v.language }; };
  const save = () => { if (!done) Thera.saveDraft(Object.assign({}, S, { contact: contact() })); };

  function draw() {
    const t0 = who(); let msg = '';
    if (t0 && !offers(t0, S.type, S.format)) { msg = t0.name + ' does not offer this kind of session, so we changed the therapist to “No preference”.'; S.therapist = ''; }
    $('#th-note').textContent = msg;
    $$('[name=type]').forEach((r) => { r.checked = r.value === S.type; }); $$('[name=format]').forEach((r) => { r.checked = r.value === S.format; });
    $('#therapist').innerHTML = '<option value="">No preference, suggest someone</option>' + THERAPISTS.map((t) => { const ok = offers(t, S.type, S.format); return '<option value="' + t.id + '"' + (ok ? '' : ' disabled') + (S.therapist === t.id ? ' selected' : '') + '>' + esc(t.name) + (ok ? '' : ' (not for this session)') + '</option>'; }).join('');
    slots(); sum();
  }
  function slots() {
    const l = Slots.union(pool()); if (!l.some((s) => s.key === S.slot && s.free)) S.slot = '';
    const days = [...new Set(l.map((s) => s.date))], act = document.activeElement, had = act && act.dataset ? act.dataset.slot : '';
    $('#slot-list').innerHTML = days.length ? days.map((x) => '<div class="day"><h3 class="mono">' + Slots.day(x) + '</h3><div>' + l.filter((s) => s.date === x).map((s) => '<button type="button" class="slot mono" data-slot="' + s.key + '" aria-pressed="' + (s.key === S.slot) + '"' + (s.free ? '' : ' disabled') + ' aria-label="' + Slots.label(s.key) + (s.free ? '' : ', taken') + '">' + s.time + '</button>').join('') + '</div></div>').join('') : '<div class="empty"><h3>No times to show</h3><p>Choose “No preference” in step 1 or ask us on WhatsApp.</p></div>';
    if (had) { const b = $('[data-slot="' + had + '"]'); if (b) b.focus({ preventScroll: true }); }
  }
  const rows = () => { const s = type(S.type), t = who(); return [['Session', s.name + ', ' + s.minutes + ' min'], ['Therapist', t ? t.name : 'No preference'], ['Format', Thera.format(S.format)], ['Slot requested', S.slot ? Slots.label(S.slot) : 'Not chosen yet'], ['Fee', fee()]]; };
  const dl = (r) => r.map((x) => '<div><dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd></div>').join('');
  function sum() {
    $('#sum').innerHTML = dl(rows()); $$('[data-fee]').forEach((x) => { x.textContent = Thera.price(type(S.type), who()) === null ? 'From ' + money(Math.min(...THERAPISTS.map((t) => t.fee))) : fee(); });
    const c = contact(); $('#review').innerHTML = dl(rows().concat([['Name', c.name || '–'], ['Mobile', c.phone || '–']], c.email ? [['Email', c.email]] : [], [['Area', [c.area, c.district].filter(Boolean).join(', ') || '–'], ['Language', c.language || '–'], ['Free to change until', CONFIG.sessions.cancellationHours + ' hours before']]));
    $('#note-field').hidden = !$('#note').value.trim(); if ($('#note-field').hidden) $('#addnote').checked = false;
  }
  function check(n) {
    const v = UI.values(form), e = [];
    if (n === 1 && !S.slot) e.push(['slot-list', 'Choose a time']);
    if (n === 2) {
      if (v.name.length < 2) e.push(['name', 'Enter a name we can use. A first name is enough']);
      if (!UI.phoneOk(v.phone)) e.push(['phone', 'Enter an 11 digit mobile number that starts with 01']);
      if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.push(['email', 'Check the email address, or leave it empty']);
      if (!v.district) e.push(['district', 'Choose a district']);
      if (v.area.length < 2) e.push(['area', 'Enter your area']);
      if (!v.adult) e.push(['adult', 'Confirm who the session is for']);
      if (!v.consent) e.push(['consent', 'Allow us to contact you about this request']);
    }
    if (n === 3 && !v.ack) e.push(['ack', 'Confirm that you understand this is not an emergency service']);
    return e;
  }
  function go(n, focus) {
    step = n; steps.forEach((s, i) => { s.hidden = i !== n; }); UI.report(box, []); sum();
    $$('.prog li').forEach((l, i) => { l.className = i < n ? 'past' : i === n ? 'now' : ''; if (i === n) l.setAttribute('aria-current', 'step'); else l.removeAttribute('aria-current'); });
    $('#prev').hidden = n === 0; $$('[data-next-label]').forEach((b) => { b.textContent = n === 3 ? 'Continue on WhatsApp' : 'Continue'; });
    if (focus) { const h = $('h2', steps[n]); h.focus({ preventScroll: true }); $('#book-top').scrollIntoView({ block: 'start', behavior: UI.reduced() ? 'auto' : 'smooth' }); }
  }
  form.addEventListener('change', (e) => { if (done) return; const n = e.target.name; if (n === 'type' || n === 'format' || n === 'therapist') { S[n] = e.target.value; draw(); } else sum(); save(); });
  form.addEventListener('input', () => { if (!done) save(); });
  form.addEventListener('click', (e) => { const s = e.target.closest('[data-slot]'); if (s) { S.slot = s.dataset.slot; slots(); sum(); save(); } });
  $('#prev').addEventListener('click', () => go(step - 1, true));

  form.addEventListener('submit', (e) => {
    e.preventDefault(); if (done) return;
    if (step < 3) { if (UI.report(box, check(step))) go(step + 1, true); return; }
    slots(); for (let i = 1; i < 4; i++) { const x = check(i); if (x.length) { if (i !== step) go(i, true); UI.report(box, x); return; } }
    const v = UI.values(form), s = type(S.type), t = who(), id = UI.ref(), f = UI.fields, note = v.addnote ? v.note : '';
    const text = UI.fit(() => UI.lines('🌿 SESSION REQUEST — Ref: ' + id, '', f(['👤 Name', v.name], ['📞', UI.cleanPhone(v.phone)], ['✉️', v.email]), f(['🧑‍⚕️ Therapist', t ? t.name : 'No preference']), '🗓️ Session: ' + s.name + ' · ' + s.minutes + ' min · ' + Thera.format(S.format), f(['🕕 Slot requested', Slots.label(S.slot)]), f(['💰 Fee shown', fee()], ['Intro call', s.id === 'intro' ? 'Yes' : 'No']), f(['📍 Area', v.area + ', ' + v.district], ['Language', v.language]), f(['📝 Note', note]), '✅ Understood: not an emergency service · slot confirmed by the practice'));
    done = true; if (v.keep) Thera.saveProfile(contact()); else Thera.saveProfile(null);
    const slot = Slots.label(S.slot), slip = rows(), link = Thera.addBooking(text, { ref: id, slot }); Thera.saveDraft(null);
    UI.success($('#book-view'), { title: 'Your request is ready to send', text: 'Press send in WhatsApp. ' + slot + ' is a request until the practice replies, and nothing has been charged.', ref: id, link, extra: '<dl class="slip">' + dl(slip) + '</dl><div class="sos"><div class="sos-in"><p>WhatsApp is not watched around the clock. If someone is in immediate danger, call <a href="tel:' + esc(CONFIG.emergency.number) + '">' + esc(CONFIG.emergency.number) + '</a>. <a href="/crisis">Crisis help</a></p></div></div>', actions: '<button type="button" class="btn btn-ghost" id="print">Print this slip</button><a class="btn btn-ghost" href="/#therapists">Back to therapists</a>' });
    $('#print').addEventListener('click', () => print()); document.body.classList.remove('has-bar'); document.body.classList.add('sent'); $('.success').scrollIntoView({ block: 'start', behavior: 'auto' });
  });
  draw(); go(0); save();
})();

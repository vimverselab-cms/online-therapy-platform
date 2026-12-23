/* app.js: landing page. */
'use strict';
(function () {
  const { $, $$, esc, money, icon } = UI;
  /* ---------- hero matching card ---------- */
  const ex = { concern: 'worry', language: 'bangla', format: 'online', fee: 'any', time: 'evening', intro: 'no' }, card = $('#match-card');
  function hero() {
    const r = TheraMatch.rank(ex);
    $('#hero-list').innerHTML = r.list.map((x) => '<li>' + Thera.face(x.t, 112) + '<div><a href="/therapist?id=' + x.t.id + '">' + esc(x.t.name) + '</a><p>' + esc(TheraMatch.reason(x.t, ex).slice(0, 2).join('. ')) + '.</p></div></li>').join('');
    $('#hero-state').textContent = r.exact ? 'Suggested for these preferences' : 'Closest matches for these preferences';
  }
  ['concern', 'format', 'time'].forEach((id) => { const q = QUESTIONS.find((x) => x.id === id), s = $('#h-' + id); s.innerHTML = q.options.map((o) => '<option value="' + o.id + '"' + (ex[id] === o.id ? ' selected' : '') + '>' + esc(o.label) + '</option>').join(''); s.addEventListener('change', () => { ex[id] = s.value; hero(); }); });
  if (card) hero();

  /* ---------- quiz preview ---------- */
  $('#peek').innerHTML = QUESTIONS.slice(0, 4).map((q, i) => '<li><span class="mono">' + (i + 1) + ' of ' + QUESTIONS.length + '</span><h3>' + esc(q.label) + '</h3><p>' + q.options.slice(0, 3).map((o) => esc(o.label)).join(', ') + (q.options.length > 3 ? ' and ' + (q.options.length - 3) + ' more' : '') + '</p></li>').join('');

  /* ---------- therapists ---------- */
  const F = { q: '', focus: '', language: '', format: '', fee: '', time: '', sort: 'next' }, opt = (v, l) => '<option value="' + esc(v) + '">' + esc(l) + '</option>';
  const langs = [...new Set(THERAPISTS.flatMap((t) => t.languages))];
  $('#f-language').innerHTML = opt('', 'Any language') + langs.map((l) => opt(l, l)).join('');
  $('#f-fee').innerHTML = opt('', 'Any fee') + FEE_BANDS.map((b) => opt(b[0], b[1])).join('');
  $('#topics').innerHTML = CONCERNS.map((c) => '<button type="button" class="chip" data-topic="' + c.id + '" aria-pressed="false">' + esc(c.label) + '</button>').join('');
  function tcard(t) {
    const n = Slots.next(t);
    return '<article class="tc">' + Thera.face(t, 420) + '<div class="tc-in"><div class="tc-top"><div><h3><a href="/therapist?id=' + t.id + '">' + esc(t.name) + '</a></h3><p>' + esc(t.title) + '</p></div>' + Thera.saveBtn(t) + '</div>' +
      '<p class="suit">' + esc(t.line) + '</p><p class="tags">' + t.focus.map((f) => '<span class="tag">' + esc(Thera.focus(f)) + '</span>').join('') + '</p>' +
      '<dl><div><dt>Speaks</dt><dd>' + esc(t.languages.join(', ')) + '</dd></div><div><dt>Meets</dt><dd>' + t.formats.map(Thera.format).join(', ') + '</dd></div><div><dt>Fee</dt><dd class="mono">' + money(t.fee) + '</dd></div><div><dt>Next slot</dt><dd class="mono">' + (n ? Slots.label(n.key) : 'Ask us') + '</dd></div></dl></div></article>';
  }
  function list() {
    const q = F.q.toLowerCase();
    const l = THERAPISTS.filter((t) => (!q || [t.name, t.title, t.line, t.languages.join(' '), t.focus.map(Thera.focus).join(' ')].join(' ').toLowerCase().includes(q)) && (!F.focus || t.focus.includes(F.focus)) && (!F.language || t.languages.includes(F.language)) && (!F.format || t.formats.includes(F.format)) && (!F.fee || t.feeBand === F.fee) && (!F.time || TheraMatch.timesOf(t).includes(F.time)));
    const key = (t) => { const n = Slots.next(t); return n ? n.key : '9'; };
    l.sort(F.sort === 'low' ? (a, b) => a.fee - b.fee : F.sort === 'high' ? (a, b) => b.fee - a.fee : F.sort === 'name' ? (a, b) => a.name.localeCompare(b.name) : (a, b) => (key(a) < key(b) ? -1 : 1));
    $('#tc-count').textContent = l.length === 1 ? '1 therapist' : l.length + ' therapists';
    $('#tc-query').innerHTML = F.q ? '<button type="button" class="chip" data-unquery aria-label="Remove search ' + esc(F.q) + '">“' + esc(F.q) + '” ' + icon('x') + '</button>' : '';
    $('#tc-list').innerHTML = l.length ? l.map(tcard).join('') : '<div class="empty">' + icon('search') + '<h3>No one fits all of those filters</h3><p>Try removing one, or tell us what you need and we will suggest someone.</p><div class="btn-row"><button type="button" class="btn btn-primary" data-reset>Clear filters</button><a class="btn btn-ghost" target="_blank" rel="noopener" href="' + esc(UI.waLink(CONFIG.whatsappHello)) + '">Ask on WhatsApp</a></div></div>';
    $$('[data-topic]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.topic === F.focus)));
    const c = CONCERNS.find((x) => x.id === F.focus); $('#topic-note').textContent = c ? c.blurb + ' (General information only.)' : 'Choose a topic to see who works with it.';
    UI.icons();
  }
  const ids = { 'f-q': 'q', 'f-language': 'language', 'f-format': 'format', 'f-fee': 'fee', 'f-time': 'time', 'f-sort': 'sort' };
  Object.entries(ids).forEach(([id, k]) => $('#' + id).addEventListener(id === 'f-q' ? 'input' : 'change', (e) => { F[k] = e.target.value.trim(); list(); }));
  const sync = () => Object.entries(ids).forEach(([id, k]) => { $('#' + id).value = F[k]; });
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-topic]'), link = e.target.closest('[data-filter]');
    if (t) { F.focus = F.focus === t.dataset.topic ? '' : t.dataset.topic; list(); }
    if (e.target.closest('[data-unquery]')) { F.q = ''; sync(); list(); $('#f-q').focus(); }
    if (e.target.closest('[data-reset]')) { Object.assign(F, { q: '', focus: '', language: '', format: '', fee: '', time: '' }); sync(); list(); $('#f-q').focus({ preventScroll: true }); }
  });
  /* Footer links such as index.html?format=online#therapists set a filter. */
  ['focus', 'language', 'format', 'time'].forEach((k) => { const v = UI.param(k); if (!v) return; const ok = k === 'focus' ? CONCERNS.some((c) => c.id === v) : [...$('#f-' + k).options].some((o) => o.value === v); if (ok) F[k] = v; });
  sync(); list();

  /* ---------- fees ---------- */
  $('#fee-list').innerHTML = SESSION_TYPES.map((s) => '<li><div><h3>' + esc(s.name) + '</h3><span class="mono">' + s.minutes + ' min</span></div><div><p>' + esc(s.forWhom) + '</p><p class="inc">' + s.includes.map((x) => '<span>' + icon('check') + esc(x) + '</span>').join('') + '</p></div><div class="fee"><strong class="mono">' + (s.price === null ? money(CONFIG.fees.individual) : Thera.priceText(s)) + '</strong>' + (s.price === null ? '<small>guide price, ' + Thera.range + ' by therapist</small>' : s.price ? '<small>for two people</small>' : '<small>with most therapists</small>') + '<a class="btn btn-ghost btn-sm" href="/book?type=' + s.id + '">' + (s.id === 'intro' ? 'Book a call' : 'Book this') + '</a></div></li>').join('');
})();

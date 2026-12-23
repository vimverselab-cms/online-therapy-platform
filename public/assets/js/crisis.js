/* crisis.js: helpline table from config.js, and two grounding exercises that run only in this browser. */
'use strict';
(function () {
  const { $, esc, icon } = UI, E = CONFIG.emergency, P = CONFIG.healthPortal, dial = (n) => String(n).replace(/[^\d+]/g, '');
  const src = (h) => (h.source ? '<a href="' + esc(h.source) + '" target="_blank" rel="noopener">' + esc(h.sourceName || 'Source') + '</a>' : 'Not checked');
  $('#lines').innerHTML = '<li class="top"><div><h3>' + esc(E.label) + '</h3><p>Police, fire service and ambulance.</p></div><div><a class="num mono" href="tel:' + dial(E.number) + '">' + esc(E.number) + '</a><p>Any hour, any day</p></div><p class="src">For immediate danger</p></li>' +
    CONFIG.helplines.map((h) => '<li><div><h3>' + esc(h.name) + '</h3><p>' + esc(h.about) + '</p></div><div>' + (h.verified ? '<a class="num mono" href="tel:' + dial(h.number) + '">' + esc(h.number) + '</a>' : '<span class="num mono off">' + esc(h.number) + '</span><p><strong>Not checked yet. Do not rely on this number.</strong></p>') + '<p>' + esc(h.hours) + '</p></div><p class="src">Source: ' + src(h) + '</p></li>').join('') +
    '<li><div><h3>' + esc(P.name) + '</h3><p>The government health portal, if a number here does not work.</p></div><div><a href="' + esc(P.url) + '" target="_blank" rel="noopener">' + esc(P.url.replace(/^https?:\/\/|\/$/g, '')) + '</a></div><p class="src">Website</p></li>';
  $('#checked').textContent = CONFIG.helplinesChecked;

  /* ---------- 5-4-3-2-1 ---------- */
  const SENSES = [[5, 'things you can see', 'A tap, a shadow on the wall, the colour of a door. Name them slowly.'], [4, 'things you can touch', 'The floor under your feet, the cloth of your sleeve, a cool glass.'], [3, 'sounds you can hear', 'A fan, traffic, someone in the next room.'], [2, 'things you can smell', 'Tea, soap, rain. If there is nothing, think of two smells you like.'], [1, 'thing you can taste', 'A sip of water is enough.']]; let at = 0;
  function sense(focus) {
    const end = at >= SENSES.length, s = SENSES[at];
    $('#senses').innerHTML = end ? '<p class="big mono">✓</p><h4 tabindex="-1">You got to the end</h4><p>You can do it again as often as you like. If you still feel unsafe, call <a href="tel:' + dial(E.number) + '">' + esc(E.number) + '</a> or someone you trust.</p><button type="button" class="btn btn-ghost" data-sense="0">Start again</button>'
      : '<p class="big mono">' + s[0] + '</p><h4 tabindex="-1">' + s[0] + ' ' + s[1] + '</h4><p>' + s[2] + '</p><button type="button" class="btn btn-ghost" data-sense="' + (at + 1) + '">' + (at === SENSES.length - 1 ? 'Finish' : 'Next') + '</button>';
    if (focus) $('#senses h4').focus({ preventScroll: true });
  }
  $('#senses').addEventListener('click', (e) => { const b = e.target.closest('[data-sense]'); if (b) { at = +b.dataset.sense; sense(true); } }); sense();

  /* ---------- box breathing: 4 seconds each ---------- */
  const PH = [['Breathe in', 'in'], ['Hold', 'in'], ['Breathe out', ''], ['Hold', '']], ring = $('#ring'), word = $('#breath-word'), count = $('#breath-count'), btn = $('#breath-btn'); let timer = null, t = 0;
  function tick() { const p = PH[Math.floor(t / 4) % 4]; if (t % 4 === 0) { word.textContent = p[0]; ring.classList.toggle('in', p[1] === 'in'); } count.textContent = 4 - (t % 4); t++; }
  btn.addEventListener('click', () => {
    if (timer) { clearInterval(timer); timer = null; ring.classList.remove('in'); word.textContent = 'Paused'; count.textContent = ''; btn.textContent = 'Start again'; return; }
    t = 0; tick(); timer = setInterval(tick, 1000); btn.textContent = 'Stop';
  });
})();

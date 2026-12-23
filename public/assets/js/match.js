/* match.js: compares preferences with therapist attributes. It is a preference matcher, not a clinical tool.
   The home page, the quiz and the profile page all use these functions. */
'use strict';
window.TheraMatch = (function () {
  const option = (q, answers) => q.options.find((o) => o.id === (answers || {})[q.id]) || null;
  const timesOf = (t) => { const s = new Set(); t.availability.forEach((a) => { const [d, h] = a.split(' '), n = parseInt(h, 10); s.add(n < 12 ? 'morning' : n < 17 ? 'afternoon' : 'evening'); if (d === 'Fri' || d === 'Sat') s.add('weekend'); }); return [...s]; };
  const values = (t) => ({ focus: t.focus, language: t.languages, format: t.formats, feeBand: [t.feeBand], time: timesOf(t), intro: [t.intro ? 'yes' : 'no'] });
  const topic = (id) => (CONCERNS.find((c) => c.id === id) || { label: id }).label.toLowerCase();
  const TIME = { morning: 'before noon', afternoon: 'in the afternoon', evening: 'after 17:00', weekend: 'on Friday or Saturday' };
  /* One line for each preference the visitor gave: did this therapist meet it, and how do we say so? */
  function check(t, answers) {
    const v = values(t), out = [];
    QUESTIONS.forEach((q) => {
      const o = option(q, answers); if (!o || !o.weights) return;
      Object.entries(o.weights).forEach(([attr, want]) => {
        const hit = Object.keys(want).filter((k) => v[attr].includes(k)), ok = hit.length > 0, k = Object.keys(want)[0];
        const text = {
          focus: ok ? 'Works with ' + topic(k) : 'Does not list ' + topic(k) + ' as a main focus', language: ok ? 'Speaks ' + t.languages.join(' and ') : 'Does not offer sessions in ' + k,
          format: ok ? (k === 'online' ? 'Offers online sessions' : 'Sees people in Dhanmondi') : (k === 'online' ? 'Does not work online' : 'Works online only'), feeBand: ok ? 'Fee is within your range' : 'Fee is above your range',
          time: (ok ? 'Usually has slots ' : 'Has no usual slots ') + TIME[k], intro: ok ? 'Offers a free intro call' : 'Does not offer an intro call'
        }[attr];
        out.push({ attr, ok, points: hit.reduce((n, x) => Math.max(n, want[x]), 0), text });
      });
    });
    return out;
  }
  const score = (t, answers) => check(t, answers).reduce((n, x) => n + x.points, 0);
  const fits = (t, answers) => check(t, answers).every((x) => x.ok);
  /* Reasons the visitor sees. With no stated preference we describe the therapist instead of inventing a match. */
  function reason(t, answers) { const hit = check(t, answers).filter((x) => x.ok).map((x) => x.text); return hit.length ? hit : ['Speaks ' + t.languages.join(' and '), t.formats.length > 1 ? 'Works online and in Dhanmondi' : 'Works online']; }
  const gaps = (t, answers) => check(t, answers).filter((x) => !x.ok).map((x) => x.text);
  function rank(answers) {
    const first = (t) => { const s = window.Slots && Slots.next(t); return s ? s.key : '9'; };
    const all = THERAPISTS.map((t, i) => ({ t, i, score: score(t, answers), fits: fits(t, answers), first: first(t) })).sort((a, b) => b.fits - a.fits || b.score - a.score || (a.first < b.first ? -1 : a.first > b.first ? 1 : a.i - b.i));
    const full = all.filter((x) => x.fits), exact = full.length >= CONFIG.matching.minScore;
    return { exact, full: full.length, list: (exact ? full : all).slice(0, CONFIG.matching.maxResults) };
  }
  const clean = (a) => { const o = {}; QUESTIONS.forEach((q) => { const x = a && typeof a === 'object' ? option(q, a) : null; if (x) o[q.id] = x.id; }); return o; };
  const complete = (a) => QUESTIONS.every((q) => option(q, a));
  return { score, rank, reason, gaps, fits, clean, complete, timesOf };
})();

/* store.js: demo slots, saved choices, shortlist drawer and the shared emergency notice. */
'use strict';
/* ---------- slots ----------
   Built from each therapist's weekly pattern in Dhaka time. Some are marked as taken so the page looks real.
   This is a demo snapshot, not a live calendar. The practice confirms the slot. */
window.Slots = (function () {
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const now = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Dhaka' }));
  const taken = (key) => { let h = 7; for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 4 === 0; };
  function of(t, at) {
    const out = [], base = at || now();
    for (let n = 0; n < CONFIG.booking.daysAhead; n++) {
      const d = UI.addDays(base, CONFIG.booking.leadDays + n), iso = UI.iso(d);
      t.availability.forEach((a) => { const [day, time] = a.split(' '); if (day === DAYS[d.getDay()]) { const key = iso + '|' + time; out.push({ key, date: iso, time, free: !taken(t.id + key) }); } });
    }
    return out.sort((a, b) => (a.key < b.key ? -1 : 1));
  }
  const next = (t, at) => of(t, at).find((s) => s.free) || null;
  /* Several therapists: a time is free when at least one of them is free. */
  function union(list, at) { const m = {}; list.forEach((t) => of(t, at).forEach((s) => { m[s.key] = m[s.key] ? Object.assign(m[s.key], { free: m[s.key].free || s.free }) : s; })); return Object.values(m).sort((a, b) => (a.key < b.key ? -1 : 1)); }
  const day = (iso) => { const d = UI.fromIso(iso); return d ? d.toLocaleDateString('en-GB', { weekday: 'short' }) + ' ' + d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : ''; };
  const label = (key) => { const p = String(key || '').split('|'); return p[1] ? day(p[0]) + ', ' + p[1] : ''; };
  return { now, of, next, union, day, label };
})();
window.Thera = (function () {
  const { $, $$, esc, money, icon, store } = UI, K = CONFIG.storageKeys, subs = [];
  const find = (id) => THERAPISTS.find((t) => t.id === id) || null, ids = (v) => (Array.isArray(v) ? v.filter((x, i, a) => find(x) && a.indexOf(x) === i) : []);
  let saved = ids(store.get(K.shortlist, []));
  const tell = () => subs.forEach((f) => f());
  addEventListener('storage', (e) => { if (e.key === K.shortlist) { saved = ids(store.get(K.shortlist, [])); tell(); } });
  const focus = (id) => (CONCERNS.find((c) => c.id === id) || { label: id }).label, format = (f) => (f === 'online' ? 'Online' : 'In person');
  const fees = THERAPISTS.map((t) => t.fee), range = money(Math.min(...fees)) + ' to ' + money(Math.max(...fees));
  const price = (type, t) => (type.price === null ? (t ? t.fee : null) : type.price);
  const priceText = (type, t) => { const p = price(type, t); return p === null ? range : p === 0 ? 'Free' : money(p); };
  /* Portraits are asked for in a tall crop, and the CSS keeps the face in view. */
  const face = (t, w) => UI.img(t.photo, 'Sample portrait for ' + t.name, w, Math.round(w * 1.4), 'face');
  const saveBtn = (t) => { const on = saved.includes(t.id); return '<button type="button" class="icon-btn save" data-save="' + t.id + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Remove ' : 'Save ') + esc(t.name) + (on ? ' from' : ' to') + ' your shortlist">' + icon('bookmark') + '</button>'; };
  /* Everything this theme keeps in the browser, including the theme choice. */
  function clearAll() { Object.values(K).forEach(store.del); try { sessionStorage.setItem('th.cleared', '1'); } catch (e) { /* blocked */ } location.reload(); }

  function drawer() {
    const list = $('#saved-list'); if (!list) return; const act = document.activeElement, had = act && act.dataset ? act.dataset.save : '';
    $$('[data-saved-count]').forEach((b) => { b.textContent = saved.length; b.hidden = !saved.length; });
    list.innerHTML = saved.length ? '<ul class="mini">' + saved.map(find).map((t) => '<li>' + face(t, 120) + '<div><a href="/therapist?id=' + t.id + '"><strong>' + esc(t.name) + '</strong></a><span>' + money(t.fee) + ', ' + t.formats.map(format).join(' or ').toLowerCase() + '</span></div>' + saveBtn(t) + '</li>').join('') + '</ul><a class="btn btn-ghost btn-block" href="/#therapists">See all therapists</a>'
      : '<div class="empty">' + icon('bookmark') + '<h3>Nobody saved yet</h3><p>Use the bookmark on a therapist to keep them here while you decide.</p><a class="btn btn-primary" href="/match">Find my match</a></div>';
    $$('[data-save]').forEach((b) => { const on = saved.includes(b.dataset.save); b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', (on ? 'Remove ' : 'Save ') + find(b.dataset.save).name + (on ? ' from' : ' to') + ' your shortlist'); });
    UI.icons(); if (had && act && !act.isConnected) { const f = $('#shortlist .save') || $('#shortlist [data-close]'); if (f) f.focus(); }
  }
  document.addEventListener('click', (e) => {
    const s = e.target.closest('[data-save]'), c = e.target.closest('[data-clear-all]');
    if (s) { const id = s.dataset.save, on = saved.includes(id); saved = on ? saved.filter((x) => x !== id) : saved.concat(id); store.set(K.shortlist, saved); tell(); UI.toast(on ? 'Removed from your shortlist' : 'Saved to your shortlist', 'bookmark'); }
    if (c) clearAll();
  });
  subs.push(drawer);

  /* The emergency number always comes from config.js. The mobile menu gets its own copy of the notice, so it is never covered. */
  document.addEventListener('DOMContentLoaded', () => {
    const bar = $('.sos'), menu = $('#menu');
    if (bar && menu) { const copy = bar.cloneNode(true); copy.classList.add('in-menu'); copy.removeAttribute('role'); copy.removeAttribute('aria-label'); menu.append(copy);
      const tog = $('.site-head [data-theme-toggle]').cloneNode(true); menu.querySelector('.sheet-head [data-close]').before(tog); }
    $$('[data-sos]').forEach((a) => { a.href = 'tel:' + CONFIG.emergency.number; if (a.dataset.sos !== 'keep') a.textContent = CONFIG.emergency.number; });
    drawer(); let was = null; try { was = sessionStorage.getItem('th.cleared'); sessionStorage.removeItem('th.cleared'); } catch (e) { /* blocked */ }
    if (was) UI.toast('Everything saved on this device is cleared');
  });
  return {
    find, focus, format, price, priceText, range, face, saveBtn, clearAll, toast: UI.toast,
    get matchResult() { return TheraMatch.clean(store.get(K.match, {})); }, saveMatch(a) { if (a) store.set(K.match, TheraMatch.clean(a)); else store.del(K.match); },
    get shortlist() { return saved.slice(); }, toggleShortlist(id) { if (!find(id)) return; saved = saved.includes(id) ? saved.filter((x) => x !== id) : saved.concat(id); store.set(K.shortlist, saved); tell(); },
    get draft() { const d = store.get(K.draft, null); return d && typeof d === 'object' && !Array.isArray(d) ? d : {}; }, saveDraft(d) { if (d) store.set(K.draft, d); else store.del(K.draft); },
    get bookings() { const h = store.get(K.history, []); return Array.isArray(h) ? h : []; }, addBooking: (text, rec) => UI.send(text, rec),
    get profile() { const p = store.get(K.profile, {}); return p && typeof p === 'object' ? p : {}; }, saveProfile(p) { if (p) store.set(K.profile, p); else store.del(K.profile); },
    get recent() { return ids(store.get(K.recent, [])); }, see(id) { store.set(K.recent, [id].concat(this.recent.filter((x) => x !== id)).slice(0, 5)); },
    onChange(f) { subs.push(f); }
  };
})();

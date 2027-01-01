/* =========================================================
   CORE: derived content, saved state, progress, voice, mic, sounds
   ========================================================= */
const ITEMS = [], ITEM = {}, LESSONS = [], LESSON = {}, TOPIC = {}, GLOSS = {};
TOPICS.forEach((t, ti) => {
  TOPIC[t.id] = t; t.index = ti;
  t.lessons.forEach((l, li) => {
    l.id = `${t.id}-${li + 1}`; l.topic = t; l.index = li; LESSONS.push(l); LESSON[l.id] = l;
    l.items = l.items.map(a => {
      const it = { id: a[0].replace(/ /g, ''), th: a[0], ro: a[1], en: a[2], fr: a[3], note: a[4] || '', lesson: l, topic: t };
      it.n = it.th.split(' ').length;
      ITEMS.push(it); ITEM[it.id] = it;
      if (it.n === 1) GLOSS[it.th] = { ro: it.ro, en: it.en };
      return it;
    });
  });
  t.talk.id = t.id + '-talk'; t.talk.topic = t;
});
Object.keys(EXTRA_GLOSS).forEach(k => { if (!GLOSS[k]) GLOSS[k] = { ro: EXTRA_GLOSS[k][0], en: EXTRA_GLOSS[k][1] }; });

/* Suggested order: two lessons per topic, topics opening up little by little,
   so numbers, food and prices arrive in the first week. */
const PATH = (() => {
  const out = [], taken = TOPICS.map(() => 0);
  for (let round = 0; out.length < LESSONS.length; round++) {
    const open = Math.min(TOPICS.length, 6 + round * 4);
    for (let ti = 0; ti < open; ti++) for (let k = 0; k < 2; k++) {
      const l = TOPICS[ti].lessons[taken[ti]]; if (l) { out.push(l); taken[ti]++; }
    }
  }
  return out;
})();

/* ---------- small helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    const v = attrs[k]; if (v == null || v === false) continue;
    if (k === 'class') e.className = v; else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'style') e.style.cssText = v; else e.setAttribute(k, v === true ? '' : v);
  }
  kids.flat(9).forEach(c => { if (c == null || c === false) return; e.appendChild(typeof c === 'object' ? c : document.createTextNode(String(c))); });
  return e;
}
const put = (el, ...kids) => { kids.flat(9).forEach(k => { if (k != null && k !== false) el.append(k); }); return el; };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const one = a => a[Math.floor(Math.random() * a.length)];
const joinTh = th => th.replace(/ /g, '');
const pad2 = n => String(n).padStart(2, '0');
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const dayNum = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
const daysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return d; };

const ICON = (() => {
  const s = (p, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${p}</svg>`;
  const f = p => `<svg viewBox="0 0 24 24" fill="currentColor">${p}</svg>`;
  return {
    play: s('<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>'),
    slow: s('<path d="M3 16a6 6 0 0 1 12 0z"/><path d="M15 16h3a3 3 0 0 0 3-3v-1h-3"/><path d="M6 16v2M12 16v2"/>'),
    mic: s('<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>'),
    check: s('<path d="m5 12 5 5L20 7"/>', 'stroke-width="2.6"'),
    x: s('<path d="M6 6l12 12M18 6 6 18"/>', 'stroke-width="2.4"'),
    star: f('<path d="m12 2 3 6.6 7 .8-5.2 4.9 1.4 7L12 17.8 5.8 21.3l1.4-7L2 9.4l7-.8z"/>'),
    starO: s('<path d="m12 3 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.4 6.3 20.5l1.2-6.4L2.8 9.7l6.4-.8z"/>'),
    flame: f('<path d="M12 2c1 4 5 5.500 5 11a5 5 0 0 1-10 0c0-2 1-3.500 2-4.500 0 1.500.700 2.500 2 2.500 0-3-1-5 1-9z"/>'),
    bolt: f('<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>'),
    home: s('<path d="M4 11 12 4l8 7"/><path d="M6 10v9h12v-9"/>'),
    book: s('<path d="M5 4h10a4 4 0 0 1 4 4v12H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>'),
    game: s('<rect x="3" y="7" width="18" height="11" rx="4"/><path d="M8 11v3M6.500 12.500h3M15.500 11.500h.010M17.500 13.500h.010"/>'),
    chat: s('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>'),
    gear: s('<circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"/>'),
    search: s('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.500-3.500"/>'),
    chev: s('<path d="m9 6 6 6-6 6"/>'),
    back: s('<path d="m15 6-6 6 6 6"/>'),
    stop: f('<rect x="6" y="6" width="12" height="12" rx="2"/>'),
    pause: f('<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>'),
    go: f('<path d="M8 5v14l11-7z"/>'),
    next: f('<path d="M6 5v14l9-7zM17 5h2v14h-2z"/>'),
    flip: s('<path d="M4 12a8 8 0 0 1 14-5l2 2"/><path d="M20 5v4h-4"/><path d="M20 12a8 8 0 0 1-14 5l-2-2"/><path d="M4 19v-4h4"/>')
  };
})();

/* ---------- saved state ---------- */
const KEY = 'nitnoy.v2', KEY_V1 = 'nitnoy.v1';
const fresh = () => ({
  v: 2, name: 'Kevin', xp: 0, streak: { count: 0, last: null, best: 0 }, days: {}, lessons: {}, talks: {}, items: {}, fav: {},
  best: { quick: 0, numbers: 0 }, badges: {},
  settings: { gender: 'm', rom: true, fr: true, autoplay: true, rate: 0.9, voice: '', source: 'rec', sfx: true, speak: true, goal: 1 }
});
let S = fresh();
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }, del(k) { try { localStorage.removeItem(k); } catch (e) {} } };

function normalise(o) {
  const f = fresh(), s = Object.assign(f, o || {});
  s.settings = Object.assign(fresh().settings, (o && o.settings) || {});
  s.streak = Object.assign({ count: 0, last: null, best: 0 }, (o && o.streak) || {});
  s.best = Object.assign({ quick: 0, numbers: 0 }, (o && o.best) || {});
  ['days', 'lessons', 'talks', 'items', 'fav', 'badges'].forEach(k => { if (!s[k] || typeof s[k] !== 'object') s[k] = {}; });
  s.v = 2; return s;
}
/* v1 saves keep their XP, streak and finished lessons. Their words come back as "to review". */
function migrateV1(o) {
  const s = fresh();
  s.name = o.name || 'Kevin'; s.xp = o.xp || 0;
  if (o.streak) { s.streak.count = o.streak.count || 0; s.streak.last = o.streak.last || null; s.streak.best = s.streak.count; }
  if (o.settings) { s.settings.gender = o.settings.gender === 'f' ? 'f' : 'm'; if (o.settings.rom === false) s.settings.rom = false; }
  const today = dayNum();
  Object.keys(o.lessons || {}).forEach(old => {
    const id = V1_MAP[old], l = id && LESSON[id]; if (!l || !(o.lessons[old] && o.lessons[old].times)) return;
    s.lessons[id] = { times: 1, last: Date.now() };
    l.items.forEach(it => { s.items[it.id] = { b: 1, due: today, seen: 1, right: 1, wrong: 0 }; });
  });
  Object.keys(o.talks || {}).forEach(old => { const t = TOPICS[Number(old.replace(/\D/g, '')) - 1]; if (t) s.talks[t.talk.id] = 1; });
  return s;
}
function load() {
  let raw = store.get(KEY);
  if (raw) { try { S = normalise(JSON.parse(raw)); return; } catch (e) {} }
  raw = store.get(KEY_V1);
  if (raw) { try { S = migrateV1(JSON.parse(raw)); save(); return; } catch (e) {} }
  S = fresh();
}
function save() { S.at = Date.now(); store.set(KEY, JSON.stringify(S)); Cloud.push(); }

/* ---------- progress kept in the Claude account, when the page runs as a Claude artifact ---------- */
const Cloud = (() => {
  let doc = null, ready = false, bootAt = 0, sentAt = 0, timer = null, busy = false, again = false, listeners = [];
  const tell = () => listeners.forEach(f => { try { f(); } catch (e) {} });
  const idle = () => typeof overlay !== 'undefined' && overlay.hidden && modal.hidden;
  function adopt(o, at) {
    if (!idle()) return setTimeout(() => adopt(o, at), 1500);
    if ((S.at || 0) > bootAt && Object.keys(S.lessons).length >= Object.keys(o.lessons || {}).length) return;   /* this phone moved on meanwhile */
    S = normalise(o); S.at = at; sentAt = at; store.set(KEY, JSON.stringify(S)); render(); toast('Progress loaded from your Claude account');
  }
  async function init() {
    bootAt = S.at || 0;
    try {
      if (!window.claude || typeof window.claude.use !== 'function') return;
      const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
      if (!db || !user) return;
      const id = await user.id(); if (!id) return;
      const d = db.doc('data/users/' + id + '/progress');
      for (let k = 0; k < 3 && !ready; k++) {
        const snap = await d.get();
        if (snap.exists) {
          const v = snap.data() || {}; let o = null; try { o = JSON.parse(v.json); } catch (e) {}
          sentAt = Number(v.at) || 0;
          if (o && typeof o === 'object' && sentAt > bootAt) adopt(o, sentAt);
          ready = true;
        } else if (!(snap.metadata && snap.metadata.fromCache)) ready = true;
        else await new Promise(r => setTimeout(r, 4000));
      }
      if (!ready) return;
      doc = d; tell(); push();
    } catch (e) {}
  }
  async function write() {
    if (busy) { again = true; return; }
    if (!doc || !S.at || S.at <= sentAt) return;
    busy = true; const at = S.at;
    try { await doc.set({ json: JSON.stringify(S), at }); sentAt = at; } catch (e) {}
    busy = false; if (again) { again = false; write(); }
  }
  function push() { if (!ready || !doc) return; clearTimeout(timer); timer = setTimeout(write, 2500); }
  return { init, push, get on() { return !!doc; }, onChange: f => listeners.push(f) };
})();
const b64 = { enc: s => btoa(unescape(encodeURIComponent(s))), dec: s => decodeURIComponent(escape(atob(s))) };
function exportCode() { return 'NITNOY2.' + b64.enc(JSON.stringify(S)); }
function importCode(code) {
  code = String(code || '').trim().replace(/\s+/g, '');
  const m = code.match(/^NITNOY([12])\.(.+)$/); if (!m) return false;
  try {
    const o = JSON.parse(b64.dec(m[2]));
    if (!o || typeof o !== 'object') return false;
    S = m[1] === '1' ? migrateV1(o) : normalise(o); save(); return true;
  } catch (e) { return false; }
}
load();

/* ---------- progress ---------- */
const INTERVAL = [0, 1, 2, 4, 8, 16, 32];
const stat = id => S.items[id] || (S.items[id] = { b: 0, due: 0, seen: 0, right: 0, wrong: 0 });
const isLearned = id => !!(S.items[id] && S.items[id].b > 0);
const learnedItems = () => ITEMS.filter(it => isLearned(it.id));
const dueItems = () => { const t = dayNum(); return ITEMS.filter(it => isLearned(it.id) && S.items[it.id].due <= t).sort((a, b) => S.items[a.id].due - S.items[b.id].due); };
const weakItems = () => learnedItems().filter(it => { const s = S.items[it.id]; return s.wrong > 0 && s.b <= 2; });
const lessonDone = id => (S.lessons[id] && S.lessons[id].times) || 0;
const topicDone = t => t.lessons.filter(l => lessonDone(l.id)).length;
const nextLesson = () => PATH.find(l => !lessonDone(l.id)) || null;
const todayRec = () => S.days[dayKey()] || (S.days[dayKey()] = { xp: 0, lessons: 0, words: 0, reviews: 0 });
const peekToday = () => S.days[dayKey()] || { xp: 0, lessons: 0, words: 0, reviews: 0 };
function streakNow() { const l = S.streak.last; return (l === dayKey() || l === dayKey(daysAgo(1))) ? S.streak.count : 0; }
function touchStreak() {
  const t = dayKey(); if (S.streak.last === t) return false;
  S.streak.count = S.streak.last === dayKey(daysAgo(1)) ? S.streak.count + 1 : 1;
  S.streak.last = t; S.streak.best = Math.max(S.streak.best || 0, S.streak.count); return true;
}
function addXp(n) { if (n <= 0) return; S.xp += n; todayRec().xp += n; touchStreak(); }
function learnItem(id) {
  const s = stat(id); if (s.b > 0) return false;
  s.b = 1; s.due = dayNum() + 1; todayRec().words++; return true;
}
/* review = true moves the card between boxes (once a day at most) */
function gradeItem(id, ok, review) {
  const s = stat(id), t = dayNum(); s.seen++; if (ok) s.right++; else s.wrong++;
  if (!review || s.b === 0) return;
  if (ok) { if (s.promo !== t) { s.b = Math.min(6, s.b + 1); s.promo = t; } s.due = t + INTERVAL[s.b]; }
  else { s.b = 1; s.promo = t; s.due = t + 1; }
}
const BADGES = [
  { id: 'first', emoji: '🌱', name: 'First lesson', test: () => Object.keys(S.lessons).length >= 1 },
  { id: 's3', emoji: '🔥', name: '3 days in a row', test: () => S.streak.best >= 3 },
  { id: 's7', emoji: '🏆', name: '7 days in a row', test: () => S.streak.best >= 7 },
  { id: 's30', emoji: '👑', name: '30 days in a row', test: () => S.streak.best >= 30 },
  { id: 'w50', emoji: '📗', name: '50 words', test: () => learnedItems().length >= 50 },
  { id: 'w100', emoji: '📘', name: '100 words', test: () => learnedItems().length >= 100 },
  { id: 'w250', emoji: '📚', name: '250 words', test: () => learnedItems().length >= 250 },
  { id: 'w500', emoji: '🎓', name: '500 words', test: () => learnedItems().length >= 500 },
  { id: 'num', emoji: '🔢', name: 'Numbers done', test: () => topicDone(TOPIC.numbers) === TOPIC.numbers.lessons.length },
  { id: 'talk', emoji: '💬', name: 'First conversation', test: () => Object.keys(S.talks).length >= 1 },
  { id: 'talk9', emoji: '🗣️', name: '9 conversations', test: () => Object.keys(S.talks).length >= 9 },
  { id: 'quick', emoji: '⚡', name: 'Quick fire 15', test: () => S.best.quick >= 15 }
];
function newBadges() { const out = []; BADGES.forEach(b => { if (!S.badges[b.id] && b.test()) { S.badges[b.id] = dayKey(); out.push(b); } }); return out; }

/* men say khráp / phǒm, women say khâ (khá in questions) / chǎn */
function adapt(o) {
  if (S.settings.gender !== 'f') return o;
  const th = o.th.split(' '), ro = o.ro.split(' '), q = /\?/.test(o.en || '');
  for (let i = 0; i < th.length; i++) {
    const tail = (ro[i].match(/[,.!?]+$/) || [''])[0];
    if (th[i] === 'ครับ') { const ask = (q && i === th.length - 1) || th[i - 1] === 'นะ'; th[i] = ask ? 'คะ' : 'ค่ะ'; ro[i] = (ask ? 'khá' : 'khâ') + tail; }
    else if (th[i] === 'ผม') { th[i] = 'ฉัน'; ro[i] = 'chǎn' + tail; }
  }
  const out = Object.assign({}, o, { th: th.join(' '), ro: ro.join(' ') });
  if (o.th === 'ครับ') { out.en = 'polite word (women)'; out.fr = 'mot de politesse (femme)'; out.note = 'Women end sentences with khâ, and khá in questions. Men say khráp.'; }
  if (o.th === 'ผม') { out.en = 'I / me (women)'; out.fr = 'je / moi (femme)'; out.note = 'Women say chǎn. Men say phǒm.'; }
  return out;
}

/* ---------- numbers ---------- */
const DIG = [['ศูนย์', 'sǔun'], ['หนึ่ง', 'nʉ̀ng'], ['สอง', 'sǎwng'], ['สาม', 'sǎam'], ['สี่', 'sìi'], ['ห้า', 'hâa'], ['หก', 'hòk'], ['เจ็ด', 'jèt'], ['แปด', 'pàet'], ['เก้า', 'gâo']];
const UNIT = [['', ''], ['สิบ', 'sìp'], ['ร้อย', 'ráwy'], ['พัน', 'phan'], ['หมื่น', 'mʉ̀ʉn'], ['แสน', 'sǎen']];
function numParts(n) {
  n = Math.floor(Math.abs(n));
  if (n === 0) return [DIG[0]];
  if (n >= 1e6) { const rest = n % 1e6; return numParts(Math.floor(n / 1e6)).concat([['ล้าน', 'láan']], rest ? numParts(rest) : []); }
  const out = [], ds = String(n).split('').map(Number), len = ds.length;
  ds.forEach((d, i) => {
    const pos = len - 1 - i; if (d === 0) return;
    if (pos === 0) out.push(d === 1 && len > 1 ? ['เอ็ด', 'èt'] : DIG[d]);
    else if (pos === 1) { if (d === 2) out.push(['ยี่', 'yîi']); else if (d > 2) out.push(DIG[d]); out.push(UNIT[1]); }
    else { out.push(DIG[d]); out.push(UNIT[pos]); }
  });
  return out;
}
const numToThai = n => numParts(n).map(p => p[0]).join('');
const numToRoman = n => numParts(n).map(p => p[1]).join('-');

/* ---------- recorded voice: real audio clips shipped with the app ---------- */
const Clips = (() => {
  /* NITNOY_NO_CLIPS is set by the tests of the phone voice */
  const has = !window.NITNOY_NO_CLIPS && typeof AUDIO_CLIPS !== 'undefined' && typeof AUDIO_PACKS !== 'undefined' && typeof fetch === 'function' && typeof Blob !== 'undefined' && typeof Audio !== 'undefined';
  const packs = {}, maxLen = has ? Object.keys(AUDIO_CLIPS).reduce((m, k) => Math.max(m, k.length), 0) : 0;
  let el = null, url = null, token = 0, failed = 0, primed = false, pending = null, warmed = false;
  const SILENCE = 'data:audio/wav;base64,UklGRkQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';
  function audio() { if (!el) { el = new Audio(); el.preload = 'auto'; } return el; }
  function pack(i) {
    if (!packs[i]) packs[i] = fetch('audio/' + AUDIO_PACKS[i] + '.mp3').then(r => { if (!r.ok) throw new Error('http ' + r.status); return r.arrayBuffer(); })
      .catch(e => { delete packs[i]; failed++; throw e; });
    return packs[i];
  }
  /* A text with no clip of its own is said with the clips of its parts: 4,321 = four thousand + three hundred + twenty-one. */
  function parts(text) {
    text = String(text || '').replace(/\s+/g, '');
    if (!has || !text) return null;
    if (AUDIO_CLIPS[text]) return [text];
    const n = text.length, best = new Array(n + 1).fill(null); best[0] = [];
    for (let i = 0; i < n; i++) {
      if (!best[i]) continue;
      for (let j = Math.min(n, i + maxLen); j > i; j--) {
        const k = text.slice(i, j);
        if (AUDIO_CLIPS[k] && (!best[j] || best[j].length > best[i].length + 1)) best[j] = best[i].concat(k);
      }
    }
    return best[n] && best[n].length <= 8 ? best[n] : null;
  }
  const can = text => !!parts(text);
  /* call inside the first tap: phones only let a page play sound once the player was started by a touch */
  function prime() { if (!has || primed) return; primed = true; try { const a = audio(); a.src = SILENCE; const p = a.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {} }
  function stop() { token++; if (pending) pending(false); if (el) { try { el.pause(); } catch (e) {} } }
  /* fetch every pack quietly, one after the other, so later lessons answer at once and work offline for this visit */
  async function warm() { if (!has || warmed) return; warmed = true; for (let i = 0; i < AUDIO_PACKS.length; i++) { try { await pack(i); } catch (e) {} } }
  function preload(texts) { if (!has) return; const seen = {}; (texts || []).forEach(t => (parts(t) || []).forEach(k => { const i = AUDIO_CLIPS[k][0]; if (!seen[i]) { seen[i] = 1; pack(i).catch(() => {}); } })); }
  async function play(text, rate) {
    const ks = parts(text); if (!ks) return false;
    const my = ++token;
    try {
      const bufs = await Promise.all(ks.map(k => pack(AUDIO_CLIPS[k][0])));
      if (my !== token) return false;
      const blob = new Blob(ks.map((k, i) => { const c = AUDIO_CLIPS[k]; return bufs[i].slice(c[1], c[1] + c[2]); }), { type: 'audio/mpeg' });
      if (pending) pending(false);
      const a = audio(); try { a.pause(); } catch (e) {}
      if (url) { try { URL.revokeObjectURL(url); } catch (e) {} }
      url = URL.createObjectURL(blob); a.src = url;
      try { a.preservesPitch = true; a.webkitPreservesPitch = true; } catch (e) {}
      a.defaultPlaybackRate = rate || 1; a.playbackRate = rate || 1;
      return await new Promise(res => {
        let done = false; const timer = setTimeout(() => fin(false), 20000);
        const onEnd = () => fin(true), onErr = () => fin(false);
        function fin(v) { if (done) return; done = true; clearTimeout(timer); if (pending === fin) pending = null; a.removeEventListener('ended', onEnd); a.removeEventListener('error', onErr); res(v); }
        pending = fin; a.addEventListener('ended', onEnd); a.addEventListener('error', onErr);
        const p = a.play(); if (p && p.catch) p.catch(() => fin(false));
      });
    } catch (e) { return false; }
  }
  return { has, can, play, stop, prime, preload, warm, parts, get failed() { return failed; } };
})();

/* ---------- voice: recorded clips first, the voice of the phone as a spare ---------- */
const Voice = (() => {
  const ok = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  let voices = [], token = 0, keep = null, unlocked = false, listeners = [];
  function refresh() { try { voices = speechSynthesis.getVoices() || []; } catch (e) { voices = []; } listeners.forEach(f => { try { f(); } catch (e) {} }); }
  if (ok) {
    refresh();
    try { speechSynthesis.addEventListener('voiceschanged', refresh); } catch (e) { speechSynthesis.onvoiceschanged = refresh; }
    /* some phones never fire voiceschanged: ask again a few times */
    let tries = 0; const iv = setInterval(() => { tries++; if (!voices.length) refresh(); if (thai().length || tries > 24) clearInterval(iv); }, 300);
  }
  function thai() { return voices.filter(v => /^th([-_]|$)/i.test(v.lang || '')); }
  function score(v) {
    const n = v.name || ''; let s = 0;
    if (/natural|neural|online|wavenet/i.test(n)) s += 60;
    if (/premium|enhanced|siri/i.test(n)) s += 45;
    if (/google/i.test(n)) s += 30;
    if (/kanya|narisa|premwadee|niwat|achara/i.test(n)) s += 10;
    if (v.localService === false) s += 5;
    if (/compact|espeak|pico/i.test(n)) s -= 40;
    return s;
  }
  function ranked() { return thai().slice().sort((a, b) => score(b) - score(a)); }
  function best() { const t = ranked(); if (!t.length) return null; return t.find(v => v.voiceURI === S.settings.voice) || t[0]; }
  function english() { return voices.filter(v => /^en[-_]/i.test(v.lang || '')).sort((a, b) => score(b) - score(a))[0] || null; }
  let broken = false;
  const recorded = () => Clips.has && S.settings.source !== 'phone';
  /* the voice of the phone. ok = a Thai voice is installed. none = no Thai voice. unknown = the phone did not list its voices (we still try). */
  function phoneStatus() { if (!ok) return 'unsupported'; if (thai().length && !broken) return 'ok'; return (voices.length || broken) ? 'none' : 'unknown'; }
  function status() { return recorded() ? 'ok' : phoneStatus(); }
  function unlock() { Clips.prime(); if (recorded()) setTimeout(Clips.warm, 1200); if (!ok || unlocked) return; unlocked = true; if (!voices.length) refresh(); }
  function stop() { token++; Clips.stop(); if (ok) { try { speechSynthesis.cancel(); } catch (e) {} } }
  function synth(text, opt = {}) {
    return new Promise(res => {
      if (!ok || !text) return res(false);
      const my = ++token; let done = false, timer = null;
      const fin = v => { if (done) return; done = true; clearTimeout(timer); res(v); };
      const u = new SpeechSynthesisUtterance(text), lang = opt.lang || 'th-TH';
      u.lang = lang;
      const v = lang === 'th-TH' ? best() : english(); if (v) { u.voice = v; u.lang = v.lang || lang; }
      u.rate = opt.rate || (opt.slow ? 0.6 : (S.settings.rate || 0.9)); u.pitch = 1; u.volume = 1;
      u.onend = () => fin(true);
      u.onerror = e => {
        const c = e && e.error;
        if (lang === 'th-TH' && (c === 'language-unavailable' || c === 'voice-unavailable' || c === 'synthesis-unavailable')) { const was = status(); broken = true; if (was !== status()) listeners.forEach(f => { try { f(); } catch (x) {} }); }
        fin(false);
      };
      keep = u; /* Chrome drops the end event when the utterance is garbage collected */
      timer = setTimeout(() => fin(false), 4000 + text.length * 450);
      const go = () => { if (my !== token) return fin(false); try { speechSynthesis.resume(); speechSynthesis.speak(u); } catch (e) { fin(false); } };
      let busy = false; try { busy = speechSynthesis.speaking || speechSynthesis.pending; } catch (e) {}
      /* Idle: speak right away, inside the tap, which is what iPhones require for the first sound.
         Busy: cancel first, then wait a beat, because Chrome on Android loses a speak() that follows cancel(). */
      if (!busy) return go();
      try { speechSynthesis.cancel(); } catch (e) {}
      setTimeout(go, 90);
    });
  }
  /* the slider goes from 0.6 to 1.1 and 0.9 is the natural speed of the recordings */
  const clipRate = opt => opt && opt.slow ? 0.68 : Math.max(0.6, Math.min(1.25, (S.settings.rate || 0.9) / 0.9));
  async function say(text, opt = {}) {
    if (!text) return false;
    const thaiLang = !opt.lang || opt.lang === 'th-TH';
    if (thaiLang && recorded() && Clips.can(text)) {
      if (ok) { try { speechSynthesis.cancel(); } catch (e) {} }
      const my = ++token, done = await Clips.play(text, clipRate(opt));
      if (done || my !== token) return done;
      /* the recording could not play (no network for the first download?): let the phone try */
    }
    if (!thaiLang && !english()) return false;   /* no English voice here: skip at once instead of waiting */
    return synth(text, opt);
  }
  const thaiText = th => joinTh(th);
  return { ok, status, phoneStatus, recorded, best, ranked, say, stop, unlock, thaiText, onChange: f => listeners.push(f),
    preload: ths => Clips.preload((ths || []).map(joinTh)),
    th: (th, opt) => say(thaiText(th), opt), en: (t, opt) => say(t, Object.assign({ lang: 'en-US', rate: 1 }, opt || {})) };
})();

/* ---------- sound effects ---------- */
const Sfx = (() => {
  let ctx = null;
  function ac() { if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; try { ctx = new C(); } catch (e) { return null; } } if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} } return ctx; }
  function tone(freq, at, dur, type = 'sine', vol = 0.12) {
    const c = ac(); if (!c) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
    o.type = type; o.frequency.value = freq; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  const on = () => S.settings.sfx;
  return {
    unlock() { if (on()) ac(); },
    good() { if (!on()) return; tone(660, 0, 0.12); tone(880, 0.1, 0.18); },
    bad() { if (!on()) return; tone(220, 0, 0.22, 'triangle', 0.14); },
    tap() { if (!on()) return; tone(520, 0, 0.05, 'sine', 0.05); },
    win() { if (!on()) return; [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.22)); },
    buzz(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }
  };
})();

/* ---------- microphone ---------- */
const Mic = (() => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const canRecord = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  let srBroken = false, active = null;
  /* sr = the phone understands Thai speech. rec = record and compare by ear. self = repeat aloud. */
  function mode() { if (SR && !srBroken) return 'sr'; return canRecord ? 'rec' : 'self'; }
  function cancel() { if (active) { try { active.abort(); } catch (e) {} active = null; } }
  function recognise(onState) {
    return new Promise(res => {
      if (!SR || srBroken) return res({ err: 'unsupported' });
      let r; try { r = new SR(); } catch (e) { srBroken = true; return res({ err: 'unsupported' }); }
      Voice.stop();
      r.lang = 'th-TH'; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
      let done = false, got = null, timer = null;
      const fin = v => { if (done) return; done = true; clearTimeout(timer); if (active === r) active = null; res(v); };
      r.onresult = e => { const alts = []; for (let i = 0; i < e.results.length; i++) for (let j = 0; j < e.results[i].length; j++) alts.push(e.results[i][j].transcript); if (alts.length) got = alts; };
      r.onerror = e => {
        const c = e.error;
        if (c === 'not-allowed' || c === 'service-not-allowed') { srBroken = true; fin({ err: 'blocked' }); }
        else if (c === 'audio-capture') { srBroken = true; fin({ err: 'nomic' }); }
        else if (c === 'language-not-supported') { srBroken = true; fin({ err: 'unsupported' }); }
        else if (c === 'network') fin({ err: 'network' });
        else if (c === 'no-speech') fin({ err: 'silent' });
        else if (c === 'aborted') fin({ err: 'aborted' });
        else fin({ err: 'error' });
      };
      r.onend = () => fin(got ? { alts: got } : { err: 'silent' });
      try { r.start(); active = r; onState && onState('listening'); } catch (e) { return fin({ err: 'error' }); }
      timer = setTimeout(() => { try { r.stop(); } catch (e) {} setTimeout(() => fin(got ? { alts: got } : { err: 'silent' }), 900); }, 8000);
    });
  }
  /* record a short clip so the learner can hear themself next to the model */
  let rec = null;
  async function recordStart() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mr = new MediaRecorder(stream), chunks = [];
    mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    const stopped = new Promise(res => { mr.onstop = () => { stream.getTracks().forEach(t => t.stop()); res(chunks.length ? URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || 'audio/webm' })) : null); }; });
    Voice.stop(); mr.start(); rec = { mr, stopped }; return rec;
  }
  async function recordStop() { if (!rec) return null; const r = rec; rec = null; try { r.mr.stop(); } catch (e) {} return r.stopped; }
  return { mode, recognise, cancel, recordStart, recordStop, canRecord, hasSR: !!SR, markBroken() { srBroken = true; } };
})();

/* ---------- comparing what was heard with the target ---------- */
const LATIN = [[/kevin/gi, 'เควิน'], [/line/gi, 'ไลน์'], [/wi-?fi/gi, 'ไวไฟ'], [/ok(ay)?/gi, 'โอเค'], [/grab/gi, 'แกร็บ'], [/7-?(eleven|11)/gi, 'เซเว่น'], [/internet/gi, 'อินเทอร์เน็ต'], [/online/gi, 'ออนไลน์'], [/condo/gi, 'คอนโด']];
const THDIGIT = '๐๑๒๓๔๕๖๗๘๙';
function normSpeech(s, keepPolite) {
  s = String(s || '');
  s = s.replace(/[๐-๙]/g, d => THDIGIT.indexOf(d));
  LATIN.forEach(([re, th]) => { s = s.replace(re, th); });
  s = s.replace(/\d[\d,]*/g, m => numToThai(Number(m.replace(/,/g, ''))));
  s = s.replace(/[^฀-๿]/g, '');
  if (!keepPolite) s = s.replace(/ครับผม|ครับ|ค่ะ|คะ|ค่า|จ้า$/g, '');
  s = s.replace(/หนึ่ง(?=ร้อย|พัน|หมื่น|แสน|ล้าน)/g, '');
  /* "ช้าๆ" and "ช้าช้า" are the same thing said aloud */
  s = s.replace(/([ก-ฮะ-์]{2,6})\1/g, '$1ๆ');
  return s;
}
function lev(a, b) {
  const m = a.length, n = b.length; let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return prev[n];
}
function similarity(heard, target) {
  let a = normSpeech(heard), b = normSpeech(target);
  if (!b.length) { a = normSpeech(heard, true); b = normSpeech(target, true); }   /* the target is the polite word itself */
  if (!a.length || !b.length) return 0;
  if (a === b) return 1;
  if (b.length >= 4 && a.includes(b)) return 1;
  return Math.max(0, 1 - lev(a, b) / Math.max(a.length, b.length));
}
const bestMatch = (alts, target) => alts.reduce((best, t) => { const s = similarity(t, target); return s > best.score ? { score: s, text: t } : best; }, { score: 0, text: alts[0] || '' });

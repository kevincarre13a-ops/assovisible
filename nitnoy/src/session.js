/* =========================================================
   SESSIONS: lessons, reviews, speaking, conversations, games
   ========================================================= */
const overlay = $('#overlay'), toastEl = $('#toast');
let session = null, timers = [], runToken = 0;
let toastT; function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2600); }
const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
const wait = ms => new Promise(r => later(r, ms));
function stopAll() { runToken++; timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers = []; Voice.stop(); Mic.cancel(); Mic.recordStop(); }

function openOverlay(opt = {}) {
  stopAll(); overlay.innerHTML = ''; overlay.hidden = false; document.body.classList.add('locked');
  put(overlay, 
    h('header', { class: 's-head' },
      h('button', { class: 'iconbtn ghost', id: 's-close', 'aria-label': 'Close', html: ICON.x, onclick: () => (opt.onClose || closeOverlay)() }),
      opt.title ? h('div', { class: 's-title' }, opt.title) : h('div', { class: 'bar', id: 's-bar' }, h('i')),
      h('span', { class: 'combo', id: 's-combo' })),
    h('main', { id: 'stage', class: 'stage' }),
    h('footer', { id: 'foot', class: 'foot' }),
    h('div', { id: 'sheet', class: 'sheet' }));
}
function closeOverlay() { stopAll(); overlay.hidden = true; overlay.innerHTML = ''; document.body.classList.remove('locked'); session = null; render(); }
function setBar(p) { const b = $('#s-bar i'); if (b) b.style.width = Math.max(4, Math.min(100, p)) + '%'; }
function setFoot(...btns) { const f = $('#foot'); if (!f) return; f.innerHTML = ''; btns.filter(Boolean).forEach(b => f.appendChild(b)); }
const btn = (label, onclick, cls = 'primary', attrs = {}) => h('button', Object.assign({ class: 'btn ' + cls, onclick }, attrs), label);
function askQuit() {
  if (!session || session.i === 0 || session.finished) return closeOverlay();
  showSheet('plain', h('div', null, h('h3', null, 'Stop here?'), h('p', { class: 'muted' }, 'This session will not be saved.')),
    btn('Keep going', hideSheet), btn('Stop', closeOverlay, 'ghost'));
}
function showSheet(kind, body, ...btns) {
  const s = $('#sheet'); if (!s) return; s.className = 'sheet show ' + kind; s.innerHTML = '';
  put(s, h('div', { class: 'sheet-body' }, body), h('div', { class: 'sheet-btns' }, btns.filter(Boolean)));
}
function hideSheet() { const s = $('#sheet'); if (s) { s.className = 'sheet'; s.innerHTML = ''; } }

/* ---------- shared pieces ---------- */
function playBtn(th, cls = '') {
  return h('button', { class: 'iconbtn play ' + cls, 'aria-label': 'Listen', html: ICON.play, onclick: e => { e.stopPropagation(); speakOrWarn(th); } });
}
function slowBtn(th, cls = '') {
  return h('button', { class: 'iconbtn slow ' + cls, 'aria-label': 'Listen slowly', title: 'Slowly', html: '<span aria-hidden="true">🐢</span>', onclick: e => { e.stopPropagation(); speakOrWarn(th, { slow: true }); } });
}
let warnedVoice = false;
function speakOrWarn(th, opt) {
  const st = Voice.status();
  if (st === 'unsupported' || st === 'none') { if (!warnedVoice) { warnedVoice = true; toast('No Thai voice on this device yet. See Settings, Voice.'); } }
  return Voice.th(th, opt);
}
function thaiBlock(it, size = '') {
  return h('div', { class: 'thai-block ' + size },
    h('div', { class: 'thai', lang: 'th' }, joinTh(it.th)),
    S.settings.rom ? h('div', { class: 'roman' }, it.ro) : null);
}
function meaning(it) {
  return h('div', { class: 'meaning' }, h('div', { class: 'en' }, it.en), S.settings.fr && it.fr && it.fr !== it.en ? h('div', { class: 'fr' }, it.fr) : null);
}
/* for a noisy place or a phone with no sound: show what the audio says */
function revealLink(it) {
  const b = h('button', { class: 'linkbtn', id: 'reveal', onclick: () => b.replaceWith(thaiBlock(it)) }, 'I cannot listen now. Show the text');
  return b;
}
/* word by word, for phrases */
function breakdown(it) {
  if (it.n < 2) return null;
  const th = it.th.split(' '), ro = it.ro.split(' ');
  return h('div', { class: 'breakdown' }, th.map((t, i) => {
    const g = GLOSS[t];
    return h('button', { class: 'chip-word', onclick: () => Voice.th(t) },
      h('span', { class: 'cw-th', lang: 'th' }, t), h('span', { class: 'cw-ro' }, ro[i].replace(/[,.!?]/g, '')), h('span', { class: 'cw-en' }, g ? g.en.split(' / ')[0] : ''));
  }));
}
function distractors(item, n, pool) {
  const seen = new Set([item.en]), seenTh = new Set([item.id]), out = [];
  const lists = [pool || [], item.lesson.items, item.topic.lessons.flatMap(l => l.items), ITEMS];
  const phrase = item.n >= 3;
  for (const list of lists) {
    for (const c of shuffle(list)) {
      if (out.length >= n) return out;
      if (seen.has(c.en) || seenTh.has(c.id)) continue;
      if (list !== lists[0] && list !== lists[1] && (c.n >= 3) !== phrase) continue;
      seen.add(c.en); seenTh.add(c.id); out.push(c);
    }
  }
  return out;
}

/* ---------- step engine ---------- */
function startSession(cfg) {
  session = Object.assign({ i: 0, right: 0, wrong: 0, combo: 0, first: 0, firstOk: 0, kind: 'lesson' }, cfg);
  session.planned = cfg.steps.length;
  openOverlay({ onClose: askQuit }); showStep();
}
function showStep() {
  const s = session; if (!s) return;
  while (s.i < s.steps.length && s.steps[s.i].type === 'say' && s.skipSay) s.i++;
  if (s.i >= s.steps.length) return finishSession();
  hideSheet(); Mic.cancel();
  const step = s.steps[s.i], stage = $('#stage');
  setBar(100 * s.i / s.steps.length); stage.innerHTML = ''; stage.scrollTop = 0; setFoot();
  stage.className = 'stage step-' + step.type;
  STEP[step.type](step, stage);
}
function nextStep() { if (!session) return; session.i++; showStep(); }
function setCombo() { const c = $('#s-combo'); if (!c || !session) return; c.textContent = session.combo >= 3 ? `${session.combo} in a row` : ''; c.classList.toggle('on', session.combo >= 3); }
const PRAISE = ['Correct!', 'Nice!', 'Yes!', 'เก่งมาก! Well done', 'Exactly!', 'ดีมาก! Very good', 'Perfect!'];
function grade(step, ok, opt = {}) {
  const s = session, item = step.item;
  if (!step.re) { s.first++; if (ok) s.firstOk++; }
  if (ok) { s.right++; s.combo++; Sfx.good(); } else { s.wrong++; s.combo = 0; Sfx.bad(); Sfx.buzz(60); }
  setCombo();
  if (item) gradeItem(item.id, ok, s.kind === 'review' && !step.re);
  save();
  const it = item ? adapt(item) : null;
  const body = h('div', null,
    h('h3', null, h('span', { class: 'mark', html: ok ? ICON.check : ICON.x }), ok ? (opt.title || one(PRAISE)) : (opt.title || 'Not quite')),
    opt.extra || null,
    it && (!ok || opt.showItem !== false) ? h('div', { class: 'answer-line' },
      h('div', null, !ok ? h('div', { class: 'label' }, 'Correct answer') : null,
        h('div', { class: 'thai sm', lang: 'th' }, joinTh(it.th)), S.settings.rom ? h('div', { class: 'roman' }, it.ro) : null, h('div', { class: 'en' }, it.en)),
      playBtn(it.th)) : null);
  showSheet(ok ? 'good' : 'bad', body, btn(ok ? 'Continue' : 'Got it', () => {
    if (!ok && !step.re && session) session.steps.push(Object.assign({}, step, { re: true }));
    nextStep();
  }, 'primary', { id: 'next' }));
  if (it && opt.speak !== false && S.settings.autoplay) Voice.th(it.th);
}

const STEP = {
  intro(step, stage) {
    const it = adapt(step.item);
    put(stage, 
      h('div', { class: 'eyebrow' }, it.n >= 2 ? 'New phrase' : 'New word'),
      h('div', { class: 'card teach' },
        thaiBlock(it, 'big'),
        h('div', { class: 'audio-row' }, playBtn(it.th, 'big'), slowBtn(it.th)),
        meaning(it),
        breakdown(it),
        it.note ? h('div', { class: 'note' }, it.note) : null),
      h('p', { class: 'hint' }, 'Listen, then say it out loud.'));
    setFoot(btn('Got it', nextStep, 'primary', { id: 'next' }));
    if (S.settings.autoplay) Voice.th(it.th);
  },

  mc(step, stage) {
    const it = adapt(step.item);
    let dir = step.dir || 'th-en';
    if (dir === 'listen' && Voice.status() !== 'ok' && Voice.status() !== 'unknown') dir = 'th-en';
    const opts = shuffle([step.item].concat(distractors(step.item, step.hard ? 3 : 2, step.pool)));
    const optEls = [];
    if (dir === 'th-en') put(stage, h('div', { class: 'eyebrow' }, 'What does it mean?'), h('div', { class: 'card ask' }, thaiBlock(it, 'big'), h('div', { class: 'audio-row' }, playBtn(it.th), slowBtn(it.th))));
    else if (dir === 'listen') put(stage, h('div', { class: 'eyebrow' }, 'Listen. What does it mean?'), h('div', { class: 'card ask listen' }, h('div', { class: 'audio-row' }, playBtn(it.th, 'huge'), slowBtn(it.th)), revealLink(it)));
    else put(stage, h('div', { class: 'eyebrow' }, 'How do you say it in Thai?'), h('div', { class: 'card ask' }, meaning(it)));
    const list = h('div', { class: 'options' });
    opts.forEach((o, k) => {
      const a = adapt(o);
      const b = h('button', { class: 'option', 'data-id': o.id },
        dir === 'en-th' ? h('span', null, h('span', { class: 'thai xs', lang: 'th' }, joinTh(a.th)), S.settings.rom ? h('span', { class: 'roman' }, a.ro) : null) : h('span', { class: 'opt-en' }, a.en));
      b.addEventListener('click', () => {
        if (list.classList.contains('done')) return; list.classList.add('done');
        const ok = o.id === step.item.id;
        b.classList.add(ok ? 'right' : 'wrong');
        if (!ok) optEls.find(x => x.dataset.id === step.item.id).classList.add('right');
        grade(step, ok);
      });
      optEls.push(b); list.appendChild(b);
    });
    put(stage, list);
    if (dir !== 'en-th' && S.settings.autoplay) Voice.th(it.th);
  },

  build(step, stage) {
    const it = adapt(step.item), th = it.th.split(' '), ro = it.ro.split(' ');
    const extra = [];
    for (const c of shuffle(step.item.topic.lessons.flatMap(l => l.items))) {
      if (extra.length >= 2) break;
      const a = adapt(c), cth = a.th.split(' '), cro = a.ro.split(' ');
      const k = Math.floor(Math.random() * cth.length);
      if (!th.includes(cth[k]) && !extra.some(e => e.th === cth[k])) extra.push({ th: cth[k], ro: cro[k] });
    }
    const tiles = shuffle(th.map((t, i) => ({ th: t, ro: ro[i] })).concat(extra));
    const answer = h('div', { class: 'build-answer', 'aria-label': 'Your sentence' }), bank = h('div', { class: 'build-bank' });
    const check = btn('Check', () => {
      const got = [...answer.children].map(c => c.dataset.th).join('');
      bank.classList.add('done'); answer.classList.add('done');
      grade(step, got === joinTh(it.th));
    }, 'primary', { id: 'check', disabled: true });
    tiles.forEach(t => {
      const b = h('button', { class: 'tile', 'data-th': t.th }, h('span', { class: 'tile-ro' }, S.settings.rom ? t.ro : t.th), S.settings.rom ? h('span', { class: 'tile-th', lang: 'th' }, t.th) : null);
      b.addEventListener('click', () => {
        if (bank.classList.contains('done')) return;
        Sfx.tap();
        if (b.parentNode === bank) { answer.appendChild(b); Voice.th(t.th); } else bank.appendChild(b);
        check.disabled = answer.children.length === 0;
      });
      bank.appendChild(b);
    });
    put(stage, h('div', { class: 'eyebrow' }, 'Build the sentence'), h('div', { class: 'card ask' }, meaning(it)), answer, bank);
    setFoot(check);
  },

  match(step, stage) {
    const items = step.items, left = shuffle(items), right = shuffle(items);
    let pickL = null, pickR = null, done = 0, miss = 0;
    const col = (list, side) => h('div', { class: 'match-col' }, list.map(o => {
      const a = adapt(o);
      const b = h('button', { class: 'match-card ' + side, 'data-id': o.id },
        side === 'l' ? h('span', null, h('span', { class: 'thai xs', lang: 'th' }, joinTh(a.th)), S.settings.rom ? h('span', { class: 'roman' }, a.ro) : null) : h('span', { class: 'opt-en' }, a.en));
      b.addEventListener('click', () => {
        if (b.classList.contains('ok')) return;
        if (side === 'l') { if (pickL) pickL.classList.remove('sel'); pickL = b; Voice.th(a.th); } else { if (pickR) pickR.classList.remove('sel'); pickR = b; }
        b.classList.add('sel');
        if (pickL && pickR) {
          const A = pickL, B = pickR; pickL = pickR = null;
          if (A.dataset.id === B.dataset.id) {
            A.classList.remove('sel'); B.classList.remove('sel'); A.classList.add('ok'); B.classList.add('ok'); Sfx.tap(); done++;
            if (done === items.length) later(() => grade(step, true, { title: miss ? 'All matched' : 'All matched, no mistakes!', showItem: false, speak: false }), 350);
          } else {
            miss++; A.classList.add('no'); B.classList.add('no'); Sfx.bad();
            later(() => { A.classList.remove('no', 'sel'); B.classList.remove('no', 'sel'); }, 450);
          }
        }
      });
      return b;
    }));
    put(stage, h('div', { class: 'eyebrow' }, 'Match the pairs'), h('div', { class: 'match' }, col(left, 'l'), col(right, 'r')));
  },

  say(step, stage) {
    const it = adapt(step.item);
    put(stage, h('div', { class: 'eyebrow' }, 'Your turn. Say it in Thai'),
      h('div', { class: 'card ask' }, thaiBlock(it, 'big'), h('div', { class: 'audio-row' }, playBtn(it.th), slowBtn(it.th)), meaning(it)));
    const w = sayWidget(it, res => grade(step, true, { title: res.self ? 'Good work!' : (res.score >= 0.85 ? 'Great pronunciation!' : 'Good, I understood you!'), speak: false,
      extra: res.heard ? h('p', { class: 'heard' }, 'I heard: ', h('b', { lang: 'th' }, res.heard)) : null }));
    put(stage, w);
    setFoot(btn('Skip speaking for now', () => { session.skipSay = true; nextStep(); }, 'ghost', { id: 'skip' }));
    if (S.settings.autoplay) Voice.th(it.th);
  }
};

/* Speaking, three ways, whichever the phone supports:
   sr   = the phone understands Thai and checks what you said
   rec  = record yourself and compare with the model by ear
   self = listen and repeat aloud */
function sayWidget(it, onOk) {
  const box = h('div', { class: 'say' }); let tries = 0, clipUrl = null;
  const cap = t => h('p', { class: 'say-cap' }, t);
  function draw(msg) {
    box.innerHTML = '';
    const m = Mic.mode(); box.dataset.mode = m;
    if (m === 'sr') drawSR(msg); else if (m === 'rec') drawRec(msg); else drawSelf(msg);
  }
  function drawSR(msg) {
    const status = h('p', { class: 'say-status', 'aria-live': 'polite' }, msg || 'Tap the mic, then speak');
    const mic = h('button', { class: 'micbtn', id: 'mic', 'aria-label': 'Tap and speak', html: ICON.mic });
    const again = h('div', { class: 'say-actions' });
    mic.addEventListener('click', async () => {
      if (mic.classList.contains('live')) return;
      mic.classList.add('live'); status.textContent = 'Listening… speak now'; again.innerHTML = ''; Sfx.tap();
      const r = await Mic.recognise();
      if (!box.isConnected) return;
      mic.classList.remove('live');
      if (r.alts) {
        tries++;
        const m = bestMatch(r.alts, it.th);
        if (m.score >= 0.6) return onOk({ heard: m.text, score: m.score });
        status.innerHTML = ''; put(status, 'I heard: ', h('b', { lang: 'th' }, m.text || '…'), '. Listen again and retry.');
        Sfx.bad();
      } else if (r.err === 'silent') { tries++; status.textContent = 'I did not hear anything. Tap the mic and speak a bit louder.'; }
      else if (r.err === 'network') { status.textContent = 'Speech check needs internet. You can record yourself instead.'; Mic.markBroken(); return draw('No internet for the speech check. Record yourself instead.'); }
      else if (r.err === 'aborted') { status.textContent = 'Tap the mic, then speak'; return; }
      else { return draw(r.err === 'blocked' ? 'The speech check is not available here. Record yourself and compare.' : 'The speech check is not available on this phone. Record yourself and compare.'); }
      if (tries >= 1) put(again, h('button', { class: 'btn small soft', id: 'said-it', onclick: () => onOk({ self: true }) }, 'I said it right'));
    });
    put(box, mic, status, again);
  }
  function drawRec(msg) {
    const status = h('p', { class: 'say-status', 'aria-live': 'polite' }, msg || 'Record yourself, then compare with the model');
    const recb = h('button', { class: 'micbtn', id: 'mic', 'aria-label': 'Record', html: ICON.mic });
    const actions = h('div', { class: 'say-actions' });
    let live = false, auto = null;
    async function stop() {
      if (!live) return; live = false; clearTimeout(auto); recb.classList.remove('live');
      const url = await Mic.recordStop(); if (!box.isConnected) return;
      if (!url) { status.textContent = 'Nothing was recorded. Try again.'; return; }
      clipUrl = url; const audio = new Audio(url);
      status.textContent = 'Compare your voice with the model.';
      actions.innerHTML = '';
      put(actions, 
        h('button', { class: 'btn small soft', onclick: () => { Voice.stop(); audio.currentTime = 0; audio.play().catch(() => {}); } }, 'My voice'),
        h('button', { class: 'btn small soft', onclick: () => Voice.th(it.th) }, 'Model'),
        h('button', { class: 'btn small good', id: 'said-it', onclick: () => onOk({ self: true }) }, 'Sounds right'));
      audio.play().catch(() => {});
    }
    recb.addEventListener('click', async () => {
      if (live) return stop();
      try { await Mic.recordStart(); } catch (e) { box.dataset.norec = '1'; return drawSelf('The microphone is blocked. Listen and repeat out loud instead.'); }
      if (!box.isConnected) { Mic.recordStop(); return; }
      live = true; recb.classList.add('live'); status.textContent = 'Recording… tap again to stop'; actions.innerHTML = '';
      auto = later(stop, 6000);
    });
    put(box, recb, status, actions);
  }
  function drawSelf(msg) {
    put(box, 
      h('p', { class: 'say-status' }, msg || 'Listen, then say it out loud three times'),
      h('div', { class: 'say-actions' },
        h('button', { class: 'btn small soft', onclick: () => Voice.th(it.th) }, 'Listen'),
        h('button', { class: 'btn small soft', onclick: () => Voice.th(it.th, { slow: true }) }, 'Slowly'),
        h('button', { class: 'btn small good', id: 'said-it', onclick: () => onOk({ self: true }) }, 'I said it')));
  }
  draw();
  return box;
}

/* ---------- building sessions ---------- */
function practiceStep(it, k) {
  if (it.n >= 3 && k % 2 === 0) return { type: 'build', item: it };
  const kinds = ['en-th', 'listen', 'th-en'];
  return { type: 'mc', dir: kinds[k % 3], item: it };
}
function buildLesson(lesson) {
  const its = lesson.items, steps = [];
  for (let k = 0; k < its.length; k += 2) {
    const pair = its.slice(k, k + 2);
    pair.forEach(it => steps.push({ type: 'intro', item: it }));
    steps.push({ type: 'mc', dir: 'th-en', item: one(pair), pool: its.slice(0, k + 2) });
  }
  shuffle(its).forEach((it, k) => steps.push(practiceStep(it, k)));
  steps.push({ type: 'match', items: pick(its, Math.min(5, its.length)) });
  if (S.settings.speak) {
    const byLen = its.slice().sort((a, b) => a.n - b.n);
    [byLen[0], byLen[byLen.length - 1]].forEach(it => steps.push({ type: 'say', item: it }));
  }
  return steps;
}
function startLesson(lesson) { startSession({ kind: 'lesson', lesson, steps: buildLesson(lesson) }); }
function startReview(list) {
  const its = (list || dueItems()).slice(0, 12); if (!its.length) return toast('Nothing to review right now');
  const steps = shuffle(its).map((it, k) => (S.settings.speak && k % 5 === 4) ? { type: 'say', item: it } : Object.assign(practiceStep(it, k), { hard: true }));
  if (its.length >= 4) steps.splice(Math.ceil(steps.length / 2), 0, { type: 'match', items: pick(its, Math.min(5, its.length)) });
  startSession({ kind: 'review', steps, count: its.length });
}
function startSayDrill() {
  const pool = learnedItems().length >= 4 ? learnedItems() : PATH[0].items;
  startSession({ kind: 'drill', steps: pick(pool, 6).map(it => ({ type: 'say', item: it })) });
}
function startOne(item, type) { startSession({ kind: 'drill', quiet: true, steps: [{ type, item }] }); }

function confetti() {
  const box = h('div', { class: 'confetti', 'aria-hidden': 'true' }), colors = ['#f0a030', '#276f45', '#e8604c', '#4a90d9', '#f6d04d'];
  for (let i = 0; i < 44; i++) box.appendChild(h('i', { style: `left:${Math.random() * 100}%;background:${one(colors)};animation-delay:${Math.random() * 0.5}s;animation-duration:${1.6 + Math.random() * 1.2}s;transform:rotate(${Math.random() * 360}deg)` }));
  overlay.appendChild(box); later(() => box.remove(), 3400);
}
function resultScreen({ emoji, title, sub, tiles, list, badges, primary, secondary }) {
  hideSheet(); setBar(100); const c = $('#s-combo'); if (c) c.textContent = '';
  const stage = $('#stage'); stage.className = 'stage result'; stage.innerHTML = '';
  put(stage, 
    h('div', { class: 'result-emoji' }, emoji), h('h2', null, title), sub ? h('p', { class: 'muted center' }, sub) : null,
    tiles ? h('div', { class: 'tiles' }, tiles.map(t => h('div', { class: 'tile-stat' }, h('b', null, t[0]), h('span', null, t[1])))) : null,
    badges && badges.length ? h('div', { class: 'badge-new' }, badges.map(b => h('div', { class: 'badge on' }, h('span', { class: 'badge-e' }, b.emoji), h('span', null, 'New badge: ' + b.name)))) : null,
    list && list.length ? h('div', { class: 'learned' }, h('div', { class: 'label' }, list.title), list.map(o => { const a = adapt(o); return h('div', { class: 'row-mini' }, h('div', null, h('span', { class: 'thai xs', lang: 'th' }, joinTh(a.th)), S.settings.rom ? h('span', { class: 'roman' }, ' ' + a.ro) : null, h('div', { class: 'en' }, a.en)), playBtn(a.th, 'sm')); })) : null);
  setFoot(btn(primary ? primary[0] : 'Continue', primary ? primary[1] : closeOverlay, 'primary', { id: 'next' }), secondary ? btn(secondary[0], secondary[1], 'ghost', { id: 'more' }) : null);
}
function finishSession() {
  const s = session; if (!s || s.finished) return; s.finished = true;
  const acc = s.first ? Math.round(100 * s.firstOk / s.first) : 100;
  if (s.quiet) return closeOverlay();
  let xp = 0, title = 'Done!', sub = '', list = null, emoji = '🎉', secondary = null;
  if (s.kind === 'lesson') {
    const first = !lessonDone(s.lesson.id);
    const fresh = s.lesson.items.filter(it => learnItem(it.id));
    S.lessons[s.lesson.id] = { times: lessonDone(s.lesson.id) + 1, last: Date.now() };
    todayRec().lessons++;
    xp = first ? 20 : 10; if (acc === 100) xp += 5;
    title = 'Lesson complete!'; sub = `${s.lesson.topic.name}: ${s.lesson.name}`;
    list = s.lesson.items.slice(); list.title = fresh.length ? `${fresh.length} new ${fresh.length === 1 ? 'word' : 'words'} today` : 'You practised';
    const nxt = nextLesson(); if (nxt) secondary = ['One more lesson', () => startLesson(nxt)];
  } else if (s.kind === 'review') {
    xp = 5 + s.firstOk; todayRec().reviews += s.count || 0; title = 'Review done!'; emoji = '💪';
    sub = dueItems().length ? `${dueItems().length} more waiting` : 'Everything is fresh in your memory';
    if (dueItems().length) secondary = ['Review more', () => startReview()];
  } else { xp = 5; title = 'Nice practice!'; emoji = '👏'; }
  addXp(xp); const badges = newBadges(); save();
  Sfx.win(); confetti();
  resultScreen({ emoji, title, sub, tiles: [['+' + xp, 'XP'], [acc + '%', 'first try'], [streakNow(), streakNow() === 1 ? 'day streak' : 'days streak']], list, badges, secondary });
}

/* ---------- conversations ---------- */
function startTalk(topic) {
  const talk = topic.talk; let idx = 0;
  session = { kind: 'talk', i: 0, talk };
  openOverlay({ onClose: askQuit });
  const stage = $('#stage'); stage.className = 'stage talk';
  const chat = h('div', { class: 'chat' });
  put(stage, h('div', { class: 'scene' }, h('b', null, talk.title), h('span', null, talk.scene)), chat);
  const bubble = (ln, who) => h('div', { class: 'bubble ' + who },
    h('div', { class: 'thai xs', lang: 'th' }, joinTh(ln.th)), S.settings.rom ? h('div', { class: 'roman' }, ln.ro) : null, h('div', { class: 'en' }, ln.en), playBtn(ln.th, 'sm'));
  const scroll = () => later(() => { stage.scrollTop = stage.scrollHeight; }, 30);
  function step() {
    if (!session) return;
    session.i = idx; setBar(100 * idx / talk.lines.length);
    if (idx >= talk.lines.length) return finish();
    const raw = talk.lines[idx], ln = raw.who === 'you' ? adapt(raw) : raw;
    if (ln.who === 'app') {
      put(chat, bubble(ln, 'app')); scroll(); Voice.th(ln.th);
      setFoot(btn('Continue', () => { idx++; step(); }, 'primary', { id: 'next' }));
    } else {
      const done = () => { turn.remove(); put(chat, bubble(ln, 'you')); Sfx.good(); idx++; step(); };
      const turn = h('div', { class: 'turn' }, h('div', { class: 'label' }, 'Your turn. Say:'), h('div', { class: 'en strong' }, ln.en),
        h('div', { class: 'turn-th' }, thaiBlock(ln), playBtn(ln.th), slowBtn(ln.th)),
        S.settings.speak ? sayWidget(ln, done) : null);
      put(chat, turn); scroll();
      setFoot(S.settings.speak ? btn('Skip this line', done, 'ghost', { id: 'skip' }) : btn('I said it', done, 'primary', { id: 'next' }));
    }
  }
  function finish() {
    session.finished = true;
    const first = !S.talks[talk.id]; S.talks[talk.id] = (S.talks[talk.id] || 0) + 1;
    const xp = first ? 15 : 8; addXp(xp); const badges = newBadges(); save(); Sfx.win(); confetti();
    resultScreen({ emoji: '💬', title: 'Conversation done!', sub: talk.title, tiles: [['+' + xp, 'XP'], [talk.lines.length, 'lines'], [streakNow(), 'day streak']], badges });
  }
  step();
}

/* ---------- game: quick fire ---------- */
function gamePool(min = 8) { const l = learnedItems(); return l.length >= min ? l : PATH.slice(0, 3).flatMap(x => x.items); }
function startQuick() {
  const pool = gamePool().filter(it => it.n <= 4); const total = (window.NITNOY && window.NITNOY.quickSeconds) || 60; let score = 0, combo = 0, left = total, over = false; const my = ++runToken + 1;
  session = { kind: 'game', i: 1 };
  openOverlay({ onClose: closeOverlay }); runToken = my;
  const stage = $('#stage'); stage.className = 'stage quick';
  const scoreEl = h('div', { class: 'q-score' }, '0'), timeEl = h('div', { class: 'q-time' }, total + 's'), area = h('div', { class: 'q-area' });
  put(stage, h('div', { class: 'q-top' }, h('div', null, h('div', { class: 'label' }, 'Score'), scoreEl), h('div', { class: 'right' }, h('div', { class: 'label' }, 'Time'), timeEl)), area);
  const tick = setInterval(() => {
    if (my !== runToken) return clearInterval(tick);
    left -= 0.1; setBar(100 * left / total); timeEl.textContent = Math.ceil(left) + 's';
    if (left <= 0) { clearInterval(tick); end(); }
  }, 100); timers.push(tick);
  function ask() {
    if (over || my !== runToken) return;
    const it = one(pool), a = adapt(it), opts = shuffle([it].concat(distractors(it, 2, pool)));
    area.innerHTML = '';
    const list = h('div', { class: 'options' });
    opts.forEach(o => {
      const b = h('button', { class: 'option' }, h('span', { class: 'opt-en' }, o.en));
      b.addEventListener('click', () => {
        if (list.classList.contains('done') || over) return; list.classList.add('done');
        const ok = o.id === it.id; b.classList.add(ok ? 'right' : 'wrong');
        if (ok) { score++; combo++; Sfx.good(); scoreEl.textContent = score; } else { combo = 0; Sfx.bad(); [...list.children][opts.indexOf(it)].classList.add('right'); }
        gradeItem(it.id, ok, false);
        const c = $('#s-combo'); if (c) { c.textContent = combo >= 3 ? `${combo} in a row` : ''; c.classList.toggle('on', combo >= 3); }
        later(ask, ok ? 320 : 900);
      });
      list.appendChild(b);
    });
    put(area, h('div', { class: 'card ask' }, thaiBlock(a, 'big')), list);
  }
  function end() {
    over = true; const best = Math.max(S.best.quick || 0, score), record = score > (S.best.quick || 0); S.best.quick = best;
    session.finished = true;
    const xp = Math.min(20, score); addXp(xp); const badges = newBadges(); save(); Sfx.win(); if (record && score > 0) confetti();
    resultScreen({ emoji: record && score > 0 ? '🏅' : '⚡', title: record && score > 0 ? 'New record!' : 'Time is up!', sub: `${score} right answers in ${total} seconds`, tiles: [[score, 'score'], [best, 'best'], ['+' + xp, 'XP']], badges, secondary: ['Play again', startQuick] });
  }
  ask();
}

/* ---------- game: numbers ---------- */
const PRICES = [20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 120, 150, 180, 200, 250, 300, 350, 400, 450, 500, 600, 800, 1000, 1200, 1500, 2000, 2500, 3000, 5000, 8000, 10000, 15000];
const NUM_LEVELS = [
  { id: 'a', name: '0 to 10', sub: 'The ten digits', gen: () => Math.floor(Math.random() * 11) },
  { id: 'b', name: '11 to 99', sub: 'Ages, small prices', gen: () => 11 + Math.floor(Math.random() * 89) },
  { id: 'c', name: 'Prices', sub: '20 to 15,000 baht', gen: () => one(PRICES) },
  { id: 'd', name: 'Any number', sub: 'Up to 9,999', gen: () => 100 + Math.floor(Math.random() * 9900) }
];
function numDistract(n) {
  const set = new Set(), s = String(n);
  const cands = [n + 1, n - 1, n + 10, n - 10, n * 10, Math.floor(n / 10), Number(s.split('').reverse().join('')), n + 100, n + 2, n + 20];
  shuffle(cands).forEach(c => { if (c >= 0 && c !== n && set.size < 3) set.add(c); });
  let k = 3; while (set.size < 3) { set.add(n + k); k += 3; }
  return [...set];
}
const fmtNum = n => n.toLocaleString('en-US');
function startNumbers() {
  session = { kind: 'game', i: 0 };
  openOverlay({ onClose: closeOverlay, title: 'Number game' });
  const stage = $('#stage'); stage.className = 'stage numbers';
  put(stage, h('div', { class: 'eyebrow' }, 'Pick a level'),
    h('div', { class: 'options' }, NUM_LEVELS.map(l => h('button', { class: 'option level', onclick: () => playNumbers(l) }, h('span', null, h('b', null, l.name), h('span', { class: 'roman' }, l.sub))))),
    h('p', { class: 'hint' }, 'You hear or read a number and pick it. Ten questions.'));
}
function playNumbers(level) {
  let q = 0, score = 0; const total = 10, canHear = Voice.status() === 'ok' || Voice.status() === 'unknown';
  session = { kind: 'game', i: 1 };
  openOverlay({ onClose: closeOverlay });
  const stage = $('#stage');
  function result(ok, n, after) {
    if (ok) { score++; Sfx.good(); } else { Sfx.bad(); }
    showSheet(ok ? 'good' : 'bad', h('div', null, h('h3', null, h('span', { class: 'mark', html: ok ? ICON.check : ICON.x }), ok ? one(PRAISE) : 'Not quite'),
      h('div', { class: 'answer-line' }, h('div', null, h('div', { class: 'num-big' }, fmtNum(n)), h('div', { class: 'thai sm', lang: 'th' }, numToThai(n)), h('div', { class: 'roman' }, numToRoman(n))), playBtn(numToThai(n)))),
      btn('Continue', () => { hideSheet(); ask(); }, 'primary', { id: 'next' }));
    if (after !== false) Voice.th(numToThai(n));
  }
  function ask() {
    if (q >= total) return end();
    q++; setBar(100 * (q - 1) / total); stage.innerHTML = ''; setFoot();
    const n = level.gen(), th = numToThai(n), ro = numToRoman(n);
    const kind = canHear ? ['hear', 'read', 'say', 'pad'][q % 4] : ['read', 'say'][q % 2];
    stage.className = 'stage numbers num-' + kind;
    if (kind === 'pad') {
      let val = '';
      const out = h('div', { class: 'pad-out', id: 'pad-out' }, '?');
      const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'ok'];
      const pad = h('div', { class: 'pad' }, keys.map(k => h('button', { class: 'pad-key' + (k === 'ok' ? ' go' : ''), 'data-k': k, onclick: () => {
        if (k === 'del') val = val.slice(0, -1); else if (k === 'ok') { if (!val) return; pad.classList.add('done'); return result(Number(val) === n, n); } else if (val.length < 6) val += k;
        Sfx.tap(); out.textContent = val ? fmtNum(Number(val)) : '?';
      } }, k === 'del' ? '⌫' : k === 'ok' ? 'OK' : k)));
      put(stage, h('div', { class: 'eyebrow' }, 'Listen and type the number'), h('div', { class: 'card ask listen' }, h('div', { class: 'audio-row' }, playBtn(th, 'huge'), slowBtn(th)), revealLink({ th, ro })), out, pad);
      Voice.th(th);
      return;
    }
    const opts = shuffle([n].concat(numDistract(n)));
    const list = h('div', { class: 'options ' + (kind === 'say' ? '' : 'grid2') });
    if (kind === 'hear') { put(stage, h('div', { class: 'eyebrow' }, 'Listen. Which number is it?'), h('div', { class: 'card ask listen' }, h('div', { class: 'audio-row' }, playBtn(th, 'huge'), slowBtn(th)), revealLink({ th, ro }))); Voice.th(th); }
    else if (kind === 'read') { put(stage, h('div', { class: 'eyebrow' }, 'Which number is it?'), h('div', { class: 'card ask' }, thaiBlock({ th, ro }, 'big'), h('div', { class: 'audio-row' }, playBtn(th), slowBtn(th)))); Voice.th(th); }
    else put(stage, h('div', { class: 'eyebrow' }, 'How do you say it in Thai?'), h('div', { class: 'card ask' }, h('div', { class: 'num-big' }, fmtNum(n))));
    opts.forEach(o => {
      const b = h('button', { class: 'option', 'data-n': o }, kind === 'say' ? h('span', null, h('span', { class: 'thai xs', lang: 'th' }, numToThai(o)), h('span', { class: 'roman' }, numToRoman(o))) : h('span', { class: 'opt-num' }, fmtNum(o)));
      b.addEventListener('click', () => {
        if (list.classList.contains('done')) return; list.classList.add('done');
        const ok = o === n; b.classList.add(ok ? 'right' : 'wrong'); if (!ok) list.querySelector(`[data-n="${n}"]`).classList.add('right');
        result(ok, n);
      });
      list.appendChild(b);
    });
    put(stage, list);
  }
  function end() {
    session.finished = true; hideSheet();
    const best = Math.max(S.best.numbers || 0, score); S.best.numbers = best;
    addXp(score); const badges = newBadges(); save(); Sfx.win(); if (score >= 8) confetti();
    resultScreen({ emoji: score >= 8 ? '🔢' : '👍', title: `${score} out of ${total}`, sub: level.name, tiles: [[score + '/' + total, 'score'], [best + '/' + total, 'best'], ['+' + score, 'XP']], badges, secondary: ['Play again', () => playNumbers(level)] });
  }
  ask();
}

/* ---------- game: flashcards ---------- */
function startCards(list) {
  const base = list || (dueItems().concat(shuffle(gamePool(6))));
  const deck = [...new Map(base.map(i => [i.id, i])).values()].slice(0, 12); let k = 0, known = 0; const total = deck.length;
  session = { kind: 'game', i: 1 };
  openOverlay({ onClose: closeOverlay });
  const stage = $('#stage'); stage.className = 'stage cards';
  function show() {
    if (k >= deck.length) return end();
    setBar(100 * Math.min(k, total) / total); stage.innerHTML = '';
    const it = adapt(deck[k]); let flipped = false;
    const back = h('div', { class: 'fc-back' }, meaning(it), it.note ? h('div', { class: 'note' }, it.note) : null);
    const card = h('button', { class: 'flashcard', id: 'flashcard', 'aria-label': 'Flip the card' }, thaiBlock(it, 'big'), h('div', { class: 'fc-hint' }, 'Tap to see the meaning'), back);
    const flip = () => { if (flipped) return; flipped = true; card.classList.add('flipped'); Sfx.tap(); setFoot(btn('Again', () => { deck.push(deck[k]); k++; show(); }, 'ghost', { id: 'again' }), btn('I know it', () => { known++; k++; show(); }, 'primary', { id: 'next' })); };
    card.addEventListener('click', flip);
    put(stage, h('div', { class: 'eyebrow' }, `Card ${Math.min(k + 1, total)} of ${total}`), card, h('div', { class: 'audio-row' }, playBtn(it.th, 'big'), slowBtn(it.th)));
    setFoot(btn('Show the meaning', flip, 'primary', { id: 'flip' }));
    if (S.settings.autoplay) Voice.th(it.th);
  }
  function end() { session.finished = true; addXp(5); const badges = newBadges(); save(); Sfx.win(); resultScreen({ emoji: '🃏', title: 'Deck finished!', sub: `${total} cards`, tiles: [[total, 'cards'], ['+5', 'XP'], [streakNow(), 'day streak']], badges, secondary: ['Another deck', () => startCards()] }); }
  show();
}

/* ---------- hands-free listening ---------- */
function startListen(list) {
  const deck = shuffle(list || gamePool(6)); let k = 0, playing = true; const my = ++runToken + 1;
  session = { kind: 'game', i: 0 };
  openOverlay({ onClose: closeOverlay, title: 'Listen and repeat' }); runToken = my;
  const stage = $('#stage'); stage.className = 'stage listen-mode';
  const cardBox = h('div', { class: 'lm-card' }), count = h('div', { class: 'eyebrow' });
  const toggle = h('button', { class: 'micbtn', id: 'lm-toggle', 'aria-label': 'Pause', html: ICON.pause });
  put(stage, count, cardBox, h('div', { class: 'lm-ctrl' },
    h('button', { class: 'iconbtn big', 'aria-label': 'Previous', html: ICON.back, onclick: () => jump(-1) }), toggle,
    h('button', { class: 'iconbtn big', 'aria-label': 'Next', html: ICON.chev, onclick: () => jump(1) })),
    h('p', { class: 'hint' }, 'Hands-free. You hear the English, then the Thai twice. Repeat out loud each time.'));
  let lock = null; try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(l => { lock = l; if (my !== runToken) l.release(); }).catch(() => {}); } catch (e) {}
  let gen = 0;
  const alive = g => my === runToken && g === gen && playing && !overlay.hidden;
  function draw() { const it = adapt(deck[k]); count.textContent = `${k + 1} of ${deck.length}`; cardBox.innerHTML = ''; put(cardBox, meaning(it), thaiBlock(it, 'big')); return it; }
  async function loop() {
    const g = ++gen;
    while (alive(g)) {
      const it = draw();
      await Voice.en(it.en.split(' / ')[0].replace(/\(.*?\)/g, '')); if (!alive(g)) return; await wait(700); if (!alive(g)) return;
      await Voice.th(it.th); if (!alive(g)) return; await wait(1500); if (!alive(g)) return;
      await Voice.th(it.th, { slow: true }); if (!alive(g)) return; await wait(1700); if (!alive(g)) return;
      k = (k + 1) % deck.length;
    }
  }
  function jump(d) { k = (k + d + deck.length) % deck.length; Voice.stop(); if (playing) loop(); else { gen++; draw(); } }
  toggle.addEventListener('click', () => { playing = !playing; toggle.innerHTML = playing ? ICON.pause : ICON.go; toggle.setAttribute('aria-label', playing ? 'Pause' : 'Play'); if (playing) loop(); else { gen++; Voice.stop(); } });
  setFoot(btn('Done', () => { if (lock) { try { lock.release(); } catch (e) {} } addXp(3); save(); closeOverlay(); }, 'primary', { id: 'next' }));
  loop();
}

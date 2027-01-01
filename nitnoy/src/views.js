/* =========================================================
   VIEWS: Today, Learn, Play, Phrases, Settings
   ========================================================= */
let tab = 'today', openTopic = null, phraseFilter = 'all', phraseQuery = '';
const view = $('#view'), nav = $('#nav'), modal = $('#modal');
const TABS = [['today', 'Today', 'home'], ['learn', 'Learn', 'book'], ['play', 'Play', 'game'], ['phrases', 'Phrases', 'chat']];

function render() {
  if (!overlay.hidden) return;
  nav.innerHTML = '';
  TABS.forEach(([id, label, icon]) => nav.appendChild(h('button', { class: 'nav-btn' + (tab === id ? ' on' : ''), 'data-tab': id, 'aria-current': tab === id ? 'page' : null, onclick: () => { tab = id; render(); window.scrollTo(0, 0); } }, h('span', { class: 'nav-ic', html: ICON[icon] }), h('span', null, label))));
  view.innerHTML = ''; view.className = 'view view-' + tab;
  ({ today: viewToday, learn: viewLearn, play: viewPlay, phrases: viewPhrases })[tab]();
}
function topbar(title, sub) {
  const st = streakNow(), doneToday = S.streak.last === dayKey();
  return h('header', { class: 'top' },
    h('div', null, h('h1', null, title), sub ? h('p', { class: 'muted' }, sub) : null),
    h('div', { class: 'top-right' },
      h('span', { class: 'chip streak' + (doneToday ? ' on' : ''), title: 'Days in a row' }, h('span', { class: 'ic', html: ICON.flame }), String(st)),
      h('button', { class: 'iconbtn ghost', id: 'open-settings', 'aria-label': 'Settings', html: ICON.gear, onclick: openSettings })));
}
function voiceBanner() {
  const st = Voice.status(); if (st === 'ok' || st === 'unknown') return null;
  return h('button', { class: 'banner warn', id: 'voice-banner', onclick: openSettings },
    h('b', null, st === 'unsupported' ? 'This browser cannot speak' : 'No Thai voice on this device'),
    h('span', null, 'You can still learn. Tap to see how to get the Thai voice.'));
}
function weekStrip() {
  const now = new Date(), dow = (now.getDay() + 6) % 7, names = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  return h('div', { class: 'week' }, names.map((n, i) => {
    const d = new Date(now); d.setDate(now.getDate() - dow + i);
    const rec = S.days[dayKey(d)], done = !!(rec && rec.xp > 0);
    return h('div', { class: 'day' + (done ? ' done' : '') + (i === dow ? ' today' : '') + (i > dow ? ' future' : '') }, h('span', { class: 'dot', html: done ? ICON.check : '' }), h('span', null, n));
  }));
}
function hashDay() { return dayNum(); }

function viewToday() {
  const rec = peekToday(), goal = S.settings.goal || 1, nxt = nextLesson(), due = dueItems(), learned = learnedItems().length;
  const goalMet = rec.lessons >= goal;
  put(view, topbar(`สวัสดี ${S.name || 'Kevin'}`, goalMet ? 'Today is done. See you tomorrow!' : 'One short lesson a day. That is all.'), weekStrip(), voiceBanner());

  if (nxt) {
    const a = nxt.items.slice(0, 3).map(adapt);
    put(view, h('section', { class: 'hero' + (goalMet ? ' met' : '') },
      h('div', { class: 'eyebrow' }, goalMet ? `Done today: ${rec.words} new ${rec.words === 1 ? 'word' : 'words'}` : (rec.lessons ? 'Next lesson' : "Today's lesson")),
      h('div', { class: 'hero-head' }, h('span', { class: 'hero-emoji' }, nxt.topic.emoji), h('div', null, h('h2', null, nxt.name), h('p', null, nxt.topic.name))),
      h('ul', { class: 'hero-words' }, a.map(it => h('li', null, h('span', { class: 'thai xs', lang: 'th' }, joinTh(it.th)), h('span', { class: 'en' }, it.en)))),
      h('button', { class: 'btn ' + (goalMet ? 'soft' : 'primary') + ' big', id: 'start-lesson', onclick: () => startLesson(nxt) }, goalMet ? 'Do one more lesson' : 'Start'),
      h('p', { class: 'hero-foot' }, `${nxt.items.length} new words · about 4 minutes`)));
  } else {
    put(view, h('section', { class: 'hero met' }, h('div', { class: 'hero-head' }, h('span', { class: 'hero-emoji' }, '🎓'), h('div', null, h('h2', null, 'Every lesson is done'), h('p', null, 'Keep your Thai alive with reviews and games.'))),
      h('button', { class: 'btn primary big', onclick: () => { tab = 'play'; render(); } }, 'Go to Play')));
  }

  if (due.length) put(view, h('button', { class: 'rowcard', id: 'start-review', onclick: () => startReview() },
    h('span', { class: 'rc-emoji' }, '🔁'), h('span', { class: 'rc-text' }, h('b', null, `${due.length} ${due.length === 1 ? 'word' : 'words'} to review`), h('span', null, 'Two minutes. This is what makes them stick.')), h('span', { class: 'rc-go', html: ICON.chev })));

  put(view, h('div', { class: 'stats' },
    h('div', { class: 'stat' }, h('b', { id: 'stat-words' }, String(learned)), h('span', null, `of ${ITEMS.length} words`)),
    h('div', { class: 'stat' }, h('b', null, String(S.xp)), h('span', null, 'XP')),
    h('div', { class: 'stat' }, h('b', null, String(S.streak.best || 0)), h('span', null, 'best streak'))));

  const pool = learned >= 6 ? learnedItems() : PATH[0].items.concat(PATH[1].items);
  const pod = adapt(pool[hashDay() % pool.length]);
  put(view, h('section', { class: 'card pod' }, h('div', { class: 'label' }, learned >= 6 ? 'Do you remember?' : 'Phrase of the day'),
    h('div', { class: 'pod-row' }, h('div', null, thaiBlock(pod), h('div', { class: 'en' }, pod.en)), playBtn(pod.th, 'big'))));

  const tip = TIPS[hashDay() % TIPS.length];
  put(view, h('section', { class: 'card tip' }, h('div', { class: 'label' }, 'Tip of the day'), h('b', null, tip[0]), h('p', null, tip[1])));
}

function viewLearn() {
  const nxt = nextLesson(); if (openTopic === null) openTopic = nxt ? nxt.topic.id : TOPICS[0].id;
  put(view, topbar('Learn', 'Everything is open. Pick what you need today.'));
  TOPICS.forEach(t => {
    const done = topicDone(t), total = t.lessons.length, open = openTopic === t.id;
    const head = h('button', { class: 'topic-head', 'aria-expanded': open ? 'true' : 'false', 'data-topic': t.id, onclick: () => { openTopic = open ? '' : t.id; render(); if (!open) { const e = view.querySelector(`[data-topic="${t.id}"]`); if (e) e.scrollIntoView({ block: 'start', behavior: 'smooth' }); } } },
      h('span', { class: 'topic-emoji' }, t.emoji),
      h('span', { class: 'topic-text' }, h('b', null, t.name), h('span', { class: 'muted' }, h('span', { lang: 'th' }, t.th), ' · ', t.sub), h('span', { class: 'mini-bar' }, h('i', { style: `width:${100 * done / total}%` }))),
      h('span', { class: 'topic-count' }, done === total ? h('span', { class: 'tick', html: ICON.check }) : `${done}/${total}`));
    const box = h('section', { class: 'topic' + (open ? ' open' : '') + (done === total ? ' complete' : '') }, head);
    if (open) {
      const list = h('div', { class: 'lessons' });
      t.lessons.forEach((l, i) => {
        const d = lessonDone(l.id), isNext = nxt && nxt.id === l.id;
        list.appendChild(h('button', { class: 'lesson' + (d ? ' done' : '') + (isNext ? ' next' : ''), 'data-lesson': l.id, onclick: () => startLesson(l) },
          h('span', { class: 'lesson-n', html: d ? ICON.check : String(i + 1) }),
          h('span', { class: 'lesson-text' }, h('b', null, l.name), h('span', { class: 'muted' }, l.items.slice(0, 3).map(x => x.en.split(' / ')[0]).join(', '))),
          isNext ? h('span', { class: 'pill' }, 'Next') : h('span', { class: 'rc-go', html: ICON.chev })));
      });
      list.appendChild(h('button', { class: 'lesson talk' + (S.talks[t.talk.id] ? ' done' : ''), 'data-talk': t.id, onclick: () => startTalk(t) },
        h('span', { class: 'lesson-n', html: S.talks[t.talk.id] ? ICON.check : ICON.chat }),
        h('span', { class: 'lesson-text' }, h('b', null, 'Conversation: ' + t.talk.title), h('span', { class: 'muted' }, t.talk.scene)),
        h('span', { class: 'rc-go', html: ICON.chev })));
      box.appendChild(list);
    }
    view.appendChild(box);
  });
}

function viewPlay() {
  const due = dueItems().length, learned = learnedItems().length;
  put(view, topbar('Play', 'Pick a game. Five minutes is enough.'));
  if (learned < 6) put(view, h('div', { class: 'banner' }, h('b', null, 'Just starting?'), h('span', null, 'The games use the very first words until you have learned your own.')));
  const card = (id, emoji, title, sub, fn, cls = '') => h('button', { class: 'game ' + cls, id: 'game-' + id, onclick: fn }, h('span', { class: 'game-emoji' }, emoji), h('b', null, title), h('span', { class: 'muted' }, sub));
  put(view, h('div', { class: 'games' },
    card('review', '🔁', 'Review', due ? `${due} ${due === 1 ? 'word' : 'words'} waiting` : (learned ? 'Nothing due. Practise anyway' : 'Learn a lesson first'), () => { if (due) startReview(); else if (learned) startReview(pick(learnedItems(), 10)); else toast('Do your first lesson, then come back'); }, due ? 'hot' : ''),
    card('quick', '⚡', 'Quick fire', S.best.quick ? `60 seconds. Best: ${S.best.quick}` : '60 seconds, as many as you can', startQuick),
    card('numbers', '🔢', 'Number game', 'Hear a price, pick the number', startNumbers),
    card('cards', '🃏', 'Flashcards', 'Flip, remember, next', () => startCards()),
    card('listen', '🎧', 'Listen and repeat', 'Hands-free, for a walk or the gym', () => startListen()),
    card('say', '🎤', 'Speaking drill', 'Six phrases, out loud', startSayDrill),
    card('talks', '💬', 'Conversations', `${Object.keys(S.talks).length} of ${TOPICS.length} done`, openTalks),
    card('weak', '🎯', 'My difficult words', weakItems().length ? `${weakItems().length} to fix` : 'None for now', () => { const w = weakItems(); if (w.length) startReview(w); else toast('No difficult words. Nice!'); })));
}

function phraseRow(it) {
  const a = adapt(it), fav = !!S.fav[it.id];
  return h('div', { class: 'phrase', 'data-id': it.id },
    h('button', { class: 'phrase-main', onclick: () => openItem(it) }, h('span', { class: 'thai xs', lang: 'th' }, joinTh(a.th)), S.settings.rom ? h('span', { class: 'roman' }, a.ro) : null, h('span', { class: 'en' }, a.en)),
    h('button', { class: 'iconbtn ghost star' + (fav ? ' on' : ''), 'aria-label': fav ? 'Remove from saved' : 'Save', 'aria-pressed': fav ? 'true' : 'false', html: fav ? ICON.star : ICON.starO, onclick: e => { toggleFav(it.id); const b = e.currentTarget, on = !!S.fav[it.id]; b.classList.toggle('on', on); b.innerHTML = on ? ICON.star : ICON.starO; b.setAttribute('aria-pressed', on ? 'true' : 'false'); } }),
    playBtn(a.th, 'sm'));
}
function toggleFav(id) { if (S.fav[id]) delete S.fav[id]; else S.fav[id] = 1; save(); }
const fold = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ʉ/g, 'u');
function viewPhrases() {
  put(view, topbar('Phrases', `${ITEMS.length} words and phrases, ready to use.`));
  const list = h('div', { class: 'phrase-list', id: 'phrase-list' });
  const input = h('input', { type: 'search', id: 'search', placeholder: 'Search in English, French or Thai', value: phraseQuery, autocomplete: 'off', 'aria-label': 'Search phrases' });
  const chips = h('div', { class: 'chips', role: 'tablist' });
  const filters = [['all', 'All'], ['fav', '★ Saved'], ['mine', 'Learned']].concat(TOPICS.map(t => [t.id, `${t.emoji} ${t.name}`]));
  function draw() {
    list.innerHTML = '';
    const q = fold(phraseQuery.trim());
    let items = ITEMS;
    if (phraseFilter === 'fav') items = ITEMS.filter(i => S.fav[i.id]);
    else if (phraseFilter === 'mine') items = learnedItems();
    else if (TOPIC[phraseFilter]) items = TOPIC[phraseFilter].lessons.flatMap(l => l.items);
    if (q) items = (phraseFilter === 'all' ? ITEMS : items).filter(i => fold(i.en).includes(q) || fold(i.fr).includes(q) || fold(i.ro).includes(q) || i.id.includes(phraseQuery.trim()));
    if (!items.length) { put(list, h('p', { class: 'empty' }, phraseFilter === 'fav' && !q ? 'Tap the star on a phrase to keep it here.' : phraseFilter === 'mine' && !q ? 'Words you learn will show up here.' : 'Nothing found. Try another word.')); return; }
    let last = null;
    items.slice(0, 400).forEach(it => {
      if (!q && it.topic !== last && (phraseFilter === 'all' || phraseFilter === 'mine' || phraseFilter === 'fav')) { last = it.topic; put(list, h('h3', { class: 'group' }, `${it.topic.emoji} ${it.topic.name}`)); }
      put(list, phraseRow(it));
    });
  }
  filters.forEach(([id, label]) => chips.appendChild(h('button', { class: 'chip-btn' + (phraseFilter === id ? ' on' : ''), 'data-f': id, onclick: e => { phraseFilter = id; chips.querySelectorAll('.chip-btn').forEach(c => c.classList.toggle('on', c.dataset.f === id)); draw(); } }, label)));
  input.addEventListener('input', () => { phraseQuery = input.value; draw(); });
  put(view, h('div', { class: 'searchbox' }, h('span', { class: 'ic', html: ICON.search }), input), chips, list);
  draw();
}

/* ---------- modals ---------- */
function openModal(content, cls = '') {
  modal.innerHTML = ''; modal.hidden = false; modal.className = 'modal ' + cls; document.body.classList.add('locked');
  const panel = h('div', { class: 'modal-panel', role: 'dialog', 'aria-modal': 'true' }, content);
  put(modal, h('div', { class: 'modal-bg', onclick: closeModal }), panel);
  return panel;
}
function closeModal() { modal.hidden = true; modal.innerHTML = ''; if (overlay.hidden) document.body.classList.remove('locked'); Voice.stop(); render(); }
function openItem(item) {
  const it = adapt(item), fav = () => !!S.fav[item.id];
  const star = h('button', { class: 'btn soft small', onclick: () => { toggleFav(item.id); star.textContent = fav() ? '★ Saved' : '☆ Save'; } }, fav() ? '★ Saved' : '☆ Save');
  openModal(h('div', { class: 'item-sheet' },
    h('div', { class: 'label' }, `${item.topic.emoji} ${item.topic.name} · ${item.lesson.name}`),
    thaiBlock(it, 'big'), h('div', { class: 'audio-row' }, playBtn(it.th, 'big'), slowBtn(it.th)), meaning(it), breakdown(it),
    it.note ? h('div', { class: 'note' }, it.note) : null,
    h('div', { class: 'sheet-btns row' }, star, S.settings.speak ? h('button', { class: 'btn soft small', onclick: () => { closeModal(); startOne(item, 'say'); } }, 'Practise saying it') : null),
    btn('Close', closeModal, 'primary', { id: 'modal-close' })), 'bottom');
  Voice.th(it.th);
}
function openTalks() {
  openModal(h('div', null, h('h2', null, 'Conversations'), h('p', { class: 'muted' }, 'Short role plays. You speak your lines out loud.'),
    h('div', { class: 'lessons' }, TOPICS.map(t => h('button', { class: 'lesson talk' + (S.talks[t.talk.id] ? ' done' : ''), onclick: () => { closeModal(); startTalk(t); } },
      h('span', { class: 'lesson-n' }, S.talks[t.talk.id] ? h('span', { html: ICON.check }) : t.emoji), h('span', { class: 'lesson-text' }, h('b', null, t.talk.title), h('span', { class: 'muted' }, t.talk.scene)), h('span', { class: 'rc-go', html: ICON.chev })))),
    btn('Close', closeModal, 'ghost')), 'page');
}

function toggleRow(label, sub, key, onChange) {
  const id = 'set-' + key;
  const input = h('input', { type: 'checkbox', id, checked: S.settings[key] ? true : null });
  input.addEventListener('change', () => { S.settings[key] = input.checked; save(); if (onChange) onChange(); });
  return h('label', { class: 'set-row', for: id }, h('span', null, h('b', null, label), sub ? h('span', { class: 'muted' }, sub) : null), h('span', { class: 'switch' }, input, h('i')));
}
function voiceHelp() {
  const ua = navigator.userAgent || '', ios = /iPhone|iPad|iPod/i.test(ua), android = /Android/i.test(ua);
  const steps = ios ? ['Open the iPhone Settings', 'Accessibility, then Spoken Content, then Voices', 'Choose Thai and download "Kanya" (the Enhanced one sounds best)', 'Come back and reload this page']
    : android ? ['Open the phone Settings and search "Text-to-speech"', 'Choose "Speech Services by Google" as the engine', 'Tap the gear, "Install voice data", then Thai', 'Come back and reload this page']
    : ['On a computer, Microsoft Edge has the best Thai voice', 'On a Mac: System Settings, Accessibility, Spoken Content, System voice, Manage voices, Thai', 'On Windows: Settings, Time and language, Speech, Add voices, Thai', 'Then reload this page'];
  return h('ol', { class: 'steps' }, steps.map(s => h('li', null, s)));
}
function openSettings() {
  const rec = Voice.recorded(), st = Voice.status(), voices = Voice.ranked(), cur = Voice.best();
  const mode = Mic.mode(), framed = window.top !== window;
  const statusLine = rec ? 'Recorded Thai voice: ready. It works on every phone.' : st === 'ok' ? `Thai voice ready: ${cur ? cur.name : ''}` : st === 'unknown' ? 'Checking the voices of this device… Tap Test.' : st === 'none' ? 'No Thai voice is installed on this device.' : 'This browser cannot speak.';
  const sel = !rec && voices.length > 1 ? h('select', { id: 'voice-select', 'aria-label': 'Thai voice' }, voices.map(v => h('option', { value: v.voiceURI, selected: cur && v.voiceURI === cur.voiceURI ? true : null }, v.name))) : null;
  if (sel) sel.addEventListener('change', () => { S.settings.voice = sel.value; save(); Voice.th('สวัสดีครับ'); });
  const rate = h('input', { type: 'range', min: '0.6', max: '1.1', step: '0.05', value: String(S.settings.rate), id: 'rate', 'aria-label': 'Voice speed' });
  rate.addEventListener('change', () => { S.settings.rate = Number(rate.value); save(); Voice.th('สบายดีไหมครับ'); });
  const name = h('input', { type: 'text', id: 'name', value: S.name, maxlength: '20', 'aria-label': 'Your first name' });
  name.addEventListener('change', () => { S.name = name.value.trim() || 'Kevin'; save(); });
  const seg = (key, opts) => h('div', { class: 'seg' }, opts.map(([v, label]) => h('button', { class: S.settings[key] === v ? 'on' : '', onclick: e => { S.settings[key] = v; save(); e.currentTarget.parentNode.querySelectorAll('button').forEach(b => b.classList.remove('on')); e.currentTarget.classList.add('on'); } }, label)));
  const code = h('textarea', { id: 'backup-code', rows: '3', readonly: true, 'aria-label': 'Your backup code' }, exportCode());
  const paste = h('textarea', { id: 'restore-code', rows: '3', placeholder: 'Paste a backup code here', 'aria-label': 'Paste a backup code' });
  const micText = { sr: 'This device can check your pronunciation.', rec: 'This device records you so you can compare with the model.', self: 'No microphone here: you listen and repeat out loud.' }[mode];
  const standalone = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches;

  openModal(h('div', { class: 'settings' },
    h('div', { class: 'modal-head' }, h('h2', null, 'Settings'), h('button', { class: 'iconbtn ghost', 'aria-label': 'Close', id: 'modal-close', html: ICON.x, onclick: closeModal })),

    h('h3', null, 'You'),
    h('label', { class: 'set-row', for: 'name' }, h('span', null, h('b', null, 'First name')), name),
    h('div', { class: 'set-row' }, h('span', null, h('b', null, 'I speak as'), h('span', { class: 'muted' }, 'Changes khráp / khâ and phǒm / chǎn')), seg('gender', [['m', 'Man'], ['f', 'Woman']])),
    h('div', { class: 'set-row' }, h('span', null, h('b', null, 'Daily goal'), h('span', { class: 'muted' }, 'Lessons per day')), seg('goal', [[1, '1'], [2, '2'], [3, '3']])),
    h('div', { class: 'badges' }, BADGES.map(b => h('div', { class: 'badge' + (S.badges[b.id] ? ' on' : '') }, h('span', { class: 'badge-e' }, b.emoji), h('span', null, b.name)))),

    h('h3', null, 'Voice'),
    h('p', { class: 'voice-status ' + st, id: 'voice-status' }, statusLine),
    sel ? h('label', { class: 'set-row', for: 'voice-select' }, h('span', null, h('b', null, 'Voice')), sel) : null,
    h('label', { class: 'set-row', for: 'rate' }, h('span', null, h('b', null, 'Speed')), rate),
    h('div', { class: 'sheet-btns row' }, h('button', { class: 'btn soft small', id: 'voice-test', onclick: () => Voice.th('สวัสดีครับ ผมชื่อเควิน ผมอยู่ที่เชียงใหม่') }, 'Test the voice'), h('button', { class: 'btn soft small', onclick: () => Voice.th('สวัสดีครับ ผมชื่อเควิน', { slow: true }) }, 'Test slowly')),
    Clips.has ? h('div', { class: 'set-row' }, h('span', null, h('b', null, 'Voice used'), h('span', { class: 'muted' }, 'Recorded is the safe choice')), h('div', { class: 'seg' }, [['rec', 'Recorded'], ['phone', 'Phone']].map(([v, label]) => h('button', { class: (S.settings.source === 'phone' ? 'phone' : 'rec') === v ? 'on' : '', 'data-source': v, onclick: () => { S.settings.source = v; save(); Voice.stop(); openSettings(); } }, label)))) : null,
    rec ? h('details', null, h('summary', null, 'No sound?'), h('ol', { class: 'steps' }, h('li', null, 'Turn the media volume up with the side buttons'), h('li', null, 'Tap "Test the voice" once more: the first sound needs a tap'), h('li', null, 'The first time, each topic downloads its sounds: wait two seconds with internet on'), h('li', null, 'Close the page and open it again')))
      : st !== 'ok' ? h('div', { class: 'note' }, h('b', null, 'How to get the Thai voice'), voiceHelp()) : h('details', null, h('summary', null, 'Voice sounds bad or silent?'), voiceHelp()),
    toggleRow('Play audio automatically', 'Each new card speaks by itself', 'autoplay'),

    h('h3', null, 'Speaking'),
    toggleRow('Speaking exercises', micText, 'speak'),
    h('div', { class: 'sheet-btns row' }, h('button', { class: 'btn soft small', id: 'mic-test', onclick: () => { closeModal(); startOne(ITEM['สวัสดีครับ'] || ITEMS[0], 'say'); } }, 'Test my microphone')),

    h('h3', null, 'Display'),
    toggleRow('Show the pronunciation', 'Latin letters under the Thai', 'rom'),
    toggleRow('French hints', 'A French translation under the English', 'fr'),
    toggleRow('Sound effects', null, 'sfx'),

    h('h3', null, 'Keep my progress'),
    h('p', { class: 'muted small', id: 'keep-text' }, Cloud.on ? 'Your progress is saved in your Claude account and follows you on every device where you open Nitnoy in Claude. The code below is a spare copy.' : 'Progress lives on this phone. Copy this code somewhere safe (a note, an email to yourself). Paste it on another phone to continue there.'),
    code,
    h('div', { class: 'sheet-btns row' }, h('button', { class: 'btn soft small', id: 'copy-code', onclick: async () => { code.value = exportCode(); try { await navigator.clipboard.writeText(code.value); toast('Backup code copied'); } catch (e) { code.select(); toast('Select the code and copy it'); } } }, 'Copy my code')),
    paste,
    h('div', { class: 'sheet-btns row' }, h('button', { class: 'btn soft small', id: 'restore', onclick: () => { if (!paste.value.trim()) return toast('Paste a code first'); if (importCode(paste.value)) { toast('Progress restored'); tab = 'today'; closeModal(); } else toast('This code is not valid'); } }, 'Restore from a code')),

    h('h3', null, 'On my phone'),
    framed ? h('p', { class: 'muted small' }, 'Open Nitnoy from your artifacts in the Claude app. On a computer, Claude can also install it as an app.') : standalone ? h('p', { class: 'muted small' }, 'Installed. It also works without internet.') : h('div', { class: 'note' }, h('b', null, 'Install it like an app'), h('ol', { class: 'steps' }, h('li', null, 'iPhone: open in Safari, tap Share, then "Add to Home Screen"'), h('li', null, 'Android: open in Chrome, tap the three dots, then "Add to Home screen"'))),

    h('h3', null, 'Start again'),
    h('div', { class: 'sheet-btns row' }, h('button', { class: 'btn danger small', id: 'reset', onclick: e => { const b = e.currentTarget; if (b.dataset.sure) { store.del(KEY); store.del(KEY_V1); S = fresh(); save(); toast('Progress erased'); tab = 'today'; closeModal(); } else { b.dataset.sure = '1'; b.textContent = 'Tap again to erase everything'; } } }, 'Erase my progress')),
    h('p', { class: 'muted small center' }, `Nitnoy 2.1 · ${ITEMS.length} words · ${LESSONS.length} lessons`)), 'page');
}

/* ---------- start ---------- */
function unlockAudio() { Voice.unlock(); Sfx.unlock(); }
document.addEventListener('click', unlockAudio, { once: true, capture: true });
document.addEventListener('touchend', unlockAudio, { once: true, capture: true });
document.addEventListener('keydown', unlockAudio, { once: true });
document.addEventListener('visibilitychange', () => { if (!document.hidden && overlay.hidden && modal.hidden) render(); });
let lastStatus = Voice.status();
Voice.onChange(() => { const s = Voice.status(); if (s !== lastStatus) { lastStatus = s; if (overlay.hidden && modal.hidden) render(); } });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!modal.hidden) closeModal(); else if (!overlay.hidden) { const c = $('#s-close'); if (c) c.click(); } }
  if (e.key === 'Enter' && !overlay.hidden && !/^(INPUT|TEXTAREA|BUTTON)$/.test((e.target || {}).tagName || '')) { const n = $('#next') || $('#check'); if (n && !n.disabled) n.click(); }
});
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && window.top === window) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
}
Cloud.init();
{ const l = nextLesson(); if (l) Voice.preload(l.items.map(i => i.th)); }
window.NITNOY = { Clips, Cloud, get S() { return S; }, set S(v) { S = v; }, get session() { return session; }, quickSeconds: 0, save, load, render, fresh, ITEMS, ITEM, LESSONS, LESSON, TOPICS, PATH, Voice, Mic, numToThai, numToRoman, similarity, normSpeech, bestMatch, exportCode, importCode, adapt, migrateV1, dueItems, learnedItems, startLesson, startReview, startTalk, startOne, dayNum, dayKey, showStep: () => showStep() };
render();

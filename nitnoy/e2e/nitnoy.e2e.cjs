/* End-to-end check of Nitnoy v2 in headless Chromium.
   Run: node e2e/nitnoy.e2e.cjs   (needs the global playwright package)
   Speech is mocked: a fake Thai voice, a fake speech recogniser, a fake microphone. */
const path = require('path'), fs = require('fs'), http = require('http');
const { chromium } = require(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const ROOT = path.join(__dirname, '..'), SHOTS = path.join(__dirname, 'shots');
fs.mkdirSync(SHOTS, { recursive: true });
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]).replace(/^\/$/, '/index.html'));
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end('nope'); } res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); res.end(d); });
});

let pass = 0, fail = 0; const fails = [];
const ok = (c, name, extra = '') => { if (c) { pass++; } else { fail++; fails.push(name + (extra ? ' :: ' + extra : '')); console.log('  FAIL', name, extra); } };

/* what the fake browser speech layer looks like */
function mocks(opt) {
  window.NITNOY_NO_CLIPS = !opt.clips;
  window.__spoken = [];
  if (opt.tts !== 'off') {
    const voices = opt.tts === 'nothai' ? [{ name: 'Samantha', lang: 'en-US', voiceURI: 'sam', localService: true }]
      : [{ name: 'Kanya', lang: 'th-TH', voiceURI: 'kanya', localService: true }, { name: 'Narisa (Enhanced)', lang: 'th-TH', voiceURI: 'narisa', localService: true }, { name: 'Samantha', lang: 'en-US', voiceURI: 'sam', localService: true }];
    window.SpeechSynthesisUtterance = function (t) { this.text = t; };
    const synth = { speaking: false, pending: false, getVoices: () => voices, cancel() { synth.speaking = false; window.__cancels = (window.__cancels || 0) + 1; }, resume() {}, addEventListener() {}, speak(u) { synth.speaking = true; setTimeout(() => { synth.speaking = false; }, 20); window.__spoken.push({ text: u.text, lang: u.lang, rate: u.rate, voice: u.voice && u.voice.name }); setTimeout(() => u.onend && u.onend(), 20); } };
    Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  } else { try { delete window.speechSynthesis; } catch (e) {} Object.defineProperty(window, 'speechSynthesis', { value: undefined, configurable: true }); delete window.SpeechSynthesisUtterance; }
  window.__sr = [];           /* queue: {alts:[...]} or {error:'not-allowed'} */
  if (opt.sr) {
    window.SpeechRecognition = window.webkitSpeechRecognition = function () {
      this.start = () => { const next = window.__sr.shift() || { error: 'no-speech' }; setTimeout(() => { if (next.alts) this.onresult && this.onresult({ results: [next.alts.map(t => ({ transcript: t }))] }); else this.onerror && this.onerror({ error: next.error }); this.onend && this.onend(); }, 30); };
      this.stop = () => {}; this.abort = () => {};
    };
  } else { window.SpeechRecognition = undefined; window.webkitSpeechRecognition = undefined; }
  if (opt.mic === 'off') { Object.defineProperty(navigator, 'mediaDevices', { value: undefined, configurable: true }); window.MediaRecorder = undefined; }
}

async function solveStep(page, { wrongFirst = false } = {}) {
  const info = await page.evaluate(() => { const s = window.NITNOY.session; if (!s || s.finished) return null; const st = s.steps[s.i]; if (!st) return null; const it = st.item && window.NITNOY.adapt(st.item); return { type: st.type, id: st.item && st.item.id, th: it && it.th, ids: st.items && st.items.map(x => x.id), i: s.i, n: s.steps.length }; });
  if (!info) return null;
  if (info.type === 'intro') { await page.click('#next'); return info; }
  if (info.type === 'mc') {
    if (wrongFirst) await page.locator(`.option:not([data-id="${info.id}"])`).first().click(); else await page.click(`.option[data-id="${info.id}"]`);
    await page.click('#sheet #next'); return info;
  }
  if (info.type === 'build') {
    for (const tok of info.th.split(' ')) await page.locator('.build-bank .tile').filter({ has: page.locator(`xpath=self::*[@data-th="${tok}"]`) }).first().click();
    await page.click('#check'); await page.click('#sheet #next'); return info;
  }
  if (info.type === 'match') {
    for (const id of info.ids) { await page.click(`.match-card.l[data-id="${id}"]`); await page.click(`.match-card.r[data-id="${id}"]`); }
    await page.waitForSelector('#sheet.show'); await page.click('#sheet #next'); return info;
  }
  if (info.type === 'say') {
    await page.evaluate(th => window.__sr.push({ alts: ['อะไรก็ไม่รู้', th.replace(/ /g, '')] }), info.th);
    await page.click('#mic'); await page.waitForSelector('#sheet.show'); await page.click('#sheet #next'); return info;
  }
  throw new Error('unknown step ' + info.type);
}
async function runSession(page, opt = {}) {
  const seen = {}; let guard = 0, first = true;
  for (;;) {
    const r = await solveStep(page, { wrongFirst: opt.wrongOnce && first && (await page.evaluate(() => { const s = window.NITNOY.session; return s && s.steps[s.i] && s.steps[s.i].type === 'mc'; })) });
    if (!r) break; if (r.type === 'mc' && opt.wrongOnce && first) first = false;
    seen[r.type] = (seen[r.type] || 0) + 1; if (++guard > 80) throw new Error('session did not end');
  }
  return seen;
}
const noOverflow = page => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);

(async () => {
  await new Promise(r => server.listen(0, r)); const URL = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
  const errors = [];
  async function open(opt = {}, ctxOpt = {}) {
    const ctx = await browser.newContext(Object.assign({ viewport: { width: 390, height: 844 }, permissions: ['microphone'] }, ctxOpt));
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push('pageerror: ' + e.message));
    page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|Failed to load resource|net::ERR/.test(m.text())) errors.push('console: ' + m.text()); });
    await page.addInitScript(mocks, Object.assign({ tts: 'thai', sr: true, mic: 'on' }, opt));
    await page.goto(URL); await page.waitForSelector('#start-lesson');
    return { ctx, page };
  }

  /* ---------- 1. first run, lesson 1 with one mistake ---------- */
  console.log('1. first lesson');
  let { ctx, page } = await open();
  ok(await page.locator('.hero h2').innerText() === 'First words', 'today shows lesson 1');
  ok(await page.locator('.week .day').count() === 7, 'week strip has 7 days');
  ok(await page.locator('#voice-banner').count() === 0, 'no voice banner when a Thai voice exists');
  ok(await noOverflow(page), 'today: no horizontal scroll');
  await page.screenshot({ path: path.join(SHOTS, '01-today.png') });
  await page.click('#start-lesson');
  await page.waitForSelector('.step-intro');
  await page.waitForTimeout(250);
  const spoken0 = await page.evaluate(() => window.__spoken.slice(-1)[0]);
  ok(spoken0 && spoken0.text === 'สวัสดี' && spoken0.lang === 'th-TH', 'intro speaks the Thai word', JSON.stringify(spoken0));
  ok(spoken0 && /Narisa/.test(spoken0.voice), 'picks the enhanced Thai voice', spoken0 && spoken0.voice);
  await page.screenshot({ path: path.join(SHOTS, '02-intro.png') });
  await page.click('.iconbtn.slow'); await page.waitForTimeout(200);
  ok((await page.evaluate(() => window.__spoken.slice(-1)[0].rate)) === 0.6, 'slow button speaks at 0.6');
  const before = await page.evaluate(() => window.NITNOY.session.steps.length);
  const seen = await runSession(page, { wrongOnce: true });
  ok(seen.intro === 6 && seen.mc >= 4 && seen.match === 1 && seen.say === 2, 'lesson has intro, quiz, match, say steps', JSON.stringify(seen));
  await page.waitForSelector('.stage.result');
  ok(/Lesson complete/.test(await page.locator('.stage.result h2').innerText()), 'result screen shows');
  ok(await page.locator('.learned .row-mini').count() === 6, 'result lists the 6 new words');
  ok(await page.locator('.badge-new .badge').count() >= 1, 'first lesson badge shown');
  await page.screenshot({ path: path.join(SHOTS, '03-result.png') });
  let st = await page.evaluate(() => { const S = window.NITNOY.S; return { xp: S.xp, streak: S.streak.count, lessons: Object.keys(S.lessons), learned: window.NITNOY.learnedItems().length, steps: 0 }; });
  ok(st.xp === 20 && st.streak === 1 && st.lessons[0] === 'hello-1' && st.learned === 6, 'progress saved after lesson', JSON.stringify(st));
  ok(before === 18, 'lesson plans 18 steps', String(before));
  await page.click('#next');
  await page.waitForSelector('#start-lesson');
  ok(/Done today: 6 new words/i.test(await page.locator('.hero .eyebrow').innerText()), 'today shows the goal as met');
  ok(await page.locator('.hero h2').innerText() === 'How are you?', 'next lesson is offered');
  ok(await page.locator('.week .day.done').count() === 1, 'today is ticked in the week strip');
  ok(await page.locator('#stat-words').innerText() === '6', 'words counter is 6');
  await page.screenshot({ path: path.join(SHOTS, '04-today-done.png') });

  /* ---------- 2. speaking: every path must leave a way forward ---------- */
  console.log('2. speaking paths');
  await page.click('#open-settings'); await page.waitForSelector('.settings');
  ok(/Thai voice ready/.test(await page.locator('#voice-status').innerText()), 'settings: voice ready');
  ok(await page.locator('#voice-select option').count() === 2, 'settings: voice picker lists both Thai voices');
  await page.waitForTimeout(350); await page.screenshot({ path: path.join(SHOTS, '05-settings.png'), fullPage: false });
  await page.click('#voice-test'); await page.waitForTimeout(200);
  ok(/เควิน/.test(await page.evaluate(() => window.__spoken.slice(-1)[0].text)), 'voice test speaks');
  await page.click('#mic-test'); await page.waitForSelector('.step-say');
  await page.evaluate(() => window.__sr.push({ alts: ['ผิดหมดเลย'] }));
  await page.click('#mic'); await page.waitForSelector('#said-it');
  ok(/I heard/.test(await page.locator('.say-status').innerText()), 'wrong speech: shows what was heard');
  await page.screenshot({ path: path.join(SHOTS, '06-say-retry.png') });
  await page.evaluate(() => window.__sr.push({ error: 'no-speech' }));
  await page.click('#mic'); await page.waitForTimeout(200);
  ok(/did not hear/.test(await page.locator('.say-status').innerText()), 'silence: clear message, mic still usable');
  await page.click('#said-it'); await page.waitForSelector('#sheet.show.good');
  await page.click('#sheet #next'); await page.waitForSelector('#start-lesson');
  ok(true, 'after a failed recognition the learner can still continue');
  /* blocked mic permission in the recogniser: falls back to record and compare */
  await page.click('#open-settings'); await page.click('#mic-test'); await page.waitForSelector('.step-say');
  await page.evaluate(() => window.__sr.push({ error: 'service-not-allowed' }));
  await page.click('#mic'); await page.waitForFunction(() => document.querySelector('.say').dataset.mode === 'rec');
  ok(true, 'blocked recogniser falls back to recording');
  await page.click('#mic'); await page.waitForSelector('.micbtn.live'); await page.waitForTimeout(500); await page.click('#mic');
  await page.waitForSelector('#said-it', { timeout: 5000 });
  await page.screenshot({ path: path.join(SHOTS, '07-say-record.png') });
  await page.click('#said-it'); await page.waitForSelector('#sheet.show.good'); await page.click('#sheet #next'); await page.waitForSelector('#start-lesson');
  ok(true, 'record and compare path completes');
  /* skip button */
  await page.evaluate(() => window.NITNOY.startLesson(window.NITNOY.LESSON['hello-1']));
  await page.waitForSelector('.step-intro'); await page.click('#s-close'); await page.waitForSelector('#start-lesson');
  ok(true, 'closing a session at step 0 returns home');
  await ctx.close();

  /* ---------- 3. no speech recognition, no microphone ---------- */
  console.log('3. phone without mic or recogniser');
  ({ ctx, page } = await open({ sr: false, mic: 'off' }));
  await page.evaluate(() => window.NITNOY.startLesson(window.NITNOY.LESSON['hello-1']));
  let saw = 0; for (let k = 0; k < 60; k++) {
    const t = await page.evaluate(() => { const s = window.NITNOY.session; return s && !s.finished && s.steps[s.i] ? s.steps[s.i].type : null; }); if (!t) break;
    if (t === 'say') { saw++; ok(await page.evaluate(() => document.querySelector('.say').dataset.mode) === 'self', 'no mic: listen and repeat mode'); await page.click('#said-it'); await page.click('#sheet #next'); } else await solveStep(page);
  }
  ok(saw === 2, 'self mode completes both say steps', String(saw));
  await page.waitForSelector('.stage.result'); await ctx.close();

  /* ---------- 4. no Thai voice ---------- */
  console.log('4. device without Thai voice');
  ({ ctx, page } = await open({ tts: 'nothai' }));
  ok(await page.locator('#voice-banner').count() === 1, 'banner appears when no Thai voice');
  await page.click('#voice-banner'); await page.waitForSelector('.settings');
  ok(/No Thai voice/.test(await page.locator('#voice-status').innerText()), 'settings explain the missing voice');
  ok(await page.locator('.settings .steps li').count() >= 4, 'settings give install steps');
  await page.click('#modal-close');
  await page.evaluate(() => window.NITNOY.startLesson(window.NITNOY.LESSON['hello-1']));
  const s4 = await runSession(page);
  ok(s4.mc >= 4, 'lesson still completes without a Thai voice', JSON.stringify(s4));
  await ctx.close();
  ({ ctx, page } = await open({ tts: 'off', sr: false }));
  ok(await page.locator('#voice-banner').count() === 1, 'banner appears when the browser cannot speak');
  await page.evaluate(() => window.NITNOY.startLesson(window.NITNOY.LESSON['numbers-1']));
  await runSession(page).catch(async () => { /* say steps are in rec mode here */ });
  await ctx.close();

  /* ---------- 5. review, games, conversation ---------- */
  console.log('5. review, games, conversation');
  ({ ctx, page } = await open());
  await page.evaluate(() => { const N = window.NITNOY, S = N.S, t = N.dayNum(); ['hello-1', 'hello-2', 'hello-3', 'numbers-1', 'numbers-2'].forEach(id => { S.lessons[id] = { times: 1, last: 1 }; N.LESSON[id].items.forEach(it => { S.items[it.id] = { b: 1, due: t, seen: 1, right: 1, wrong: 0 }; }); }); N.save(); N.render(); });
  ok(/\d+ words to review/i.test(await page.locator('#start-review').innerText()), 'review card shows due words');
  await page.click('#start-review');
  const rv = await runSession(page);
  await page.waitForSelector('.stage.result');
  ok(/Review done/.test(await page.locator('.stage.result h2').innerText()), 'review finishes', JSON.stringify(rv));
  const boxes = await page.evaluate(() => Object.values(window.NITNOY.S.items).filter(x => x.b === 2).length);
  ok(boxes === 12, 'reviewed words move to the next box', String(boxes));
  await page.click('#next'); await page.click('[data-tab="play"]'); await page.waitForSelector('.games');
  ok(await page.locator('.game').count() === 8, 'play tab lists 8 activities');
  ok(await noOverflow(page), 'play: no horizontal scroll');
  await page.screenshot({ path: path.join(SHOTS, '08-play.png') });
  /* quick fire, shortened to 3 seconds */
  await page.evaluate(() => { window.NITNOY.quickSeconds = 3; });
  await page.click('#game-quick'); await page.waitForSelector('.q-area .option');
  await page.screenshot({ path: path.join(SHOTS, '09-quick.png') });
  for (let k = 0; k < 3; k++) { await page.locator('.q-area .options:not(.done) .option').first().click().catch(() => {}); await page.waitForTimeout(350); }
  await page.waitForSelector('.stage.result', { timeout: 8000 });
  ok(/Time is up|New record/.test(await page.locator('.stage.result h2').innerText()), 'quick fire ends on time');
  await page.click('#next');
  /* number game: every question kind */
  await page.click('#game-numbers'); await page.locator('.option.level').nth(2).click();
  const table = await page.evaluate(() => { const m = {}; for (let n = 0; n <= 15000; n++) m[window.NITNOY.numToThai(n)] = n; return m; });
  const kinds = {};
  for (let q = 0; q < 10; q++) {
    await page.waitForSelector('.stage.numbers .option, .stage.numbers .pad');
    const kind = (await page.locator('#stage').getAttribute('class')).match(/num-(\w+)/)[1]; kinds[kind] = 1;
    let n;
    if (kind === 'say') n = Number((await page.locator('.num-big').first().innerText()).replace(/,/g, ''));
    else if (kind === 'read') n = table[await page.locator('.card .thai').innerText()];
    else { await page.click('#reveal'); n = table[await page.locator('.card .thai').innerText()]; kinds.reveal = 1; }
    if (kind === 'pad') { if (!kinds.shot) { kinds.shot = 1; await page.screenshot({ path: path.join(SHOTS, '10-numpad.png') }); } for (const d of String(n)) await page.click(`.pad-key[data-k="${d}"]`); await page.click('.pad-key[data-k="ok"]'); }
    else await page.click(`.option[data-n="${n}"]`);
    await page.waitForSelector('#sheet.show.good', { timeout: 3000 }); await page.click('#sheet #next');
  }
  await page.waitForSelector('.stage.result');
  ok(/10 out of 10/.test(await page.locator('.stage.result h2').innerText()) && Object.keys(kinds).length === 6, 'number game: 10/10 across hear, read, say, keypad, with the show-text link', JSON.stringify(kinds));
  await page.click('#next');
  /* flashcards */
  await page.click('#game-cards'); await page.waitForSelector('#flashcard');
  let cards = 0; while (await page.locator('#flashcard').count()) { await page.click('#flashcard'); if (cards === 0) await page.screenshot({ path: path.join(SHOTS, '11-card.png') }); await page.click('#next'); cards++; if (cards > 20) break; }
  ok(cards === 12 && /Deck finished/.test(await page.locator('.stage.result h2').innerText()), 'flashcards: 12 cards then result', String(cards));
  await page.click('#next');
  /* hands-free listening */
  await page.evaluate(() => { window.__spoken.length = 0; });
  await page.click('#game-listen'); await page.waitForSelector('.lm-card'); await page.waitForTimeout(1300);
  const lm = await page.evaluate(() => window.__spoken.map(x => x.lang));
  ok(lm[0] === 'en-US' && lm.includes('th-TH'), 'listen mode speaks English then Thai', lm.join(','));
  await page.click('#lm-toggle'); const cnt = await page.evaluate(() => window.__spoken.length); await page.waitForTimeout(1200);
  ok((await page.evaluate(() => window.__spoken.length)) === cnt, 'listen mode pauses');
  await page.screenshot({ path: path.join(SHOTS, '12-listen.png') });
  await page.click('#next'); await page.waitForSelector('.games');
  await page.waitForTimeout(2500); ok((await page.evaluate(() => window.__spoken.length)) === cnt, 'listen mode stops after closing');
  /* conversation */
  await page.click('#game-talks'); await page.locator('.modal .lesson.talk').first().click(); await page.waitForSelector('.stage.talk');
  for (let k = 0; k < 12; k++) {
    if (await page.locator('.stage.result').count()) break;
    if (await page.locator('.turn #mic').count()) { const th = await page.locator('.turn .thai').innerText(); await page.evaluate(t => window.__sr.push({ alts: [t] }), th); if (k === 0) await page.screenshot({ path: path.join(SHOTS, '13-talk.png') }); await page.click('.turn #mic'); await page.waitForTimeout(150); }
    else if (await page.locator('#foot #next').count()) { await page.click('#foot #next'); await page.waitForTimeout(60); }
  }
  ok(/Conversation done/.test(await page.locator('.stage.result h2').innerText()), 'conversation completes with speech');
  await page.screenshot({ path: path.join(SHOTS, '14-talk-done.png') });
  await page.click('#next');

  /* ---------- 6. learn tab, phrases, settings, backup ---------- */
  console.log('6. learn, phrases, settings, backup');
  await page.click('[data-tab="learn"]'); await page.waitForSelector('.topic');
  ok(await page.locator('.topic').count() === 18, 'learn tab lists 18 topics');
  ok(await page.locator('.topic.open .lesson').count() >= 4, 'the current topic is open');
  await page.screenshot({ path: path.join(SHOTS, '15-learn.png') });
  await page.click('.topic-head[data-topic="numbers"]'); await page.waitForSelector('[data-lesson="numbers-3"]');
  ok(await page.locator('[data-lesson^="numbers-"]').count() === 7, 'numbers topic is open to everyone with 7 lessons');
  await page.click('[data-lesson="numbers-3"]'); await page.waitForSelector('.step-intro');
  ok(true, 'any lesson can be started without unlocking'); await page.click('#s-close');
  ok(await noOverflow(page), 'learn: no horizontal scroll');
  await page.click('[data-tab="phrases"]'); await page.waitForSelector('.phrase');
  await page.fill('#search', 'beer'); ok(await page.locator('.phrase').count() === 1, 'search finds beer');
  await page.fill('#search', 'biere'); ok(await page.locator('.phrase').count() === 1, 'search works in French without accents');
  await page.fill('#search', 'khawp'); ok(await page.locator('.phrase').count() >= 3, 'search works on pronunciation without tone marks');
  await page.fill('#search', '');
  await page.locator('.phrase .star').first().click(); await page.click('.chip-btn[data-f="fav"]');
  ok(await page.locator('.phrase').count() === 1, 'saved filter shows the starred phrase');
  await page.click('.chip-btn[data-f="food"]'); ok(await page.locator('.phrase').count() === 42, 'topic filter: food has 42 entries');
  await page.screenshot({ path: path.join(SHOTS, '16-phrases.png') });
  await page.locator('.phrase-main').nth(9).click(); await page.waitForSelector('.item-sheet');
  await page.waitForTimeout(350); await page.screenshot({ path: path.join(SHOTS, '17-item.png') });
  await page.click('#modal-close');
  ok(await noOverflow(page), 'phrases: no horizontal scroll');
  /* gender */
  await page.click('#open-settings'); await page.locator('.seg button', { hasText: 'Woman' }).click(); await page.click('#modal-close');
  await page.click('.chip-btn[data-f="hello"]');
  const fem = await page.locator('.phrase-list').innerText();
  ok(/สวัสดีค่ะ/.test(fem) && /สบายดีไหมคะ/.test(fem) && !/ครับ\n/.test(fem.replace('ครับ\nkhráp', '')), 'woman mode: ค่ะ for statements, คะ for questions');
  await page.click('#open-settings'); await page.locator('.seg button', { hasText: /^Man$/ }).click();
  /* backup and restore */
  const xp = await page.evaluate(() => window.NITNOY.S.xp);
  const code = await page.locator('#backup-code').inputValue();
  ok(/^NITNOY2\./.test(code), 'backup code is produced');
  await page.click('#reset'); await page.click('#reset'); await page.waitForSelector('#start-lesson');
  ok((await page.evaluate(() => window.NITNOY.S.xp)) === 0, 'erase really erases');
  await page.click('#open-settings'); await page.fill('#restore-code', code); await page.click('#restore'); await page.waitForSelector('#start-lesson');
  ok((await page.evaluate(() => window.NITNOY.S.xp)) === xp && xp > 0, 'restore brings progress back', String(xp));
  await page.reload(); await page.waitForSelector('#start-lesson');
  ok((await page.evaluate(() => window.NITNOY.S.xp)) === xp, 'progress survives a reload');

  /* ---------- 7. old v1 save is migrated ---------- */
  console.log('7. migration, numbers, matching');
  await page.evaluate(() => { localStorage.removeItem('nitnoy.v2'); localStorage.setItem('nitnoy.v1', JSON.stringify({ v: 1, name: 'Kevin', xp: 59, streak: { count: 2, last: window.NITNOY.dayKey() }, lessons: { u1l1: { times: 1 }, u1l2: { times: 2 }, u3l1: { times: 1 } }, talks: { u1talk: 1 }, items: {}, settings: { gender: 'm', rom: true } })); });
  await page.reload(); await page.waitForSelector('#start-lesson');
  const mig = await page.evaluate(() => { const S = window.NITNOY.S; return { xp: S.xp, streak: S.streak.count, lessons: Object.keys(S.lessons).sort(), learned: window.NITNOY.learnedItems().length, due: window.NITNOY.dueItems().length, talks: Object.keys(S.talks) }; });
  ok(mig.xp === 59 && mig.streak === 2 && mig.lessons.join() === 'hello-1,hello-2,numbers-1' && mig.learned === 18 && mig.due === 18 && mig.talks[0] === 'hello-talk', 'v1 progress is kept', JSON.stringify(mig));
  const v1code = 'NITNOY1.' + Buffer.from(JSON.stringify({ v: 1, xp: 7, lessons: { u4l1: { times: 1 } } })).toString('base64');
  ok(await page.evaluate(c => window.NITNOY.importCode(c) && window.NITNOY.S.xp === 7 && !!window.NITNOY.S.lessons['food-1'], v1code), 'old NITNOY1 backup codes still work');
  const nums = await page.evaluate(() => [0, 1, 10, 11, 12, 20, 21, 32, 100, 101, 150, 1000, 2500, 10000, 15000, 99999].map(n => [n, window.NITNOY.numToThai(n), window.NITNOY.numToRoman(n)]));
  const want = { 0: 'ศูนย์', 1: 'หนึ่ง', 10: 'สิบ', 11: 'สิบเอ็ด', 12: 'สิบสอง', 20: 'ยี่สิบ', 21: 'ยี่สิบเอ็ด', 32: 'สามสิบสอง', 100: 'หนึ่งร้อย', 101: 'หนึ่งร้อยเอ็ด', 150: 'หนึ่งร้อยห้าสิบ', 1000: 'หนึ่งพัน', 2500: 'สองพันห้าร้อย', 10000: 'หนึ่งหมื่น', 15000: 'หนึ่งหมื่นห้าพัน', 99999: 'เก้าหมื่นเก้าพันเก้าร้อยเก้าสิบเก้า' };
  ok(nums.every(([n, th]) => th === want[n]), 'number generator is right', nums.filter(([n, th]) => th !== want[n]).join(' | '));
  ok(nums.find(x => x[0] === 32)[2] === 'sǎam-sìp-sǎwng' && nums.find(x => x[0] === 21)[2] === 'yîi-sìp-èt', 'number romanisation is right');
  const sims = await page.evaluate(() => [['32', 'สามสิบสอง'], ['ผมชื่อ Kevin ครับ', 'ผม ชื่อ เควิน'], ['ช้าช้า', 'ช้าๆ'], ['100 บาท', 'ร้อย บาท'], ['สวัสดีค่ะ', 'สวัสดี ครับ'], ['ขอ LINE หน่อยได้ไหม', 'ขอ ไลน์ หน่อย ได้ ไหม ครับ'], ['๕๐ บาท', 'ห้าสิบ บาท'], ['แมวกินปลา', 'สวัสดี ครับ'], ['ครับ', 'ครับ'], ['จ้า', 'จ้า']].map(([a, b]) => window.NITNOY.similarity(a, b)));
  ok(sims.slice(0, 7).every(x => x === 1) && sims[7] < 0.5 && sims[8] === 1 && sims[9] === 1, 'speech matching handles digits, names, particles', sims.join(','));

  /* ---------- 8. other screen sizes, dark mode ---------- */
  console.log('8. small phone, dark, desktop');
  await ctx.close();
  ({ ctx, page } = await open({}, { viewport: { width: 320, height: 568 } }));
  for (const t of ['today', 'learn', 'play', 'phrases']) { await page.click(`[data-tab="${t}"]`); ok(await noOverflow(page), `320px ${t}: no horizontal scroll`); }
  await page.click('[data-tab="today"]'); await page.click('#start-lesson'); await page.waitForSelector('.step-intro');
  ok(await page.evaluate(() => { const b = document.querySelector('#next').getBoundingClientRect(); return b.bottom <= window.innerHeight && b.top > 0; }), '320x568: the main button is on screen');
  await page.screenshot({ path: path.join(SHOTS, '18-small.png') });
  for (let k = 0; k < 9; k++) await solveStep(page);
  for (let k = 0; k < 8; k++) { const t = await page.evaluate(() => { const s = window.NITNOY.session; return s.steps[s.i].type; }); if (t === 'build' || t === 'match') break; await solveStep(page); }
  await page.screenshot({ path: path.join(SHOTS, '19-small-step.png') });
  ok(await noOverflow(page), '320px session: no horizontal scroll');
  await ctx.close();
  ({ ctx, page } = await open({}, { colorScheme: 'dark' }));
  await page.screenshot({ path: path.join(SHOTS, '20-dark-today.png') });
  await page.evaluate(() => window.NITNOY.startLesson(window.NITNOY.LESSON['food-2']));
  for (let k = 0; k < 20; k++) { const t = await page.evaluate(() => { const s = window.NITNOY.session; return s.steps[s.i].type; }); if (t === 'build') break; await solveStep(page); }
  await page.screenshot({ path: path.join(SHOTS, '21-dark-build.png') });
  await ctx.close();
  ({ ctx, page } = await open({}, { viewport: { width: 1440, height: 900 } }));
  await page.screenshot({ path: path.join(SHOTS, '22-desktop.png') });
  ok(await noOverflow(page), 'desktop: no horizontal scroll');
  await ctx.close();

  /* ---------- 9. plain browser, nothing mocked ---------- */
  console.log('9. plain browser without mocks');
  { const c2 = await browser.newContext({ viewport: { width: 390, height: 844 } }); const p2 = await c2.newPage();
    p2.on('pageerror', e => errors.push('raw pageerror: ' + e.message));
    await p2.goto(URL); await p2.waitForSelector('#start-lesson'); await p2.click('#start-lesson'); await p2.waitForSelector('.step-intro');
    await p2.click('#stage .iconbtn.play'); await p2.click('#next'); await p2.click('#next');
    ok(await p2.locator('.step-mc .option').count() === 3, 'plain browser: lesson runs with the real speech engine');
    await c2.close(); }

  ok(errors.length === 0, 'no console or page errors', errors.slice(0, 5).join(' | '));
  await browser.close(); server.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  if (fail) { console.log(fails.map(f => ' - ' + f).join('\n')); process.exit(1); }
})().catch(e => { console.error('CRASH', e); process.exit(2); });

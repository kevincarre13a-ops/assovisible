/* Recorded voice: every clip decodes, taps play real audio, numbers are glued from parts.
   The browser has NO speech synthesis here, like the Claude app.  Usage: node e2e/audio.e2e.cjs */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.mp3': 'audio/mpeg', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const hits = {};
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]); hits[u] = (hits[u] || 0) + 1;
  const f = path.join(ROOT, u.replace(/^\/$/, '/index.html'));
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end('nope'); } res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); res.end(d); });
});
let pass = 0, fail = 0;
const ok = (c, name, extra = '') => { if (c) pass++; else { fail++; console.log('  FAIL', name, extra); } };
(async () => {
  await new Promise(r => server.listen(0, r)); const URL = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch({ args: ['--autoplay-policy=user-gesture-required'] });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.addInitScript(() => {
    try { delete window.speechSynthesis; } catch (e) {} Object.defineProperty(window, 'speechSynthesis', { value: undefined, configurable: true }); delete window.SpeechSynthesisUtterance;
    window.__plays = [];
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () { const el = this, rec = { src: String(el.src).slice(0, 5), rate: el.playbackRate, ended: false, dur: 0 }; window.__plays.push(rec);
      el.addEventListener('ended', () => { rec.ended = true; rec.dur = el.duration; }, { once: true }); return play.call(el); };
  });
  await page.goto(URL); await page.waitForSelector('#start-lesson');
  const info = await page.evaluate(() => ({ has: NITNOY.Clips.has, status: NITNOY.Voice.status(), rec: NITNOY.Voice.recorded(), banner: !!document.querySelector('.voice-banner, .warn') }));
  ok(info.has && info.rec && info.status === 'ok', 'recorded voice is on with no speech synthesis', JSON.stringify(info));

  console.log('1. every text of the app has a sound');
  const cover = await page.evaluate(() => {
    const miss = [], A = NITNOY.adapt, C = NITNOY.Clips, S0 = NITNOY.S.settings.gender;
    for (const g of ['m', 'f']) { NITNOY.S.settings.gender = g;
      NITNOY.ITEMS.forEach(it => { const a = A(it); if (!C.parts(a.th.replace(/ /g, ''))) miss.push(a.th); a.th.split(' ').forEach(w => { if (!C.parts(w)) miss.push(w); }); });
      NITNOY.TOPICS.forEach(t => t.talk.lines.forEach(l => { const a = l.who === 'you' ? A(l) : l; if ((C.parts(a.th.replace(/ /g, '')) || []).length !== 1) miss.push(a.th); })); }
    NITNOY.S.settings.gender = S0;
    const nums = []; for (let n = 0; n < 10000; n++) { const p = C.parts(NITNOY.numToThai(n)); if (!p || p.length > 3) nums.push(n); }
    return { miss, nums: nums.slice(0, 10), numBad: nums.length, p4321: C.parts(NITNOY.numToThai(4321)), p101: C.parts(NITNOY.numToThai(101)) };
  });
  ok(cover.miss.length === 0, 'all words, phrases and conversation lines, man and woman', cover.miss.slice(0, 5).join(' | '));
  ok(cover.numBad === 0, 'every number from 0 to 9,999 in at most 3 parts', JSON.stringify(cover.nums));
  ok(cover.p4321.join('+') === 'สี่พัน+สามร้อย+ยี่สิบเอ็ด', '4,321 is glued from thousand + hundred + rest', cover.p4321.join('+'));

  console.log('2. every clip is real, decodable sound');
  const dec = await page.evaluate(async () => {
    const ctx = new (window.AudioContext || window.webkitAudioContext)(), bufs = {}, bad = []; let n = 0, total = 0, min = 99, max = 0;
    for (const [text, c] of Object.entries(AUDIO_CLIPS)) {
      if (!bufs[c[0]]) bufs[c[0]] = await (await fetch('audio/' + AUDIO_PACKS[c[0]] + '.mp3')).arrayBuffer();
      try { const b = await ctx.decodeAudioData(bufs[c[0]].slice(c[1], c[1] + c[2])); const d = b.duration, ch = b.getChannelData(0); let peak = 0; for (let i = 0; i < ch.length; i += 7) peak = Math.max(peak, Math.abs(ch[i]));
        n++; total += d; min = Math.min(min, d); max = Math.max(max, d);
        /* about 0.09 s to 0.75 s per Thai letter is what speech looks like */
        if (peak < 0.08 || d < 0.2 || d > 1.2 + text.length * 0.45) bad.push(text + ' ' + d.toFixed(2) + 's peak ' + peak.toFixed(2)); } catch (e) { bad.push(text + ' undecodable'); }
    }
    return { n, total, min, max, bad };
  });
  ok(dec.bad.length === 0, `${dec.n} clips decode, are loud enough and have a sane length`, dec.bad.slice(0, 8).join(' | '));
  console.log(`   ${dec.n} clips, ${(dec.total / 60).toFixed(1)} minutes of speech, shortest ${dec.min.toFixed(2)} s, longest ${dec.max.toFixed(2)} s`);

  console.log('3. taps play sound in a lesson');
  await page.click('#start-lesson'); await page.waitForSelector('.step-intro');
  await page.waitForFunction(() => window.__plays.some(p => p.src === 'blob:' && p.ended), null, { timeout: 15000 }).catch(() => {});
  let plays = await page.evaluate(() => window.__plays);
  ok(plays.some(p => p.src === 'blob:' && p.ended && p.dur > 0.2), 'the first card speaks by itself after the tap', JSON.stringify(plays));
  ok(plays[0] && plays[0].src === 'data:', 'the player is unlocked inside the first tap');
  await page.evaluate(() => { window.__plays.length = 0; });
  await page.click('.step-intro .iconbtn.play');
  await page.waitForFunction(() => window.__plays.some(p => p.ended), null, { timeout: 15000 }).catch(() => {});
  plays = await page.evaluate(() => window.__plays);
  ok(plays.length === 1 && plays[0].ended && plays[0].rate === 1, 'the Listen button plays the clip at normal speed', JSON.stringify(plays));
  await page.evaluate(() => { window.__plays.length = 0; });
  await page.click('.step-intro .iconbtn.slow');
  await page.waitForFunction(() => window.__plays.some(p => p.ended), null, { timeout: 15000 }).catch(() => {});
  plays = await page.evaluate(() => window.__plays);
  ok(plays.length === 1 && plays[0].ended && plays[0].rate < 0.8, 'the turtle plays it slowly', JSON.stringify(plays));

  console.log('4. promises, numbers, stopping');
  const r = await page.evaluate(async () => {
    const t0 = performance.now(), a = await NITNOY.Voice.th(NITNOY.numToThai(4321)), t1 = performance.now();
    const p = NITNOY.Voice.th('สวัสดี ครับ'); setTimeout(() => NITNOY.Voice.stop(), 60); const b = await p;
    const c1 = NITNOY.Voice.th('ขอบคุณ ครับ'), c2 = NITNOY.Voice.th('สวัสดี ครับ'); const rs = await Promise.all([c1, c2]);
    const en = await NITNOY.Voice.en('hello'); const t2 = performance.now();
    return { a, ms: t1 - t0, b, rs, en };
  });
  ok(r.a === true && r.ms > 900, 'a glued number plays to the end', JSON.stringify(r));
  ok(r.b === false, 'stop() ends the sound and resolves');
  ok(r.rs[0] === false && r.rs[1] === true, 'a new sound replaces the one before', JSON.stringify(r.rs));
  ok(r.en === false, 'English without a phone voice is skipped at once');

  console.log('5. settings');
  await page.click('#s-close'); const stopBtn = await page.$('.sheet.show .btn.ghost'); if (stopBtn) await stopBtn.click();
  await page.waitForSelector('#start-lesson'); await page.click('#open-settings').catch(async () => { await page.click('[aria-label="Settings"]'); });
  await page.waitForSelector('#voice-test');
  const line = await page.textContent('#voice-status');
  ok(/Recorded Thai voice/.test(line), 'settings say the recorded voice is ready', line);
  await page.evaluate(() => { window.__plays.length = 0; }); await page.click('#voice-test');
  await page.waitForFunction(() => window.__plays.some(p => p.ended), null, { timeout: 15000 }).catch(() => {});
  ok((await page.evaluate(() => window.__plays)).some(p => p.ended && p.dur > 2), 'Test the voice plays the long sentence');
  await page.click('[data-source="phone"]'); await page.waitForSelector('#voice-test');
  ok(/cannot speak/.test(await page.textContent('#voice-status')), 'switching to the phone voice shows its real state');
  await page.click('[data-source="rec"]'); await page.waitForSelector('#voice-test');
  ok(/Recorded/.test(await page.textContent('#voice-status')), 'and back to recorded');

  console.log('6. no network for the sounds');
  const p2 = await browser.newPage(); await p2.route('**/audio/**', r => r.abort());
  await p2.goto(URL); await p2.waitForSelector('#start-lesson');
  const off = await p2.evaluate(async () => { const t = performance.now(); const v = await NITNOY.Voice.th('สวัสดี ครับ'); return { v, ms: performance.now() - t }; });
  ok(off.ms < 5000, 'a failed download falls back to the phone voice without hanging', JSON.stringify(off));
  await p2.click('#start-lesson'); await p2.waitForSelector('.step-intro');
  ok(true, 'lessons still open without sound');

  ok(errs.length === 0, 'no page errors', errs.join(' | '));
  const packs = Object.keys(hits).filter(u => u.startsWith('/audio/'));
  console.log(`   ${packs.length} packs fetched`);
  console.log(`\n${pass} passed, ${fail} failed`);
  await browser.close(); server.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.error('CRASH', e); process.exit(1); });

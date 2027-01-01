/* Progress kept in the Claude account (db capability), with a fake claude.use.  Usage: node e2e/cloud.e2e.cjs */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..');
const server = http.createServer((req, res) => { const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]).replace(/^\/$/, '/index.html'));
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end(''); } res.writeHead(200, { 'content-type': f.endsWith('.html') ? 'text/html' : 'audio/mpeg' }); res.end(d); }); });
let pass = 0, fail = 0; const ok = (c, n, x = '') => { if (c) pass++; else { fail++; console.log('  FAIL', n, x); } };
function fake(remote) {
  window.__remote = remote; window.__writes = []; window.__paths = [];
  const doc = p => ({ get: async () => { window.__paths.push(p); const r = window.__remote; return { exists: !!r, data: () => Object.freeze(Object.assign({}, r)), metadata: { fromCache: false } }; },
    set: async v => { window.__writes.push(v); window.__remote = v; } });
  window.claude = { use: async n => n === 'db' ? Object.freeze({ doc }) : n === 'user' ? Object.freeze({ id: async () => 'u1' }) : null };
}
(async () => {
  await new Promise(r => server.listen(0, r)); const URL = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch(); const errs = [];
  const open = async remote => { const c = await browser.newContext(); const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(fake, remote); await p.goto(URL); await p.waitForSelector('#start-lesson'); return p; };

  let p = await open(null); await p.waitForTimeout(3500);
  ok((await p.evaluate(() => window.__writes.length)) === 0, 'a new learner with an empty account writes nothing on load');
  ok((await p.evaluate(() => window.__paths[0])) === 'data/users/u1/progress', 'progress goes to the private path of the viewer');
  await p.evaluate(() => { NITNOY.S.xp = 40; NITNOY.S.lessons['hello-1'] = { times: 1, last: 1 }; NITNOY.save(); NITNOY.save(); });
  await p.waitForTimeout(3500);
  const w = await p.evaluate(() => window.__writes);
  ok(w.length === 1 && JSON.parse(w[0].json).xp === 40 && w[0].at > 0, 'progress is written once after a change', String(w.length));
  const saved = w[0];

  p = await open(saved); await p.waitForFunction(() => NITNOY.S.xp === 40, null, { timeout: 8000 }).catch(() => {});
  const s2 = await p.evaluate(() => ({ xp: NITNOY.S.xp, l: Object.keys(NITNOY.S.lessons), w: window.__writes.length, ls: JSON.parse(localStorage.getItem('nitnoy.v2')).xp }));
  ok(s2.xp === 40 && s2.l[0] === 'hello-1' && s2.ls === 40, 'another phone picks the progress up', JSON.stringify(s2));
  await p.waitForTimeout(3200);
  ok((await p.evaluate(() => window.__writes.length)) === 0, 'and does not write it back unchanged');

  const c = await browser.newContext(); p = await c.newPage(); p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(fake, saved);
  await p.addInitScript(at => { if (!localStorage.getItem('nitnoy.v2')) localStorage.setItem('nitnoy.v2', JSON.stringify({ xp: 90, at: at + 5000, lessons: { 'hello-1': { times: 1 }, 'hello-2': { times: 1 } } })); }, saved.at);
  await p.goto(URL); await p.waitForSelector('#start-lesson'); await p.waitForTimeout(3500);
  const s3 = await p.evaluate(() => ({ xp: NITNOY.S.xp, w: window.__writes.map(x => JSON.parse(x.json).xp) }));
  ok(s3.xp === 90 && s3.w.join() === '90', 'a phone with newer progress keeps it and updates the account', JSON.stringify(s3));

  p = await open(saved); await p.click('#start-lesson'); await p.waitForSelector('.step-intro'); await p.waitForTimeout(2500);
  ok(await p.isVisible('.step-intro'), 'a lesson in progress is not interrupted by the sync');
  ok(errs.length === 0, 'no page errors', errs.join(' | '));
  console.log(`${pass} passed, ${fail} failed`); await browser.close(); server.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.error('CRASH', e); process.exit(1); });

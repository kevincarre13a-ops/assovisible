/* Renders every step of every lesson (both genders) and walks every conversation. Run: node e2e/stress.cjs */
const path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
(async () => {
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 360, height: 740 } });
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('file://' + path.join(__dirname, '..', 'index.html')); await page.waitForSelector('#start-lesson');
  const res = await page.evaluate(() => {
    const N = window.NITNOY, out = { steps: 0, problems: [] };
    for (const g of ['m', 'f']) {
      N.S.settings.gender = g;
      for (const l of N.LESSONS) {
        N.startLesson(l); const s = N.session;
        for (let i = 0; i < s.steps.length; i++) {
          s.i = i; try { N.showStep(); } catch (e) { out.problems.push(`${l.id} step ${i} ${s.steps[i].type}: ${e.message}`); continue; }
          out.steps++; const st = s.steps[i], stage = document.querySelector('#stage');
          if (/null|undefined|NaN/.test(stage.innerText)) out.problems.push(`${l.id} step ${i}: bad text`);
          if (st.type === 'mc') { const o = stage.querySelectorAll('.option'); const texts = [...o].map(x => x.innerText); if (o.length !== 3 || new Set(texts).size !== 3) out.problems.push(`${l.id} step ${i}: options ${texts.join(' | ')}`); if (!stage.querySelector(`.option[data-id="${st.item.id}"]`)) out.problems.push(`${l.id} step ${i}: no right option`); }
          if (st.type === 'build') { const want = N.adapt(st.item).th.split(' '); const have = [...stage.querySelectorAll('.tile')].map(t => t.dataset.th); for (const w of want) { const k = have.indexOf(w); if (k < 0) out.problems.push(`${l.id} step ${i}: tile ${w} missing`); else have.splice(k, 1); } }
          if (st.type === 'match' && stage.querySelectorAll('.match-card').length !== st.items.length * 2) out.problems.push(`${l.id} step ${i}: match cards`);
          if (document.documentElement.scrollWidth > window.innerWidth + 1) out.problems.push(`${l.id} step ${i}: horizontal scroll`);
          const widest = Math.max(...[...stage.querySelectorAll('*')].map(e => e.getBoundingClientRect().right)); if (widest > window.innerWidth + 1) out.problems.push(`${l.id} step ${i} ${st.type}: content wider than screen (${Math.round(widest)})`);
        }
        document.querySelector('#s-close').click(); const stop = [...document.querySelectorAll('#sheet .btn')].find(b => b.textContent === 'Stop'); if (stop) stop.click();
      }
    }
    N.S.settings.gender = 'm'; return out;
  });
  let talks = 0;
  for (let t = 0; t < 18; t++) {
    await page.evaluate(i => window.NITNOY.startTalk(window.NITNOY.TOPICS[i]), t);
    for (let k = 0; k < 20; k++) { if (await page.locator('.stage.result').count()) break; const b = page.locator('#foot .btn').first(); await b.click(); }
    if (await page.locator('.stage.result').count()) talks++; else res.problems.push('talk ' + t + ' did not finish');
    await page.click('#next');
  }
  console.log(`${res.steps} steps rendered, ${talks}/18 conversations finished, ${res.problems.length} problems, ${errors.length} page errors`);
  res.problems.slice(0, 25).forEach(p => console.log(' -', p)); errors.slice(0, 5).forEach(e => console.log(' !', e));
  await browser.close(); process.exit(res.problems.length || errors.length ? 1 : 0);
})();

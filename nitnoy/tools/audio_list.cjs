/* Lists every Thai text the app can speak, grouped by audio pack.
   Usage: node tools/audio_list.cjs > list.json */
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'content.js'), 'utf8');
const m = { exports: {} }; new Function('module', src)(m);
const { TOPICS } = m.exports;
const join = th => th.replace(/ /g, '');
function fem(th, en) {
  const t = th.split(' '), q = /\?/.test(en || '');
  for (let i = 0; i < t.length; i++) {
    if (t[i] === 'ครับ') t[i] = ((q && i === t.length - 1) || t[i - 1] === 'นะ') ? 'คะ' : 'ค่ะ';
    else if (t[i] === 'ผม') t[i] = 'ฉัน';
  }
  return t.join(' ');
}
const DIG = ['ศูนย์', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า'], UNIT = ['', 'สิบ', 'ร้อย', 'พัน', 'หมื่น', 'แสน'];
function num(n) {
  if (n === 0) return DIG[0];
  if (n >= 1e6) { const r = n % 1e6; return num(Math.floor(n / 1e6)) + 'ล้าน' + (r ? num(r) : ''); }
  let out = ''; const ds = String(n).split('').map(Number), len = ds.length;
  ds.forEach((d, i) => { const pos = len - 1 - i; if (!d) return;
    if (pos === 0) out += (d === 1 && len > 1) ? 'เอ็ด' : DIG[d];
    else if (pos === 1) { if (d === 2) out += 'ยี่'; else if (d > 2) out += DIG[d]; out += 'สิบ'; }
    else out += DIG[d] + UNIT[pos]; });
  return out;
}
const packs = {}, seen = new Set();
const add = (pack, text) => { text = join(text); if (!text || seen.has(text)) return; seen.add(text); (packs[pack] = packs[pack] || []).push(text); };
/* whole phrases first, so a phrase never lands in a pack as a mere word of another topic */
TOPICS.forEach(t => {
  t.lessons.forEach(l => l.items.forEach(a => { add(t.id, a[0]); add(t.id, fem(a[0], a[2])); }));
  t.talk.lines.forEach(ln => { add(t.id, ln.th); if (ln.who === 'you') add(t.id, fem(ln.th, ln.en)); });
});
TOPICS.forEach(t => {
  const words = th => th.split(' ').forEach(w => add(t.id, w));
  t.lessons.forEach(l => l.items.forEach(a => { words(a[0]); words(fem(a[0], a[2])); }));
  t.talk.lines.forEach(ln => { words(ln.th); words(fem(ln.th, ln.en)); });
});
['สวัสดีครับ ผมชื่อเควิน ผมอยู่ที่เชียงใหม่', 'สวัสดีครับ ผมชื่อเควิน', 'สบายดีไหมครับ', 'สวัสดีค่ะ ฉันชื่อเควิน'].forEach(x => add('hello', x));
const sess = fs.readFileSync(path.join(__dirname, '..', 'src', 'session.js'), 'utf8');
const prices = JSON.parse(sess.match(/const PRICES = (\[[^\]]*\])/)[1]);
for (let n = 0; n <= 99; n++) add('num', num(n));
for (let d = 1; d <= 9; d++) { add('num', num(d * 100)); add('num', num(d * 1000)); add('num', num(d * 10000)); }
prices.forEach(p => add('num', num(p)));
['เอ็ด', 'สิบ', 'ร้อย', 'พัน', 'หมื่น', 'แสน', 'ล้าน', 'ยี่'].forEach(x => add('num', x));
process.stdout.write(JSON.stringify(packs));

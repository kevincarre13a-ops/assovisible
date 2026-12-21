import fs from 'node:fs';
import { sanitizeFragment } from './lib/sanitize.mjs';
const root = new URL('../../eost-site/', import.meta.url).pathname;
const files = fs.readdirSync(root).filter((f) => f.endsWith('.html')).concat(fs.readdirSync(root + 'br').filter((f) => f.endsWith('.html')).map((f) => 'br/' + f));
const norm = (s) => s.split(';').map((x) => x.trim().replace(/\s*:\s*/, ':')).filter(Boolean).sort().join(';');
const styles = (h) => [...h.matchAll(/style="([^"]*)"/g)].map((m) => norm(m[1]));
let bad = 0;
for (const f of files) {
  const h = fs.readFileSync(root + f, 'utf8');
  for (const part of [/<main id="main">([\s\S]*)<\/main>/, /<footer>([\s\S]*?)<\/footer>/]) {
    const m = h.match(part); if (!m) continue;
    const a = styles(m[1]), b = styles(sanitizeFragment(m[1]));
    a.forEach((st, i) => { if (st !== b[i]) { bad++; if (bad < 15) console.log(f, '|', st, '=>', b[i]); } });
    if (a.length !== b.length) { console.log(f, 'nombre de styles différent', a.length, b.length); bad++; }
  }
}
console.log('styles perdus par le filtre :', bad); if (bad) process.exit(1);

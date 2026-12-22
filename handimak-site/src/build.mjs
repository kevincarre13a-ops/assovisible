// Prépare les gabarits (textes modifiables repérés par une clé) puis assemble les fonctions Netlify.
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto'; import { fileURLToPath } from 'node:url';
import { parse } from 'node-html-parser'; import { build } from 'esbuild';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '..'), pub = path.join(root, 'public');
const sha = (s) => createHash('sha1').update(s).digest('hex').slice(0, 8);
fs.mkdirSync(path.join(pub, 'admin'), { recursive: true });
for (const f of ['index.html', 'admin.css', 'admin.js']) fs.copyFileSync(path.join(here, 'admin', f), path.join(pub, 'admin', f));
const ver = sha(['assets/style.css', 'assets/app.js', 'admin/admin.css', 'admin/admin.js'].map((f) => fs.readFileSync(path.join(pub, f), 'utf8')).join(''));
const ai = path.join(pub, 'admin', 'index.html'); fs.writeFileSync(ai, fs.readFileSync(ai, 'utf8').replaceAll('%V%', ver));

const TEXT = new Set(['H1', 'H2', 'H3', 'P', 'LI', 'FIGCAPTION']), INLINE = new Set(['B', 'STRONG', 'I', 'EM', 'BR', 'A', 'CODE']);
const out = {}; let total = 0;
for (const f of fs.readdirSync(path.join(here, '.pages')).filter((x) => x.endsWith('.html'))) {
  const key = f.replace('.html', '');
  const html = fs.readFileSync(path.join(here, '.pages', f), 'utf8').replace('/assets/style.css"', `/assets/style.css?v=${ver}"`).replace('/assets/app.js"', `/assets/app.js?v=${ver}"`);
  const doc = parse(html, { comment: true }), cuts = [], seen = {};
  for (const el of doc.querySelector('main').querySelectorAll('*')) {
    if (!TEXT.has(el.tagName) || el.closest('form') || (el.getAttribute('class') || '').match(/crumb|cta/)) continue;
    const inner = el.innerHTML;
    if (!el.text.trim() || inner.includes('<!--S:') || /class="btn/.test(inner) || el.querySelectorAll('*').some((c) => !INLINE.has(c.tagName))) continue;
    const start = html.indexOf('>', el.range[0]) + 1, end = html.lastIndexOf('</', el.range[1] - 1);
    if (html.slice(start, end) !== inner) throw new Error(`${f} : ${inner.slice(0, 60)}`);
    let k = sha(key + inner); seen[k] = (seen[k] || 0) + 1; if (seen[k] > 1) k += '-' + seen[k];
    cuts.push([start - 1, start - 1, { a: k }], [start, end, { k, h: inner }]); total++;
  }
  for (const m of html.matchAll(/<!--S:([a-z0-9-]+)-->/g)) cuts.push([m.index, m.index + m[0].length, { s: m[1] }]);
  cuts.sort((x, y) => x[0] - y[0]);
  const t = []; let pos = 0;
  for (const [a, b, o] of cuts) { if (a < pos) throw new Error('chevauchement ' + f); if (a > pos) t.push(html.slice(pos, a)); t.push(o); pos = b; }
  t.push(html.slice(pos)); out[key] = t;
}
fs.writeFileSync(path.join(here, '.pages', 'templates.json'), JSON.stringify(out));

const keys = Object.keys(out), paths = ['/', ...keys.flatMap((k) => (k === 'index' ? ['/index.html', '/index'] : ['/' + k, `/${k}.html`]))];
const entry = { page: paths, admin: ['/api/admin'], media: ['/media/*'], envoyer: ['/envoyer'] };
for (const [n, p] of Object.entries(entry)) {
  await build({ entryPoints: [path.join(here, 'fn', n + '.mjs')], outfile: path.join(root, 'netlify', 'lib', n + '.mjs'), bundle: true, platform: 'node', format: 'esm', target: 'node20', logLevel: 'error', minify: false, banner: { js: "import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);" } });
  fs.writeFileSync(path.join(root, 'netlify', 'functions', n + '.mjs'), `// Généré par src/build.mjs\nimport handler from '../lib/${n}.mjs';\nexport default handler;\nexport const config = { path: ${JSON.stringify(p)} };\n`);
}
const site = 'https://lesamisdhandimak.fr';
fs.writeFileSync(path.join(pub, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${keys.filter((k) => k !== 'merci').map((k) => `<url><loc>${site}/${k === 'index' ? '' : k + '.html'}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(pub, 'robots.txt'), `User-agent: *\nDisallow: /admin/\nDisallow: /api/\nSitemap: ${site}/sitemap.xml\n`);
console.log(`${keys.length} pages, ${total} textes modifiables, version ${ver}`);

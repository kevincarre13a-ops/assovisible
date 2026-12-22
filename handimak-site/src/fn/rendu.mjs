// Transforme le contenu en HTML pour chaque zone du site.
import { todayParis } from './base.mjs';
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const paras = (t) => String(t || '').split(/\n{2,}/).filter((x) => x.trim()).map((x) => `<p>${esc(x.trim()).replace(/\n/g, '<br>')}</p>`).join('');
const COL = ['c1', 'c2', 'c3', 'c4', 'c5'];
const icon = (n, i) => `<div class="ico ${COL[i % 5]}"><svg aria-hidden="true"><use href="#i-${esc(n)}"/></svg></div>`;
const D = (iso, o) => new Date(iso + 'T12:00:00Z').toLocaleDateString('fr-FR', { timeZone: 'UTC', ...o });
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const longDate = (iso) => cap(D(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })).replace(/ 1 /, ' 1er ');
const heure = (h) => (h ? ` à ${+h.slice(0, 2)} h${h.slice(3) === '00' ? '' : ' ' + h.slice(3)}` : '');
const ext = (u) => (/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : '');
const tel = (t) => { const d = String(t).replace(/\D/g, ''); return /^0\d{9}$/.test(d) ? '+33' + d.slice(1) : (String(t).trim().startsWith('+') ? '+' : '') + d; };
const mail = (e) => `<a href="mailto:${esc(e)}">${esc(e)}</a>`;
const photo = (src, alt, cls = 'cardimg') => (src ? `<a class="${cls}" href="${esc(src)}" data-zoom><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></a>` : '');

export const isPast = (e, now = new Date()) => e.passe || (!!e.date && e.date < todayParis(now));
export function split(evs, now = new Date()) {
  const next = evs.filter((e) => !isPast(e, now)).sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999'));
  const past = evs.filter((e) => isPast(e, now));
  const dated = past.filter((e) => e.date).sort((a, b) => b.date.localeCompare(a.date));
  return { next, past: [...dated, ...past.filter((e) => !e.date)] };
}
const quand = (e) => (e.date ? longDate(e.date) + heure(e.heure) : e.quand);

function evCard(e, i, past) {
  const when = past && e.date ? cap(D(e.date, { month: 'long', year: 'numeric' })) : quand(e);
  return `<article class="card reveal">${e.image ? photo(e.image, e.titre) : icon(e.picto, i)}${when ? `<span class="tag">${esc(when)}</span>` : ''}<h3>${esc(e.titre)}</h3>${!past && e.lieu ? `<p class="meta">📍 ${esc(e.lieu)}</p>` : ''}${paras(e.texte)}${!past && e.lien ? `<p><a class="btn sm" href="${esc(e.lien)}" target="_blank" rel="noopener">S'inscrire</a></p>` : ''}</article>`;
}
const newsCard = (n) => `<article class="card reveal">${photo(n.image, n.titre)}<span class="tag">${esc(longDate(n.date).replace(/^\S+ /, ''))}</span><h3>${esc(n.titre)}</h3>${paras(n.texte)}${n.lien ? `<p><a href="${esc(n.lien)}"${ext(n.lien)}>En savoir plus</a></p>` : ''}</article>`;
const partCard = (p, i) => `<article class="card reveal">${p.image ? `<img class="plogo" src="${esc(p.image)}" alt="Logo ${esc(p.nom)}" loading="lazy">` : icon(/parrain/i.test(p.type) ? 'note' : /commer/i.test(p.type) ? 'ble' : 'coeur', i)}${p.type ? `<span class="tag">${esc(p.type)}</span>` : ''}<h3>${esc(p.nom)}</h3>${paras(p.texte)}${p.lien ? `<p><a href="${esc(p.lien)}" target="_blank" rel="noopener">Voir le site</a></p>` : ''}</article>`;
const newsSorted = (c) => [...c.actualites].sort((a, b) => b.date.localeCompare(a.date));

function collecte(c) {
  const m = +c.infos.collecteMontant, o = +c.infos.collecteObjectif;
  if (!o) return '';
  const pct = Math.min(100, Math.round((m / o) * 100));
  return `<div class="collecte"><h3>Collecte en cours</h3><div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Avancement de la collecte"><i style="width:${pct}%"></i></div><p><strong>${m.toLocaleString('fr-FR')} €</strong> réunis sur ${o.toLocaleString('fr-FR')} € (${pct} %)</p></div>`;
}

function prochain(c, now) {
  const { next } = split(c.evenements, now);
  if (!next.length) return '';
  const e = next[0], a = c.affiche, col = collecte(c);
  // Heure de Paris convertie en instant exact pour le compte à rebours.
  let count = '';
  if (e.date) {
    const guess = new Date(`${e.date}T${e.heure || '00:00'}:00Z`);
    const shown = new Date(guess.toLocaleString('en-US', { timeZone: 'Europe/Paris' }) + ' UTC');
    const at = new Date(guess.getTime() - (shown.getTime() - guess.getTime()));
    if (at > now) count = `<div class="countdown" data-to="${at.toISOString()}" role="timer" aria-label="Compte à rebours avant l'événement">${['jours', 'heures', 'minutes', 'secondes'].map((x) => `<div><b>--</b><span>${x}</span></div>`).join('')}</div>`;
  }
  const side = col ? `<div class="card reveal" style="background:var(--cream)">${icon('coeur', 2)}${col}<p><a class="btn sm" href="/faire-un-don.html">♥ Participer à la collecte</a></p></div>`
    : e.image ? `<div class="reveal">${photo(e.image, e.titre, 'poster')}</div>`
      : `<div class="card reveal" style="background:var(--cream)">${icon('coeur', 2)}<h3>Soutenez nos actions</h3><p>Un don, une adhésion à 10 € ou quelques heures de votre temps : chaque geste compte.</p><p><a class="btn sm" href="/faire-un-don.html">♥ Je soutiens l'association</a></p></div>`;
  return `<section><div class="wrap next"><div class="reveal"><p class="eyebrow">Prochain rendez-vous</p><h2>${esc(e.titre)}</h2><p class="meta">${[quand(e), e.lieu].filter(Boolean).map(esc).join(' · ')}</p>${count}${paras(e.texte)}<p class="cta">${e.lien ? `<a class="btn sm" href="${esc(e.lien)}" target="_blank" rel="noopener">S'inscrire</a>` : ''}<a class="btn alt sm" href="/evenements.html">Tous les événements</a></p></div>${side}</div></section>`;
}

function affiche(c) {
  const a = c.affiche;
  if (!a.visible) return '';
  return `<section class="tint"><div class="wrap ${a.image ? 'split' : ''}" style="align-items:center">${a.image ? `<figure class="reveal" style="margin:0">${photo(a.image, a.alt || a.titre, 'poster')}<figcaption class="meta">Cliquez sur l'affiche pour l'agrandir</figcaption></figure>` : ''}<div class="reveal">${a.surtitre ? `<p class="eyebrow">${esc(a.surtitre)}</p>` : ''}<h2>${esc(a.titre)}</h2>${paras(a.texte)}${a.phrase ? `<p class="quote" style="font-size:1.4rem">${esc(a.phrase)}</p>` : ''}<p class="cta"><a class="btn" href="/faire-un-don.html">♥ Soutenir l'association</a></p></div></div></section>`;
}
function galerie(c) {
  const g = c.galerie.filter((x) => x.photos.length);
  if (!g.length) return '<p class="lead">Les photos arrivent bientôt.</p>';
  return g.map((x) => `<section class="album"><h2>${esc(x.titre)}</h2>${paras(x.texte)}<div class="photos">${x.photos.map((p) => photo(p.src, p.alt || x.titre, 'shot')).join('')}</div></section>`).join('');
}
const contacts = (c, sep) => c.infos.contacts.map((k) => `${esc(k.nom)}${k.role ? ', ' + esc(k.role.toLowerCase()) : ''}${k.tel ? ` : <a href="tel:${esc(tel(k.tel))}">${esc(k.tel)}</a>` : ''}`).join(sep);
const annees = (now) => { const [y, m, d] = todayParis(now).split('-').map(Number); return y - 2023 - (m === 1 && d < 5 ? 1 : 0); };
const helloasso = (u, t) => (u ? `<p><a class="btn coral" href="${esc(u)}" target="_blank" rel="noopener">${t}</a></p>` : '');

/** Zones du site ; la valeur « de » indique à l'éditeur dans quelle rubrique elles se modifient. */
export const SLOTS = {
  prochain: ['evenements', prochain],
  'ev-accueil': ['evenements', (c, n) => split(c.evenements, n).next.slice(1, 4).map((e, i) => evCard(e, i)).join('') || '<p>Suivez nos actualités : de nouveaux projets arrivent bientôt.</p>'],
  'ev-avenir': ['evenements', (c, n) => split(c.evenements, n).next.map((e, i) => evCard(e, i)).join('') || '<p>De nouveaux événements arrivent bientôt.</p>'],
  'ev-passes': ['evenements', (c, n) => split(c.evenements, n).past.map((e, i) => evCard(e, i, true)).join('')],
  'actus-3': ['actualites', (c) => newsSorted(c).slice(0, 3).map(newsCard).join('')],
  actus: ['actualites', (c) => newsSorted(c).map(newsCard).join('') || '<p>Les actualités arrivent bientôt.</p>'],
  affiche: ['affiche', affiche],
  galerie: ['galerie', galerie],
  'part-3': ['partenaires', (c) => c.partenaires.filter((p) => !/^AEPH/.test(p.nom)).slice(0, 3).map(partCard).join('')],
  part: ['partenaires', (c) => c.partenaires.filter((p) => !/^AEPH/.test(p.nom)).map(partCard).join('')],
  chiffres: ['chiffres', (c, n) => c.chiffres.map((k) => { const v = k.valeur === 'auto' ? String(annees(n)) : k.valeur; return `<div class="stat reveal"><b${/^\d+$/.test(v) ? ` data-n="${v}"` : ''}>${/^\d+$/.test(v) ? (+v).toLocaleString('fr-FR') : esc(v)}</b><strong>${esc(k.libelle)}</strong><small>${esc(k.note)}</small></div>`; }).join('')],
  collecte: ['infos', collecte],
  annee: ['', (c, n) => todayParis(n).slice(0, 4)],
  email: ['infos', (c) => mail(c.infos.email)],
  cheque: ['infos', (c) => (c.infos.cheque ? `<p><strong>Chèque à l'ordre de :</strong> ${esc(c.infos.cheque)}</p>` : '')],
  'btn-don': ['infos', (c) => helloasso(c.infos.lienDon, 'Donner en ligne sur HelloAsso')],
  'btn-adhesion': ['infos', (c) => helloasso(c.infos.lienAdhesion, 'Adhérer en ligne sur HelloAsso')],
  'facebook-pied': ['infos', (c) => (c.infos.facebook ? `<h2 style="margin-top:1rem">Suivez-nous</h2><ul><li><a href="${esc(c.infos.facebook)}" rel="noopener" target="_blank">Facebook (nouvel onglet)</a></li></ul>` : '')],
  'facebook-actus': ['infos', (c) => (c.infos.facebook ? `<a class="btn alt" href="${esc(c.infos.facebook)}" target="_blank" rel="noopener">Suivez-nous sur Facebook</a>` : '')],
  'coord-pied': ['infos', (c) => `<address style="font-style:normal"><strong>Local et rencontres :</strong><br>${esc(c.infos.local)}<br><strong>Adresse postale :</strong><br>${esc(c.infos.postale)}<br>${mail(c.infos.email)}<br>${contacts(c, '<br>')}</address>`],
  'coord-contact': ['infos', (c) => `<ul class="list"><li><strong>Local et rencontres :</strong> ${esc(c.infos.local)} (ateliers et accueil des familles)</li><li><strong>Adresse postale :</strong> ${esc(c.infos.postale)} (pas de boîte aux lettres au local)</li><li><strong>E-mail :</strong> ${mail(c.infos.email)}</li>${c.infos.contacts.map((k) => `<li><strong>${esc(k.nom)}${k.role ? ', ' + esc(k.role.toLowerCase()) : ''} :</strong> <a href="tel:${esc(tel(k.tel))}">${esc(k.tel)}</a></li>`).join('')}${c.infos.facebook ? `<li><strong>Facebook :</strong> <a href="${esc(c.infos.facebook)}" target="_blank" rel="noopener">Notre page (nouvel onglet)</a></li>` : ''}</ul>`],
  'coord-mentions': ['infos', (c) => `<li><strong>Siège et adresse postale :</strong> ${esc(c.infos.postale)}</li><li><strong>Local :</strong> ${esc(c.infos.local)}</li><li><strong>Contact :</strong> ${mail(c.infos.email)}</li>`],
};

/** Assemble une page. tpl : liste de morceaux (texte, {s: zone}, {a: clé d'attribut}, {k: clé, h: texte d'origine}). */
export function renderPage(tpl, contenu, textes, { edit = false, now = new Date() } = {}) {
  let out = '';
  for (const t of tpl) {
    if (typeof t === 'string') out += t;
    else if (t.a) out += edit ? ` data-k="${t.a}"` : '';
    else if (t.k) out += Object.prototype.hasOwnProperty.call(textes, t.k) ? textes[t.k] : t.h;
    else { const [de, f] = SLOTS[t.s]; const h = f(contenu, now); out += edit && de ? `<div data-de="${de}" style="display:contents">${h}</div>` : h; }
  }
  // Espaces insécables : pas de « » », « ! » ou « € » seul en début de ligne.
  if (!edit) out = out.replace(/>[^<]+</g, (m) => m.replace(/ (?=[»:;!?€])/g, '\u00a0').replace(/« /g, '«\u00a0'));
  return out.replaceAll('%%DON%%', esc(contenu.documents.don)).replaceAll('%%ADH%%', esc(contenu.documents.adhesion));
}

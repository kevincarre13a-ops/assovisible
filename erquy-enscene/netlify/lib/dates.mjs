const JOURS = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const COURTS = ["janv.", "fév.", "mars", "avril", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const lire = (iso) => { const [a, m, j] = iso.split("-").map(Number); return { a, m: m - 1, j, sem: new Date(Date.UTC(a, m - 1, j)).getUTCDay() }; };
const nj = (j) => (j === 1 ? "1er" : j);

export const aujourdhui = (d = new Date()) => new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
export const longue = (iso) => { const d = lire(iso); return `${JOURS[d.sem]} ${nj(d.j)} ${MOIS[d.m]} ${d.a}`; };
export function courte(iso, fin) {
  const d = lire(iso);
  if (!fin) return `${nj(d.j)} ${COURTS[d.m]}`;
  const f = lire(fin);
  return d.m === f.m && d.a === f.a ? `${nj(d.j)}-${f.j} ${COURTS[d.m]}` : `${nj(d.j)} ${COURTS[d.m]} - ${nj(f.j)} ${COURTS[f.m]}`;
}
export const periode = (s) => longue(s.date) + (s.dateFin ? ` au ${longue(s.dateFin).toLowerCase()}` : "");

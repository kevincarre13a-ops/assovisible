// Outils communs : variables d'environnement, stockage, réponses JSON.
import { getStore } from '@netlify/blobs';

export const env = (k, d = '') => (typeof process !== 'undefined' && process.env && process.env[k]) || d;
/** En test local, le stockage est remplacé par une mémoire en RAM. */
export function openStore(name) {
  const f = globalThis.__STORE_FACTORY__;
  return f ? f(name) : getStore({ name, consistency: 'strong' });
}
export const contentStore = () => openStore('handimak-contenu');
export const mediaStore = () => openStore('handimak-fichiers');
export const messagesStore = () => openStore('handimak-messages');
export const authStore = () => openStore('handimak-acces');

export const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers },
});
export const todayParis = (d = new Date()) => new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);

import './styles.css';
import { icon } from './ui';
import { todayView } from './views/today';
import { dayView } from './views/day';
import { museumsView, museumView, optionView } from './views/museums';
import { mapView } from './views/map';
import { infosView } from './views/infos';
import { printView } from './views/print';
import { OFFLINE_BUILD } from './assets';
import { tryAutoUnlock } from './crypto';

export interface ViewResult { html: string; title?: string; mount?: (root: HTMLElement) => void; bare?: boolean }
export type View = (params: string[], query: Record<string, string>) => ViewResult;

const ROUTES: Record<string, { view: View; nav: string }> = {
  heute: { view: todayView, nav: 'heute' },
  tag: { view: dayView, nav: 'tage' },
  tage: { view: dayView, nav: 'tage' },
  museen: { view: museumsView, nav: 'museen' },
  museum: { view: museumView, nav: 'museen' },
  option: { view: optionView, nav: 'museen' },
  karte: { view: mapView, nav: 'karte' },
  infos: { view: infosView, nav: 'infos' },
  druck: { view: printView, nav: '' }
};

const NAV: [string, string, string, string][] = [
  ['heute', '#/heute', 'sun', 'Heute'],
  ['tage', '#/tage', 'calendar', 'Tage'],
  ['museen', '#/museen', 'museum', 'Museen'],
  ['karte', '#/karte', 'map', 'Karte'],
  ['infos', '#/infos', 'info', 'Infos']
];

function parseHash(): { name: string; params: string[]; query: Record<string, string> } {
  const raw = (location.hash || '#/heute').replace(/^#\/?/, '');
  const [path, qs = ''] = raw.split('?');
  const parts = path.split('/').filter(Boolean).map((p) => decodeURIComponent(p));
  const query: Record<string, string> = {};
  qs.split('&').filter(Boolean).forEach((kv) => {
    const [k, v = ''] = kv.split('=');
    query[decodeURIComponent(k)] = decodeURIComponent(v);
  });
  return { name: parts[0] || 'heute', params: parts.slice(1), query };
}

let lastSim = '';

// ---------- Hell/Dunkel: Auto (System) → Hell → Dunkel ----------
type Theme = 'auto' | 'light' | 'dark';
const THEME_LABEL: Record<Theme, [string, string]> = { auto: ['contrast', 'Auto'], light: ['sun', 'Hell'], dark: ['moon', 'Dunkel'] };

function getTheme(): Theme {
  try { const t = localStorage.getItem('theme'); if (t === 'light' || t === 'dark') return t; } catch (e) { /* kein Speicher */ }
  return 'auto';
}

function applyTheme(t: Theme) {
  if (t === 'auto') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme', t);
  try { if (t === 'auto') localStorage.removeItem('theme'); else localStorage.setItem('theme', t); } catch (e) { /* kein Speicher */ }
}

function themeButton(): string {
  const [ic, label] = THEME_LABEL[getTheme()];
  return `<button type="button" class="theme-btn" data-theme-toggle aria-label="Farbschema: ${label} (tippen zum Wechseln)">${icon(ic, 16)}<span>${label}</span></button>`;
}

document.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest('[data-theme-toggle]');
  if (!btn) return;
  const order: Theme[] = ['auto', 'light', 'dark'];
  const next = order[(order.indexOf(getTheme()) + 1) % order.length];
  applyTheme(next);
  window.dispatchEvent(new Event('themechange'));
  btn.outerHTML = themeButton();
});

function render() {
  const app = document.getElementById('app') as HTMLElement;
  const { name, params, query } = parseHash();
  if (query.sim) lastSim = query.sim;
  if (name === 'heute' && !query.sim && lastSim) query.sim = lastSim;
  const route = ROUTES[name] || ROUTES.heute;
  let result: ViewResult;
  try {
    result = route.view(params, query);
  } catch (e) {
    result = { html: `<main class="content"><h1>Fehler</h1><p>${String(e)}</p><p><a href="#/heute">Zur Startseite</a></p></main>` };
    console.error(e);
  }
  const nav = result.bare ? '' : `<nav class="bottom-nav" aria-label="Hauptnavigation">${NAV.map(([id, href, ic, label]) =>
    `<a href="${href}" class="${route.nav === id ? 'active' : ''}"${route.nav === id ? ' aria-current="page"' : ''}>${icon(ic, 24)}<span>${label}</span></a>`).join('')}</nav>`;
  const footer = `<footer class="site-footer no-print">${themeButton()}<a href="https://elmarhepp.de/impressum" target="_blank" rel="noopener">Impressum</a><a href="#/infos/datenschutz">Datenschutz</a></footer>`;
  app.className = result.bare ? 'bare' : 'with-nav';
  app.innerHTML = `<div class="view">${result.html}${footer}</div>${nav}`;
  document.title = (result.title ? result.title + ' · ' : '') + 'London 2027';
  window.scrollTo(0, 0);
  if (result.mount) result.mount(app);
}

window.addEventListener('hashchange', render);
window.addEventListener('online', () => { if (parseHash().name === 'karte') render(); });
render();
tryAutoUnlock();

// Service Worker nur in der Server-Version (HTTPS oder localhost)
if (!OFFLINE_BUILD && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost') && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    // Neue Version installiert → einmal neu laden, damit sie sofort sichtbar ist
    // (nicht beim allerersten Besuch, da gibt es noch keinen alten Service Worker)
    const hadController = !!navigator.serviceWorker.controller;
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || reloaded) return;
      reloaded = true;
      location.reload();
    });
    navigator.serviceWorker.register('./sw.js').catch(() => undefined);
  });
}

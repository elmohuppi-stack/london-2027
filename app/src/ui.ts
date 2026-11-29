// Gemeinsame UI-Bausteine (HTML-Strings)
import { esc, inline } from './util';
import { LINE_COLORS, RouteStep, imageUrl, images, places, placeById } from './data';

const ICONS: Record<string, string> = {
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  museum: '<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M2 10l10-6 10 6z"/>',
  map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  walk: '<circle cx="13" cy="4" r="2"/><path d="M9 20l2-6 3 3v4M7 11l3-3 3 1 2 3"/>',
  train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l-2-3M15 21l2-3M9 14h.01M15 14h.01"/>',
  bus: '<rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 10h16M8 21v-3M16 21v-3M8 14h.01M16 14h.01"/>',
  boat: '<path d="M3 17l2 3h14l2-3H3zM6 17V9h12v8M12 9V4"/>',
  food: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 2-3 5s1 4 3 4v9"/>',
  bed: '<path d="M3 18V8M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
  warn: '<path d="M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
  chevron: '<path d="M9 6l6 6-6 6"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  print: '<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2M7 14h10v7H7z"/>',
  pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  ticket: '<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M13 6v12"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 11a3 3 0 1 0 0-6M21 20c0-2.6-1.6-4.8-4-5.6"/>'
};

export function icon(name: string, size = 20, cls = ''): string {
  return `<svg class="ico ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

export function lineChip(line?: string): string {
  if (!line) return '';
  const key = Object.keys(LINE_COLORS).filter((k) => line.indexOf(k) === 0)[0];
  const [bg, fg] = key ? LINE_COLORS[key] : ['#5A6470', '#FFFFFF'];
  return `<span class="chip-line" style="background:${bg};color:${fg}">${esc(line)}</span>`;
}

const MODE_ICON: Record<string, string> = { walk: 'walk', tube: 'train', rail: 'train', bus: 'bus', boat: 'boat' };

export function routeSteps(steps?: RouteStep[]): string {
  if (!steps || !steps.length) return '';
  return '<ol class="route">' + steps.map((s) => {
    const head = s.mode === 'walk'
      ? `${s.mins ? s.mins + ' Min. zu Fuß' : 'Zu Fuß'} ${s.to ? 'zu <b>' + esc(s.to) + '</b>' : ''}`
      : `${lineChip(s.mode === 'bus' ? 'Bus ' + (s.line || '') : s.line)}${s.altLine ? ' ' + lineChip(s.altLine) : ''} <span>${s.from ? esc(s.from) + ' → ' : ''}<b>${esc(s.to || '')}</b>${s.mins ? ' · ' + s.mins + ' Min.' : ''}</span>`;
    const dir = s.dir ? `<div class="route-dir">${esc(s.dir)}</div>` : '';
    const txt = s.text ? `<div class="route-note">${inline(s.text)}</div>` : '';
    return `<li class="route-step mode-${s.mode}">${icon(MODE_ICON[s.mode] || 'walk', 18)}<div><div class="route-head">${head}</div>${dir}${txt}</div></li>`;
  }).join('') + '</ol>';
}

/** Google-Maps- und Citymapper-Links für einen Ort */
export function navButtons(placeId?: string, lat?: number, lng?: number, name?: string): string {
  const p = placeId ? placeById(placeId) : undefined;
  const la = p ? p.lat : lat;
  const ln = p ? p.lng : lng;
  const nm = p ? p.name : name || '';
  if (la == null || ln == null) return '';
  const g = `https://www.google.com/maps/dir/?api=1&destination=${la},${ln}&travelmode=transit`;
  const c = `https://citymapper.com/directions?endcoord=${la},${ln}&endname=${encodeURIComponent(nm)}`;
  return `<div class="btn-row"><a class="btn" href="${g}" target="_blank" rel="noopener">${icon('map', 18)} Google Maps</a><a class="btn btn-soft" href="${c}" target="_blank" rel="noopener">Citymapper</a></div>`;
}

export function img(key?: string, cls = 'hero-img', withCredit = true): string {
  const url = imageUrl(key);
  if (!url || !key) return '';
  const im = images[key];
  const credit = withCredit && im.author ? `<span class="img-credit">${esc(im.author)}${im.license ? ' · ' + esc(im.license) : ''}</span>` : '';
  return `<figure class="${cls}"><img src="${url}" alt="${esc(im.alt || '')}" loading="lazy">${credit}</figure>`;
}

export function pageHeader(title: string, opts: { back?: string; kicker?: string; sub?: string; extra?: string } = {}): string {
  return `<header class="page-head">
    <div class="page-head-row">
      ${opts.back ? `<a class="icon-btn" href="${opts.back}" aria-label="Zurück">${icon('back', 24)}</a>` : ''}
      <div class="page-head-titles">
        ${opts.kicker ? `<div class="kicker-light">${esc(opts.kicker)}</div>` : ''}
        <h1>${esc(title)}</h1>
        ${opts.sub ? `<div class="sub-light">${esc(opts.sub)}</div>` : ''}
      </div>
    </div>
    ${opts.extra || ''}
  </header>`;
}

export function hasPlaces(): boolean {
  return places.length > 0;
}

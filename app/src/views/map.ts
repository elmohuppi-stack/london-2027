import { esc } from '../util';
import { days, dayByDate, places, restaurants, options, DAY_COLORS, museumById } from '../data';
import { icon, pageHeader } from '../ui';
import { schematicMap, interactiveMap, MapPoint } from '../map';
import { dayPoints } from './day';
import type { View } from '../main';

function allPoints(filter: string): MapPoint[] {
  if (filter === 'essen') {
    return restaurants.filter((r) => r.lat && r.lng).map((r) => {
      const d = r.day ? dayByDate(r.day) : undefined;
      return { lat: r.lat as number, lng: r.lng as number, label: r.name, color: d ? DAY_COLORS[(d.n - 1) % 6] : '#5A6470', badge: d ? d.short : '' };
    });
  }
  if (filter === 'optionen') {
    return options.filter((o) => o.lat && o.lng).map((o) => ({ lat: o.lat as number, lng: o.lng as number, label: o.name, color: '#5A6470', badge: '+', href: `#/option/${o.id}` }));
  }
  if (filter && filter !== 'alle') {
    const d = dayByDate(filter);
    return d ? dayPoints(d) : [];
  }
  const pts: MapPoint[] = [];
  const seen: Record<string, boolean> = {};
  days.forEach((d) => {
    d.items.forEach((it) => {
      if (!it.place || seen[it.place] || it.place === 'gatwick') return;
      const p = places.filter((x) => x.id === it.place)[0];
      if (!p) return;
      seen[it.place] = true;
      const hotel = p.id === 'hotel';
      pts.push({ lat: p.lat, lng: p.lng, label: hotel ? 'Hotel' : p.name, color: hotel ? '#15202B' : DAY_COLORS[(d.n - 1) % 6], badge: hotel ? 'H' : d.short, href: it.museum && museumById(it.museum) ? `#/museum/${it.museum}` : undefined });
    });
  });
  return pts;
}

export const mapView: View = (params) => {
  const filter = params[0] || 'alle';
  const pts = allPoints(filter);
  const raf = pts.filter((p) => p.lat > 51.58);
  const central = pts.filter((p) => p.lat <= 51.58);
  const chips = [['alle', 'Alle']].concat(days.map((d) => [d.date, d.short])).concat([['essen', 'Essen'], ['optionen', 'Optionen']]);
  const html = `
    ${pageHeader('Karte', { extra: `<nav class="tabs" aria-label="Filter">${chips.map(([id, l]) => `<a class="tab${id === filter ? ' active' : ''}" href="#/karte/${id}">${esc(l)}</a>`).join('')}</nav>` })}
    <main class="content">
      <div id="live-map" class="live-map" hidden></div>
      <div id="static-map" class="static-map">
        ${schematicMap(central.length ? central : pts, { width: 380, height: 440 })}
        ${raf.length ? `<p class="small muted">${icon('pin', 14)} Außerhalb der Karte: ${raf.map((p) => esc(p.label)).join(', ')} (Hendon, ca. 12 km nördlich)</p>` : ''}
      </div>
      <p class="small muted" id="map-note">${navigator.onLine ? 'Interaktive Karte wird geladen …' : 'Offline: vereinfachte Karte. Mit Internet erscheint die interaktive Karte.'}</p>
      <ul class="place-list">${pts.map((p) => `
        <li><span class="dotc" style="background:${p.color}">${esc(p.badge || '')}</span>
          <span class="pl-name">${p.href ? `<a href="${p.href}">${esc(p.label)}</a>` : esc(p.label)}</span>
          <a class="pl-route" href="https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}&travelmode=transit" target="_blank" rel="noopener" aria-label="Route zu ${esc(p.label)}">${icon('map', 18)}</a></li>`).join('')}
      </ul>
    </main>`;
  return {
    html, title: 'Karte',
    mount: (root) => {
      const live = root.querySelector('#live-map') as HTMLElement;
      const note = root.querySelector('#map-note') as HTMLElement;
      if (!navigator.onLine || !pts.length) return;
      live.hidden = false;
      interactiveMap(live, pts).then((ok) => {
        if (ok) {
          (root.querySelector('#static-map') as HTMLElement).hidden = true;
          note.textContent = 'Tippe auf einen Punkt für Details und Route. Blauer Punkt = dein Standort (falls erlaubt).';
        } else {
          live.hidden = true;
          note.textContent = 'Interaktive Karte nicht verfügbar – vereinfachte Karte.';
        }
      });
    }
  };
};

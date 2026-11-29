// Karten: schematische Offline-SVG-Karte + interaktive Leaflet-Karte (nur online)
import { esc } from './util';

export interface MapPoint { lat: number; lng: number; label: string; color: string; badge?: string; href?: string }

// Grober Verlauf der Themse durch das Zentrum (lng, lat) – nur zur Orientierung
const THAMES: [number, number][] = [
  [-0.2300, 51.4880], [-0.2050, 51.4850], [-0.1850, 51.4790], [-0.1690, 51.4810], [-0.1530, 51.4845], [-0.1390, 51.4865],
  [-0.1290, 51.4890], [-0.1238, 51.4950], [-0.1222, 51.5010], [-0.1195, 51.5072], [-0.1120, 51.5096], [-0.1030, 51.5096],
  [-0.0950, 51.5086], [-0.0860, 51.5076], [-0.0760, 51.5054], [-0.0690, 51.5038], [-0.0560, 51.5043], [-0.0440, 51.5018],
  [-0.0350, 51.4950], [-0.0250, 51.4880], [-0.0100, 51.4860], [0.0000, 51.4950], [0.0100, 51.5050]
];
const PARKS: { name: string; box: [number, number, number, number] }[] = [
  { name: 'Hyde Park', box: [-0.1880, 51.5025, -0.1530, 51.5115] },
  { name: 'Regent’s Park', box: [-0.1640, 51.5230, -0.1450, 51.5355] }
];

export function schematicMap(points: MapPoint[], opts: { width?: number; height?: number; pad?: number; minSpan?: number } = {}): string {
  const W = opts.width || 360;
  const H = opts.height || 240;
  const pad = opts.pad == null ? 28 : opts.pad;
  if (!points.length) return '';
  let minLat = Math.min(...points.map((p) => p.lat));
  let maxLat = Math.max(...points.map((p) => p.lat));
  let minLng = Math.min(...points.map((p) => p.lng));
  let maxLng = Math.max(...points.map((p) => p.lng));
  const minSpan = opts.minSpan || 0.012;
  const k = Math.cos((51.5 * Math.PI) / 180);
  // Mindestgröße + Seitenverhältnis
  let spanX = Math.max((maxLng - minLng) * k, minSpan);
  let spanY = Math.max(maxLat - minLat, minSpan * 0.6);
  const aspect = (W - 2 * pad) / (H - 2 * pad);
  if (spanX / spanY > aspect) spanY = spanX / aspect; else spanX = spanY * aspect;
  const cx = (minLng + maxLng) / 2;
  const cy = (minLat + maxLat) / 2;
  minLng = cx - spanX / k / 2; maxLng = cx + spanX / k / 2;
  minLat = cy - spanY / 2; maxLat = cy + spanY / 2;
  const x = (lng: number) => pad + ((lng - minLng) / (maxLng - minLng)) * (W - 2 * pad);
  const y = (lat: number) => pad + ((maxLat - lat) / (maxLat - minLat)) * (H - 2 * pad);

  const river = THAMES.map(([lng, lat], i) => `${i ? 'L' : 'M'}${x(lng).toFixed(1)} ${y(lat).toFixed(1)}`).join(' ');
  const parks = PARKS.map((p) => {
    const [a, b, c, d] = p.box;
    const px = x(a), py = y(d), pw = x(c) - x(a), ph = y(b) - y(d);
    if (px > W || py > H || px + pw < 0 || py + ph < 0) return '';
    return `<rect x="${px.toFixed(1)}" y="${py.toFixed(1)}" width="${pw.toFixed(1)}" height="${ph.toFixed(1)}" rx="8" class="m-park"/>` +
      (pw > 50 ? `<text x="${(px + pw / 2).toFixed(1)}" y="${(py + ph / 2 + 4).toFixed(1)}" text-anchor="middle" class="m-park-label">${esc(p.name)}</text>` : '');
  }).join('');

  const pins = points.map((p) => {
    const px = x(p.lng), py = y(p.lat);
    const out = px < 0 || px > W || py < 0 || py > H;
    if (out) return '';
    const r = p.badge && p.badge.length > 1 ? 12 : 10;
    const anchor = px > W - 70 ? 'end' : px < 70 ? 'start' : 'middle';
    const pin = `<g class="m-pin"><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r}" fill="${p.color}" stroke="#fff" stroke-width="2"/>` +
      (p.badge ? `<text x="${px.toFixed(1)}" y="${(py + 4).toFixed(1)}" text-anchor="middle" class="m-badge">${esc(p.badge)}</text>` : '') +
      `<text x="${px.toFixed(1)}" y="${(py + r + 13).toFixed(1)}" text-anchor="${anchor}" class="m-label">${esc(p.label)}</text></g>`;
    return p.href ? `<a href="${p.href}">${pin}</a>` : pin;
  }).join('');

  return `<svg class="schematic" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Schematische Karte">
    <rect width="${W}" height="${H}" class="m-bg"/>${parks}
    <path d="${river}" class="m-river"/>
    ${pins}
  </svg>`;
}

// ---------- Leaflet (wird nur geladen, wenn online) ----------
let leafletMod: any = null;

export async function interactiveMap(el: HTMLElement, points: MapPoint[], onReady?: () => void): Promise<boolean> {
  if (!navigator.onLine) return false;
  try {
    if (!leafletMod) {
      leafletMod = await import('leaflet');
      await import('leaflet/dist/leaflet.css');
    }
    const L = leafletMod.default || leafletMod;
    el.innerHTML = '';
    const map = L.map(el, { zoomControl: true, attributionControl: true });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    const latlngs: [number, number][] = [];
    points.forEach((p) => {
      const html = `<span class="lf-pin" style="background:${p.color}">${esc(p.badge || '')}</span>`;
      const m = L.marker([p.lat, p.lng], { icon: L.divIcon({ className: 'lf-icon', html, iconSize: [28, 28], iconAnchor: [14, 14] }) }).addTo(map);
      m.bindPopup(`<b>${esc(p.label)}</b>${p.href ? `<br><a href="${p.href}">Details</a>` : ''}<br><a href="https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}&travelmode=transit" target="_blank" rel="noopener">Route</a>`);
      latlngs.push([p.lat, p.lng]);
    });
    if (latlngs.length) map.fitBounds(latlngs, { padding: [30, 30], maxZoom: 15 });
    else map.setView([51.507, -0.128], 12);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        L.circleMarker([pos.coords.latitude, pos.coords.longitude], { radius: 8, color: '#fff', weight: 3, fillColor: '#0098D4', fillOpacity: 1 })
          .addTo(map).bindPopup('Du bist hier');
      }, () => undefined, { timeout: 8000, maximumAge: 60000 });
    }
    setTimeout(() => map.invalidateSize(), 50);
    if (onReady) onReady();
    return true;
  } catch {
    return false;
  }
}

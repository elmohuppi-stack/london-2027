// Karten: vorgerenderte Offline-Kartenbilder (app/maps/, siehe scripts/maps/build-maps.mjs)
// + interaktive MapLibre-Karte (nur online, braucht WebGL2). Beide nur mit Nummern, ohne Beschriftung.
import { esc } from './util';
import { mapSrc, OFFLINE_BUILD } from './assets';
import { fitPoints, worldX, worldY, distKm, StaticView, STYLE_URL, ATTRIBUTION } from './mapfit';

export interface MapPoint { lat: number; lng: number; label: string; color: string; badge?: string; href?: string }

const manifestFile = import.meta.glob('../maps/manifest.json', { eager: true, import: 'default' }) as Record<string, Record<string, StaticView>>;
const MANIFEST: Record<string, StaticView> = manifestFile['../maps/manifest.json'] || {};

export function isDark(): boolean {
  const t = document.documentElement.getAttribute('data-theme');
  if (t) return t === 'dark';
  return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
}

function arrowSvg(deg: number): string {
  return `<svg class="edge-arrow" viewBox="0 0 12 12" width="12" height="12" style="transform:rotate(${deg.toFixed(0)}deg)" aria-hidden="true"><path d="M6 1l4 6H7v4H5V7H2z" fill="currentColor"/></svg>`;
}

/** Pfeil-Pille für einen Punkt außerhalb des Ausschnitts (Winkel 0° = nach oben). */
function edgePill(p: MapPoint, deg: number, km: number): string {
  const name = p.badge === 'H' ? 'Hotel' : p.label.length > 16 ? p.label.slice(0, 15) + '…' : p.label;
  return `${arrowSvg(deg)}<span class="edge-dot" style="background:${p.color}">${esc(p.badge || '')}</span><span class="edge-txt">${esc(name)} · ${km < 10 ? km.toFixed(1).replace('.', ',') : Math.round(km)} km</span>`;
}

/**
 * Offline-Karte aus vorgerendertem Bild. key = Datum oder "alle" / "essen" / "optionen".
 * route: Tagesziele (ohne Hotel) in Reihenfolge mit Linie verbinden.
 * interactive: Pins als Links (nicht in der Vorschau, die selbst ein Link ist).
 */
export function staticMap(key: string, points: MapPoint[], opts: { route?: boolean; interactive?: boolean } = {}): string {
  const v = MANIFEST[key];
  const light = mapSrc(`${key}-light.jpg`), dark = mapSrc(`${key}-dark.jpg`);
  if (!v || !light || !points.length) return '';
  const size = v.tile * Math.pow(2, v.z);
  const px = (p: MapPoint) => ({ x: worldX(p.lng, size) - v.left, y: worldY(p.lat, size) - v.top });
  const center = { x: v.w / 2, y: v.h / 2 };
  const mid = { lat: points[0].lat, lng: points[0].lng };
  // Kartenmitte in Grad (für Entfernungsangaben am Rand)
  const fit = fitPoints(points, !!opts.route);
  if (fit.length) { mid.lat = fit.reduce((a, p) => a + p.lat, 0) / fit.length; mid.lng = fit.reduce((a, p) => a + p.lng, 0) / fit.length; }

  const routePts = opts.route ? points.filter((p) => p.badge !== 'H').map(px) : [];
  const line = routePts.length > 1
    ? `<svg class="sm-route" viewBox="0 0 ${v.w} ${v.h}" preserveAspectRatio="none" aria-hidden="true"><polyline points="${routePts.map((q) => q.x.toFixed(0) + ',' + q.y.toFixed(0)).join(' ')}" style="stroke:${points.filter((p) => p.badge !== 'H')[0].color}"/></svg>`
    : '';

  const m = 14; // Rand in Bildpunkten für "innerhalb"
  const pins = points.map((p) => {
    const q = px(p);
    const inside = q.x >= m && q.x <= v.w - m && q.y >= m && q.y <= v.h - m;
    const tag = opts.interactive && p.href ? 'a' : 'span';
    const href = tag === 'a' ? ` href="${p.href}"` : '';
    if (inside) {
      return `<${tag} class="sm-pin" style="left:${(q.x / v.w * 100).toFixed(2)}%;top:${(q.y / v.h * 100).toFixed(2)}%;background:${p.color}" title="${esc(p.label)}"${href}>${esc(p.badge || '')}</${tag}>`;
    }
    const deg = Math.atan2(q.x - center.x, center.y - q.y) * 180 / Math.PI;
    const cx = Math.min(Math.max(q.x, 0), v.w), cy = Math.min(Math.max(q.y, 0), v.h);
    const side = cy <= 0 ? 'top' : cy >= v.h ? 'bottom' : cx <= 0 ? 'left' : 'right';
    // oben/unten: vom näheren Rand aus verankern, damit die Pille nicht hinausragt
    const xp = cx / v.w * 100;
    const pos = side === 'top' || side === 'bottom'
      ? (xp < 50 ? `left:${Math.max(xp - 4, 1.5).toFixed(1)}%` : `right:${Math.max(96 - xp, 1.5).toFixed(1)}%`) + `;${side}:6px`
      : `top:${Math.min(Math.max(cy / v.h * 100, 12), 88).toFixed(1)}%;${side}:6px`;
    return `<${tag} class="sm-edge sm-edge-${side}" style="${pos}" title="${esc(p.label)} (außerhalb der Karte)"${href}>${edgePill(p, deg, distKm(p, mid))}</${tag}>`;
  }).join('');

  return `<div class="static-map-img" role="img" aria-label="Karte">
    <img class="sm-light" src="${light}" alt="" width="${v.w / 2}" height="${v.h / 2}">
    <img class="sm-dark" src="${dark}" alt="" width="${v.w / 2}" height="${v.h / 2}">
    ${line}${pins}
    <span class="sm-attr">${ATTRIBUTION.replace(/<[^>]+>/g, '')}</span>
  </div>`;
}

// ---------- MapLibre (wird nur geladen, wenn online und WebGL2 vorhanden) ----------
let mlMod: any = null;

function hasWebGL2(): boolean {
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
}

export async function interactiveMap(el: HTMLElement, points: MapPoint[], opts: { route?: boolean } = {}): Promise<boolean> {
  // Offline-Datei: nur die eingebauten Kartenbilder (hält die Datei klein)
  if (OFFLINE_BUILD || !navigator.onLine || !hasWebGL2()) return false;
  try {
    if (!mlMod) {
      mlMod = await import('maplibre-gl');
      await import('maplibre-gl/dist/maplibre-gl.css');
    }
    const ml = mlMod.default || mlMod;
    el.innerHTML = '';

    // Ausschnitt: nur die Tagesziele, Hotel/Ausreißer bekommen Randpfeile
    const fit = fitPoints(points, !!opts.route);
    const boundsOf = (ps: MapPoint[]) => ps.reduce((b: any, p) => b.extend([p.lng, p.lat]), new ml.LngLatBounds([ps[0].lng, ps[0].lat], [ps[0].lng, ps[0].lat]));
    const fitOpts = { padding: 44, maxZoom: 15.5, duration: 0 };
    const map = new ml.Map({
      container: el,
      style: isDark() ? STYLE_URL.dark : STYLE_URL.light,
      center: [-0.128, 51.507], zoom: 11,
      attributionControl: { compact: true },
      dragRotate: false, pitchWithRotate: false, touchPitch: false
    });
    map.touchZoomRotate.disableRotation();
    map.addControl(new ml.NavigationControl({ showCompass: false }), 'top-left');
    if (fit.length > 1) map.fitBounds(boundsOf(fit), fitOpts);
    else if (fit.length) map.jumpTo({ center: [fit[0].lng, fit[0].lat], zoom: 14 });

    // Route der Tagesziele (ohne Hotel) – nach jedem Stilwechsel neu einfügen
    const stops = points.filter((p) => p.badge !== 'H');
    const addRoute = () => {
      if (!opts.route || stops.length < 2 || map.getSource('route')) return;
      map.addSource('route', { type: 'geojson', data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: stops.map((p) => [p.lng, p.lat]) } } });
      map.addLayer({ id: 'route', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': stops[0].color, 'line-width': 3, 'line-opacity': 0.8, 'line-dasharray': [2, 2] } });
    };
    map.on('style.load', addRoute);

    // Hell/Dunkel live umschalten
    const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    let dark = isDark();
    const onTheme = () => {
      if (!document.body.contains(el)) {
        window.removeEventListener('themechange', onTheme);
        if (mq && mq.removeListener) mq.removeListener(onTheme);
        map.remove();
        return;
      }
      if (isDark() === dark) return;
      dark = isDark();
      map.setStyle(dark ? STYLE_URL.dark : STYLE_URL.light);
    };
    window.addEventListener('themechange', onTheme);
    if (mq && mq.addListener) mq.addListener(onTheme);

    // Nummern-Pins mit Popup (Name, Details, Route)
    points.forEach((p) => {
      const pin = document.createElement('div');
      pin.className = 'lf-pin';
      pin.style.background = p.color;
      pin.textContent = p.badge || '';
      pin.title = p.label;
      const popup = new ml.Popup({ offset: 16, closeButton: false, maxWidth: '240px' })
        .setHTML(`<b>${esc(p.label)}</b>${p.href ? `<br><a href="${p.href}">Details</a>` : ''}<br><a href="https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}&travelmode=transit" target="_blank" rel="noopener">Route</a>`);
      new ml.Marker({ element: pin }).setLngLat([p.lng, p.lat]).setPopup(popup).addTo(map);
    });

    // Randpfeile für Punkte außerhalb des sichtbaren Bereichs
    const edges = points.map((p) => {
      const d = document.createElement('button');
      d.type = 'button';
      d.className = 'sm-edge lf-edge';
      d.hidden = true;
      d.title = p.label + ' (außerhalb, antippen zum Zeigen)';
      d.addEventListener('click', (ev) => { ev.stopPropagation(); map.fitBounds(boundsOf(points), { padding: 44, maxZoom: 15.5 }); });
      el.appendChild(d);
      return { p, d };
    });
    const updateEdges = () => {
      const w = el.clientWidth, h = el.clientHeight;
      const c = map.getCenter();
      edges.forEach(({ p, d }) => {
        const q = map.project([p.lng, p.lat]);
        const inside = q.x >= 0 && q.x <= w && q.y >= 0 && q.y <= h;
        d.hidden = inside;
        if (inside) return;
        const dx = q.x - w / 2, dy = q.y - h / 2;
        const deg = Math.atan2(dx, -dy) * 180 / Math.PI;
        const k = Math.min((w / 2 - 80) / Math.abs(dx || 1e-6), (h / 2 - 22) / Math.abs(dy || 1e-6));
        d.style.left = (w / 2 + dx * k) + 'px';
        d.style.top = (h / 2 + dy * k) + 'px';
        d.innerHTML = edgePill(p, deg, distKm(p, { lat: c.lat, lng: c.lng }));
      });
    };
    map.on('move', updateEdges);
    map.on('load', updateEdges);

    // Eigener Standort (nur lokal angezeigt)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const me = document.createElement('div');
        me.className = 'me-dot';
        me.title = 'Du bist hier';
        new ml.Marker({ element: me }).setLngLat([pos.coords.longitude, pos.coords.latitude]).addTo(map);
      }, () => undefined, { timeout: 8000, maximumAge: 60000 });
    }
    return true;
  } catch {
    return false;
  }
}

// Erzeugt die Offline-Kartenbilder in app/maps/ (hell + dunkel je Karte) und app/maps/manifest.json.
//
// Einmalig:  cd scripts/maps && npm install
// Danach:    node scripts/maps/build-maps.mjs      (oder in app/: npm run maps)
//
// Nur nötig, wenn sich Orte in app/data/*.json ändern. Die Ergebnisse liegen im Repo,
// damit der Docker-Build auf dem Server nichts herunterladen muss (wie app/images-small/).
// Karten: OpenFreeMap (Stile "positron" und "dark"), Daten © OpenStreetMap-Mitwirkende,
// gerendert lokal mit MapLibre Native. Downloads werden in scripts/maps/.cache/ zwischengespeichert.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import mbgl from '@maplibre/maplibre-gl-native';
import { fitPoints, chooseView, STYLE_URL } from '../../app/src/mapfit.ts';

const here = dirname(fileURLToPath(import.meta.url));
const app = join(here, '..', '..', 'app');
const out = join(app, 'maps');
const cache = join(here, '.cache');

// Bildgröße in Bildpunkten; gerendert mit Faktor 2 (angezeigt mit 400 × 280 CSS-Pixeln)
const W = 800, H = 560, PAD = 70, RATIO = 2, TILE = 512 * RATIO;

const json = (f) => JSON.parse(readFileSync(join(app, 'data', f), 'utf8'));
const days = json('days.json');
const places = json('places.json');
const restaurants = json('restaurants.json');
const options = json('options.json');
const place = (id) => places.find((p) => p.id === id);

// Gleiche Punktmengen wie in der App (views/day.ts dayPoints, views/map.ts allPoints)
function dayPts(d) {
  const ids = [];
  d.items.forEach((it) => { if (it.place && it.place !== 'gatwick' && !ids.includes(it.place)) ids.push(it.place); });
  if (!ids.includes('hotel')) ids.unshift('hotel');
  return ids.map(place).filter(Boolean).map((p) => ({ lat: p.lat, lng: p.lng, badge: p.id === 'hotel' ? 'H' : '1' }));
}
function allPts() {
  const ids = [];
  days.forEach((d) => d.items.forEach((it) => { if (it.place && it.place !== 'gatwick' && !ids.includes(it.place)) ids.push(it.place); }));
  return ids.map(place).filter(Boolean).map((p) => ({ lat: p.lat, lng: p.lng, badge: p.id === 'hotel' ? 'H' : 'x' }));
}

const sets = {};
days.forEach((d) => { sets[d.date] = { pts: dayPts(d), day: true }; });
sets.alle = { pts: allPts(), day: false };
sets.essen = { pts: restaurants.filter((r) => r.lat && r.lng).map((r) => ({ lat: r.lat, lng: r.lng, badge: 'x' })), day: false };
sets.optionen = { pts: options.filter((o) => o.lat && o.lng).map((o) => ({ lat: o.lat, lng: o.lng, badge: '+' })), day: false };

// Alle Anfragen (Stil, Kacheln, Schriften, Symbole) mit Plattencache.
// OpenFreeMap-Nutzungsbedingungen (Offline-Downloads): max. 3000 Kacheln, max. 4 parallele
// Anfragen, eigener User-Agent. Hier sind es insgesamt nur wenige hundert Kacheln.
let active = 0;
const waiting = [];
async function limited(fn) {
  if (active >= 4) await new Promise((res) => waiting.push(res)); // Platz wird direkt übergeben
  else active++;
  try { return await fn(); } finally { const next = waiting.shift(); if (next) next(); else active--; }
}
async function get(url) {
  const f = join(cache, createHash('sha1').update(url).digest('hex'));
  if (existsSync(f)) return readFileSync(f);
  return limited(() => download(url, f));
}
async function download(url, f) {
  const r = await fetch(url, { headers: { 'User-Agent': 'london-2027-mapbuilder/1.0' } });
  if (r.status === 204 || r.status === 404) return Buffer.alloc(0);
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  const buf = Buffer.from(await r.arrayBuffer());
  mkdirSync(cache, { recursive: true });
  writeFileSync(f, buf);
  return buf;
}

const styles = {};
for (const k of Object.keys(STYLE_URL)) styles[k] = JSON.parse((await get(STYLE_URL[k])).toString('utf8'));

function render(key, view, style) {
  return new Promise((resolve, reject) => {
    const map = new mbgl.Map({
      ratio: RATIO,
      request: (req, cb) => { get(req.url).then((data) => cb(null, data.length ? { data } : {}), (e) => cb(e)); }
    });
    map.load(styles[style]);
    map.render({ zoom: view.z, center: [view.lng, view.lat], width: W / RATIO, height: H / RATIO }, (err, buffer) => {
      map.release();
      if (err) return reject(err);
      const file = `${key}-${style}.jpg`;
      sharp(buffer, { raw: { width: W, height: H, channels: 4 } })
        .jpeg({ quality: 74, mozjpeg: true })
        .toFile(join(out, file)).then(() => resolve(file), reject);
    });
  });
}

mkdirSync(out, { recursive: true });
const manifest = {};
for (const [key, s] of Object.entries(sets)) {
  const view = chooseView(fitPoints(s.pts, s.day), W, H, PAD, TILE, 9, 15.5);
  for (const style of Object.keys(STYLE_URL)) await render(key, view, style);
  manifest[key] = view;
  console.log(`[maps] ${key}: z${view.z}`);
  for (const k of ['left', 'top', 'lat', 'lng']) view[k] = Math.round(view[k] * 1e5) / 1e5;
}
writeFileSync(join(out, 'manifest.json'), JSON.stringify(manifest, null, 1) + '\n');
console.log(`[maps] ${Object.keys(manifest).length} Karten in app/maps/`);

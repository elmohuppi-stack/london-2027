// Kartengeometrie ohne Abhängigkeiten. Wird von der App UND vom Skript
// scripts/maps/build-maps.mjs (Node mit Type-Stripping) benutzt – daher keine Imports
// und nur "löschbare" TypeScript-Syntax (keine enums, keine Parameter-Properties).

export interface FitPoint { lat: number; lng: number; badge?: string }

/** Punkte nördlich davon (RAF Museum, Hendon) gelten als Ausreißer. */
export const FAR_LAT = 51.58;
/** Am Tag: Hotel nur einbeziehen, wenn es so nah an den Tageszielen liegt. */
export const HOTEL_KM = 2.5;

export const STYLE_URL = {
  light: 'https://tiles.openfreemap.org/styles/positron',
  dark: 'https://tiles.openfreemap.org/styles/dark'
};
export const ATTRIBUTION = '<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> Daten von <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';

export function distKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const k = Math.cos(((a.lat + b.lat) / 2) * Math.PI / 180);
  const dx = (a.lng - b.lng) * 111.32 * k;
  const dy = (a.lat - b.lat) * 110.57;
  return Math.sqrt(dx * dx + dy * dy);
}

/**
 * Welche Punkte bestimmen den Kartenausschnitt?
 * Hotel (Badge "H") und weit entfernte Ausreißer bleiben außen vor, wenn sonst
 * genug Punkte übrig sind – sie bekommen stattdessen einen Pfeil am Kartenrand.
 */
export function fitPoints<T extends FitPoint>(pts: T[], dayMode: boolean): T[] {
  const nonHotel = pts.filter((p) => p.badge !== 'H');
  let core = nonHotel.filter((p) => p.lat <= FAR_LAT);
  if (core.length < 2) core = nonHotel;
  if (core.length < 2) return pts.slice();
  const hotel = pts.filter((p) => p.badge === 'H')[0];
  if (hotel && hotel.lat <= FAR_LAT) {
    const lats = core.map((p) => p.lat), lngs = core.map((p) => p.lng);
    const c = { lat: (Math.min(...lats) + Math.max(...lats)) / 2, lng: (Math.min(...lngs) + Math.max(...lngs)) / 2 };
    if (!dayMode || distKm(hotel, c) <= HOTEL_KM) core = core.concat([hotel]);
  }
  return core;
}

// ---------- Web-Mercator ----------
export function worldX(lng: number, size: number): number { return ((lng + 180) / 360) * size; }
export function worldY(lat: number, size: number): number {
  const s = Math.sin((lat * Math.PI) / 180);
  return (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * size;
}

/**
 * Ausschnitt eines vorgerenderten Kartenbilds. Weltgröße in Bildpunkten = tile · 2^z
 * (MapLibre: 512 · 2^z logische Pixel, Bild mit Faktor 2 → tile = 1024). z darf gebrochen sein.
 */
export interface StaticView { z: number; left: number; top: number; w: number; h: number; tile: number; lat: number; lng: number }

/** Zoom so wählen, dass alle Punkte mit Rand ins Bild passen. */
export function chooseView(pts: FitPoint[], w: number, h: number, pad: number, tile: number, minZ = 10, maxZ = 16): StaticView {
  const xs0 = pts.map((p) => worldX(p.lng, tile)), ys0 = pts.map((p) => worldY(p.lat, tile));
  const dx = Math.max(...xs0) - Math.min(...xs0), dy = Math.max(...ys0) - Math.min(...ys0);
  let z = Math.log(Math.min((w - 2 * pad) / Math.max(dx, 1e-9), (h - 2 * pad) / Math.max(dy, 1e-9))) / Math.LN2;
  z = Math.min(Math.max(z, minZ), pts.length < 2 ? 15 : maxZ);
  z = Math.floor(z * 100) / 100;
  const size = tile * Math.pow(2, z);
  const cx = ((Math.min(...xs0) + Math.max(...xs0)) / 2) * size / tile, cy = ((Math.min(...ys0) + Math.max(...ys0)) / 2) * size / tile;
  const lng = (cx / size) * 360 - 180;
  const lat = (Math.atan(Math.sinh(Math.PI * (1 - (2 * cy) / size))) * 180) / Math.PI;
  return { z, left: cx - w / 2, top: cy - h / 2, w, h, tile, lat, lng };
}

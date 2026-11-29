// Entschlüsselt die privaten Daten (Buchungen, Telefonnummern) mit dem Familien-Passwort.
// Gemerkt wird NICHT das Passwort, sondern nur der daraus abgeleitete Schlüssel (localStorage "ldn27:key").
import { loadEncrypted } from './assets';
import { load, save } from './util';

export interface PrivateData {
  family: { role: string; name: string; phone: string; device?: string }[];
  bookings: { type: string; title: string; date?: string; time?: string; ref?: string; details?: string; url?: string }[];
  notes?: string;
}

let cache: PrivateData | null = null;

function b64(s: string): Uint8Array<ArrayBuffer> {
  const bin = atob(s);
  const out = new Uint8Array(new ArrayBuffer(bin.length));
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function toB64(buf: ArrayBuffer): string {
  const u = new Uint8Array(buf);
  let s = '';
  for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]);
  return btoa(s);
}

export function cryptoAvailable(): boolean {
  return !!(window.crypto && window.crypto.subtle);
}

async function decryptWith(key: CryptoKey, file: { iv: string; data: string }): Promise<PrivateData> {
  const plain = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(file.iv) }, key, b64(file.data));
  return JSON.parse(new TextDecoder().decode(plain)) as PrivateData;
}

export async function unlock(password: string, remember = true): Promise<PrivateData> {
  const file = JSON.parse(await loadEncrypted());
  const subtle = window.crypto.subtle;
  const base = await subtle.importKey('raw', new TextEncoder().encode(password), { name: 'PBKDF2' }, false, ['deriveKey']);
  const key = await subtle.deriveKey({ name: 'PBKDF2', salt: b64(file.salt), iterations: file.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, true, ['decrypt']);
  cache = await decryptWith(key, file);
  if (remember) save('key', { salt: file.salt, k: toB64(await subtle.exportKey('raw', key)) });
  return cache;
}

export async function tryAutoUnlock(): Promise<PrivateData | null> {
  if (cache) return cache;
  const stored = load<{ salt: string; k: string } | null>('key', null);
  if (!stored || !cryptoAvailable()) return null;
  try {
    const file = JSON.parse(await loadEncrypted());
    if (file.salt !== stored.salt) return null; // neue Datei mit neuem Salz → neu entsperren
    const key = await window.crypto.subtle.importKey('raw', b64(stored.k), { name: 'AES-GCM' }, false, ['decrypt']);
    cache = await decryptWith(key, file);
    return cache;
  } catch {
    return null;
  }
}

export function lock(): void {
  cache = null;
  save('key', null);
}

export function cached(): PrivateData | null {
  return cache;
}

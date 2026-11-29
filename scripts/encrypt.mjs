// Verschlüsselt app/private/private.json → app/public/private.enc.json (AES-GCM, PBKDF2-SHA256)
// Passwort aus Umgebungsvariable FAMILY_PASSWORD oder Datei app/private/.password
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { webcrypto as crypto } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'app');
const src = join(root, 'private', 'private.json');
const pwFile = join(root, 'private', '.password');
const out = join(root, 'public', 'private.enc.json');

if (!existsSync(src)) {
  if (existsSync(out)) { console.log('[encrypt] keine private.json – vorhandene private.enc.json bleibt'); process.exit(0); }
  console.warn('[encrypt] WARNUNG: app/private/private.json fehlt – App wird ohne Buchungsdaten gebaut'); process.exit(0);
}
let password = process.env.FAMILY_PASSWORD || (existsSync(pwFile) ? readFileSync(pwFile, 'utf8').trim() : '');
if (!password) { password = 'london2027'; console.warn('[encrypt] WARNUNG: kein Passwort gesetzt – Entwicklungs-Passwort "london2027" wird verwendet'); }

const ITER = 250000;
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const baseKey = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, baseKey, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const plain = new TextEncoder().encode(JSON.stringify(JSON.parse(readFileSync(src, 'utf8'))));
const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plain));
const b64 = (u) => Buffer.from(u).toString('base64');
writeFileSync(out, JSON.stringify({ v: 1, iter: ITER, salt: b64(salt), iv: b64(iv), data: b64(ct) }));
console.log('[encrypt] private.enc.json geschrieben');

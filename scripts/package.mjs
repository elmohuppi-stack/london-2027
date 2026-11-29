// Kopiert die Offline-Datei in die Server-Version (zum Herunterladen) und nach releases/
import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'app', 'dist-offline', 'index.html');
if (!existsSync(src)) { console.error('[package] dist-offline/index.html fehlt'); process.exit(1); }
copyFileSync(src, join(root, 'app', 'dist', 'london-2027-offline.html'));
mkdirSync(join(root, 'releases'), { recursive: true });
copyFileSync(src, join(root, 'releases', 'london-2027-offline.html'));
console.log(`[package] Offline-Datei: releases/london-2027-offline.html (${(statSync(src).size / 1048576).toFixed(1)} MB), auch unter dist/london-2027-offline.html`);

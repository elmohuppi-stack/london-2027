// Offline-Version (eine HTML-Datei): Bilder und verschlüsselte Daten sind eingebettet
const pics = import.meta.glob(['../images-small/*.jpg', '!../images-small/bm.jpg', '!../images-small/sm.jpg'], { eager: true, query: '?inline', import: 'default' }) as Record<string, string>;
const enc = import.meta.glob('../public/private.enc.json', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>;
export const OFFLINE_BUILD = true;
export function imgSrc(file: string): string {
  return pics['../images-small/' + file] || '';
}
export async function loadEncrypted(): Promise<string> {
  const v = enc['../public/private.enc.json'];
  if (!v) throw new Error('Keine Daten eingebettet');
  return v;
}
const maps = import.meta.glob('../maps/*.jpg', { eager: true, query: '?inline', import: 'default' }) as Record<string, string>;
export function mapSrc(file: string): string {
  return maps['../maps/' + file] || '';
}

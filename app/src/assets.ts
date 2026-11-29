// Server-Version: Bilder und verschlüsselte Daten werden als Dateien geladen
export const OFFLINE_BUILD = false;
export function imgSrc(file: string): string {
  return import.meta.env.BASE_URL + 'images/' + file;
}
export async function loadEncrypted(): Promise<string> {
  const r = await fetch(import.meta.env.BASE_URL + 'private.enc.json', { cache: 'no-cache' });
  if (!r.ok) throw new Error('Datei nicht gefunden');
  return r.text();
}
const maps = import.meta.glob('../maps/*.jpg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
export function mapSrc(file: string): string {
  return maps['../maps/' + file] || '';
}

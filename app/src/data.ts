import { imgSrc } from './assets';

// Zentraler Datenzugriff. JSON-Dateien werden per Glob geladen, damit fehlende Dateien den Build nicht brechen.

export type Interest = 'natur' | 'technik' | 'militaer' | 'geschichte';

export interface RouteStep { mode: 'walk' | 'tube' | 'rail' | 'bus' | 'boat'; line?: string; altLine?: string; dir?: string; from?: string; to?: string; mins?: number; text?: string }
export interface DayItem {
  time: string; end?: string; type: string; title: string; text?: string; tips?: string;
  place?: string; museum?: string; meal?: string; booking?: string; route?: RouteStep[];
  option?: string; optionLink?: string; link?: string;
}
export interface Evening { id: string; title: string; text: string; option?: string }
export interface Day {
  date: string; n: number; short: string; label: string; title: string; area: string; image?: string;
  summary: string; kids: string; planB: string; meetingPoint: string; walkKm?: string; zones?: string;
  items: DayItem[]; evening?: Evening[];
}
export interface Station { title: string; where?: string; minutes?: number; interest?: Interest; text: string }
export interface Museum {
  id: string; name: string; tagline?: string; day?: string; plannedTime?: string; address?: string; lat?: number; lng?: number;
  station?: string; hours?: string; price?: string; priceFamily?: string; booking?: { text?: string; url?: string };
  website?: string; floorplanUrl?: string; duration?: string; intro?: string; mustSee?: Station[]; moreTime?: Station[];
  ages?: Record<string, string>; practical?: { label: string; text: string }[];
  quiz?: { q: string; options: string[]; answer: number; explain?: string }[]; funFacts?: string[]; sensitive?: string;
  sources?: { title: string; url: string }[]; checked?: string;
}
export interface Place { id: string; name: string; lat: number; lng: number; type?: string; days?: string[]; address?: string; station?: string; note?: string }
export interface Restaurant {
  id: string; name: string; day?: string; meal?: string; area?: string; address?: string; lat?: number; lng?: number;
  price?: string; pricePP?: string; cuisine?: string; text?: string; tips?: string; url?: string;
}
export interface Option {
  id: string; name: string; category?: string; fitsDay?: string; interest?: Interest; lat?: number; lng?: number; address?: string;
  station?: string; hours?: string; price?: string; booking?: { text?: string; url?: string }; duration?: string; text?: string; tips?: string; image?: string;
  sources?: { title: string; url: string }[]; checked?: string;
}
export interface ImageInfo { file: string; title?: string; author?: string; license?: string; source?: string; alt?: string }

const jsonFiles = import.meta.glob('../data/*.json', { eager: true, import: 'default' }) as Record<string, unknown>;
const museumFiles = import.meta.glob('../data/museums/*.json', { eager: true, import: 'default' }) as Record<string, Museum>;
const infoFiles = import.meta.glob('../data/info/*.md', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>;

function file<T>(name: string, fallback: T): T {
  const v = jsonFiles[`../data/${name}.json`];
  return (v as T) || fallback;
}

export const days: Day[] = file<Day[]>('days', []);
export const places: Place[] = file<Place[]>('places', []);
export const restaurants: Restaurant[] = file<Restaurant[]>('restaurants', []);
export const options: Option[] = file<Option[]>('options', []);
export const images: Record<string, ImageInfo> = file<Record<string, ImageInfo>>('images', {});
export const checklist: { id: string; when: string; text: string; url?: string }[] = file('checklist', []);
export const budget: { rate: number; rateNote: string; items: { cat: string; text: string; min: number; max: number; todo?: boolean }[] } =
  file('budget', { rate: 1.17, rateNote: '', items: [] });

export const museums: Museum[] = Object.keys(museumFiles).map((k) => museumFiles[k]).filter(Boolean);

export const info: Record<string, string> = {};
Object.keys(infoFiles).forEach((k) => {
  const id = k.replace(/^.*\/(.*)\.md$/, '$1');
  info[id] = infoFiles[k];
});

export function museumById(id: string): Museum | undefined {
  return museums.filter((m) => m.id === id)[0];
}
export function placeById(id: string): Place | undefined {
  return places.filter((p) => p.id === id)[0];
}
export function optionById(id: string): Option | undefined {
  return options.filter((o) => o.id === id)[0];
}
export function dayByDate(date: string): Day | undefined {
  return days.filter((d) => d.date === date)[0];
}
export function imageUrl(key?: string): string | null {
  if (!key) return null;
  const im = images[key];
  return im ? imgSrc(im.file) || null : null;
}
/** Galerie-Bilder eines Museums: Schlüssel, die mit "<id>-" beginnen */
export function galleryKeys(prefix: string): string[] {
  return Object.keys(images).filter((k) => k.indexOf(prefix + '-') === 0);
}

/** Farben der Linien (Information, keine Markennachbildung) */
export const LINE_COLORS: Record<string, [string, string]> = {
  Bakerloo: ['#B36305', '#FFFFFF'],
  Central: ['#E32017', '#FFFFFF'],
  Circle: ['#FFD300', '#15202B'],
  District: ['#00782A', '#FFFFFF'],
  Elizabeth: ['#6950A1', '#FFFFFF'],
  'Hammersmith & City': ['#F3A9BB', '#15202B'],
  Jubilee: ['#7B8085', '#FFFFFF'],
  Metropolitan: ['#9B0056', '#FFFFFF'],
  Northern: ['#000000', '#FFFFFF'],
  Piccadilly: ['#003688', '#FFFFFF'],
  Victoria: ['#0098D4', '#15202B'],
  Thameslink: ['#C6007E', '#FFFFFF'],
  Southern: ['#00A04E', '#FFFFFF'],
  'Gatwick Express': ['#D6001C', '#FFFFFF'],
  DLR: ['#00A4A7', '#15202B'],
  Uber: ['#0F6FB8', '#FFFFFF']
};

export const INTEREST_LABEL: Record<string, string> = { natur: 'Natur', technik: 'Technik', militaer: 'Militär', geschichte: 'Geschichte' };
export const DAY_COLORS = ['#B8322A', '#2F7D4A', '#1D2B4F', '#C46A12', '#6A4CA0', '#1F8A8A'];

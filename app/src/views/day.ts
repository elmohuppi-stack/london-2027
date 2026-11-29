import { esc, inline } from '../util';
import { days, dayByDate, DayItem, Day, restaurants, placeById, museumById, optionById, DAY_COLORS, places } from '../data';
import { icon, routeSteps, navButtons, img, lineChip } from '../ui';
import { staticMap, MapPoint } from '../map';
import type { View } from '../main';

const TYPE_ICON: Record<string, string> = { transport: 'train', museum: 'museum', sight: 'star', food: 'food', rest: 'bed' };

export function restaurantsFor(day: string, meal?: string): string {
  if (!meal || meal === 'fruehstueck-hotel') return '';
  const list = restaurants.filter((r) => r.day === day && (r.meal === meal || (meal === 'fruehstueck' && r.meal === 'snack')));
  if (!list.length) return '';
  return '<div class="food-list">' + list.map((r) => `
    <div class="food">
      <div class="food-head"><b>${esc(r.name)}</b><span class="muted">${esc(r.pricePP || r.price || '')}</span></div>
      <div class="muted small">${esc([r.cuisine, r.address].filter(Boolean).join(' · '))}</div>
      ${r.text ? `<div class="small">${inline(r.text)}</div>` : ''}
      ${r.tips ? `<div class="small muted">${inline(r.tips)}</div>` : ''}
      <div class="link-row">${r.lat && r.lng ? `<a href="https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}&travelmode=walking" target="_blank" rel="noopener">Route</a>` : ''}${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">Website</a>` : ''}</div>
    </div>`).join('') + '</div>';
}

export function itemSummaryLine(it: DayItem): string {
  if (it.route && it.route.length) {
    const firstLine = it.route.filter((s) => s.mode !== 'walk')[0];
    const mins = it.route.reduce((a, s) => a + (s.mins || 0), 0);
    return `${firstLine ? lineChip(firstLine.mode === 'bus' ? 'Bus ' + firstLine.line : firstLine.line) + ' ' : ''}<span>ca. ${mins} Min.</span>`;
  }
  if (it.booking) return `<span>${esc(it.booking)}</span>`;
  if (it.end) return `<span>bis ${esc(it.end)}</span>`;
  return '';
}

export function renderItem(day: Day, it: DayItem, open = false, pts?: MapPoint[]): string {
  const m = it.museum ? museumById(it.museum) : undefined;
  const p = it.place ? placeById(it.place) : undefined;
  // Nummer wie auf der Tageskarte (nicht bei Fahrten, die nur zum Ort hinführen)
  const pin = pts && p && it.type !== 'transport' ? pts.filter((q) => q.lat === p.lat && q.lng === p.lng)[0] : undefined;
  const num = pin && pin.badge ? `<span class="t-num" style="background:${pin.color}">${esc(pin.badge)}</span>` : '';
  const hasDetails = !!(it.text || it.route || it.tips || it.option || m || it.meal || p);
  const head = `
    <span class="t-time">${esc(it.time)}</span>
    <span class="t-icon">${icon(TYPE_ICON[it.type] || 'star', 18)}</span>
    <span class="t-main"><span class="t-title">${num}${esc(it.title)}</span><span class="t-sub">${itemSummaryLine(it)}</span></span>`;
  if (!hasDetails) return `<li class="t-item t-${it.type}"><div class="t-row">${head}</div></li>`;
  return `<li class="t-item t-${it.type}">
    <details${open ? ' open' : ''}>
      <summary class="t-row">${head}<span class="t-chev">${icon('chevron', 18)}</span></summary>
      <div class="t-body">
        ${it.museum || (it.type === 'sight' && it.place) ? img(it.museum || it.place, 'item-img') : ''}
        ${it.text ? `<p>${inline(it.text)}</p>` : ''}
        ${routeSteps(it.route)}
        ${it.tips ? `<div class="tip">${icon('bulb', 18)}<span>${inline(it.tips)}</span></div>` : ''}
        ${it.option ? `<div class="opt">${icon('star', 18)}<span>${inline(it.option)}${it.optionLink ? ` <a href="${it.optionLink}">Mehr</a>` : ''}</span></div>` : ''}
        ${restaurantsFor(day.date, it.meal)}
        <div class="btn-row">
          ${m ? `<a class="btn" href="#/museum/${m.id}">${icon('museum', 18)} Museumsführer</a>` : ''}
          ${it.link ? `<a class="btn btn-soft" href="${it.link}">Details</a>` : ''}
        </div>
        ${it.type !== 'transport' && it.place ? navButtons(it.place) : ''}
        ${it.type === 'transport' && it.route ? navButtons(it.place || destinationFor(day, it)) : ''}
      </div>
    </details>
  </li>`;
}

function destinationFor(day: Day, it: DayItem): string | undefined {
  const idx = day.items.indexOf(it);
  const next = day.items.slice(idx + 1).filter((x) => x.place)[0];
  return next ? next.place : undefined;
}

export function dayPoints(day: Day): MapPoint[] {
  const color = DAY_COLORS[(day.n - 1) % DAY_COLORS.length];
  const seen: Record<string, boolean> = {};
  const pts: MapPoint[] = [];
  let n = 0;
  day.items.forEach((it) => {
    const id = it.place;
    if (!id || seen[id] || id === 'gatwick') return;
    const p = placeById(id);
    if (!p) return;
    seen[id] = true;
    const isHotel = id === 'hotel';
    pts.push({ lat: p.lat, lng: p.lng, label: isHotel ? 'Hotel' : p.name, color: isHotel ? '#15202B' : color, badge: isHotel ? 'H' : String(++n), href: it.museum ? `#/museum/${it.museum}` : undefined });
  });
  if (!seen.hotel) {
    const h = placeById('hotel');
    if (h) pts.unshift({ lat: h.lat, lng: h.lng, label: 'Hotel', color: '#15202B', badge: 'H' });
  }
  return pts;
}

export function dayTabs(active: string): string {
  return `<nav class="day-tabs" aria-label="Tage">` + days.map((d) => `
    <a href="#/tag/${d.date}" class="day-tab${d.date === active ? ' active' : ''}"${d.date === active ? ' aria-current="page"' : ''}>
      <span>${esc(d.short)}</span><b>${d.date.slice(8, 10)}</b>
    </a>`).join('') + '</nav>';
}

export const dayView: View = (params) => {
  const day = dayByDate(params[0]) || days[0];
  if (!day) return { html: '<p class="pad">Keine Tagesdaten.</p>' };
  const pts = dayPoints(day);
  const evening = day.evening && day.evening.length ? `
    <section class="card">
      <h3>Abend · Varianten</h3>
      <div class="variants">${day.evening.map((e) => {
        const o = e.option ? optionById(e.option) : undefined;
        return `<div class="variant"><b>${esc(e.id)} · ${esc(e.title)}</b><p class="small">${inline(e.text)}</p>${o && o.booking && o.booking.url ? `<a href="${esc(o.booking.url)}" target="_blank" rel="noopener" class="small">Buchung / Infos</a>` : ''}</div>`;
      }).join('')}</div>
    </section>` : '';

  const html = `
    <header class="page-head">
      <div class="page-head-row"><div class="page-head-titles"><h1>Die 6 Tage</h1></div>
      <a class="icon-btn" href="#/druck/${day.date}" aria-label="Tagesblatt drucken">${icon('print', 22)}</a></div>
      ${dayTabs(day.date)}
    </header>
    <main class="content">
      <div class="day-intro">
        <div class="kicker">Tag ${day.n} · ${esc(day.label)}</div>
        <h2 class="display">${esc(day.title)}</h2>
        <p class="muted">${esc(day.area)}</p>
      </div>
      ${img(day.image, 'day-img')}
      <p>${inline(day.summary)}</p>
      <div class="chips">
        ${day.walkKm ? `<span class="chip">${icon('walk', 16)} ${esc(day.walkKm)}</span>` : ''}
        ${day.zones ? `<span class="chip">${icon('train', 16)} ${esc(day.zones)}</span>` : ''}
      </div>
      ${pts.length > 1 ? (() => { const sm = staticMap(day.date, pts, { route: true }); return sm ? `<a class="map-thumb" href="#/karte/${day.date}" aria-label="Karte des Tages öffnen">${sm}<span class="map-thumb-label"><span>Tageskarte · große Karte öffnen</span>${icon('chevron', 18)}</span></a>` : ''; })() : ''}
      <ol class="timeline">${day.items.map((it) => renderItem(day, it, false, pts)).join('')}</ol>
      ${evening}
      <section class="card card-soft">
        <h3>${icon('people', 18)} Was die Kinder erwartet</h3>
        <p>${inline(day.kids)}</p>
      </section>
      <section class="card card-blue">
        <h3>${icon('warn', 18)} Plan B</h3>
        <p>${inline(day.planB)}</p>
      </section>
      <section class="card">
        <h3>${icon('pin', 18)} Treffpunkt, falls wir uns verlieren</h3>
        <p>${inline(day.meetingPoint)}</p>
      </section>
      <div class="btn-row"><a class="btn btn-soft" href="#/druck/${day.date}">${icon('print', 18)} Tagesblatt drucken (Nokia)</a></div>
    </main>`;
  return { html, title: day.label };
};

export function allPlacesCount(): number {
  return places.length;
}

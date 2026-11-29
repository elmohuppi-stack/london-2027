import { esc, inline, londonNow, germanTime, toMin, daysBetween, TRIP_START, TRIP_END, load } from '../util';
import { days, dayByDate, checklist, Day, DayItem } from '../data';
import { icon, routeSteps, navButtons, img } from '../ui';
import { renderItem, dayPoints } from './day';
import type { View } from '../main';

function nextItem(day: Day, minutes: number): { item: DayItem; idx: number; current?: DayItem } | null {
  let current: DayItem | undefined;
  for (let i = 0; i < day.items.length; i++) {
    const it = day.items[i];
    const start = toMin(it.time);
    const end = it.end ? toMin(it.end) : start + 30;
    if (minutes >= start && minutes < end) current = it;
    if (start > minutes) return { item: it, idx: i, current };
  }
  return current ? { item: current, idx: day.items.indexOf(current), current } : null;
}

function tipOfDay(day: Day): string {
  const withTip = day.items.filter((i) => i.tips);
  return withTip.length ? (withTip[0].tips as string) : day.planB;
}

export const todayView: View = (_params, query) => {
  const now = londonNow(query.sim);
  const before = now.date < TRIP_START;
  const after = now.date > TRIP_END;
  const day = dayByDate(now.date);

  const clock = `<div class="clock-row">
      <span class="pill pill-white">London ${esc(now.time)}</span>
      <span class="pill">Deutschland ${esc(germanTime(now.time))}</span>
      ${!navigator.onLine ? '<span class="pill">Offline</span>' : ''}
    </div>`;

  if (before || after || !day) {
    const left = daysBetween(now.date, TRIP_START);
    const done = load<Record<string, boolean>>('checklist', {});
    const doneCount = checklist.filter((c) => done[c.id]).length;
    const open = checklist.filter((c) => !done[c.id]).slice(0, 3);
    const html = `
      <header class="page-head hero-head">
        <div class="kicker-light">London 2027 · 21.–26. März</div>
        <h1 class="display-xl">${after ? 'Willkommen zurück!' : `Noch ${left} ${left === 1 ? 'Tag' : 'Tage'}`}</h1>
        <div class="sub-light">${after ? 'Schön war’s. Die App bleibt als Erinnerung.' : 'bis zur Landung in Gatwick'}</div>
        ${clock}
      </header>
      <main class="content">
        ${before ? `
        <section class="card">
          <div class="card-head"><h3>${icon('check', 18)} Checkliste</h3><a href="#/infos/checkliste">Alle (${doneCount}/${checklist.length})</a></div>
          <div class="progress"><span style="width:${checklist.length ? Math.round((doneCount / checklist.length) * 100) : 0}%"></span></div>
          ${open.length ? '<ul class="plain">' + open.map((c) => `<li><span class="when">${esc(c.when)}</span> ${esc(c.text)}</li>`).join('') + '</ul>' : '<p>Alles erledigt!</p>'}
        </section>` : ''}
        <section class="card">
          <h3>${icon('calendar', 18)} Die Reise auf einen Blick</h3>
          <ol class="overview">${days.map((d) => `
            <li><a href="#/tag/${d.date}"><span class="ov-day">${esc(d.short)} ${d.date.slice(8, 10)}.</span><span class="ov-title">${esc(d.title)}</span>${icon('chevron', 16)}</a></li>`).join('')}
          </ol>
        </section>
        <section class="card card-soft">
          <h3>${icon('bulb', 18)} Tipp</h3>
          <p>Öffne die App einmal mit WLAN – danach funktioniert sie komplett offline. Auf Android: Chrome-Menü → „Zum Startbildschirm hinzufügen“.</p>
        </section>
      </main>`;
    return { html, title: 'Heute' };
  }

  const nx = nextItem(day, now.minutes);
  const nextBlock = nx ? (() => {
    const it = nx.item;
    const inMin = toMin(it.time) - now.minutes;
    const label = nx.current && nx.current === it ? 'Jetzt' : inMin > 0 ? (inMin < 60 ? `Als Nächstes · in ${inMin} Min.` : `Als Nächstes · ${it.time}`) : 'Jetzt';
    return `<section class="card next">
        <div class="card-head"><span class="kicker">${esc(label)}</span><span class="muted">${esc(it.time)}${it.end ? '–' + esc(it.end) : ''}</span></div>
        <h2 class="h-card">${esc(it.title)}</h2>
        ${it.text ? `<p class="small">${inline(it.text)}</p>` : ''}
        ${routeSteps(it.route)}
        ${it.museum ? `<div class="btn-row"><a class="btn" href="#/museum/${it.museum}">${icon('museum', 18)} Museumsführer</a></div>` : ''}
        ${navButtons(it.place || (day.items.slice(nx.idx + 1).filter((x) => x.place)[0] || {}).place)}
      </section>`;
  })() : `<section class="card"><h3>Tagesprogramm beendet</h3><p>Gute Nacht! Morgen: <a href="#/tag/${(days[day.n] || day).date}">${esc((days[day.n] || day).title)}</a></p></section>`;

  const html = `
    <header class="page-head hero-head">
      <div class="kicker-light">London 2027 · Tag ${day.n} von ${days.length}</div>
      <h1 class="display-xl">${esc(day.label)}</h1>
      <div class="sub-light">${esc(day.title)} · ${esc(day.area)}</div>
      ${clock}
    </header>
    <main class="content">
      ${nextBlock}
      <section class="card">
        <div class="card-head"><h3>Heute</h3><a href="#/tag/${day.date}">Ganzer Tag</a></div>
        <ol class="timeline compact">${day.items.map((it) => renderItem(day, it, false, dayPoints(day))).join('')}</ol>
      </section>
      <section class="card card-soft">
        <h3>${icon('bulb', 18)} Tipp für heute</h3>
        <p>${inline(tipOfDay(day))}</p>
      </section>
      <section class="card">
        <h3>${icon('pin', 18)} Treffpunkt, falls wir uns verlieren</h3>
        <p>${inline(day.meetingPoint)}</p>
      </section>
      ${img(day.image, 'day-img')}
    </main>`;
  return { html, title: 'Heute' };
};

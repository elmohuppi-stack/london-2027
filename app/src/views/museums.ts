import { esc, inline } from '../util';
import { museums, museumById, options, optionById, dayByDate, INTEREST_LABEL, galleryKeys, Station, Option } from '../data';
import { icon, img, navButtons, pageHeader } from '../ui';
import type { View } from '../main';

const ORDER = ['nhm', 'science', 'tower', 'towerbridge', 'belfast', 'raf', 'iwm', 'britishmuseum', 'churchill'];

function sorted() {
  return museums.slice().sort((a, b) => {
    const ia = ORDER.indexOf(a.id), ib = ORDER.indexOf(b.id);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || String(a.day || 'z').localeCompare(String(b.day || 'z'));
  });
}

export const museumsView: View = () => {
  const list = sorted();
  const dayName = (d?: string) => { const x = d ? dayByDate(d) : undefined; return x ? `${x.short} ${x.date.slice(8, 10)}.` : 'Option'; };
  const html = `
    ${pageHeader('Museen & Sehenswürdigkeiten', { sub: 'Führer mit Must-see-Route, Tipps und Quiz' })}
    <main class="content">
      <div class="m-grid">${list.map((m) => `
        <a class="m-card" href="#/museum/${m.id}">
          ${img(m.id, 'm-card-img', false) || '<div class="m-card-img ph"></div>'}
          <div class="m-card-body">
            <span class="kicker">${esc(dayName(m.day))}${m.plannedTime ? ' · ' + esc(m.plannedTime) : ''}</span>
            <b>${esc(m.name)}</b>
            ${m.tagline ? `<span class="muted small">${esc(m.tagline)}</span>` : ''}
          </div>
        </a>`).join('') || '<p>Museumsführer werden gerade erstellt …</p>'}
      </div>
      ${options.length ? `<h2 class="section-title">Zusatzprogramm & Optionen</h2>
      <div class="opt-list">${options.map((o) => `
        <a class="opt-card" href="#/option/${o.id}">
          ${img(o.image || o.id, 'opt-img', false) || ''}
          <div><b>${esc(o.name)}</b><div class="muted small">${esc([o.category === 'abend' ? 'Abend' : o.category === 'tauschtag' ? 'Tausch-Tag' : 'Tagesoption', o.interest ? INTEREST_LABEL[o.interest] : '', o.duration].filter(Boolean).join(' · '))}</div></div>
          ${icon('chevron', 18)}
        </a>`).join('')}</div>` : ''}
    </main>`;
  return { html, title: 'Museen' };
};

function station(s: Station, i?: number): string {
  return `<li class="station" data-interest="${esc(s.interest || '')}">
    ${i != null ? `<span class="num">${i + 1}</span>` : `<span class="dot"></span>`}
    <div>
      <b>${esc(s.title)}</b>
      <div class="muted small">${esc([s.where, s.minutes ? s.minutes + ' Min.' : '', s.interest ? INTEREST_LABEL[s.interest] : ''].filter(Boolean).join(' · '))}</div>
      <p class="small">${inline(s.text)}</p>
    </div>
  </li>`;
}

export const museumView: View = (params) => {
  const m = museumById(params[0]);
  if (!m) {
    const o = optionById(params[0]);
    if (o) return optionView([o.id], {});
    return { html: `${pageHeader('Nicht gefunden', { back: '#/museen' })}<main class="content"><p>Dieser Museumsführer wird noch erstellt.</p></main>` };
  }
  const day = m.day ? dayByDate(m.day) : undefined;
  const interests = Array.from(new Set((m.mustSee || []).concat(m.moreTime || []).map((s) => s.interest).filter(Boolean))) as string[];
  const gallery = galleryKeys(m.id);
  const html = `
    <div class="m-hero">
      ${img(m.id, 'm-hero-img') || '<div class="m-hero-img ph"></div>'}
      <a class="icon-btn round" href="${day ? '#/tag/' + day.date : '#/museen'}" aria-label="Zurück">${icon('back', 22)}</a>
    </div>
    <main class="content sheet">
      <div class="kicker">${day ? esc(day.short + ' ' + day.date.slice(8, 10) + '.') : 'Option'}${m.plannedTime ? ' · ' + esc(m.plannedTime) : ''}</div>
      <h1 class="display">${esc(m.name)}</h1>
      ${m.tagline ? `<p class="muted">${esc(m.tagline)}</p>` : ''}
      <div class="facts">
        ${m.hours ? `<div class="fact"><span>Geöffnet</span><b>${esc(m.hours)}</b></div>` : ''}
        ${m.price ? `<div class="fact"><span>Eintritt</span><b>${esc(m.price)}</b></div>` : ''}
        ${m.priceFamily ? `<div class="fact"><span>Familie</span><b>${esc(m.priceFamily)}</b></div>` : ''}
        ${m.duration ? `<div class="fact"><span>Zeit</span><b>${esc(m.duration)}</b></div>` : ''}
      </div>
      ${m.intro ? `<p>${inline(m.intro)}</p>` : ''}
      ${m.sensitive ? `<div class="callout warn">${icon('warn', 18)} ${inline(m.sensitive)}</div>` : ''}
      ${interests.length > 1 ? `<div class="filter" role="group" aria-label="Nach Interesse filtern">
        <button type="button" class="fbtn active" data-f="" aria-pressed="true">Alle</button>
        ${interests.map((i) => `<button type="button" class="fbtn" data-f="${i}" aria-pressed="false">${esc(INTEREST_LABEL[i] || i)}</button>`).join('')}
      </div>` : ''}
      ${m.mustSee && m.mustSee.length ? `<section class="card">
        <div class="card-head"><h2 class="h-card">Must-see in 90 Minuten</h2>${m.floorplanUrl ? `<a href="${esc(m.floorplanUrl)}" target="_blank" rel="noopener">Lageplan ${icon('ext', 14)}</a>` : ''}</div>
        <ol class="stations">${m.mustSee.map((s, i) => station(s, i)).join('')}</ol>
      </section>` : ''}
      ${gallery.length ? `<div class="gallery">${gallery.map((k) => img(k, 'g-img')).join('')}</div>` : ''}
      ${m.moreTime && m.moreTime.length ? `<section class="card">
        <h2 class="h-card">Wenn noch Zeit ist</h2>
        <ul class="stations">${m.moreTime.map((s) => station(s)).join('')}</ul>
      </section>` : ''}
      ${m.ages ? `<h2 class="section-title">Für jeden etwas</h2><div class="ages">${Object.keys(m.ages).map((a) => `<div class="age"><b>${esc(a)} Jahre</b><span class="small">${inline(m.ages![a])}</span></div>`).join('')}</div>` : ''}
      ${m.quiz && m.quiz.length ? `<section class="card card-dark quiz">
        <div class="kicker-light">Quiz für die Kinder</div>
        ${m.quiz.map((q, qi) => `<div class="q" data-q="${qi}">
          <p class="q-text">${esc(q.q)}</p>
          <div class="q-opts">${q.options.map((o, oi) => `<button type="button" class="q-opt" data-ok="${oi === q.answer ? 1 : 0}">${esc(o)}</button>`).join('')}</div>
          <p class="q-explain" hidden>${inline(q.explain || '')}</p>
        </div>`).join('')}
      </section>` : ''}
      ${m.funFacts && m.funFacts.length ? `<section class="card card-soft"><h3>${icon('bulb', 18)} Wusstest du?</h3><ul>${m.funFacts.map((f) => `<li>${inline(f)}</li>`).join('')}</ul></section>` : ''}
      ${m.practical && m.practical.length ? `<section class="card"><h2 class="h-card">Praktisch</h2><dl class="practical">${m.practical.map((p) => `<dt>${esc(p.label)}</dt><dd>${inline(p.text)}</dd>`).join('')}</dl></section>` : ''}
      <section class="card">
        <h2 class="h-card">Anfahrt & Links</h2>
        ${m.address ? `<p class="small">${icon('pin', 16)} ${esc(m.address)}</p>` : ''}
        ${m.station ? `<p class="small">${icon('train', 16)} ${esc(m.station)}</p>` : ''}
        ${navButtons(undefined, m.lat, m.lng, m.name)}
        <div class="link-row">
          ${m.booking && m.booking.url ? `<a href="${esc(m.booking.url)}" target="_blank" rel="noopener">${icon('ticket', 16)} ${esc(m.booking.text || 'Buchen')}</a>` : ''}
          ${m.website ? `<a href="${esc(m.website)}" target="_blank" rel="noopener">${icon('ext', 16)} Website</a>` : ''}
        </div>
      </section>
      ${sourcesBlock(m.sources, m.checked)}
    </main>`;
  return { html, title: m.name, mount: mountMuseum };
};

export function sourcesBlock(sources?: { title: string; url: string }[], checked?: string): string {
  if (!sources || !sources.length) return '';
  return `<details class="sources"><summary>Quellen${checked ? ' · Stand ' + esc(checked.split('-').reverse().join('.')) : ''}</summary><ul>${sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a></li>`).join('')}</ul></details>`;
}

function mountMuseum(root: HTMLElement) {
  const btns = Array.prototype.slice.call(root.querySelectorAll('.fbtn')) as HTMLButtonElement[];
  btns.forEach((b) => b.addEventListener('click', () => {
    const f = b.getAttribute('data-f') || '';
    btns.forEach((x) => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    Array.prototype.forEach.call(root.querySelectorAll('.station'), (s: HTMLElement) => {
      s.classList.toggle('dim', !!f && s.getAttribute('data-interest') !== f);
    });
  }));
  Array.prototype.forEach.call(root.querySelectorAll('.q'), (q: HTMLElement) => {
    Array.prototype.forEach.call(q.querySelectorAll('.q-opt'), (o: HTMLButtonElement) => o.addEventListener('click', () => {
      Array.prototype.forEach.call(q.querySelectorAll('.q-opt'), (x: HTMLButtonElement) => {
        x.disabled = true;
        if (x.getAttribute('data-ok') === '1') x.classList.add('ok');
      });
      if (o.getAttribute('data-ok') !== '1') o.classList.add('wrong');
      const ex = q.querySelector('.q-explain') as HTMLElement;
      if (ex && ex.textContent) ex.hidden = false;
    }));
  });
}

export const optionView: View = (params) => {
  const o: Option | undefined = optionById(params[0]);
  if (!o) return { html: `${pageHeader('Nicht gefunden', { back: '#/museen' })}` };
  const d = o.fitsDay ? dayByDate(o.fitsDay) : undefined;
  const html = `
    ${pageHeader(o.name, { back: '#/museen', kicker: [o.category === 'abend' ? 'Abendprogramm' : o.category === 'tauschtag' ? 'Tausch-Tag' : 'Option', d ? 'passt zu ' + d.short + ' ' + d.date.slice(8, 10) + '.' : ''].filter(Boolean).join(' · ') })}
    <main class="content">
      ${img(o.image || o.id, 'day-img')}
      ${o.text ? `<p>${inline(o.text)}</p>` : ''}
      <div class="facts">
        ${o.hours ? `<div class="fact"><span>Zeiten</span><b>${esc(o.hours)}</b></div>` : ''}
        ${o.price ? `<div class="fact"><span>Preis</span><b>${esc(o.price)}</b></div>` : ''}
        ${o.duration ? `<div class="fact"><span>Dauer</span><b>${esc(o.duration)}</b></div>` : ''}
      </div>
      ${o.tips ? `<div class="tip">${icon('bulb', 18)}<span>${inline(o.tips)}</span></div>` : ''}
      <section class="card">
        ${o.address ? `<p class="small">${icon('pin', 16)} ${esc(o.address)}</p>` : ''}
        ${o.station ? `<p class="small">${icon('train', 16)} ${esc(o.station)}</p>` : ''}
        ${navButtons(undefined, o.lat, o.lng, o.name)}
        ${o.booking && o.booking.url ? `<div class="link-row"><a href="${esc(o.booking.url)}" target="_blank" rel="noopener">${icon('ticket', 16)} ${esc(o.booking.text || 'Buchen / Infos')}</a></div>` : ''}
      </section>
      ${sourcesBlock(o.sources, o.checked)}
    </main>`;
  return { html, title: o.name };
};

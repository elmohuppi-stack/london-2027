import { esc } from '../util';
import { days, dayByDate, Day } from '../data';
import { icon } from '../ui';
import { cached } from '../crypto';
import type { View } from '../main';

function sheet(d: Day): string {
  const priv = cached();
  const phones = priv ? priv.family.filter((f) => f.phone && f.phone.indexOf('[') < 0).slice(0, 3).map((f) => `${esc(f.name)}: ${esc(f.phone)}`).join('<br>') : '';
  const hotel = priv ? priv.bookings.filter((b) => b.type === 'Hotel')[0] : undefined;
  const rows = d.items.map((it) => {
    let line = esc(it.title);
    if (it.route) {
      const rides = it.route.filter((s) => s.mode !== 'walk').map((s) => `${esc(s.mode === 'bus' ? 'Bus ' + s.line : s.line || '')} bis ${esc(s.to || '')}`);
      if (rides.length) line += `<br><span class="ps-sub">${rides.join(', dann ')}</span>`;
    }
    return `<tr><td class="ps-time">${esc(it.time)}</td><td>${line}</td></tr>`;
  }).join('');
  return `<section class="print-sheet">
    <div class="ps-head"><div><div class="ps-kicker">London 2027 · Tag ${d.n}</div><h1>${esc(d.label)}</h1></div><div class="ps-theme">${esc(d.title)}</div></div>
    <table class="ps-table"><tbody>${rows}</tbody></table>
    ${d.evening && d.evening.length ? `<p class="ps-small"><b>Abend:</b> ${d.evening.map((e) => esc(e.id + ': ' + e.title)).join(' oder ')}</p>` : ''}
    <div class="ps-box"><b>Wenn wir uns verlieren:</b> stehen bleiben und anrufen. Treffpunkt: ${esc(d.meetingPoint)}.</div>
    <div class="ps-grid">
      <div><b>Hotel</b><br>44 Norfolk Square<br>London W2 1RT${hotel && hotel.details && hotel.details.indexOf('[') < 0 ? '<br>' + esc(hotel.details) : ''}</div>
      <div><b>Telefon</b><br>${phones || 'Eltern: ______________<br>______________'}<br>Notruf: <b>999</b></div>
    </div>
  </section>`;
}

export const printView: View = (params) => {
  const which = params[0];
  const list = which === 'alle' ? days : [dayByDate(which) || days[0]].filter(Boolean) as Day[];
  const html = `
    <div class="print-toolbar no-print">
      <a class="icon-btn dark" href="${which && which !== 'alle' ? '#/tag/' + which : '#/infos/app'}" aria-label="Zurück">${icon('back', 22)}</a>
      <span>${list.length > 1 ? 'Alle Tagesblätter' : 'Tagesblatt'} · A5/A4</span>
      <button class="btn" type="button" id="do-print">${icon('print', 18)} Drucken</button>
    </div>
    ${!cached() ? '<p class="no-print print-hint">Tipp: Unter Infos → Buchungen entsperren, dann werden Telefonnummern automatisch eingetragen.</p>' : ''}
    <div class="print-pages">${list.map(sheet).join('')}</div>`;
  return { html, title: 'Drucken', bare: true, mount: (root) => {
    const b = root.querySelector('#do-print');
    if (b) b.addEventListener('click', () => window.print());
  } };
};

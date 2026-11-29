import { esc, inline, markdown, load, save, gbp } from '../util';
import { info, checklist, budget, restaurants, days, images } from '../data';
import { icon, pageHeader } from '../ui';
import { unlock, tryAutoUnlock, lock, cached, cryptoAvailable, PrivateData } from '../crypto';
import { OFFLINE_BUILD } from '../assets';
import type { View } from '../main';

const TABS: [string, string][] = [
  ['verkehr', 'Verkehr'], ['buchungen', 'Buchungen'], ['checkliste', 'Checkliste'], ['einreise', 'Einreise'],
  ['handy', 'Handy & Geld'], ['notfall', 'Notfall'], ['essen', 'Essen'], ['budget', 'Budget'], ['packliste', 'Packliste'], ['app', 'Über die App'], ['datenschutz', 'Datenschutz']
];

function tabs(active: string): string {
  return `<nav class="tabs" aria-label="Info-Bereiche">${TABS.map(([id, label]) =>
    `<a href="#/infos/${id}" class="tab${id === active ? ' active' : ''}"${id === active ? ' aria-current="page"' : ''}>${esc(label)}</a>`).join('')}</nav>`;
}

function checklistHtml(): string {
  const done = load<Record<string, boolean>>('checklist', {});
  const n = checklist.filter((c) => done[c.id]).length;
  return `<h2 class="display">Checkliste</h2>
    <p class="muted">${n} von ${checklist.length} erledigt · wird nur auf diesem Gerät gespeichert</p>
    <div class="progress"><span style="width:${checklist.length ? Math.round((n / checklist.length) * 100) : 0}%"></span></div>
    <ul class="checklist">${checklist.map((c) => `
      <li><label class="check"><input type="checkbox" data-id="${esc(c.id)}"${done[c.id] ? ' checked' : ''}>
        <span><span class="when">${esc(c.when)}</span> ${esc(c.text)}${c.url ? ` <a href="${esc(c.url)}" target="_blank" rel="noopener">Link</a>` : ''}</span></label></li>`).join('')}
    </ul>`;
}

function budgetHtml(): string {
  const min = budget.items.reduce((a, b) => a + b.min, 0);
  const max = budget.items.reduce((a, b) => a + b.max, 0);
  const eur = (n: number) => '€' + Math.round(n * budget.rate).toLocaleString('de-DE');
  return `<h2 class="display">Budget</h2>
    <div class="facts"><div class="fact"><span>Gesamt ca.</span><b>${gbp(min)}–${gbp(max)}</b></div><div class="fact"><span>in Euro ca.</span><b>${eur(min)}–${eur(max)}</b></div></div>
    <div class="table-wrap"><table><thead><tr><th>Posten</th><th>£</th></tr></thead><tbody>
    ${budget.items.map((b) => `<tr><td><span class="muted small">${esc(b.cat)}</span><br>${esc(b.text)}${b.todo ? ' <span class="badge">Preis folgt</span>' : ''}</td><td class="num">${b.min === b.max ? gbp(b.min) : gbp(b.min) + '–' + gbp(b.max)}</td></tr>`).join('')}
    </tbody></table></div>
    <p class="muted small">${esc(budget.rateNote)}</p>`;
}

function foodHtml(): string {
  if (!restaurants.length) return '<p>Restaurant-Liste folgt.</p>';
  const meal: Record<string, string> = { fruehstueck: 'Frühstück', mittag: 'Mittag', abend: 'Abend', snack: 'Snack' };
  return `<h2 class="display">Essen</h2>
    <div class="callout">Frühstück im Hotel · Mittag Imbiss oder Meal Deal (Sandwich + Snack + Getränk bei Tesco, Sainsbury's, Boots) · Abends günstig in der Nähe. Budget ca. £90–150 pro Tag für alle. Leitungswasser (tap water) ist kostenlos.</div>
    ${days.map((d) => {
      const list = restaurants.filter((r) => r.day === d.date);
      if (!list.length) return '';
      return `<h3>${esc(d.short)} ${d.date.slice(8, 10)}. · ${esc(d.area)}</h3><div class="food-list">${list.map((r) => `
        <div class="food"><div class="food-head"><b>${esc(r.name)}</b><span class="badge">${esc(meal[r.meal || ''] || r.meal || '')}</span></div>
        <div class="muted small">${esc([r.cuisine, r.pricePP || r.price, r.address].filter(Boolean).join(' · '))}</div>
        ${r.text ? `<div class="small">${inline(r.text)}</div>` : ''}
        <div class="link-row">${r.lat && r.lng ? `<a href="https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}&travelmode=transit" target="_blank" rel="noopener">Route</a>` : ''}${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">Website</a>` : ''}</div></div>`).join('')}</div>`;
    }).join('')}`;
}

function bookingsHtml(data: PrivateData | null): string {
  if (!data) {
    return `<h2 class="display">${icon('lock', 22)} Buchungen</h2>
      <p>Flüge, Hotel, Buchungscodes und Telefonnummern sind verschlüsselt. Bitte das Familien-Passwort eingeben.</p>
      ${cryptoAvailable() ? `<form class="pw-form" id="pw-form">
        <label for="pw">Familien-Passwort</label>
        <input id="pw" type="password" autocomplete="current-password" required>
        <label class="check"><input type="checkbox" id="pw-remember" checked> <span>Auf diesem Gerät merken</span></label>
        <button class="btn" type="submit">Entsperren</button>
        <p class="error" id="pw-error" hidden>Falsches Passwort.</p>
      </form>` : '<div class="callout warn">Dieser Browser unterstützt die Entschlüsselung nicht (HTTPS nötig).</div>'}`;
  }
  return `<h2 class="display">Buchungen</h2>
    <div class="booking-list">${data.bookings.map((b) => `
      <div class="booking">
        <div class="booking-head"><span class="badge">${esc(b.type)}</span><span class="muted small">${esc([b.date ? b.date.slice(8, 10) + '.' + b.date.slice(5, 7) + '.' : '', b.time].filter(Boolean).join(' · '))}</span></div>
        <b>${esc(b.title)}</b>
        ${b.ref ? `<div class="ref">${esc(b.ref)}</div>` : ''}
        ${b.details ? `<div class="small muted">${esc(b.details)}</div>` : ''}
        ${b.url ? `<a href="${esc(b.url)}" target="_blank" rel="noopener" class="small">Ticket / Bestätigung öffnen</a>` : ''}
      </div>`).join('')}</div>
    <h3>${icon('people', 18)} Familie</h3>
    <div class="table-wrap"><table><tbody>${data.family.map((f) => `<tr><td><b>${esc(f.name)}</b><br><span class="muted small">${esc(f.role)}${f.device ? ' · ' + esc(f.device) : ''}</span></td><td>${/^\+?[\d\s]+$/.test(f.phone) ? `<a href="tel:${esc(f.phone.replace(/\s/g, ''))}">${esc(f.phone)}</a>` : esc(f.phone)}</td></tr>`).join('')}</tbody></table></div>
    ${data.notes ? `<p class="muted small">${esc(data.notes)}</p>` : ''}
    <button class="btn btn-soft" type="button" id="pw-lock">${icon('lock', 18)} Sperren</button>`;
}

function appHtml(): string {
  const credits = Object.keys(images).map((k) => images[k]);
  return `<h2 class="display">Über die App</h2>
    <div class="callout">${OFFLINE_BUILD ? '<b>Offline-Version:</b> Diese Datei enthält alles und braucht kein Internet. Die interaktive Karte funktioniert nur mit Netz.' : '<b>Server-Version:</b> Nach dem ersten Öffnen mit Internet funktioniert die App komplett offline. Neue Versionen werden automatisch geladen, wenn Netz da ist.'}</div>
    <h3>Auf dem Startbildschirm installieren</h3>
    <ul><li><b>Android (Chrome):</b> Menü ⋮ → „Zum Startbildschirm hinzufügen“ bzw. „App installieren“.</li>
    <li><b>iPad (Safari):</b> Teilen-Symbol → „Zum Home-Bildschirm“.</li></ul>
    ${!OFFLINE_BUILD ? `<h3>Offline-Version als Datei</h3><p>Eine einzelne HTML-Datei zum Weitergeben (z. B. per Messenger oder USB): <a href="london-2027-offline.html" download>london-2027-offline.html herunterladen</a></p>` : ''}
    <h3>Ausdrucken</h3><p>Für die Nokia-Handys: <a href="#/druck/alle">alle Tagesblätter drucken</a>.</p>
    <h3>Bildnachweise</h3>
    ${credits.length ? `<ul class="credits">${credits.map((c) => `<li>${esc(c.alt || c.title || c.file)} – ${esc(c.author || 'unbekannt')}, ${esc(c.license || '')}${c.source ? ` (<a href="${esc(c.source)}" target="_blank" rel="noopener">Wikimedia Commons</a>)` : ''}</li>`).join('')}</ul>` : '<p class="muted">Bilder folgen.</p>'}
    <p class="muted small">Karten: OpenFreeMap, © OpenMapTiles, Daten © OpenStreetMap-Mitwirkende. Alle Angaben ohne Gewähr – Öffnungszeiten und Preise vor der Reise prüfen.</p>`;
}

export const infosView: View = (params) => {
  const tab = params[0] || 'verkehr';
  let body = '';
  if (info[tab]) body = `<article class="md">${markdown(info[tab])}</article>`;
  else if (tab === 'checkliste') body = checklistHtml();
  else if (tab === 'budget') body = budgetHtml();
  else if (tab === 'essen') body = foodHtml();
  else if (tab === 'buchungen') body = `<div id="bookings">${bookingsHtml(cached())}</div>`;
  else if (tab === 'app') body = appHtml();
  else body = '<p>Nicht gefunden.</p>';
  const html = `${pageHeader('Infos', { extra: tabs(tab) })}<main class="content">${body}</main>`;
  return { html, title: 'Infos', mount: (root) => mountInfos(root, tab) };
};

function mountInfos(root: HTMLElement, tab: string) {
  if (tab === 'checkliste') {
    Array.prototype.forEach.call(root.querySelectorAll('.checklist input'), (cb: HTMLInputElement) => cb.addEventListener('change', () => {
      const done = load<Record<string, boolean>>('checklist', {});
      done[cb.getAttribute('data-id') || ''] = cb.checked;
      save('checklist', done);
      const n = checklist.filter((c) => done[c.id]).length;
      const p = root.querySelector('.progress span') as HTMLElement;
      if (p) p.style.width = Math.round((n / checklist.length) * 100) + '%';
      const m = root.querySelector('.content > .muted') as HTMLElement;
      if (m) m.textContent = `${n} von ${checklist.length} erledigt · wird nur auf diesem Gerät gespeichert`;
    }));
  }
  if (tab === 'buchungen') {
    const box = root.querySelector('#bookings') as HTMLElement;
    const wire = () => {
      const form = box.querySelector('#pw-form') as HTMLFormElement | null;
      if (form) form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const pw = (box.querySelector('#pw') as HTMLInputElement).value;
        const remember = (box.querySelector('#pw-remember') as HTMLInputElement).checked;
        const btn = form.querySelector('button') as HTMLButtonElement;
        btn.disabled = true; btn.textContent = 'Prüfe …';
        try {
          const data = await unlock(pw, remember);
          box.innerHTML = bookingsHtml(data); wire();
        } catch (err) {
          btn.disabled = false; btn.textContent = 'Entsperren';
          const el = box.querySelector('#pw-error') as HTMLElement;
          const msg = err instanceof Error ? err.message : '';
          el.textContent = /nicht gefunden|Keine Daten/.test(msg) ? 'In dieser Version sind noch keine Buchungsdaten enthalten.' : 'Falsches Passwort.';
          el.hidden = false;
        }
      });
      const lk = box.querySelector('#pw-lock');
      if (lk) lk.addEventListener('click', () => { lock(); box.innerHTML = bookingsHtml(null); wire(); });
    };
    wire();
    if (!cached()) tryAutoUnlock().then((d) => { if (d) { box.innerHTML = bookingsHtml(d); wire(); } });
  }
}

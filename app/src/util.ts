// Hilfsfunktionen: Escaping, Mini-Markdown, Zeit, Speicher

export function esc(s: unknown): string {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Inline-Markdown: **fett**, *kursiv*, [Link](url) – Eingabe wird zuerst escaped */
export function inline(s: string): string {
  let out = esc(s);
  out = out.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[^*])\*([^*]+?)\*/g, '$1<em>$2</em>');
  out = out.replace(/\[([^\]]+)\]\(((?:https?:\/\/|#)[^)\s]+)\)/g, (_m, t, u) => {
    const ext = u.charAt(0) !== '#';
    return `<a href="${u}"${ext ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;
  });
  return out;
}

/** Kleiner Markdown-Renderer für die Info-Seiten (Überschriften, Listen, Tabellen, Zitate, Absätze) */
export function markdown(src: string): string {
  const lines = src.replace(/\r/g, '').split('\n');
  const html: string[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^(#{1,4})\s+(.*)$/))) {
      const lvl = Math.min(m[1].length + 1, 5);
      html.push(`<h${lvl}>${inline(m[2])}</h${lvl}>`);
      i++; continue;
    }
    if (line.startsWith('>')) {
      const buf: string[] = [];
      while (i < lines.length && lines[i].startsWith('>')) { buf.push(lines[i].replace(/^>\s?/, '')); i++; }
      html.push(`<div class="callout">${inline(buf.join(' '))}</div>`);
      continue;
    }
    if (line.startsWith('|')) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith('|')) {
        const cells = lines[i].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
        if (!cells.every((c) => /^:?-{2,}:?$/.test(c))) rows.push(cells);
        i++;
      }
      const [head, ...body] = rows;
      html.push('<div class="table-wrap"><table><thead><tr>' + head.map((c) => `<th>${inline(c)}</th>`).join('') +
        '</tr></thead><tbody>' + body.map((r) => '<tr>' + r.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') +
        '</tbody></table></div>');
      continue;
    }
    if (/^(\s*)([-*]|\d+\.)\s+/.test(line)) {
      const ordered = /^\s*\d+\./.test(line);
      const items: string[] = [];
      while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*([-*]|\d+\.)\s+/, ''));
        i++;
      }
      const tag = ordered ? 'ol' : 'ul';
      html.push(`<${tag}>` + items.map((t) => `<li>${inline(t)}</li>`).join('') + `</${tag}>`);
      continue;
    }
    const buf: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#|>|\||\s*([-*]|\d+\.)\s)/.test(lines[i])) { buf.push(lines[i]); i++; }
    html.push(`<p>${inline(buf.join(' '))}</p>`);
  }
  return html.join('\n');
}

// ---------- Zeit ----------

export const TRIP_START = '2027-03-21';
export const TRIP_END = '2027-03-26';

/** Aktuelle Zeit in London als {date:'YYYY-MM-DD', time:'HH:MM', minutes} – mit optionaler Simulation */
export function londonNow(sim?: string | null): { date: string; time: string; minutes: number; real: Date } {
  if (sim) {
    const [d, t = '09:00'] = sim.split('T');
    return { date: d, time: t.slice(0, 5), minutes: toMin(t), real: new Date() };
  }
  const now = new Date();
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(now);
    const get = (t: string) => (parts.find((p) => p.type === t) || { value: '00' }).value;
    const hh = get('hour') === '24' ? '00' : get('hour');
    const time = `${hh}:${get('minute')}`;
    return { date: `${get('year')}-${get('month')}-${get('day')}`, time, minutes: toMin(time), real: now };
  } catch {
    const p = (n: number) => (n < 10 ? '0' : '') + n;
    const time = `${p(now.getHours())}:${p(now.getMinutes())}`;
    return { date: `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`, time, minutes: toMin(time), real: now };
  }
}

export function germanTime(londonTime: string): string {
  const m = (toMin(londonTime) + 60) % 1440;
  const p = (n: number) => (n < 10 ? '0' : '') + n;
  return `${p(Math.floor(m / 60))}:${p(m % 60)}`;
}

export function toMin(t: string): number {
  const [h, m] = t.split(':').map((x) => parseInt(x, 10));
  return (h || 0) * 60 + (m || 0);
}

export function daysBetween(a: string, b: string): number {
  const da = Date.UTC(+a.slice(0, 4), +a.slice(5, 7) - 1, +a.slice(8, 10));
  const db = Date.UTC(+b.slice(0, 4), +b.slice(5, 7) - 1, +b.slice(8, 10));
  return Math.round((db - da) / 86400000);
}

// ---------- Speicher (immer mit try/catch) ----------

export function load<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem('ldn27:' + key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function save(key: string, value: unknown): void {
  try {
    localStorage.setItem('ldn27:' + key, JSON.stringify(value));
  } catch {
    /* ignorieren */
  }
}

export function gbp(n: number): string {
  return '£' + Math.round(n).toLocaleString('de-DE');
}

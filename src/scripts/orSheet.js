// Draws an OR Verify label sheet (Medium A stock) as HTML, the way the printer
// prints it: drug and concentration, the preparer's initials with the date and
// time, a reminder line, and two 2D barcodes on each label.

export const SHEET = { cellW: 230, cellH: 46, gap: 4, pad: 8, liner: 34 };
SHEET.w = SHEET.pad * 2 + SHEET.cellW * 2 + SHEET.gap + SHEET.liner;
SHEET.h = (rows) => SHEET.pad * 2 + rows * SHEET.cellH + (rows - 1) * SHEET.gap;

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const p2 = (n) => String(n).padStart(2, '0');
export const stamp = (t) => `${p2(t.getMonth() + 1)}/${p2(t.getDate())}/${p2(t.getFullYear() % 100)} @ ${p2(t.getHours())}:${p2(t.getMinutes())}`;

// A small 2D barcode look (finder pattern on two sides, data inside), seeded by text.
function code(seed, size) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const n = 10, m = size / n;
  let r = '';
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      let on;
      if (x === 0 || y === n - 1) on = true;
      else if (y === 0) on = x % 2 === 0;
      else if (x === n - 1) on = y % 2 === 1;
      else { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; on = (h >>> 0) % 100 < 48; }
      if (on) r += `<rect x="${(x * m).toFixed(2)}" y="${(y * m).toFixed(2)}" width="${m.toFixed(2)}" height="${m.toFixed(2)}"/>`;
    }
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true" style="display:block;fill:#000;background:#fff">${r}</svg>`;
}

const fitName = (t) => Math.max(10.5, Math.min(15, Math.floor(178 / (Math.max(t.length, 1) * 0.58))));

export function cell(name, bg, initials, when) {
  const { cellW: W, cellH: H } = SHEET;
  const base = `position:relative;width:${W}px;height:${H}px;background:${bg};border-radius:3px;box-shadow:0 0 0 1px rgba(0,0,0,.12);overflow:hidden;box-sizing:border-box`;
  if (!name) return `<div style="${base}"></div>`;
  const barInk = bg.toUpperCase() === '#FFFFFF' ? '#FFFFFF' : bg;
  return `<div style="${base};display:flex;gap:6px;padding:4px 6px 4px 5px;color:#000;font-family:Arial,Helvetica,sans-serif">`
    + `<div style="display:flex;flex-direction:column;justify-content:space-between;flex:none">${code(name + 'a', 17)}${code(name + 'b', 17)}</div>`
    + `<div style="min-width:0;display:flex;flex-direction:column;justify-content:space-between">`
    + `<div style="font-size:${fitName(name)}px;font-weight:700;line-height:1.05;white-space:nowrap">${esc(name)}</div>`
    + `<div style="font-size:11px;font-weight:700;line-height:1.05;white-space:nowrap">${esc(initials)}&nbsp; ${esc(stamp(when))}</div>`
    + `<div style="background:#000;color:${barInk};font-size:8px;font-weight:700;line-height:1.3;padding:0 4px;white-space:nowrap;width:fit-content">${esc(initials)}: Start use w/in 1 hr of vial transfer.</div>`
    + `</div></div>`;
}

// The whole sheet. rows: [[name, color], [name, color]][]
export function sheet(rows, { initials = 'JD', when = new Date(), size = 'Medium A' } = {}) {
  const { pad, gap, liner, w } = SHEET;
  const h = SHEET.h(rows.length);
  const grid = rows.map((r) => r.map(([n, c]) => cell(n, c, initials, when)).join('')).join('');
  return `<div style="position:relative;width:${w}px;height:${h}px;background:#F2F0EA;border-radius:6px;box-shadow:0 1px 2px rgba(0,0,0,.18);box-sizing:border-box;padding:${pad}px;display:flex;gap:${pad}px">`
    + `<div style="display:grid;grid-template-columns:repeat(2,${SHEET.cellW}px);gap:${gap}px">${grid}</div>`
    + `<div style="width:${liner - pad}px;border-left:1px dashed #C9C4B8;display:flex;align-items:center;justify-content:center"><span style="writing-mode:vertical-rl;transform:rotate(180deg);font:700 12px Arial,Helvetica,sans-serif;letter-spacing:.12em;color:#8A8578">${esc(size)}</span></div>`
    + `</div>`;
}

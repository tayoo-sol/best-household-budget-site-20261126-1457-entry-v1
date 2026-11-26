// Charts drawn as plain SVG and HTML — no library, no network.

import { money, moneyShort } from './format.js';

export const PALETTE = [
  '#1d5c46', '#c98a2e', '#4a7d8c', '#8a5a83', '#b4552d', '#6b8e23',
  '#2f6690', '#a67c52', '#5b7a5e', '#96613d', '#3e7a6e', '#7d9b76',
];

export function donutChart(parts, total, size) {
  const s = size || 220;
  const r = 80;
  const c = 2 * Math.PI * r;
  const cx = s / 2;
  const cy = s / 2;
  let offset = 0;
  const rings = parts
    .filter((p) => p.value > 0)
    .map((p, i) => {
      const frac = total > 0 ? p.value / total : 0;
      const len = frac * c;
      const dash = `${len.toFixed(2)} ${(c - len).toFixed(2)}`;
      const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${PALETTE[i % PALETTE.length]}" stroke-width="26" stroke-dasharray="${dash}" stroke-dashoffset="${(-offset).toFixed(2)}" />`;
      offset += len;
      return el;
    })
    .join('');
  return `<svg class="donut" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" role="img" aria-label="Spending by category, total ${money(total)}"><g transform="rotate(-90 ${cx} ${cy})">${rings}</g><text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">${moneyShort(total)}</text><text x="${cx}" y="${cy + 20}" text-anchor="middle" class="donut-label">spent</text></svg>`;
}

export function monthBars(months) {
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spent)), 1);
  const rows = months
    .map((m) => {
      const incomeH = Math.round((m.income / max) * 120);
      const spentH = Math.round((m.spent / max) * 120);
      return `<div class="month-col"><div class="month-bars"><div class="month-bar income" style="height:${incomeH}px" title="Income ${money(m.income)}"></div><div class="month-bar spent" style="height:${spentH}px" title="Spent ${money(m.spent)}"></div></div><div class="month-label">${m.label}</div><div class="month-figures">${moneyShort(m.spent)}</div></div>`;
    })
    .join('');
  return `<div class="months" role="img" aria-label="Income and spending for the last six months">${rows}</div>
  <p class="legend"><span class="swatch income"></span> Income <span class="swatch spent"></span> Spent</p>`;
}

export function splitBar(segments) {
  const total = segments.reduce((sum, s) => sum + s.amount, 0);
  const cells = segments
    .map((s) => {
      const w = total > 0 ? (s.amount / total) * 100 : 0;
      return `<div class="split-cell" style="width:${w.toFixed(1)}%;background:${s.color}" title="${s.label} ${money(s.amount)}"></div>`;
    })
    .join('');
  return `<div class="splitbar" role="img" aria-label="Budget split: needs, wants, savings and unspent">${cells}</div>`;
}

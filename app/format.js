// Small formatting helpers shared by every view.

export function money(n) {
  const v = Number(n) || 0;
  return '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyShort(n) {
  const v = Number(n) || 0;
  if (v >= 1000) return '$' + (v / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  return money(v);
}

export function pct(n) {
  return Math.round((Number(n) || 0) * 100) + '%';
}

export function pctOne(n) {
  return ((Number(n) || 0) * 100).toFixed(1) + '%';
}

export function shortDate(iso) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const parts = String(iso).split('-');
  if (parts.length !== 3) return String(iso);
  const m = Number(parts[1]);
  const d = Number(parts[2]);
  return (months[m - 1] || '') + ' ' + d;
}

export function clamp(n, lo, hi) {
  return Math.min(hi, Math.max(lo, Number(n) || 0));
}

export function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Hand-rolled SVG charts — no library, no network. Each builder returns an
// inline SVG string plus a visually-hidden data table is rendered by the
// caller (see views.js), so every chart is readable without the picture.

function niceTicks(values, count = 4) {
  const lo = Math.min(0, ...values);
  const hi = Math.max(...values);
  const span = hi - lo || 1;
  const step = span / count;
  return Array.from({ length: count + 1 }, (_, i) => lo + step * i);
}

function fmt(v) {
  return Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/\.?0+$/, "");
}

// Vertical bars. points: [{year, v}]. Negative bars grow down from zero.
export function barSvg(points, { height = 180, unit = "%" } = {}) {
  const W = 560, H = height, padL = 44, padB = 26, padT = 14;
  const vals = points.map((p) => p.v);
  const lo = Math.min(0, ...vals), hi = Math.max(...vals);
  const plotH = H - padT - padB, plotW = W - padL - 12;
  const y = (v) => padT + (hi - v) / (hi - lo || 1) * plotH;
  const slot = plotW / points.length;
  const bw = Math.min(46, slot * 0.6);
  let bars = "";
  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    const x = padL + slot * i + (slot - bw) / 2;
    const top = y(Math.max(0, p.v)), bot = y(Math.min(0, p.v));
    const fill = p.v < 0 ? "#b3402e" : "#0f766e";
    bars += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, bot - top).toFixed(1)}" rx="3" fill="${fill}"/>` +
      `<text x="${(x + bw / 2).toFixed(1)}" y="${(top - 5).toFixed(1)}" text-anchor="middle" font-size="11" fill="#1f2a2a">${fmt(p.v)}${unit}</text>` +
      `<text x="${(x + bw / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#5b6b6b">${p.year}</text>`;
  }
  const zero = y(0);
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart, ${points[0].year} to ${points[points.length - 1].year}"><line x1="${padL}" y1="${zero}" x2="${W - 12}" y2="${zero}" stroke="#94a3a3" stroke-width="1"/>${bars}</svg>`;
}

// Line chart with dots and end labels. points: [{year, v}].
export function lineSvg(points, { height = 180, unit = "%" } = {}) {
  const W = 560, H = height, padL = 44, padB = 26, padT = 16;
  const vals = points.map((p) => p.v);
  const lo = Math.min(...vals), hi = Math.max(...vals);
  const pad = (hi - lo || 1) * 0.15;
  const y = (v) => padT + (hi + pad - v) / (hi - lo + 2 * pad || 1) * (H - padT - padB);
  const x = (i) => padL + (i / (points.length - 1)) * (W - padL - 24);
  const path = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(" ");
  const dots = points.map((p, i) =>
    `<circle cx="${x(i).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="4" fill="#0f766e" stroke="#fff" stroke-width="1.5"/>` +
    `<text x="${x(i).toFixed(1)}" y="${(y(p.v) - 9).toFixed(1)}" text-anchor="middle" font-size="11" fill="#1f2a2a">${fmt(p.v)}${unit}</text>` +
    `<text x="${x(i).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#5b6b6b">${p.year}</text>`).join("");
  const ticks = niceTicks(vals).map((t) =>
    `<text x="${padL - 6}" y="${(y(t) + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#8a9797">${fmt(t)}</text>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart, ${points[0].year} to ${points[points.length - 1].year}">${ticks}<path d="${path}" fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}</svg>`;
}

// Horizontal 100% share bars. rows: [{name, share}].
export function shareSvg(rows, { height = 200 } = {}) {
  const W = 560, rowH = Math.floor(height / rows.length), barH = 16;
  let out = "";
  rows.forEach((r, i) => {
    const y = i * rowH + 8;
    const w = (r.share / 100) * (W - 190);
    out += `<text x="0" y="${y + 12}" font-size="12" fill="#1f2a2a">${r.name}</text>` +
      `<rect x="190" y="${y}" width="${Math.max(2, w).toFixed(1)}" height="${barH}" rx="3" fill="${i === rows.length - 1 ? "#c98a1b" : "#0f766e"}"/>` +
      `<text x="${(192 + Math.max(2, w)).toFixed(1)}" y="${y + 12}" font-size="12" fill="#1f2a2a">${r.share}%</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${height}" role="img" aria-label="Share of GDP by sector">${out}</svg>`;
}

// Grouped bars for two series (exports vs imports). rows: [{year, a, b}].
export function pairedSvg(rows, { height = 200 } = {}) {
  const W = 560, H = height, padL = 44, padB = 26, padT = 16;
  const hi = Math.max(...rows.flatMap((r) => [r.a, r.b]));
  const y = (v) => padT + (1 - v / hi) * (H - padT - padB);
  const slot = (W - padL - 12) / rows.length, bw = Math.min(26, slot * 0.28);
  let out = "";
  rows.forEach((r, i) => {
    const cx = padL + slot * i + slot / 2;
    out += `<rect x="${(cx - bw - 3).toFixed(1)}" y="${y(r.a).toFixed(1)}" width="${bw}" height="${(H - padB - y(r.a)).toFixed(1)}" rx="2" fill="#0f766e"/>` +
      `<rect x="${(cx + 3).toFixed(1)}" y="${y(r.b).toFixed(1)}" width="${bw}" height="${(H - padB - y(r.b)).toFixed(1)}" rx="2" fill="#c98a1b"/>` +
      `<text x="${cx.toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#5b6b6b">${r.year}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Exports and imports by year">${out}</svg>` +
    `<p class="legend"><span class="sw teal"></span>Exports <span class="sw amber"></span>Imports (US$ billion)</p>`;
}

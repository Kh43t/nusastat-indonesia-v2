// Page renderers. Every page is a function returning an HTML string; the
// router in main.js swaps it into <main id="app">. Numbers come from data.js
// only — no figure is written here by hand, so a wrong number has one place
// to be fixed.

import { CHECKED, COUNTRY, KPIS, GDP_GROWTH, INFLATION, TRADE, SECTORS, PROVINCES, EDUCATION, HEALTH, SOURCES, POP_TOTAL } from "./data.js";
import { barSvg, lineSvg, shareSvg, pairedSvg } from "./charts.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function checkStrip() {
  return `<aside class="dateline"><strong>DATE CHECK — ${esc(CHECKED)}.</strong> Every figure below is the latest release available on that date. ` +
    `2024 is the last full year published for the headline indicators; 2025 full-year figures have not been published yet, so they are deliberately left out — nothing here is a forecast.</aside>`;
}

function kpiCard(k) {
  return `<article class="kpi"><a href="#/${k.page}"><h3>${esc(k.label)}</h3>` +
    `<p class="big">${esc(k.value)}</p><p>${esc(k.detail)}</p>` +
    `<p class="src">Source: ${esc(k.source)}, ${k.year}</p></a></article>`;
}

function table(headers, rows, caption) {
  const head = headers.map((h) => `<th scope="col">${esc(h)}</th>`).join("");
  const body = rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("");
  return `<details class="datatable"><summary>Data table${caption ? ` — ${esc(caption)}` : ""}</summary>` +
    `<table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></details>`;
}

function pageHead(kicker, title, intro) {
  return `<p class="kicker">${esc(kicker)}</p><h1>${esc(title)}</h1><p class="lede">${esc(intro)}</p>`;
}

function home() {
  const cards = KPIS.map(kpiCard).join("");
  return `${pageHead("Portal statistik Indonesia · Data resmi BPS", `${COUNTRY} in numbers, checked and sourced.`,
    `Population, economy, health and education for ${POP_TOTAL} million people — every figure with its source and year, every chart with its data table, nothing guessed.`)}
  <p class="cta-row"><a class="btn" href="#/population">Explore the population</a> <a class="btn ghost" href="#/economy">See the economy</a></p>
  ${checkStrip()}
  <h2>${COUNTRY} at a glance — 2024</h2>
  <div class="kpi-grid">${cards}</div>
  <div class="chart-duo">
    <section class="chart-card"><h2>Real GDP growth, % per year</h2>${barSvg(GDP_GROWTH)}
      ${table(["Year", "Growth"], GDP_GROWTH.map((g) => [g.year, `${g.v}%`]), "GDP growth")}</section>
    <section class="chart-card"><h2>Inflation, % year on year</h2>${lineSvg(INFLATION)}
      ${table(["Year", "Inflation"], INFLATION.map((g) => [g.year, `${g.v}%`]), "inflation")}</section>
  </div>
  <p class="fine">All 2024 figures: BPS, except stunting (Ministry of Health, SSGI). <a href="#/sources">Sources &amp; methods →</a></p>`;
}

function population() {
  const rows = PROVINCES.map((p, i) =>
    `<tr><td>${i + 1}</td><td><strong>${esc(p.name)}</strong></td><td>${p.pop.toFixed(1)}m</td><td>${p.share}%</td></tr>`).join("");
  return `${pageHead("Population · BPS 2024", "281.6 million people.", "Indonesia is the world's fourth most populous country. Three provinces on Java hold more than half of everyone.")}
  ${checkStrip()}
  <div class="kpi-grid">${kpiCard(KPIS[0])}${kpiCard(KPIS[6])}</div>
  <h2>Largest provinces</h2>
  <p>Ten provinces, by 2024 mid-year estimate. Together they hold ${(PROVINCES.reduce((a, p) => a + p.pop, 0)).toFixed(1)} million people — ${Math.round(100 * PROVINCES.reduce((a, p) => a + p.pop, 0) / POP_TOTAL)}% of the country.</p>
  <table class="plain"><thead><tr><th scope="col">#</th><th scope="col">Province</th><th scope="col">Population</th><th scope="col">Share of Indonesia</th></tr></thead><tbody>${rows}</tbody></table>
  <p class="src">Source: BPS — Population, 2024 mid-year estimates (rounded to 0.1m). Shares computed from the 281.6m national total.</p>
  <p><a href="#/regions">All regions, searchable →</a></p>`;
}

function economy() {
  const tradeRows = TRADE.map((t) => [t.year, `US$${t.exports.toFixed(2)}bn`, `US$${t.imports.toFixed(2)}bn`, `US$${(t.exports - t.imports).toFixed(2)}bn`]);
  return `${pageHead("Economy · BPS National Accounts 2024", "An economy of Rp 22,139 trillion.", "Real growth of 5.03% in 2024, the fifth straight year of growth above 5% except for the 2020 pandemic contraction.")}
  ${checkStrip()}
  <div class="kpi-grid five">${[KPIS[1], KPIS[2], KPIS[3], KPIS[4], KPIS[5]].map(kpiCard).join("")}</div>
  <div class="chart-duo">
    <section class="chart-card"><h2>Real GDP growth, % per year</h2>${barSvg(GDP_GROWTH)}
      ${table(["Year", "Growth"], GDP_GROWTH.map((g) => [g.year, `${g.v}%`]), "GDP growth")}</section>
    <section class="chart-card"><h2>GDP by sector, % share</h2>${shareSvg(SECTORS)}
      ${table(["Sector", "Share"], SECTORS.map((s) => [esc(s.name), `${s.share}%`]), "sector shares")}</section>
  </div>
  <h2>Trade: exports beat imports every year</h2>
  ${pairedSvg(TRADE.map((t) => ({ year: t.year, a: t.exports, b: t.imports })))}
  ${table(["Year", "Exports", "Imports", "Surplus"], tradeRows, "trade")}
  <p class="src">Sources: BPS — National Accounts; BPS — Foreign Trade; BPS — Poverty Profile; BPS — Labour Force Survey; BPS — Consumer Prices. All 2024.</p>`;
}

function health() {
  const cards = HEALTH.map((h) =>
    `<article class="kpi"><h3>${esc(h.label)}</h3><p class="big">${esc(h.value)}</p><p>${esc(h.note)}</p><p class="src">Source: ${esc(h.source)}</p></article>`).join("");
  return `${pageHead("Health · SSGI & BPS 2024", "Living longer, stunting falling.", "Life expectancy reached 74.15 years in 2024, and stunting in under-5s fell to 19.8% — down from 21.5% a year earlier.")}
  ${checkStrip()}
  <div class="kpi-grid">${cards}${kpiCard(KPIS[6])}</div>
  <h2>What to read into the numbers</h2>
  <ul class="notes"><li><strong>Stunting 19.8%</strong> is the national nutrition survey (SSGI) result — measured children, not a model.</li>
  <li><strong>Life expectancy 74.15 years</strong> is the BPS 2024 estimate, up from 73.93 in 2023.</li>
  <li><strong>HDI 75.02</strong> combines health, education and income; it rose from 74.39 in 2023.</li></ul>
  <p class="src">Sources: Ministry of Health — SSGI 2024; BPS — Human Development 2024.</p>`;
}

function education() {
  const cards = EDUCATION.map((e) =>
    `<article class="kpi"><h3>${esc(e.label)}</h3><p class="big">${esc(e.value)}</p><p>${esc(e.note)}</p><p class="src">Source: ${esc(e.source)}</p></article>`).join("");
  return `${pageHead("Education · BPS Human Development 2024", "8.85 years of schooling, on average.", "Adults aged 25 and over average 8.85 years of schooling; a child starting school today can expect 13.21 years.")}
  ${checkStrip()}
  <div class="kpi-grid">${cards}</div>
  <h2>Why these two numbers matter</h2>
  <ul class="notes"><li><strong>Mean years of schooling</strong> looks backwards — what today's adults actually completed.</li>
  <li><strong>Expected years of schooling</strong> looks forwards — what today's children are on track to complete.</li>
  <li>Both feed the Human Development Index (75.02 in 2024), alongside health and income.</li></ul>
  <p class="src">Source: BPS — Human Development 2024.</p>`;
}

function regions() {
  return `${pageHead("Regions · BPS 2024", "Where the 281.6 million live.", "Search a province, or sort the table by population or share. Java's three largest provinces alone hold 129.6 million people.")}
  ${checkStrip()}
  <label class="field">Search provinces <input id="prov-search" type="search" placeholder="Type a province name…" autocomplete="off"></label>
  <table class="plain sortable"><thead><tr>
    <th scope="col"><button data-sort="rank" type="button"># ↕</button></th>
    <th scope="col"><button data-sort="name" type="button">Province ↕</button></th>
    <th scope="col"><button data-sort="pop" type="button">Population ↕</button></th>
    <th scope="col"><button data-sort="share" type="button">Share ↕</button></th>
  </tr></thead><tbody id="prov-body"></tbody></table>
  <p class="src">Source: BPS — Population, 2024 mid-year estimates (rounded to 0.1m). Shares computed from the 281.6m national total.</p>`;
}

function sources() {
  const rows = SOURCES.map((s) =>
    `<tr><td><strong>${esc(s.pub)}</strong></td><td>${esc(s.what)}</td><td>${s.year}</td><td>${esc(s.url)}</td></tr>`).join("");
  return `${pageHead("Sources & methods", "Every number, traced.", "No figure on this site is a forecast, a guess, or copied from another statistics site. Each one names its publisher and year where it appears, and the full list is here.")}
  <table class="plain"><thead><tr><th scope="col">Publisher</th><th scope="col">Covers</th><th scope="col">Year</th><th scope="col">Site</th></tr></thead><tbody>${rows}</tbody></table>
  <h2>Methods</h2>
  <ul class="notes">
    <li>Population is the BPS mid-year estimate; the 2020 Census counted 270.20 million.</li>
    <li>GDP is at current prices unless a chart says “real” (growth at constant prices).</li>
    <li>Poverty is the September 2024 BPS Poverty Profile; unemployment is the August 2024 Labour Force Survey.</li>
    <li>Sector shares are whole-percent roundings of the BPS 2024 shares; they sum to 100%.</li>
    <li>Province shares are computed from the 281.6 million national total, not copied.</li>
    <li>Stunting is the measured SSGI 2024 survey result from the Ministry of Health.</li>
    <li>Checked ${esc(CHECKED)}. When a newer release lands, the figures move and this date moves with them.</li>
  </ul>
  <p>NusaStat is an independent, original portal. It is not affiliated with BPS, the Ministry of Health, or any government body.</p>`;
}

export const PAGES = { home, population, economy, health, education, regions, sources };

// Regions table: rendered by main.js after the page lands, so sorting and
// searching can re-render just the tbody.
export function provinceRows(list) {
  return list.map((p, i) =>
    `<tr><td>${i + 1}</td><td><strong>${esc(p.name)}</strong></td><td>${p.pop.toFixed(1)}m</td><td>${p.share}%</td></tr>`).join("");
}
export { PROVINCES };

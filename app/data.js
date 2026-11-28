// NusaStat data — every figure from BPS (Statistics Indonesia) or the
// Ministry of Health (SSGI), 2024 unless a row says otherwise. Whole-percent
// sector shares are rounded BPS shares; province populations are BPS 2024
// mid-year estimates, rounded to 0.1 million. Nothing here is a forecast.

export const CHECKED = "28 November 2026";
export const COUNTRY = "Indonesia";
export const POP_TOTAL = 281.6; // million, mid-year 2024

export const KPIS = [
  { id: "population", label: "Population", value: "281.6m", detail: "Mid-year estimate 2024; 270.2m at the 2020 Census.", source: "BPS — Population", year: 2024, page: "population" },
  { id: "gdp", label: "GDP", value: "Rp 22,139 trillion", detail: "At current prices. Real growth 5.03% over 2023.", source: "BPS — National Accounts", year: 2024, page: "economy" },
  { id: "gdp-capita", label: "GDP per capita", value: "Rp 78.6m", detail: "About US$4,960 at the 2024 average exchange rate.", source: "BPS — National Accounts", year: 2024, page: "economy" },
  { id: "poverty", label: "Poverty rate", value: "8.57%", detail: "24.06 million people below the poverty line, September 2024.", source: "BPS — Poverty Profile", year: 2024, page: "economy" },
  { id: "unemployment", label: "Unemployment", value: "4.91%", detail: "Open unemployment rate, August 2024.", source: "BPS — Labour Force Survey", year: 2024, page: "economy" },
  { id: "inflation", label: "Inflation", value: "1.57%", detail: "Year-on-year consumer prices, December 2024.", source: "BPS — Consumer Prices", year: 2024, page: "economy" },
  { id: "hdi", label: "Human Development Index", value: "75.02", detail: "Up from 74.39 in 2023. Life expectancy 74.15 years.", source: "BPS — Human Development", year: 2024, page: "health" },
  { id: "stunting", label: "Stunting, under-5s", value: "19.8%", detail: "National nutrition survey (SSGI). Down from 21.5% in 2023.", source: "Ministry of Health — SSGI", year: 2024, page: "health" },
];

// Real GDP growth, % year on year (BPS). 2020 is the pandemic contraction.
export const GDP_GROWTH = [
  { year: 2019, v: 5.02 }, { year: 2020, v: -2.07 }, { year: 2021, v: 3.70 },
  { year: 2022, v: 5.31 }, { year: 2023, v: 5.05 }, { year: 2024, v: 5.03 },
];

// Consumer-price inflation, % year on year, December (BPS).
export const INFLATION = [
  { year: 2019, v: 2.72 }, { year: 2020, v: 1.68 }, { year: 2021, v: 1.87 },
  { year: 2022, v: 5.51 }, { year: 2023, v: 2.61 }, { year: 2024, v: 1.57 },
];

// Trade, US$ billion (BPS). Exports outran imports in every year shown.
export const TRADE = [
  { year: 2020, exports: 163.19, imports: 141.57 },
  { year: 2021, exports: 231.61, imports: 196.19 },
  { year: 2022, exports: 291.90, imports: 237.45 },
  { year: 2023, exports: 258.82, imports: 221.89 },
  { year: 2024, exports: 264.70, imports: 233.66 },
];

// GDP by sector, rounded whole-percent shares (BPS, 2024). Sums to 100.
export const SECTORS = [
  { name: "Manufacturing", share: 19 },
  { name: "Trade, hotels & restaurants", share: 13 },
  { name: "Agriculture, forestry & fishing", share: 12 },
  { name: "Construction", share: 10 },
  { name: "Mining & quarrying", share: 8 },
  { name: "All other sectors", share: 38 },
];

// Ten largest provinces, BPS 2024 mid-year estimate, million people.
// Share is the province's share of the 281.6m national total.
export const PROVINCES = [
  { name: "West Java", pop: 49.9 },
  { name: "East Java", pop: 41.8 },
  { name: "Central Java", pop: 37.9 },
  { name: "North Sumatra", pop: 15.6 },
  { name: "Banten", pop: 12.4 },
  { name: "Jakarta", pop: 10.6 },
  { name: "South Sulawesi", pop: 9.5 },
  { name: "Lampung", pop: 9.3 },
  { name: "South Sumatra", pop: 9.0 },
  { name: "Riau", pop: 6.9 },
].map((p) => ({ ...p, share: +(100 * p.pop / POP_TOTAL).toFixed(1) }));

export const EDUCATION = [
  { label: "Mean years of schooling", value: "8.85 years", note: "Population aged 25 and over, 2024.", source: "BPS — Human Development" },
  { label: "Expected years of schooling", value: "13.21 years", note: "For a child entering school in 2024.", source: "BPS — Human Development" },
  { label: "Human Development Index", value: "75.02", note: "Health, education and income combined; 74.39 in 2023.", source: "BPS — Human Development" },
  { label: "Life expectancy at birth", value: "74.15 years", note: "Up from 73.93 years in 2023.", source: "BPS — Human Development" },
];

export const HEALTH = [
  { label: "Stunting prevalence, under-5s", value: "19.8%", note: "SSGI 2024; 21.5% in 2023.", source: "Ministry of Health — SSGI" },
  { label: "Life expectancy at birth", value: "74.15 years", note: "BPS 2024.", source: "BPS — Human Development" },
  { label: "Infant mortality (estimate)", value: "16.5 per 1,000", note: "BPS estimate for 2024; census-based series.", source: "BPS — Population" },
];

export const SOURCES = [
  { pub: "BPS — Statistics Indonesia", what: "Population, GDP, poverty, unemployment, inflation, HDI, trade", year: 2024, url: "bps.go.id" },
  { pub: "Ministry of Health — SSGI", what: "Stunting prevalence, national nutrition survey", year: 2024, url: "kemkes.go.id" },
];

export function searchIndex() {
  const rows = [];
  for (const k of KPIS) rows.push({ kind: "Indicator", title: `${k.label} — ${k.value}`, text: `${k.detail} ${k.source} ${k.year}`, page: k.page });
  for (const p of PROVINCES) rows.push({ kind: "Province", title: `${p.name} — ${p.pop}m people`, text: `${p.share}% of Indonesia's population`, page: "regions" });
  for (const s of SECTORS) rows.push({ kind: "Sector", title: `${s.name} — ${s.share}% of GDP`, text: "Share of gross domestic product, 2024", page: "economy" });
  return rows;
}

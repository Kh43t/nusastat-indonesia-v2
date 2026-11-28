// Router, site search and the regions table. Hash routes only — the whole
// site is static files, so a route is `#/economy`, never a server round trip.

import { PAGES, provinceRows, PROVINCES } from "./views.js";
import { searchIndex } from "./data.js";

const NAV = [
  ["", "Home"], ["population", "Population"], ["economy", "Economy"],
  ["health", "Health"], ["education", "Education"], ["regions", "Regions"], ["sources", "Sources"],
];

const app = document.getElementById("app");
const nav = document.getElementById("main-nav");
const box = document.getElementById("site-search");
const results = document.getElementById("search-results");
const INDEX = searchIndex();

nav.innerHTML = NAV.map(([slug, label]) =>
  `<a href="#/${slug}" data-route="${slug}">${label}</a>`).join("");

function route() {
  const slug = location.hash.replace(/^#\/?/, "").split("?")[0] || "";
  const render = PAGES[slug] || PAGES.home;
  app.innerHTML = render();
  nav.querySelectorAll("a").forEach((a) =>
    a.classList.toggle("active", a.dataset.route === slug));
  window.scrollTo(0, 0);
  if (slug === "regions") wireRegions();
  document.title = slug
    ? `${NAV.find(([s]) => s === slug)?.[1] ?? "Page"} — NusaStat`
    : "NusaStat — Indonesia in Numbers";
}

let sortKey = "rank", sortDir = 1, query = "";
function wireRegions() {
  const body = document.getElementById("prov-body");
  const input = document.getElementById("prov-search");
  const draw = () => {
    let list = PROVINCES.filter((p) => p.name.toLowerCase().includes(query));
    list = [...list].sort((a, b) => {
      const k = sortKey === "name" ? a.name.localeCompare(b.name)
        : sortKey === "pop" ? a.pop - b.pop
        : sortKey === "share" ? a.share - b.share
        : PROVINCES.indexOf(a) - PROVINCES.indexOf(b);
      return k * sortDir;
    });
    body.innerHTML = provinceRows(list);
  };
  input.addEventListener("input", () => { query = input.value.trim().toLowerCase(); draw(); });
  document.querySelectorAll("[data-sort]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const k = btn.dataset.sort;
      if (sortKey === k) sortDir *= -1; else { sortKey = k; sortDir = 1; }
      draw();
    }));
  draw();
}

box.addEventListener("input", () => {
  const q = box.value.trim().toLowerCase();
  if (q.length < 2) { results.hidden = true; results.innerHTML = ""; return; }
  const hits = INDEX.filter((r) =>
    (r.title + " " + r.text).toLowerCase().includes(q)).slice(0, 8);
  results.innerHTML = hits.length
    ? hits.map((h) => `<a href="#/${h.page}"><strong>${h.kind}:</strong> ${h.title}</a>`).join("")
    : `<p class="none">No indicator, province or sector matches “${box.value.trim()}”.</p>`;
  results.hidden = false;
});
box.addEventListener("keydown", (e) => { if (e.key === "Escape") { results.hidden = true; box.blur(); } });
document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-wrap")) results.hidden = true;
});

window.addEventListener("hashchange", route);
route();

// BookCare premium live demo tests. Developed by Abdalmahmoud Adil Alnoor Suliman.
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const root = path.join(__dirname, "..", "live-demo");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "style.css"), "utf8");
const js = fs.readFileSync(path.join(root, "app.js"), "utf8");
let passed = 0;
function check(name, fn) { fn(); passed++; console.log("ok -", name); }

check("credit Abdalmahmoud everywhere", () => {
  for (const src of [html, css, js]) assert.ok(src.includes("Abdalmahmoud Adil Alnoor Suliman"));
  assert.ok(html.includes("عبدالمحمود عادل النور سليمان"));
});
check("no em dash in visible sources", () => {
  for (const src of [html, css, js]) assert.ok(!src.includes("\u2014"));
});
check("premium features present", () => {
  for (const token of ["recommendScore","calendarHtml","daySlots","joinWaitlist","tierOf","toggleFav",
    "openReview","renderNotifications","filteredServices","starInput","loyaltyOf","IntersectionObserver"]) {
    assert.ok(js.includes(token), token);
  }
  for (const token of ["@keyframes floaty","backdrop-filter","prefers-reduced-motion","dir=\"rtl\"","calDay","toast"]) {
    assert.ok(css.includes(token) || html.includes(token), token);
  }
});
check("arabic and english dictionaries match", () => {
  const match = js.match(/const text = (\{[\s\S]*?\n\});/);
  assert.ok(match, "text dictionary found");
  const dict = vm.runInNewContext("(" + match[1] + ")");
  assert.deepStrictEqual(Object.keys(dict.ar).sort(), Object.keys(dict.en).sort());
  assert.ok(Object.keys(dict.en).length > 100);
});

// Run the real app logic headlessly with DOM stubs.
function makeEl() {
  const el = {
    children: [], style: {}, dataset: {}, className: "", innerHTML: "", textContent: "",
    value: "", checked: false, placeholder: "",
    classList: { add(){}, remove(){}, toggle(){}, contains(){ return false; } },
    appendChild(c){ this.children.push(c); return c; },
    remove(){}, querySelector(){ return makeEl(); }, querySelectorAll(){ return []; },
    closest(){ return null; }, scrollIntoView(){}, setAttribute(){}, addEventListener(){}
  };
  return el;
}
const store = new Map();
const sandbox = {
  console, setTimeout, clearTimeout, Intl, Date, Math, JSON,
  localStorage: {
    getItem:(k) => store.has(k) ? store.get(k) : null,
    setItem:(k,v) => store.set(k, String(v)),
    removeItem:(k) => store.delete(k)
  },
  document: {
    documentElement: {}, body: makeEl(),
    getElementById: () => makeEl(),
    querySelectorAll: () => [],
    querySelector: () => makeEl(),
    createElement: () => makeEl(),
    addEventListener: () => {}
  },
  IntersectionObserver: class { observe(){} }
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
const hooks = ";globalThis.__api = { daySlots, freeSlots, nextAvailable, recommendScore, tierOf, filteredServices, filters, dateValue, getDb: () => db };";
vm.runInNewContext(js + hooks, sandbox);
const api = sandbox.__api;

check("seed catalog is rich", () => {
  const db = api.getDb();
  assert.strictEqual(db.services.length, 12);
  assert.strictEqual(db.providers.length, 8);
  assert.strictEqual(db.businesses.length, 6);
  assert.ok(db.reviews.length >= 4);
});
check("calendar slots respect sunday closure and taken slots", () => {
  // 2027-01-03 is a Sunday, 2027-01-04 is a Monday.
  assert.strictEqual(api.daySlots(1, 1, "2027-01-03").length, 0);
  const monday = api.daySlots(1, 1, "2027-01-04");
  assert.ok(monday.length > 10);
  assert.ok(monday.some((s) => s.taken), "some slots full for waitlist");
  assert.ok(monday.some((s) => !s.taken), "some slots open");
});
check("next available and recommendations rank sensibly", () => {
  const next = api.nextAvailable(3);
  assert.ok(next && next.slot && next.provider);
  const scores = api.getDb().services.map((s) => api.recommendScore(s).score);
  assert.ok(scores.every((n) => Number.isFinite(n) && n > 0));
});
check("filters narrow the catalog", () => {
  api.filters.category = "dental";
  const dental = api.filteredServices();
  assert.ok(dental.length >= 3 && dental.every((s) => s.category === "dental"));
  api.filters.category = "all"; api.filters.maxPrice = 200;
  assert.ok(api.filteredServices().every((s) => s.price <= 200));
  api.filters.maxPrice = 600; api.filters.q = "Glow";
  assert.ok(api.filteredServices().length >= 2);
  api.filters.q = "";
});
check("loyalty tiers progress", () => {
  assert.strictEqual(api.tierOf(0).key, "tierBronze");
  assert.strictEqual(api.tierOf(340).key, "tierSilver");
  assert.strictEqual(api.tierOf(900).key, "tierGold");
  assert.strictEqual(api.tierOf(2000).key, "tierPlatinum");
  assert.strictEqual(api.tierOf(2000).next, null);
});
console.log(`\n${passed} live demo tests passed`);

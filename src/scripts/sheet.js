// Runs in the visitor's browser. Astro already built all the HTML; this file only adds behaviour:
// tabs, the sticky code strip, the checklist ticks, the "last time" note and the pause buttons.
import { ICON } from '../data/icons.js';

// localStorage = a small notebook the browser keeps for this site, on this device only.
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage off: fine */ } },
};
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const VIEWS = ['products', 'talk', 'look'];
let current = 'products';

/* ---------- checklist ---------- */
const prepBoxes = $$('#prepBox input[type="checkbox"]');
const ticks = store.get('sipat-prep', {});
prepBoxes.forEach((b) => { b.checked = !!ticks[b.id]; });
function prepCount() {
  const n = prepBoxes.filter((b) => b.checked).length;
  $('#prepCount').textContent = n === prepBoxes.length ? `All ${n} ready. Press record.` : `${n} of ${prepBoxes.length} ready`;
  $('#prepBar').style.width = `${(n / prepBoxes.length) * 100}%`;
  $('#prepReset').disabled = n === 0;
}
prepBoxes.forEach((b) => b.addEventListener('change', () => {
  const t = {};
  prepBoxes.forEach((x) => { if (x.checked) t[x.id] = 1; });
  store.set('sipat-prep', t);
  prepCount();
  if (prepBoxes.every((x) => x.checked)) setTimeout(() => { $('#prepBox').open = false; }, 700);
}));
$('#prepReset').addEventListener('click', () => {
  prepBoxes.forEach((b) => { b.checked = false; });
  store.set('sipat-prep', {});
  prepCount();
});
prepCount();

/* ---------- strip, tabs, scroll spy, "last time" note ---------- */
const stripOf = (v) => $(`[data-strip="${v}"]`);
const panelName = (id) => { const el = document.getElementById(id); return el && el.dataset.name; };

function go(id) {
  const el = document.getElementById(id);
  if (!el) return;
  // the target may sit in another tab (e.g. "Start with move 1" pressed while on Vlogs): open that tab first
  const view = el.closest('[data-view]');
  if (view && view.hidden) { history.replaceState(null, '', '#' + view.dataset.view); show(); }
  const d = el.querySelector('details');
  if (d) d.open = true;
  requestAnimationFrame(() => el.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' }));
}

let activeId = null;
let saveTimer = 0;
function setActive(id, force) {
  if (id === activeId && !force) return;
  activeId = id;
  const strip = stripOf(current);
  $$('.chip', strip).forEach((c) => {
    const on = c.dataset.to === id;
    if (on) c.setAttribute('aria-current', 'true'); else c.removeAttribute('aria-current');
    if (on) strip.scrollTo({ left: c.offsetLeft - strip.clientWidth / 2 + c.clientWidth / 2, behavior: reduce.matches ? 'auto' : 'smooth' });
  });
  clearTimeout(saveTimer);
  // remember a move only once it has stayed under the strip for 2 s
  if (panelName(id)) {
    const view = current;
    saveTimer = setTimeout(() => { if (activeId === id && current === view) store.set('sipat-last-' + view, id); }, 2000);
  }
}

function showResume(v) {
  const box = $(`[data-resume="${v}"]`);
  if (!box) return;
  const last = store.get('sipat-last-' + v, null);
  const panel = last && document.getElementById(last);
  if (!panel || !panel.dataset.label) { box.hidden = true; return; }
  box.innerHTML = `${ICON.flag}<span>Last time: <b></b></span><button type="button" data-to="${last}">Go</button><button type="button" class="x" aria-label="Hide this note">${ICON.close}</button>`;
  box.querySelector('b').textContent = panel.dataset.label;
  box.hidden = false;
  box.querySelector('.x').addEventListener('click', () => { box.hidden = true; });
}

// which section is under the strip right now
function spyPick() {
  const line = 120;
  let best = null;
  $$(`[data-view="${current}"] [data-spy]`).forEach((el) => {
    const r = el.getBoundingClientRect();
    if (!best && r.top <= line + 40 && r.bottom > line) best = el.id;
  });
  return best;
}

function show() {
  const h = location.hash.slice(1);
  current = VIEWS.includes(h) ? h : 'products';
  $$('[data-view]').forEach((el) => { el.hidden = el.dataset.view !== current; });
  $$('[data-strip]').forEach((el) => { el.hidden = el.dataset.strip !== current; });
  $$('.seg a').forEach((a) => { if (a.dataset.tab === current) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  showResume(current);
  clearTimeout(saveTimer);
  activeId = null;
  const first = $(`[data-strip="${current}"] .chip`).dataset.to;
  setTimeout(() => setActive(spyPick() || first, true), 0);
}

/* ---------- clicks: jump links and pause buttons ---------- */
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-to]');
  if (t) { go(t.dataset.to); return; }
  const hit = e.target.closest('.pp, .fig');
  if (hit) {
    const panel = hit.closest('.panel');
    const paused = panel.classList.toggle('paused');
    const b = $('.pp', panel);
    b.setAttribute('aria-pressed', String(paused));
    b.setAttribute('aria-label', `${paused ? 'Play' : 'Pause'} the drawings for ${panel.dataset.name || ''}`);
  }
});

let raf = 0;
addEventListener('scroll', () => {
  if (raf) return;
  raf = requestAnimationFrame(() => { raf = 0; const id = spyPick(); if (id) setActive(id); });
}, { passive: true });

// drawings move only while their panel is on screen
const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('live', e.isIntersecting)), { threshold: 0.3 });
$$('.panel.move, .hero-art').forEach((p) => io.observe(p));

// switching tabs from the header or footer starts you at the top of the page
addEventListener('hashchange', () => { show(); scrollTo({ top: 0, behavior: 'auto' }); });
// tapping the tab you're already on (no hash change) also goes back to the top
$$('.seg a, .foot-nav a, .brand, .foot-brand').forEach((a) => a.addEventListener('click', () => {
  if (a.getAttribute('href') === location.hash || (a.getAttribute('href') === '#products' && !location.hash)) scrollTo({ top: 0, behavior: 'auto' });
}));

/* ---------- light / dark switch ----------
   The page follows the phone's setting until you tap the switch; your choice is then remembered. */
const themeBtn = $('#themeBtn');
const darkMQ = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => (document.documentElement.dataset.theme || (darkMQ.matches ? 'dark' : 'light')) === 'dark';
function paintThemeBtn() {
  const dark = isDark();
  themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  themeBtn.setAttribute('aria-pressed', String(dark));
  const meta = document.querySelector('meta[name="theme-color"]:not([media])');
  if (meta) meta.content = dark ? '#0f1736' : '#ffffff';
}
themeBtn.addEventListener('click', () => {
  const next = isDark() ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  store.set('sipat-theme', next);
  paintThemeBtn();
});
darkMQ.addEventListener('change', paintThemeBtn);
paintThemeBtn();

/* ---------- header: hides while you scroll down, comes back when you scroll up ----------
   --head-h tells the sticky code strip how far below the top to sit. */
const head = $('.site-head');
const root = document.documentElement;
const setHeadH = () => root.style.setProperty('--head-h', `${head.offsetHeight}px`);
new ResizeObserver(setHeadH).observe(head);
setHeadH();
let lastY = scrollY;
addEventListener('scroll', () => {
  const y = scrollY;
  if (y > lastY + 6 && y > head.offsetHeight * 2) { root.classList.add('head-hidden'); closeMenu(); }
  else if (y < lastY - 6 || y < head.offsetHeight) root.classList.remove('head-hidden');
  if (Math.abs(y - lastY) > 6) lastY = y;
}, { passive: true });

/* ---------- phone menu (the three tabs behind the hamburger) ---------- */
const menuBtn = $('#menuBtn');
function closeMenu() {
  if (!root.classList.contains('menu-open')) return;
  root.classList.remove('menu-open');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.setAttribute('aria-label', 'Open menu');
}
menuBtn.addEventListener('click', () => {
  const open = root.classList.toggle('menu-open');
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  if (open) $('.seg a[aria-current="page"]')?.focus({ preventScroll: true });
});
$$('.seg a').forEach((a) => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('menu-open')) { closeMenu(); menuBtn.focus(); } });
document.addEventListener('click', (e) => { if (!e.target.closest('#sheetNav, #menuBtn')) closeMenu(); });
show();

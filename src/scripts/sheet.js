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
  const d = el.querySelector('details');
  if (d) d.open = true;
  el.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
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
$$('.panel.move').forEach((p) => io.observe(p));

addEventListener('hashchange', () => { show(); scrollTo({ top: 0 }); });
show();

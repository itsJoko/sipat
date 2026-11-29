// Everything on the page that isn't a camera move: the checklist, the beats, the two talking styles,
// the tutorial outline, the light setups and the colour looks.
import { PRODUCT_MOVES, TALK_MOVES } from './moves.js';

/* ---------- "Before you press record" checklist ---------- */
export const PREP = [
  { h: 'Light', s: 'Window on the side', items: ['Room lights off, window light only', 'Blinds half closed = free softbox', 'White paper or card opposite the window', 'Within ~1 m of the window'] },
  { h: 'Phone', s: 'Lock it before moving', items: ['Wipe the lens', '1x lens (2x for details), never 0.5x', 'Long-press to lock focus, drag exposure down a bit', 'Vertical, 30 fps, grid on'] },
  { h: 'Set', s: 'Same corner every time', items: ['One spot near a window, reused every shoot', 'A plain cloth or rug + 2–3 neutral props', 'No cables, stripes, price tags', 'Top third empty for the hook text'] },
  { h: 'Sound', s: 'Voice later', items: ['Record 10 s of room silence once', 'Voiceover after filming, with any clip-on mic', 'Read each line twice', 'Save it next to the clips with a clear name'] },
];

/* ---------- a 15–20 s product video, beat by beat ---------- */
export const BEATS = [
  { c: 'H', n: 'Hook', s: '0–3 s', d: 'Hook text + product, first frame', to: 'hero' },
  { c: 'R', n: 'Reveal', s: '1.5–3 s', d: 'Push-in or hand-in', to: 'push' },
  { c: 'D', n: 'Detail', s: '2 s', d: '2x lens', to: 'detail' },
  { c: 'U', n: 'In use', s: '1.5–3 s', d: 'Hands', to: 'hand' },
  { c: 'P', n: 'Proof', s: '1.5–3 s', d: 'The thing that sells it', to: 'eye' },
  { c: 'V', n: 'Verdict', s: '1.5–3 s', d: 'Verdict + one con + CTA' },
];

/* ---------- two talking styles that work ---------- */
export const STYLES = [
  { n: 'The calm talker', m: 'Build-in-public, reviews, personal brand', g: 'Calm, sitting or standing, mic in hand', f: TALK_MOVES[1].frame,
    l: ['Mid shot, waist up, at a table or against a plain wall', 'Holds a wireless mic in frame: it reads as "creator", and the sound is clean', 'Two-line title on top: white line, yellow line, bold condensed', 'One word at a time, centre-low captions', 'Tutorials: phone films the laptop, finger points at the screen', 'Numbered points as chapter titles', 'Comment-reply sticker for answer videos'] },
  { n: 'The fast selfie', m: 'Tech, tips, everyday finds', g: 'Selfie, close, fast, funny', f: TALK_MOVES[0].frame,
    l: ["Front camera at arm's length, face fills the frame", "Anywhere: car, room, desk; doesn't wait for a set", 'Hook in a white box on top, black text, written like a promise', 'Big 2–3 word captions, low third', 'Cuts to the phone filming the laptop for the proof, then back to the face'] },
];

/* ---------- a tutorial video, in four parts ---------- */
export const FLOW = [
  { t: '0–3 s', c: ['b1', 'b2'], h: 'Hook on your face', p: 'Say the result or the promise. Hook text on top.' },
  { t: '3–20 s', c: ['b4', 'b6'], h: 'Prove it on the screen', p: 'Phone on the laptop, finger on the thing. One idea per cut.' },
  { t: '20–35 s', c: ['b2', 'b3'], h: 'Story beat', p: 'The problem, what broke, what you tried. You, not the UI.' },
  { t: 'Last 3 s', c: ['b1'], h: 'Payoff + ask', p: 'What it does now, then one ask: follow, comment a word, next episode.' },
];

/* ---------- light setups (top views, 200 x 120) ---------- */
const TOPROOM = (dark) => `<rect x="2" y="2" width="196" height="116" rx="4" fill="${dark ? 'var(--screen)' : 'var(--fbg)'}"/>`;
const TOPWIN = (x, y, w, h) => `<g class="win"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5"/></g>`;
const TOPPHONE = (x, y, r, cone = 34) => `<g transform="translate(${x} ${y}) rotate(${r})"><path class="cone" d="M0 -3.5 L${-cone * 0.45} ${-cone} L${cone * 0.45} ${-cone} Z"/><rect class="ph-b" x="-11" y="-3.5" width="22" height="7" rx="2"/><circle class="lens" cx="0" cy="-3.5" r="2"/></g>`;
export const LIGHTS = [
  { id: 'day', pill: 'Day', h: 'Products, day', s: 'Side window',
    svg: TOPROOM() + TOPWIN(4, 22, 9, 70) + '<path d="M13 30 L84 44 L84 80 L13 86 Z" fill="var(--win)" opacity=".28"/><text class="lb" x="30" y="108">window</text>' + '<rect class="prod" x="84" y="44" width="34" height="34" rx="3"/><rect x="142" y="38" width="7" height="46" rx="1.5" fill="var(--paper)" stroke="var(--ink)"/><text class="lb" x="146" y="96">reflector</text>' + TOPPHONE(101, 106, 0),
    rules: [['Window left or right of the product, never behind it'], ['Thin curtain or half-closed blinds when the sun hits'], ['Reflector on the dark side'], ['Same hour every shoot']] },
  { id: 'night', pill: 'Night', h: 'Products, night', s: 'The product is the light',
    svg: TOPROOM(true) + '<circle cx="101" cy="58" r="44" fill="var(--yel)" opacity=".16"/><circle cx="101" cy="58" r="26" fill="var(--yel)" opacity=".22"/><rect class="prod" x="84" y="42" width="34" height="32" rx="3"/><rect x="80" y="34" width="42" height="5" rx="2" fill="var(--yel)" stroke="var(--ink)"/><text x="101" y="28" text-anchor="middle" style="font:700 8.5px var(--body);fill:#f5c842">light bar on</text>' + TOPPHONE(101, 106, 0) + '<text x="34" y="20" text-anchor="middle" style="font:700 8.5px var(--body);fill:#aab3c4">room dark</text>',
    rules: [['Room dark'], ['A light bar or small LED as the only source'], ['Exposure down until the glow looks rich, not grey']] },
  { id: 'face', pill: 'Face', h: 'Face', s: 'Window in front, to the side',
    svg: TOPROOM() + TOPWIN(4, 58, 9, 52) + '<path d="M13 60 L90 44 L92 62 L13 108 Z" fill="var(--win)" opacity=".28"/><text class="lb" x="30" y="52">window</text>' + '<g transform="translate(100 50) rotate(225)"><circle class="skin" r="12"/><path d="M-4 -12 L0 -18 L4 -12z" class="skin"/></g><text class="lbr" x="74" y="30">45°</text>' + TOPPHONE(100, 104, 0, 38) + TOPWIN(124, 4, 56, 8) + '<path d="M145 3 l14 14 M159 3 l-14 14" stroke="var(--red)" stroke-width="2.4" stroke-linecap="round"/><text class="lbr" x="152" y="28">not behind you</text>',
    rules: [['Face turned a bit toward the window (about 45°)'], ['Never sit with the window behind you', 1], ['At night: one light near the phone, slightly above eye level']] },
  { id: 'screens', pill: 'Screens', h: 'Screens', s: 'Screen brighter than the room',
    svg: '<rect x="2" y="2" width="196" height="116" rx="4" fill="var(--fbg)"/><rect x="2" y="2" width="196" height="116" rx="4" fill="var(--screen)" opacity=".22"/>' + '<rect x="58" y="26" width="84" height="6" rx="2" fill="var(--screen)"/><path d="M60 32 H140" stroke="#7aa7e8" stroke-width="3"/><rect x="62" y="34" width="76" height="34" rx="3" fill="var(--person)" opacity=".7"/><text class="lb" x="100" y="20">laptop, brightness up</text>' + TOPPHONE(100, 98, -14, 56) + '<path class="mv" d="M118 96 q12 -2 16 -12" style="stroke-width:1.6"/><text class="lbr" x="160" y="104">tilt the phone</text>',
    rules: [['Laptop brightness up, room a bit dimmer'], ['Tilt the phone to kill reflections'], ['Lock exposure on the screen, not your hand'], ['Wavy lines on screen? Move the phone back a little']] },
];

/* ---------- colour looks: the same little scene, four ways ---------- */
const scene = (c) => `<svg viewBox="0 0 160 96" aria-hidden="true"><rect width="160" height="96" fill="${c.wall}"/><rect x="8" y="10" width="22" height="58" fill="${c.win}"/><rect y="68" width="160" height="28" fill="${c.rug}"/><ellipse cx="96" cy="78" rx="30" ry="5" fill="#000" opacity="${c.sh}"/><rect x="74" y="42" width="44" height="36" rx="4" fill="${c.prod}"/><rect x="74" y="42" width="14" height="36" rx="4" fill="#fff" opacity="${c.hi}"/></svg>`;
const face = (c) => `<svg viewBox="0 0 160 96" aria-hidden="true"><rect width="160" height="96" fill="${c.wall}"/><rect x="8" y="10" width="22" height="58" fill="${c.win}"/><path d="M52 96 q28 -34 56 0z" fill="${c.shirt}"/><circle cx="80" cy="46" r="20" fill="${c.skin}"/><path d="M80 26 a20 20 0 0 1 0 40z" fill="#000" opacity=".16"/><path d="M60 42 q20 -26 40 0 q-20 -10 -40 0z" fill="#2b2420"/></svg>`;
export const GRADES = [
  { svg: scene({ wall: '#c7cacd', win: '#eef2f6', rug: '#9c9fa3', prod: '#e2c75e', sh: 0.18, hi: 0.18 }), t: 'Straight from the phone', d: 'Neutral, a little cold. Fine to shoot this way.' },
  { svg: scene({ wall: '#d9cfbf', win: '#f5eddd', rug: '#aaa196', prod: '#f5c842', sh: 0.12, hi: 0.22 }), t: 'Product look', d: 'Slightly warm, soft contrast, less saturation except the product colour.' },
  { svg: scene({ wall: '#86807a', win: '#b6ac9e', rug: '#6c6660', prod: '#a5924f', sh: 0.3, hi: 0.05 }), t: 'Avoid: muddy', d: 'Underexposed + room lights mixed in.', no: true },
  { svg: face({ wall: '#5b7884', win: '#cfe3ea', shirt: '#30404a', skin: '#dba27a' }), t: 'Face look', d: 'Cool shadows, warm skin (gentle). Different from the product look, so each series has its own feel.' },
];

/* ---------- the sticky strip of codes, one per tab ---------- */
export const STRIPS = {
  products: [{ id: 'prep', pill: 'Prep' }, ...PRODUCT_MOVES.map((m) => ({ id: m.id, code: m.code, nm: m.short, name: m.name })), { id: 'zones', pill: 'Zones' }, { id: 'beats', pill: 'Beats' }],
  talk: [{ id: 'styles', pill: 'Styles' }, ...TALK_MOVES.map((m) => ({ id: m.id, code: m.code, nm: m.short, name: m.name })), { id: 'episode', pill: 'Outline' }],
  look: [...LIGHTS.map((l) => ({ id: l.id, pill: l.pill })), { id: 'grade', pill: 'Grade' }, { id: 'blend', pill: 'Blend' }],
};

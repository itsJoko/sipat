// The camera moves. Each one becomes a numbered panel on the page (see components/MovePanel.astro).
// Fields: id (link name), code (shot code), short (strip label), name (panel title),
// where / move / why (the words), side + frame (the two drawings), cap (the "do"), dont (optional "don't").
import {
  ROOM, P, PH, GH, TRI, STANDING, SEATED, side, frame, FRUG, FP, HOOK,
  head, words, titleTwo, whiteBox, laptopUI,
} from './drawing-kit.js';

/* ---------- product moves, in filming order ---------- */
export const PRODUCT_MOVES = [
  { id: 'hero', code: 'H', short: 'Hero', name: 'Hero 45°',
    where: 'Above the product, tilted down 45°', move: 'Still (or a tiny drift)', why: 'The cover and the first frame',
    side: side(ROOM + P() + `<g class="a-drift anim">${PH(104, 66, 45, 64)}</g><text class="lbr" x="84" y="40">tilted 45°</text>`, 'Side view: phone above the product, tilted down 45 degrees'),
    frame: frame(FRUG + HOOK + FP(27, 82, 36, 36, 'a-drift anim')), cap: 'Product low, text space on top' },
  { id: 'push', code: 'R', short: 'Push', name: 'Push-in',
    where: 'Start 40 cm away at product height', move: 'Walk the phone slowly toward it, 3–4 s', why: 'Reveals feel premium',
    side: side(ROOM + P() + GH(74, 95, 0) + `<g class="a-pushP anim">${PH(74, 95, 0, 54)}</g><path class="mv" d="M74 66 H116"/><text class="lbr" x="95" y="59">40 cm</text>`, 'Side view: phone starts 40 cm away at product height and walks toward the product'),
    frame: frame(FRUG + FP(27, 72, 36, 40, 'a-pushF anim')), cap: 'Product grows in the frame', dont: 'Never zoom' },
  { id: 'slide', code: 'R', short: 'Slide', name: 'Slide', view: 'Top view',
    where: 'Product height, 30 cm away', move: 'Glide the phone sideways past the product', why: 'Depth without a gimbal',
    side: side(`<g class="win"><rect x="44" y="14" width="11" height="104" rx="2"/><path d="M49.5 14V118"/></g><text class="lb wl" transform="translate(53 66) rotate(-90)">window</text><rect class="tabtop" x="62" y="16" width="172" height="104" rx="3"/><rect class="rugtop" x="96" y="26" width="116" height="62" rx="6"/>` + P(136, 40, 34, 30) + `<g class="a-slideP anim"><g transform="translate(153 102)"><path class="cone" d="M0 -3.5 L-20 -40 L20 -40 Z"/><rect class="ph-b" x="-17" y="-3.5" width="34" height="7" rx="2"/><circle class="lens" cx="0" cy="-3.5" r="2.3"/></g></g><path class="mv2" d="M104 114 H204"/><text class="lbr" x="196" y="82">30 cm</text>`, 'Top view: phone 30 cm in front of the product, gliding sideways past it'),
    frame: frame(FRUG + `<g class="a-slideF anim">${FP(27, 74)}</g><g class="a-slideFG anim"><rect x="-6" y="40" width="22" height="120" rx="8" fill="var(--person)" opacity=".35"/></g>`), cap: 'Product passes across', dont: "Don't move the product; it stays still" },
  { id: 'top', code: 'R', short: 'Top', name: 'Top-down',
    where: 'Straight above, standing (a bed or the floor works)', move: 'Still; hands place items into the frame', why: "Unboxing, what's in the box, fits",
    side: side(ROOM + P(118, 101, 52, 11) + PH(146, 38, 90, 54, 0.5) + `<g class="a-place anim"><rect class="prod" x="176" y="104" width="14" height="8" rx="2" style="fill:var(--paper)"/><path class="hand" d="M182 104 q8 -10 22 -8 l2 7 q-12 0 -18 6z"/></g><path class="hp" d="M236 92 H196"/>`, 'Side view: phone held straight above the product, pointing down'),
    frame: frame(`<rect class="frug" width="90" height="160"/><rect class="prod" x="22" y="46" width="46" height="34" rx="4"/><g class="a-place anim"><rect x="20" y="96" width="22" height="15" rx="3" fill="var(--paper)" stroke="var(--ink)"/><path class="hand" d="M34 112 q10 6 30 4 v12 q-18 2 -32 -6z"/></g><circle cx="62" cy="104" r="8" fill="var(--paper)" stroke="var(--ink)"/>`), cap: 'Flat, arranged, no clutter' },
  { id: 'detail', code: 'D', short: 'Detail', name: 'Detail',
    where: '2x lens, 10–15 cm away', move: 'Still, or a 1 cm drift', why: 'Logo, buttons, texture, ports',
    side: side(ROOM + P() + `<g class="a-drift anim">${PH(118, 95, 0, 22, 0.7)}</g><rect x="84" y="40" width="22" height="14" rx="3" fill="var(--ink)"/><text x="95" y="50.5" text-anchor="middle" style="font:900 9px var(--display);fill:var(--card)">2x</text><path class="dim" d="M123 69 V79 M123 74 H135 M135 69 V79"/><text class="lbr" x="129" y="64">10–15 cm</text>`, 'Side view: phone very close to the product, 2x lens'),
    frame: frame(`<g class="a-drift anim"><rect class="prod" x="4" y="28" width="82" height="100" rx="8"/><rect x="20" y="48" width="50" height="6" rx="3" fill="var(--ink)"/><circle cx="32" cy="84" r="7" fill="none" stroke="var(--ink)" stroke-width="2"/><circle cx="58" cy="84" r="7" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="34" y="108" width="22" height="6" rx="3" fill="var(--ink)"/></g>`), cap: 'Detail fills the frame' },
  { id: 'hand', code: 'U', short: 'Hand', name: 'Hand-in',
    where: 'Phone on a stand at 45°', move: 'Your hand enters, picks up or uses the product, leaves', why: 'People trust a product they see in use',
    side: side(ROOM + TRI(90, 70) + PH(92, 56, 45, 62) + `<g class="a-lift anim">${P()}</g><g class="a-handin anim"><path class="hand" d="M168 84 q14 -6 30 2 l-3 9 q-14 -5 -26 -2z"/></g><path class="hp" d="M236 110 L204 96"/><path class="hp" d="M153 80 V68"/>`, 'Side view: phone on a stand at 45 degrees; a hand comes in and lifts the product'),
    frame: frame(FRUG + `<g class="a-lift anim">${FP(27, 76)}</g><g class="a-handin anim"><path class="hand" d="M58 98 q16 -8 34 2 v16 q-16 -6 -34 -2z"/></g>`), cap: 'A hand gives it scale' },
  { id: 'eye', code: 'P', short: 'Eye', name: 'Eye level',
    where: "Phone at the product's height, straight on", move: 'Still', why: 'Clean, honest "this is it"',
    side: side(ROOM + P() + `<path class="stand" d="M64 112 L72 107 L80 112"/>` + PH(72, 96, 0, 62), 'Side view: phone on a small stand at the product height, pointing straight at it'),
    frame: frame('<rect class="fwall" width="90" height="104"/><line x1="0" y1="104" x2="90" y2="104" stroke="var(--ink)" stroke-width="1.2"/>' + FRUG + FP(27, 66, 36, 40)), cap: 'Horizon behind the product' },
  { id: 'rotate', code: 'P', short: 'Rotate', name: 'Rotate',
    where: 'Product height, phone on a stand', move: 'Turn the product slowly by hand (or a lazy susan)', why: 'Shows every side in one shot',
    side: side(ROOM + `<g class="a-spin anim">${P()}</g><path class="stand" d="M64 112 L72 107 L80 112"/>` + PH(72, 96, 0, 62) + '<path class="mv" d="M134 74 q19 -20 38 0"/>', 'Side view: phone on a stand at product height; the product turns in place'),
    frame: frame(FRUG + `<g class="a-spin anim">${FP(27, 72)}</g><path class="mv" d="M28 60 q17 -14 34 0"/>`), cap: 'Product turns in place' },
];

// what each shot code stands for
export const CODE = { H: 'hook', R: 'reveal', D: 'detail', U: 'in use', P: 'proof', V: 'verdict' };

/* ---------- talking + screen shots (vlogs and tutorials) ---------- */
export const TALK_MOVES = [
  { id: 'b1', code: 'B1', short: 'Selfie', name: 'Selfie hook',
    where: "Front camera, arm's length, slightly above eye level", move: 'Handheld, natural; walk or sit', why: 'Fast, personal, works anywhere',
    side: side(ROOM + STANDING(182) + `<g class="a-sway anim"><path class="stand" d="M174 66 L150 46" style="stroke:var(--skin);stroke-width:4"/>${PH(146, 42, 12, 30, 0.5)}</g>`, "Side view: you hold the phone at arm's length, a bit above eye level, front camera on you"),
    frame: frame(`<rect class="fwall" width="90" height="160"/><g class="a-sway anim">${head(45, 76, 25)}<rect class="body" x="15" y="104" width="60" height="60" rx="20"/></g>${whiteBox}${words(134, ['KAYA PALA', 'GANITO'], true)}`), cap: 'Face big, white-box hook' },
  { id: 'b2', code: 'B2', short: 'Seated', name: 'Seated talk, mic in hand',
    where: 'Phone on a tripod at eye level, 1–1.5 m, 1x', move: 'Still', why: 'Calm authority; a mic in hand says "creator"',
    side: side(ROOM + SEATED(188) + `<rect x="168" y="74" width="4" height="10" rx="1.5" fill="var(--ink)"/>` + TRI(84, 64) + PH(84, 60, 0, 82, 0.22) + '<path class="mv2" d="M92 30 H170"/><text class="lbr" x="131" y="25">1–1.5 m</text>', 'Side view: phone on a tripod at eye level, 1 to 1.5 m from you sitting with the mic'),
    frame: frame(`<rect class="fwall" width="90" height="160"/><rect x="0" y="112" width="90" height="48" fill="#6b4a32" opacity=".55"/>${head(46, 64, 13)}<rect class="body" x="26" y="78" width="40" height="46" rx="12"/><rect x="51" y="84" width="5" height="13" rx="2" fill="#111"/>${titleTwo}${words(126)}`), cap: 'Waist up, title on top' },
  { id: 'b3', code: 'B3', short: 'Standing', name: 'Standing explainer',
    where: 'Tripod at chest height, 2 m, plain wall', move: 'Still; you move your hands', why: 'Points, lists, "3 reasons…" videos',
    side: side(ROOM + '<path d="M214 18 V112" stroke="var(--set)" stroke-width="6"/>' + STANDING(190) + `<path class="a-gest anim" d="M184 66 l-18 10" stroke="var(--skin)" stroke-width="4" stroke-linecap="round"/>` + TRI(70, 66) + PH(70, 62, 0, 88, 0.3) + '<path class="mv2" d="M78 30 H176"/><text class="lbr" x="127" y="25">2 m</text>', 'Side view: phone on a tripod at chest height, 2 m away, you standing at a plain wall'),
    frame: frame(`<rect class="fwall" width="90" height="160"/>${head(44, 56, 11)}<rect class="body" x="28" y="68" width="32" height="74" rx="10"/><path class="a-gest anim" d="M58 76 l14 12" stroke="var(--skin)" stroke-width="5" stroke-linecap="round"/><text class="t1" x="45" y="26">1. ANG TOTOO</text>${words(122)}`), cap: 'Numbered point as the title' },
  { id: 'b4', code: 'B4', short: 'POV', name: 'Phone on the laptop (POV)',
    where: 'Phone in your hand over the keyboard, screen fills ~70%', move: 'Slow, steady; your finger points at the thing', why: 'The classic proof shot; feels real',
    side: side(ROOM + '<path d="M122 110 H182" stroke="var(--person)" stroke-width="5" stroke-linecap="round"/><path d="M182 110 L194 60" stroke="var(--screen)" stroke-width="6" stroke-linecap="round"/>' + PH(140, 72, 14, 48, 0.5) + `<g class="a-point anim"><path class="hand" d="M150 106 q12 -6 22 -20 l4 3 q-8 14 -24 22z"/></g>`, 'Side view: phone in your hand above the keyboard, aimed at the laptop screen; your finger points at it'),
    frame: frame(`<rect width="90" height="160" fill="var(--screen)" opacity=".9"/>${laptopUI(13, 50)}<g class="a-point anim"><path class="hand" d="M60 134 q-10 -18 -16 -34 l5 -2 q8 14 18 32z"/></g>${titleTwo}${words(146)}`), cap: 'Finger on the UI' },
  { id: 'b5', code: 'B5', short: 'Reply', name: 'Comment reply',
    where: 'Same as B1 or B2', move: 'Still', why: 'Easy daily content; viewers feel heard',
    side: side(ROOM + SEATED(188) + TRI(84, 64) + PH(84, 60, 0, 82, 0.22), 'Side view: same setup as the seated talk'),
    frame: frame(`<rect class="fwall" width="90" height="160"/>${head(48, 68, 16)}<rect class="body" x="24" y="86" width="48" height="62" rx="14"/><rect class="wbox" x="4" y="108" width="62" height="17" rx="3"/><text class="boxtxt" x="35" y="119">Reply to @viewer</text>${words(138)}`), cap: 'Comment sticker mid-left' },
  { id: 'b6', code: 'B6', short: 'B-roll', name: 'B-roll: hands + desk',
    where: 'Top-down on the keyboard, or over your shoulder at the monitor', move: 'Still, or a slow push-in on the monitor', why: 'Cover cuts; makes the edit breathe',
    side: side(ROOM + '<path d="M112 108 H176" stroke="var(--person)" stroke-width="6" stroke-linecap="round"/>' + PH(144, 40, 90, 56, 0.5) + `<g class="a-type anim"><path class="hand" d="M120 104 h14 v-6 h-14z"/><path class="hand" d="M154 104 h14 v-6 h-14z"/></g>`, 'Side view: phone straight above the keyboard, pointing down at your hands'),
    frame: frame(`<rect width="90" height="160" fill="var(--screen)" opacity=".85"/><g fill="#55504a">${Array.from({ length: 24 }, (_, i) => `<rect x="${10 + (i % 6) * 12}" y="${54 + Math.floor(i / 6) * 12}" width="10" height="10" rx="2"/>`).join('')}</g><g class="a-type anim"><path class="hand" d="M12 112 q10 -10 22 -4 l-2 10 q-10 -2 -20 2z"/><path class="hand" d="M78 112 q-10 -10 -22 -4 l2 10 q10 -2 20 2z"/></g>`), cap: 'Keys + hands, no face' },
];

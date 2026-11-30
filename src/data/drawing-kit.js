// Drawing kit: small functions that return SVG drawing code as text.
// The side views are 240 x 132 with the window on the left and the table top at y=112.
// The 9:16 frames are 90 x 160. Astro pastes these strings into the page when it builds.

/* ---------- side view parts ---------- */
export const WIN = '<g class="win"><rect x="44" y="14" width="13" height="80" rx="2"/><path d="M50.5 14V94M44 54H57"/></g><text class="lb wl" transform="translate(54 54) rotate(-90)">window</text>';
export const TABLE = '<path class="tbl" d="M64 112H236"/><path class="rug" d="M100 109H206"/>';
export const ROOM = WIN + TABLE;

// the product (yellow box)
export const P = (x = 136, y = 84, w = 34, h = 28, cls = '') => `<rect class="prod ${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`;

// the phone seen edge-on; lens on the side it faces; cone = what the camera sees (rotates with the phone)
export const PH = (x, y, r, cone = 0, s = 0.42) => {
  const c = cone ? `<path class="cone" d="M3.5 -12 L${3.5 + cone} ${-12 - cone * s} L${3.5 + cone} ${-12 + cone * s} Z"/>` : '';
  return `<g transform="translate(${x} ${y}) rotate(${r})">${c}<rect class="ph-b" x="-3.5" y="-17" width="7" height="34" rx="2"/><circle class="lens" cx="3.5" cy="-12" r="2.3"/></g>`;
};

// a dashed "ghost" phone: where the phone started
export const GH = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect class="ghost" x="-3.5" y="-17" width="7" height="34" rx="2"/></g>`;

// a tripod
export const TRI = (x, top) => `<path class="stand" d="M${x} ${top} V102 M${x} 102 L${x - 9} 112 M${x} 102 L${x + 9} 112"/>`;

export const STANDING = (x = 178) => `<rect class="body" x="${x - 12}" y="57" width="24" height="55" rx="9"/><circle class="skin" cx="${x}" cy="45" r="10"/><path class="hair" d="M${x - 10} 43 q10 -16 20 0 q-10 -6 -20 0z"/>`;
export const SEATED = (x = 182) => `<path class="stand" d="M${x - 4} 84 H${x + 16} V112 M${x - 4} 84 V112"/><rect class="body" x="${x - 12}" y="66" width="24" height="34" rx="9"/><circle class="skin" cx="${x}" cy="54" r="10"/><path class="hair" d="M${x - 10} 52 q10 -16 20 0 q-10 -6 -20 0z"/>`;

// wraps the parts in an <svg>; label is read aloud by screen readers
export const side = (inner, label) => `<svg class="side" viewBox="40 0 200 132" role="img" aria-label="${label}">${inner}</svg>`;

/* ---------- 9:16 frame parts ---------- */
export const frame = (inner) => `<svg viewBox="0 0 90 160" aria-hidden="true"><rect class="fbg" width="90" height="160"/>${inner}</svg>`;
export const FRUG = '<rect class="frug" y="118" width="90" height="42"/>';
export const FP = (x = 27, y = 76, w = 36, h = 40, cls = '') => `<rect class="prod ${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>`;
export const HOOK = '<rect class="hook" x="8" y="13" width="66" height="26" rx="3"/><text class="hk" x="41" y="28.5">HOOK TEXT</text>';

export const head = (cx, cy, r) => `<circle class="skin" cx="${cx}" cy="${cy}" r="${r}"/><path class="hair" d="M${cx - r} ${cy - r * 0.25} q${r} ${-r * 1.5} ${r * 2} 0 q${-r} ${-r * 0.6} ${-r * 2} 0z"/><rect class="a-talk anim" x="${cx - r * 0.3}" y="${cy + r * 0.38}" width="${r * 0.6}" height="${r * 0.18}" rx="1" fill="#5a2e22"/>`;

// captions that flash one word (or phrase) at a time
export const words = (y, list = ['KAYA', 'PALA', 'NIYA'], two = false) => `<g class="a-words${two ? ' two' : ''}">${list.map((w) => `<text class="cw" x="45" y="${y}">${w}</text>`).join('')}</g>`;

// example titles (Filipino, the way local creators caption)
export const titleTwo = '<text class="t1" x="45" y="24">PAANO KO GINAWA</text><text class="t2" x="45" y="36">SA ISANG ARAW</text>';
export const whiteBox = '<rect class="wbox" x="10" y="12" width="70" height="25" rx="4"/><text class="boxtxt" x="45" y="22.5">AYOKO I-GATEKEEP</text><text class="boxtxt" x="45" y="31">&apos;TO!</text>';
export const laptopUI = (x, y) => `<g transform="translate(${x} ${y})"><path class="scr" d="M0 0 h64 l-4 38 h-56z"/><rect x="24" y="5" width="16" height="7" fill="#f5c842"/><rect x="24" y="13" width="16" height="7" fill="#7aa7e8"/><rect x="24" y="21" width="16" height="7" fill="#e8846f"/><rect x="24" y="29" width="16" height="5" fill="#9ad19a"/><rect x="6" y="6" width="13" height="3" fill="#fff" opacity=".7"/><rect x="45" y="6" width="13" height="3" fill="#fff" opacity=".7"/><path d="M-7 38 h78 l6 13 h-90z" fill="var(--person)"/></g>`;

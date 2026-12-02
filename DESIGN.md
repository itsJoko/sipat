---
name: Sipat
description: The phone shot sheet, drawn by hand in one blue ballpen on white.
colors:
  ballpen-blue: "#1f47c4"
  faded-ink: "#4c5a85"
  page-white: "#ffffff"
  ruled-line: "#d3dcf4"
  blue-wash: "#e9effc"
  drawing-paper: "#f2f6fe"
  sun-yellow: "#ffd21a"
  on-yellow-navy: "#1a2a63"
  tomato: "#ff4a2e"
  tomato-text: "#d8321a"
  window-sky: "#86c4f0"
  set-grey-blue: "#b9c6e6"
  night-ground: "#0f1736"
  night-card: "#16204a"
  night-ink: "#dce5ff"
  night-edge: "#9db6ff"
typography:
  display:
    fontFamily: "Gluten, Comic Sans MS, system-ui, sans-serif"
    fontSize: "clamp(38px, 7.4vw, 76px)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.012em"
  headline:
    fontFamily: "Gluten, Comic Sans MS, system-ui, sans-serif"
    fontSize: "clamp(24px, 4.4vw, 32px)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Gluten, Comic Sans MS, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1.05
  body:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "14.5px"
    fontWeight: 700
    lineHeight: 1.15
  drawing-label:
    fontFamily: "Gluten, Comic Sans MS, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.2
rounded:
  card: "20px 24px 18px 26px / 24px 18px 26px 20px"
  box: "12px 15px 11px 16px / 15px 11px 16px 12px"
  dot: "52% 48% 50% 46% / 46% 52% 48% 54%"
  tick: "6px 8px 5px 9px / 8px 5px 9px 6px"
  pill: "999px"
spacing:
  gutter: "16px"
  card-pad: "14px"
  card-gap: "20px"
  section-gap: "36px"
  max-width: "1160px"
components:
  card:
    backgroundColor: "{colors.page-white}"
    textColor: "{colors.ballpen-blue}"
    rounded: "{rounded.card}"
    padding: "14px"
  tab-bar:
    backgroundColor: "{colors.page-white}"
    rounded: "{rounded.pill}"
    padding: "4px"
  tab:
    textColor: "{colors.ballpen-blue}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 6px"
  tab-active:
    backgroundColor: "{colors.ballpen-blue}"
    textColor: "{colors.page-white}"
  code-dot:
    textColor: "{colors.ballpen-blue}"
    rounded: "{rounded.dot}"
    size: "40px"
  code-dot-current:
    backgroundColor: "{colors.sun-yellow}"
    textColor: "{colors.on-yellow-navy}"
    rounded: "{rounded.dot}"
    size: "40px"
  number-disc:
    backgroundColor: "{colors.sun-yellow}"
    textColor: "{colors.on-yellow-navy}"
    rounded: "{rounded.dot}"
    size: "40px"
  button-small:
    backgroundColor: "{colors.page-white}"
    textColor: "{colors.ballpen-blue}"
    rounded: "{rounded.pill}"
    padding: "5px 14px"
  button-small-hover:
    backgroundColor: "{colors.sun-yellow}"
    textColor: "{colors.on-yellow-navy}"
  checkbox:
    backgroundColor: "{colors.page-white}"
    rounded: "{rounded.tick}"
    size: "24px"
  checkbox-checked:
    backgroundColor: "{colors.sun-yellow}"
---

# Design System: Sipat

## Overview

**Creative North Star: "The Ballpen Notebook"**

Sipat looks like a page from a school notebook where a friend drew every camera move for you in one blue ballpen. Every line, every word and every outline is the same blue ink on clean white paper. Nothing is perfectly straight or perfectly round: corners are cut a little unevenly, and a small "wobble" filter bends the drawings a hair off true, so the page reads as drawn by a hand, not built by a machine. That plainness is the point. A beginner trusts a friend's doodle more than a polished safety card.

The page is calm and chunky. Cards have a thick ink outline and a small hard shadow, like paper cut-outs lifted off the page. Colour is rare and every colour has one job (see the Colors rules), so when you see red you know "that's the phone", and when you see yellow you know "that's the product, or where you are right now". The page is read on a phone propped by the set, between takes, so everything is big, high-contrast and quick to scan.

Two things this world refuses: the "safety card" look (solid blue bands, boxed grids of ink cells), and the colour scheme of the owner's other site, Slip (lavender ground, plum ink, lime, lilac).

**Key Characteristics:**
- One ballpen-blue ink for all lines and text, on white.
- Each extra colour has exactly one job: tomato = phone and its motion, sun yellow = product, hook zone and "you are here", sky = window light.
- Hand-cut corners: every box has slightly different radii on each corner.
- Thick ink outlines (2.5px) with a hard blue offset shadow (3px right, 4px down) on cards.
- A wobble filter on drawings and on a few hand-drawn marks.
- Gluten (round, bubbly, hand-lettered feel) for headings and numbers; Bricolage Grotesque for anything you read.
- Dark mode is the same notebook at night: navy paper, light-blue ink.

## Colors

One blue ink on white paper, plus three small colour jobs. Think of it as a ballpen and three highlighters, each highlighter kept for one thing.

### Primary
- **Ballpen Blue** (#1f47c4): the ink. All body text, headings, outlines, borders, icons, card shadows and the active tab fill. In the code it appears as the ink, edge, label and shadow tokens, which are all this one blue in light mode.

### Secondary
- **Sun Yellow** (#ffd21a): the product (the box drawn in each frame), the hook zone in the safe-zone drawing, and "you are here" states: the current code circle, the move number disc, the first beat, ticked checkboxes, the progress bar and the starburst. Text sitting on yellow is always **On-Yellow Navy** (#1a2a63), never the ink blue.

### Tertiary
- **Tomato** (#ff4a2e): the phone and its motion only. The phone body in drawings, motion arrows, the light cone, distance marks, the record dot on the logo's phone, the headline's hand-drawn underline, "don't" icons and the keyboard focus ring. When tomato is used as text (a "bad" grade title) use **Tomato Text** (#d8321a), which is dark enough to read on white.
- **Window Sky** (#86c4f0): window light only, the window drawn on the left of every side view.

### Neutral
- **Page White** (#ffffff): the page and every card.
- **Faded Ink** (#4c5a85): secondary text (lede, captions, notes, small labels). Still blue, just lighter, like a ballpen running low.
- **Ruled Line** (#d3dcf4): dashed dividers, like the faint lines on notebook paper.
- **Blue Wash** (#e9effc): hover fills and soft tag backgrounds.
- **Drawing Paper** (#f2f6fe): the soft background behind each drawing.
- **Set Grey-Blue** (#b9c6e6): the rug and set furniture inside drawings.
- Dark mode swaps the paper and ink: **Night Ground** (#0f1736) page, **Night Card** (#16204a) cards, **Night Ink** (#dce5ff) text, **Night Edge** (#9db6ff) outlines and shadows. Sun yellow stays the same; tomato lightens to #ff6b52 so it still glows on navy.

### Named Rules
**The One Ink Rule.** Every line, word and outline is ballpen blue (or faded ink for quieter text). No black text, no second ink colour. The only exception is inside drawings of real-world things: the short-video caption examples use the white/yellow text with black outline that real captions use, because they are copying the app.

**The One Job Rule.** Each colour has one meaning. Tomato is the phone and its movement. Yellow is the product, the hook zone, or "where you are". Sky is window light. If a new element is not one of those things, it is drawn in ink.

**The Not-Slip Rule.** Never use Slip's colour scheme: no lavender ground, no plum ink, no lime, no lilac. Sipat has its own identity.

**The Hatched No-Go Rule.** Areas where text or product must not go are shown with ballpen hatching (diagonal ink lines at 45°), not with a red or grey fill. Hatching is something a hand with a pen can draw; it keeps the One Ink Rule.

## Typography

**Display Font:** Gluten (with Comic Sans MS, then the system sans) — self-hosted, weights 500–900, OFL licence.
**Body Font:** Bricolage Grotesque (with the system sans) — self-hosted, weights 400–800, OFL licence. Designed so letters like I, l and 1 never get confused, which helps beginners reading on a phone in daylight.

**Character:** Gluten is round and bubbly, like neat hand lettering in a notebook; it gives the page its friendly voice. Atkinson is plain and very readable; it does the actual explaining. Gluten shouts the name of the thing, Atkinson tells you how.

### Hierarchy
- **Display** (Gluten 800, 38px to 76px fluid, line-height 1.02): the one big headline at the top. Max about 13 characters wide on phones, 18 on wider screens.
- **Headline** (Gluten 800, 24px to 32px fluid, line-height 1.1): section openers like "The 8 moves, in filming order". A smaller "soft" opener (22px to 27px) is used for secondary sections. An optional plain-text note can follow the headline on the same line (Atkinson 500, 14px, faded ink).
- **Title** (Gluten 800, 20px to 24px, line-height 1.05–1.15): move names, card titles, checklist group names, the one command under each drawing (20px).
- **Body** (Atkinson 400, 15–16.5px, line-height 1.4–1.5): all reading text. Notes stop at about 66 characters wide.
- **Label** (Atkinson 600–700, 12–14.5px): tab labels, buttons, code names under the circles, checklist items.
- **Drawing label** (Gluten 600, 13px; 9.5–10px inside SVG drawings): words written onto or beside drawings, like "Side view" or "40 cm".
- **Numbers and codes** (Gluten 800, 17–28px): shot codes in circles, move numbers, beat seconds. Use tabular figures where numbers line up.

### Named Rules
**The Two Hands Rule.** Gluten for names, numbers and anything written on a drawing; Atkinson for anything you read as a sentence. Never set a paragraph in Gluten.

## Layout

One centred column, max 1160px wide, with a 16px side gutter (more on phones with a notch, using the safe-area inset). Sections stack top to bottom in filming order with 36px between them; inside a section, 16px gaps.

- **Header:** sticky; slides away while scrolling down and returns on any scroll up (the code strip rides just under it). Logo + "sipat" left, the three section tabs (Gluten 700) as the pill switch centred, round light/dark switch right. Under 720px the tabs move behind a hamburger button into a small menu that grows from the button (scale .96 to 1, 200ms ease-out; Escape or a tap outside closes it).
- **Sticky code strip:** a row of shot-code circles that sticks to the top while scrolling, slightly see-through white with a blur behind it and a dashed ruled line underneath. It scrolls sideways if there are too many codes.
- **Move grid:** cards fill columns of at least 430px, so one column on phones and two or more on desktop, with 22px row and 20px column gaps. On wider screens cards tilt slightly (every first of three −0.5°, every second +0.4°) like paper laid on a desk; below 640px they sit straight.
- **Inside a move card:** header row (number disc, name, shot code), the side-view drawing, the one command, then a two-column row: the 9:16 frame (108–150px wide) beside the "where / why / do-don't" text.
- **Breakpoints:** 480px (tabs switch to short labels), 640px (cards stop tilting, beats go from 6 to 3 columns, safe-zone diagram stacks), 760px (larger header spacing and starburst).

## Elevation & Depth

Depth is flat paper with cut-out cards. There are no soft, blurry shadows anywhere. Cards and the tab bar carry one hard shadow in the ink colour, offset down and to the right, as if a paper card were lifted a few millimetres off the page. Current-state items (the active code circle, the first beat) get a double ring instead: a white gap then an ink ring, like circling something with a pen. This hard offset shadow is an owner-approved part of this naive world.

### Shadow Vocabulary
- **Cut-out card** (`box-shadow: 3px 4px 0 var(--shadow)`): move cards, folding boxes, tutorial steps, the tab bar. Shadow colour is the ink (#1f47c4 light, #9db6ff dark).
- **Pen circle** (`box-shadow: 0 0 0 3px var(--ground), 0 0 0 5px var(--edge)`): the current code circle and the first beat.

### Named Rules
**The Paper Cut-Out Rule.** One shadow style only: hard, solid ink, 3px by 4px, no blur. Never a soft or coloured glow.

## Shapes

Everything is a little uneven, on purpose. Boxes use corner radii that differ on each corner, like shapes cut with scissors by hand:
- **Card corners** (20–26px, uneven): move cards, folding boxes, steps, the yellow call-out.
- **Box corners** (11–16px, uneven): drawing backgrounds, beats, the resume flag.
- **Dot shape** (an almost-circle, 46–54%): shot-code circles, move number discs, bullet dots.
- **Tick corners** (5–9px, uneven): checkboxes and legend swatches.
- **Pill** (fully rounded): tabs, small buttons, code tags.

Outlines are thick ink: 2.5px on cards, frames and the tab bar; 2.2px on circles, discs, beats and checkboxes; 2px on small buttons and the progress bar. Dividers are 2px dashed ruled lines.

The **wobble filter** (an SVG displacement filter, scale 4) bends lines slightly. It is applied to the drawings (side views, 9:16 frames, safe-zone and light diagrams), the starburst, the current code circle and the first beat. It is not applied to text blocks or card outlines.

### Named Rules
**The Hand-Cut Rule.** No box gets four equal corners. Use the card, box, dot or tick radius tokens, never a plain single radius (pills are the one exception).

## Components

### Buttons
Small, friendly, pill-shaped.
- **Shape:** pill (999px).
- **Default:** white fill, 2px ink outline, ink text, Atkinson 700, padding 5px 14px.
- **Hover:** fills with sun yellow (text turns on-yellow navy) on "go" buttons like "Jump" and "Resume"; with blue wash on quieter ones like "Clear ticks".
- **Focus:** 3px tomato outline, 3px offset.
- **Disabled:** 45% opacity.
- **Play/pause:** a borderless 36px round icon button in the corner of each drawing, faded ink, white fill on hover.

### Tabs (segmented pill bar)
- **Style:** one white pill with a 2.5px ink outline and the cut-out shadow, holding three equal pill tabs (Atkinson 700, 14.5px).
- **Hover:** blue wash. **Current tab:** filled ink blue with white text.
- **Mobile:** under 480px the labels switch to one short word each (Product, Vlogs, Light) so they never wrap.

### Shot-code strip
- **Style:** 40px hand-drawn circles with a 2.2px ink outline and a Gluten 800 letter, a small Atkinson label underneath.
- **Hover:** blue wash fill.
- **Current:** sun-yellow fill, slightly thicker outline, tilted −6°, the pen-circle ring, and the wobble filter. Its label turns bold ink.

### Cards / Containers
- **Corner Style:** card radius (uneven 18–26px).
- **Background:** page white (night card in dark mode).
- **Shadow Strategy:** cut-out card (see Elevation & Depth).
- **Border:** 2.5px ballpen blue.
- **Internal Padding:** 14px (16px in folding boxes and lists).
- **Folding box:** same card, opens and closes; a chevron rotates 180° when open; hovering the title draws a wavy yellow underline.

### Inputs / Fields
- **Checkbox:** 24px, tick-shaped corners, 2.2px ink outline, white fill; blue wash on hover; when ticked, fills yellow with a hand-drawn navy tick, and the item text turns faded ink with a tomato strike-through.
- **Progress bar:** 12px pill with a 2px ink outline, filled with sun yellow as items are ticked.

### Move Panel (signature component)
The heart of the page. A cut-out card with: a yellow number disc and the move name in Gluten; the shot code in a blue-wash pill; a side-view drawing on drawing paper (window on the left in sky, phone in tomato, product in yellow, motion arrows in tomato); the one command in Gluten 20px; then the 9:16 frame beside where / why / do-don't lines (ink tick for do, tomato icon for don't, separated by dashed rules). The side view and the frame animate together while the card is on screen; tap to pause; everything stops under reduced motion.

### Beats
Six small boxes (box radius, 2.2px outline) with the second count big in Gluten. They lift 2px and fill blue wash on hover. The first beat (the hook) is yellow with the pen-circle ring and wobble.

### Call-out
A full-width yellow strip with a 2.5px ink outline, card radius, tilted −0.4°, bold on-yellow navy text and a small drawing on the left. Used once per section at most for the single most important warning.

## Do's and Don'ts

### Do:
- **Do** draw every line, outline and word in ballpen blue (#1f47c4), with faded ink (#4c5a85) for quieter text.
- **Do** keep tomato (#ff4a2e) for the phone and its motion, sun yellow (#ffd21a) for the product, hook zone and "you are here", and sky (#86c4f0) for window light.
- **Do** put on-yellow navy (#1a2a63) text on anything yellow.
- **Do** show no-go areas with ballpen hatching at 45°.
- **Do** use the uneven card, box, dot and tick radii so every shape looks hand-cut.
- **Do** give cards a 2.5px ink outline and the hard 3px 4px ink shadow.
- **Do** put the wobble filter on drawings and on the one or two hand-drawn marks that show where you are.
- **Do** use Gluten for headings, numbers and drawing labels, and Bricolage Grotesque for sentences.
- **Do** switch tab labels to one short word under 480px.
- **Do** keep dark mode as navy paper (#0f1736) with light-blue ink (#dce5ff), same colour jobs.

### Don't:
- **Don't** use Slip's colour scheme: no lavender ground, plum ink, lime or lilac.
- **Don't** use the safety-card look: solid blue bands or boxed grids of ink cells.
- **Don't** use black text or a second ink colour on the page.
- **Don't** give a colour a second job (no red buttons, no yellow decoration that isn't product, hook or current state).
- **Don't** use soft, blurry or coloured shadows.
- **Don't** give a box four equal corners (pills excepted).
- **Don't** set paragraphs in Gluten, or headings in Atkinson.
- **Don't** put the wobble filter on body text or card outlines.

## Logo

A Philippine tarsier (huge eyes, careful watcher: "sipat") peeking over a ballpen-blue phone, fingers on the phone's top edge, a tomato record dot on the phone. White face and ears with ballpen-blue outlines, sun-yellow inner ears and cheeks. Brand colours are fixed in both themes; in dark mode a white sticker edge (`.logo-halo`) surrounds it. Source: `src/components/Logo.astro`; browser icon: `public/favicon.svg` (same drawing with thicker lines for 16px).

## Page frame (added 2026-11-30)

- **Header:** sticky; slides away while scrolling down and returns on any scroll up (the code strip rides just under it). Logo + "sipat" left, the three section tabs (Gluten 700) as the pill switch centred, round light/dark switch right. Under 720px the tabs move behind a hamburger button into a small menu that grows from the button (scale .96 to 1, 200ms ease-out; Escape or a tap outside closes it).
- **Light/dark switch:** follows the phone's setting until tapped, then remembers the choice on the device (`sipat-theme` in localStorage, applied before the page paints so there is no flash).
- **Hero:** a bold ballpen-blue card (uneven big corners) with a centred white Gluten title ("Every phone move, / drawn twice.") and a yellow hand underline, one Gluten subtitle line, one yellow pill button ("Start with move 1", jumps to the moves), then a big hand-drawn tarsier popping up from the card's bottom edge, holding up a red phone and peeking over it, with wobble-filtered doodle bursts (light rays, sky and yellow arcs, yellow and tomato zigzags, sparkles). The tarsier bobs gently while on screen.
- **Footer:** a full-width ballpen-blue field (navy in dark mode) with the logo and a huge white "sipat" wordmark, the section links as outlined Gluten pills, and one small line.
- **Type:** Gluten for display, headings, numbers and labels; Bricolage Grotesque (variable, 200–800, optical sizes) for reading text at 1rem/1.55, buttons and tabs at 650.

- **Labels:** drawings carry no "Side view", "9:16 frame" or "window" labels; a panel names its view only when it is not a side view ("Top view"). Camera cones stop at the table top (`#floor` clip).
- **Controls:** every button lifts on hover and sinks on press (transform only, off under reduced motion).
- **Outline:** drawings, frames and card edges use the navy line `--line` / `--edge` #10204f (light mode), the hero's sticker outline; text stays ballpen blue. Section headings end in a small yellow hand-drawn sparkle.
- **One voice for controls:** every tab, button and pill is set in Gluten 700.

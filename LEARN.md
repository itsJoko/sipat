# LEARN.md: how the Sipat site works

This file explains the tools behind the Sipat website, in plain words, and what each step did.
Keep it next to the code; it grows as the project grows.

---

## 1. The big picture

**Sipat** is a free shot sheet for phone creators: every camera move drawn as a side view (where the phone goes) and a 9:16 frame (what lands in the shot).

It started as one big HTML file (your private shot sheet in `reference/`). Now it's an **Astro** project: the same page, split into small pieces that are easier to read, reuse and grow.

```
You edit files in src/  →  Astro builds them  →  plain HTML/CSS/JS in dist/  →  Vercel puts dist/ online
```

---

## 2. Words you'll see

| Word | What it means |
|---|---|
| **HTML / CSS / JS** | The three languages of every web page. HTML = what's on the page. CSS = how it looks. JS (JavaScript) = what it does when you tap things. |
| **Node.js** | A program that runs JavaScript on your computer (not just in a browser). Astro needs it. You have version 24. |
| **npm** | Node's app store for code. `npm install` downloads the tools listed in `package.json` into `node_modules/`. |
| **Framework** | A toolkit that builds a website for you from smaller pieces. Astro is ours. |
| **Component** | A reusable piece of page. `MovePanel.astro` is one panel; the page uses it 14 times. Change it once, all 14 change. |
| **Build** | Astro turning your `src/` files into a finished website in `dist/`. Command: `npm run build`. |
| **Dev server** | A tiny website running only on your computer while you work, at `http://localhost:4321`. It refreshes when you save a file. Command: `npm run dev`. |
| **localhost** | "This computer." Nobody else can open a localhost address. |
| **Static site** | A site made only of ready files, no server doing work per visitor. Fast, cheap (free on Vercel), hard to break. Sipat is static. |
| **git** | A save-history tool. Each **commit** is a snapshot of the whole project you can go back to. |
| **branch** | A side copy of the history where you try something without touching the main version. When it's good, you **merge** it back. |
| **GitHub** | A website that stores git projects online. Vercel can read your project from there. |
| **Vercel** | A hosting company: it takes your built site and serves it to the world. Free for personal projects. |
| **Deploy** | Putting a new version of the site online. |
| **Domain** | The address people type. Sipat lives at `sipat-ph.vercel.app` (free from Vercel); a `.com` you buy yourself (about ₱600–900 a year). |

---

## 3. What's in this folder

```
shot-sheet-site/
├── package.json          The project's ID card: its name and the tools it needs (Astro 7.4.12)
├── package-lock.json     Exact versions npm installed, so every computer gets the same ones
├── astro.config.mjs      Astro's settings (the site's future address)
├── tsconfig.json         Settings for code editors (helps them spot mistakes)
├── .gitignore            Files git must NOT save (downloads, build output, your private reference/)
├── LEARN.md              This file
├── PRODUCT.md            Who Sipat is for and what must never be on it (the design brief)
├── DESIGN.md             The look written down: colours, fonts, shapes, rules
├── .impeccable/          Notes from the design tool (direction, sketches; sketches stay off git)
├── public/
│   ├── favicon.svg       The little icon in the browser tab (the Sipat logo)
│   └── fonts/            The two font files, served by the site itself
├── src/
│   ├── pages/index.astro       The home page. Every file in src/pages becomes a page.
│   ├── layouts/Base.astro      The frame around every page: <head>, title, fonts, styles
│   ├── components/MovePanel.astro   One numbered move panel, reused for all 14 moves
│   ├── components/Logo.astro        The Sipat logo as an SVG drawing
│   ├── data/moves.js           The 8 product moves + 6 talking shots (words + drawings)
│   ├── data/sheet.js           Checklist, beats, styles, light setups, colour looks
│   ├── data/drawing-kit.js     Little functions that draw phones, tables, windows, frames
│   ├── data/icons.js           Tick, cross, play, pause icons
│   ├── scripts/sheet.js        Runs in the visitor's browser: tabs, strip, checklist, pause
│   └── styles/global.css       All the styling (the ballpen-doodle look)
├── reference/            PRIVATE. Your personal shot sheet. Ignored by git, never uploaded.
├── node_modules/         Downloaded tools (made by npm install; never edit, never commit)
└── dist/                 The built website (made by npm run build; never edit)
```

### How an .astro file works

```astro
---
// Top part, between the --- fences: runs ONLY while building, on your computer.
import MovePanel from '../components/MovePanel.astro';
import { PRODUCT_MOVES } from '../data/moves.js';
---
<!-- Bottom part: HTML, with {curly braces} for data -->
{PRODUCT_MOVES.map((m, i) => <MovePanel move={m} number={String(i + 1)} />)}
```

That one line makes 8 panels. Visitors only ever receive the finished HTML, which is why Astro sites load fast.

### Common edits

- **Change a move's words:** edit `src/data/moves.js`, save, the browser updates.
- **Change a colour:** edit the `--ink` (ballpen blue), `--red`, `--yel`, `--win` lines at the top of `src/styles/global.css`. Each colour has one job; see DESIGN.md.
- **Change how every panel is laid out:** edit `src/components/MovePanel.astro`.

---

## 4. Running it on your computer

Open PowerShell in this folder (in VS Code: Terminal → New Terminal), then:

```powershell
npm install
```
Only needed once, or after the tool list changes. Downloads Astro into `node_modules/`.

```powershell
npm run dev
```
Starts the dev server. Open `http://localhost:4321` in your browser. Press `Ctrl + C` in the terminal to stop it.

```powershell
npm run build
```
Builds the real site into `dist/`. Vercel runs this same command when you deploy.

---

## 5. What each step did (2026-11-29)

1. **Interview.** Decided: public site = general version only (your personal one stays private); name Sipat; Astro; English with Filipino caption examples; git local only.
2. **Created the project by hand**: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`. Small enough to read every line.
3. **`git init -b main`**: started an empty save history in this folder, main branch called `main`. Nothing uploaded.
4. **`npm install`**: downloaded Astro 7.4.12 (picked a version out for over two weeks, so early bugs are already found).
5. **Split the big file** into: page, layout, the `MovePanel` component, data files, one stylesheet, one browser script.
6. **Made it general.** Removed: account names, bot names, home spots, your gear, the two creators' names and follower counts, your view numbers, dates. Their lessons stay as "the calm talker" and "the fast selfie".
7. **Built and checked**: `npm run build` worked, a scan of `dist/` found none of the private words, and the site ran in the browser pane at laptop and phone width (tabs, jump strip, checklist, "last time" note all working).
8. **Put `reference/` in `.gitignore`** so your private shot sheet can never end up on GitHub.

### The redesign (2026-11-29 to 30), on the branch `feature/naive-redesign`

1. **Product brief first.** `PRODUCT.md` says who Sipat is for (beginner phone creators in the Philippines, phone in hand while filming) and the never-public list. Every design choice is checked against it.
2. **Picked a look.** Two rounds of sketched options (blackboard, manila paper, zine, sticky note, storyboard…), then your own style (chunky and friendly like your Slip site) made naive, with its **own colours**: one **ballpen blue** ink on white.
3. **One colour, one job.** Blue = every line and word. Tomato red = the phone and how it moves. Yellow = the product and the hook text. Sky blue = window light.
4. **Hand-drawn feel, done with code:**
   - Boxes use **uneven corners** (`border-radius` with four different values), so no box is perfectly regular.
   - The drawings pass through an SVG **filter** called `wob` (in `index.astro`) that nudges every line a hair off straight. A filter is an effect the browser applies to a drawing, like a photo filter.
   - A hard shadow under each card, offset down and right, like a sticker.
5. **Fonts are self-hosted.** `public/fonts/` holds **Gluten** (chunky handwriting, for headings) and **Bricolage Grotesque** (a friendly sans-serif with lively details that stays clear at small sizes, for text). "Self-hosted" = the site serves the font files itself, instead of asking Google for them: faster on mobile data and no tracking.
6. **New logo**: a **Philippine tarsier peeking over a phone**. Tarsiers have huge eyes and watch everything carefully, which is what "sipat" means. Ideas were explored in Canva (your account), then redrawn as code (`Logo.astro`, an SVG), so it stays sharp at any size. Its colours stay the same in dark mode; a white "sticker" edge appears around it there so the blue stays visible on navy.
7. **Dark mode** still works: the page turns navy and the ink turns light blue when your phone is in dark mode.
8. **Checked**: built with no errors, looked at phone and laptop size in light and dark, then a separate reviewer looked at it with fresh eyes.

---

## 6. Putting it online with Vercel

You do these steps yourself (they create accounts and make things public). Two ways; **A is recommended** because after setup, every `git push` updates the site automatically.

### A. GitHub + Vercel (recommended)

1. **Make a GitHub account** at github.com (free), if you don't have one.
2. **Make an empty repository** on GitHub: the green **New** button → name it `sipat` → choose **Public** or **Private** (Vercel works with both; Private is fine) → do NOT tick "Add a README" → **Create repository**.
3. **Connect this folder to it and upload.** GitHub shows the commands; they look like this (use your own username):
   ```powershell
   git remote add origin https://github.com/YOUR-USERNAME/sipat.git
   ```
   ```powershell
   git push -u origin main
   ```
   `remote` = the online copy's address. `push` = upload your commits. Git may open a browser window to sign in to GitHub.
4. **Make a Vercel account** at vercel.com → **Sign up with GitHub** (Hobby plan, free).
5. In Vercel: **Add New… → Project** → find `sipat` → **Import**.
6. Vercel sees it's Astro and fills in the settings by itself (Build command `npm run build`, Output folder `dist`). Click **Deploy**.
7. About a minute later you get your address, e.g. `sipat.vercel.app` (or `sipat-something.vercel.app` if taken; you can change it in Project → Settings → Domains).
8. **From then on:** change files → commit → `git push`. Vercel rebuilds and updates the site on its own.

### B. Vercel CLI (no GitHub)

CLI = "command line interface", a tool you type commands into.
```powershell
npx vercel
```
First time it asks you to log in and answer a few questions (accept the defaults). It gives you a preview address. When happy:
```powershell
npx vercel --prod
```
That makes it the real public version. You repeat `npx vercel --prod` every time you change something.

### Later: your own .com

Buy a domain (Namecheap, Cloudflare, Porkbun…), then in Vercel: Project → Settings → Domains → add it, and copy the records Vercel shows into your domain seller's DNS page. DNS = the internet's phone book that points a name at a server.

---

## 7. What's next

- **Rename the folder** to `sipat`, with Claude closed (renaming a folder a session is running inside breaks that session):
  ```powershell
  Rename-Item "C:\Business\shot-sheet-site" "sipat"
  ```

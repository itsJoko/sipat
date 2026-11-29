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
| **Domain** | The address people type. Vercel gives a free one like `sipat.vercel.app`; a `.com` you buy yourself (about ₱600–900 a year). |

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
├── public/
│   └── favicon.svg       The little icon in the browser tab (temporary until the naive logo)
├── src/
│   ├── pages/index.astro       The home page. Every file in src/pages becomes a page.
│   ├── layouts/Base.astro      The frame around every page: <head>, title, fonts, styles
│   ├── components/MovePanel.astro   One numbered move panel, reused for all 14 moves
│   ├── data/moves.js           The 8 product moves + 6 talking shots (words + drawings)
│   ├── data/sheet.js           Checklist, beats, styles, light setups, colour looks
│   ├── data/drawing-kit.js     Little functions that draw phones, tables, windows, frames
│   ├── data/icons.js           Tick, cross, play, pause icons
│   ├── scripts/sheet.js        Runs in the visitor's browser: tabs, strip, checklist, pause
│   └── styles/global.css       All the styling (the safety-card look)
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
- **Change a colour:** edit the `--blue`, `--red`, `--yel` lines at the top of `src/styles/global.css`.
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

- **Naive redesign + logo** (planned): a clean, simple, hand-drawn look, and a naive Sipat logo.
- **Rename the folder** to `sipat`, with Claude closed (renaming a folder a session is running inside breaks that session):
  ```powershell
  Rename-Item "C:\Business\shot-sheet-site" "sipat"
  ```

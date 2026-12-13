# PickOff — Minimalist Choice & Personality Game

Make instinctual head-to-head picks across Movies, Anime, Actors & Actresses, TV Series, Food, Pokémon, Sports, Video Games, and more—solo or with friends.

**Live App:** [https://choice-game-d0v.pages.dev](https://choice-game-d0v.pages.dev)

---

## Features & Game Modes

### 12 Game Modes
- **Multi Choice:** Classic solo bracket across 10, 20, 30, 40, or 50 choices where the winner stays on until one champion remains.
- **40-Round Personality:** 40 head-to-head matchups that generate a taste profile, archetype, dominant themes, biggest upset pick, and favorite.
- **Picky Chooser:** Play Solo, 2–4P Quick Name-Tap, or via Shareable Challenge Link (`#picky=...`) to compare player archetypes, traits, and pairwise compatibility.
- **Majority Wins (3P):** Three players tap a card and pick their name; the majority vote advances each round.
- **Yeah · Meh · Nah:** Rate 3 choices at a time across 10, 20, 30, or 40 rounds (solo or group with privacy handoff).
- **Knockout Bracket:** Single-elimination tournament (8, 16, or 32 choices) in solo or 3P Quick Name-Tap.
- **Blind Rank:** Mystery cards arrive one by one—lock each into `#1–#5` or `#1–#10` with zero swaps.
- **Keep 1, Cut 3:** Full-screen 2×2 four-way showdown where you save one choice and eliminate three.
- **Movie-Night Veto:** 2–4 players take turns vetoing options until one unanimous pick survives.
- **3-Second Blitz:** Speedrun matchups with a 3-second countdown bar and reaction speed grade.
- **Know Your Friend:** One player sits in the Hot Seat while 2–4 friends predict their pick using Quick Name-Tap.
- **Tier List:** Rank items into `S–D` tiers (with optional `SSS`, `SS`, `E`, `F` rows and `Classic`, `Vibe`, or `Cinema` label presets) in One-by-One or View-All mode with Undo support.

### 14 Built-in Categories & Custom Decks
- **Topics:** Movies *(Global, Kannada, Hindi, South India)*, Anime, Actors & Actresses *(Global, Kannada, Hindi, South India)*, TV Series, Food *(Karnataka, South Indian, Pan-Indian & Global)*, Pokémon *(Starters, Legendary, Mythical, Fan Favorites)*, Sports, Video Games, Careers, Cricketers, Footballers, Superpowers, Destinations, and Skills.
- **Custom Deck Creator:** Build your own 10-choice decks (*Create Your Own 10*) with Quick Paste support, emoji icons, selectable artwork sources, and shareable URLs.
- **Live Standings:** Searchable and sortable (`Score`, `Win %`, `Crowns`, `Points`) standings per category and subfilter, persisted locally in `localStorage` with a reset option.
- **HD Artwork Engine:** Automatically fetches posters, portraits, and artwork from TMDB, PokéAPI, Wikipedia, and Wikimedia Commons.
- **Customization & Controls:**
  - 12 color themes (Default Dark, Legacy Dark, Catppuccin, Dracula, Everforest, Gruvbox Material, Monokai, Nord, One Dark Pro, Tokyo Night, Solarized Dark, Vesper).
  - Card layout selector (`Auto`, `Stacked`, `Paired`), Blind Artwork Mode (hide names), and synthesized Web Audio sound effects.
  - Keyboard shortcuts: `1`/`2` or Arrow keys in 1v1 Arena, `1`–`4` in Keep 1 Cut 3, `1`–`9` & `0` in Blind Rank, `1`–`9` & `Z`/`Backspace` (Undo) in Tier List, and `Esc` to close modals.

---

## Mobile & Phone Compatibility

- **Responsive Phone & Foldable Layouts:** Tuned for standard phone widths (`360px–430px`), narrow foldable cover screens (`<= 355px`), unfolded foldables (`>= 620px`), and dual-screen viewport segments, with `env(safe-area-inset-top)` / `env(safe-area-inset-bottom)` support and `touch-action: manipulation` controls.
- **Virtual-Keyboard Viewport Stability:**
  - Uses `interactive-widget=overlays-content` in the viewport meta tag alongside width-locked `--stable-vh` viewport height tracking and `100svh` fallbacks so the layout does not jump when the on-screen keyboard opens or closes.
  - Enforces `16px` font sizing on text inputs, textareas, and selects on mobile/coarse pointers to prevent iOS Safari auto-zoom on focus.
  - Pins scroll position on locked full-screen game views (`arena`, `quad`, `blind`, and open modals) and centers the Shared Links modal on small screens so the keyboard does not obscure inputs.

---

## Tech Stack

- **Frontend:** Static HTML5, CSS3, and Vanilla JavaScript (`index.html`, `styles.css`, `app.js`)
- **Typography & Audio:** Google Fonts (`Instrument Serif`, `Plus Jakarta Sans`) and Web Audio API
- **Persistence & Media:** Browser `localStorage`, URL-encoded deck/challenge sharing, and client-side fetches to TMDB, PokéAPI, Wikipedia, and Wikimedia Commons
- **Hosting:** Cloudflare Pages ([choice-game-d0v.pages.dev](https://choice-game-d0v.pages.dev))

---

## Run Locally

No build step or package manager is required.

1. Clone or download the repository:
   ```bash
   git clone https://github.com/belikemustafa/Choice-game.git
   cd Choice-game
   ```
2. Open `index.html` directly in your browser, or serve the folder with any static server:
   ```bash
   python -m http.server 8000
   # or
   npx serve .
   ```
3. Visit `http://localhost:8000` (or the port printed by your server).

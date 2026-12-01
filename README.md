# Chaturanga

A chess app that runs as a single-page web app — play against a bot, solve puzzles, and replay legendary matches, with a coach that explains your moves.

**Live site:** https://suryansh9016-bot.github.io/chaturanga/
**Latest version:** v28.17 — 1 Dec 2026, “Deploy v28.17: Moss default coach, Merida verified default, board overflow fix, Game Review overhaul, Coach Move Delay, sw v28-17”, building on v28.15 “Deploy v28.15: bot 5s think, tiles + icon splash, Stockfish Review graph, Green/Bubble/board-scroll defaults, sw v28-15” (commit `55a29d7a`)

## What it does

- **v28.17 — Game Review overhaul + Coach Move Delay + Moss default coach** — the saved-games section on Home is now labelled **Game Review** (was “Challenges”). Game Review is rebuilt as a one-screen (100dvh) layout in OG order: top bar, coach area, flush edge-to-edge board, move bar, then Show / Best / Retry / green Next footer — the duplicate commentary card, duplicate move pills and broken white boxes are gone, and the regular Options / New game / Hint / Undo bar is hidden while reviewing. The top coach bubble now actively reviews: on every Next / < / > / move-bar tap it shows the move’s classification badge + eval + Explainer-aware explanation, and the “Good move move” typo is fixed at source. Accuracy % and Quick Review / Deep Analysis / Learn From Mistakes now live in a collapsible Stats sheet. The Puzzle/Opening board overflow is fixed (a bleed trick was being clipped by `.game-box { overflow: hidden }`, slicing the h-file — the container is now locked to the same 100% / 1:1 / zero-margin rules as Play mode). New **Coach Move Delay** setting (Settings → Coach and the bot Options sheet): 0.5s / 1s / 2s / 3s / 5s chips, 2s default, replacing the fixed 5s bot wait from v28.13. Merida pieces verified as the default set for fresh profiles. Also ships v28.16: **Moss the Sprout** is now the default coach (saved Grandmaster picks flip to Moss once; every other coach pick is untouched and all 12 coaches stay pickable).
- **v28.15 — defaults: Green theme, Bubble coach, board-scroll** — the screenshot theme (warm charcoal `#262421` / `#302E2B`, OG green `#81B64C`) confirmed as the factory default Green theme, with a one-time migration moving saved blue/dark themes to Green (deliberate Miami/Jungle/Space picks untouched). Bubble coach mode is now the default for Green (fresh users get the white single bubble; an explicit Text-box pick is still respected). “Scroll the page from the board” is now ON by default, with a touch guard so dragging one of your own pieces still moves the piece while dragging elsewhere on the board scrolls the page.
- **v28.14 — Review graph uses real Stockfish evals** — the Game Review eval graph now reads real per-ply Stockfish evals stored as moves are played (zero extra engine work for live games), filling missing plies with depth-10 searches when Review opens; the heuristic remains only as a fallback. Also fixed negative evals losing their minus sign in graph titles.
- **v28.13 — bot thinks 5s, polished tiles, icon-only splash** — the bot now waits 5 seconds before each move (cancellable on resign/new game) so it feels like a real person thinking. Play setup side tiles use crisp Merida SVGs instead of thin Unicode king/queen glyphs. The splash screen is only the app icon (the dark-grey 3D knight), no text, lingering ~1.5s.
- **v28.12 — Explainer + Game Review polish** — Settings → Coach → “How the coach explains”: Classic (the coach as before), Dynamic (Stockfish + a deterministic rule-based explainer — every move classified Brilliant / Great / Best / Excellent / Good / Book / Inaccuracy / Mistake / Blunder / Missed Win from eval loss *and* position context, with the real reason: what it wins, hangs or misses), and Human-like (Dynamic spoken like a real coach beside you — conversational, varied, asks questions, explains why not just what). No generative AI or external APIs. Game Review now shows accuracy % and classification counts, per-move explanations with best continuation, a tappable eval graph, and three modes: Quick Review, Deep Analysis and Learn From Mistakes.
- **v28.2–v28.11 — cumulative UI fixes** — warm charcoal theme with OG green accent and classic green board; docked 2-row Play bar (Options + side tiles + full-width Play); borderless 5-zone game screen with edge-to-edge board and flat squares; universal full-screen window template for Onboarding/Setup/Settings; compact Learn/Daily Puzzle row and text-first Puzzle Packs; “Only in Chaturanga” removed and per-view scroll memory; compact centred Options modal, Engine Panel toggle hiding the eval bar, coach bubble fixes (dark text, attached tail, locked box, avatar steppers), shaded Staunton Merida pieces, figurine move bar, single-box coach bubbles, and crisp 18px move-bar / 16px captured-piece Merida silhouettes.
- **v28.1 — design system, homepage, Game Review, stability** — one consistent Forest design system; smaller hero and dense opening cards; an “Only in Chaturanga” section surfacing alien coaches, Stockfish Best move + Game Review, live Lichess puzzles, openings/courses, famous games and PGN export. Game Review with per-move ?? / ? / ! / !! marks, eval, coach bubble, and Show / Best / Retry / Next. Stability: castling, en passant, promotion, checkmate/stalemate, exact undo, PGN import/export, and resume of an unfinished game after reload.
- **v27 — app feel** — splash screen and 3-step onboarding (level, side, hints) with a 1000-Elo default bot, game clocks with time controls, a result screen with rating change, captured-pieces tray, haptics, and a desktop layout with a left nav rail.
- **Play** — play as White against a Stockfish bot. Both bots play at a real Elo limit you set, so Elo 1800 plays like 1800, not full-strength Stockfish.
- **Puzzles** — real Lichess puzzles (free CC0 database). The position, solution moves and rating load from Lichess when you tap a puzzle; descriptions are written by the page's auto-review algorithm.
- **Best move & coaching** — Stockfish runs free inside the page, judges moves, and powers the Best move hint. If Stockfish cannot load, the coach's own check gives the marks instead. Recent work added a Best move button on the Play screen (v25) and Stockfish best-move options in all modes (v24).
- **Matches** — replay legendary matches with per-move coach notes, including Carlsen matches (v22) and Fischer vs Tal (v17). Export PGN everywhere (v23).
- **Puzzle packs** — themed packs such as Fork with Rook / Fork with Bishop, Deadman Redemption, and Discover Attack.
- **Themes, boards & sounds** — multiple themes (including Jungle, Marine, Space / Space 2), board picker, per-theme sounds (Lichess, Chess.com, Grasses, Nature), move effects, coach size/position sliders, and Focus mode.
- **Your data stays on your device** — saved games, puzzles, likes and settings are stored locally; a backup file is the way to keep them safe or move them to another phone.

## Run it

No build step — it is a static site:

1. Open https://suryansh9016-bot.github.io/chaturanga/ , or open `index.html` locally.
2. The repo also ships `manifest.json` and `sw.js` (service worker, currently v28-17).

## Android app

The Android app is a separate repo, `chaturanga-apk` — a minimal WebView wrapper that opens the live site full screen (package `com.chaturanga.app`). Because it just opens the live site, new packs, fixes and pieces on the website show at once; a new APK is only needed if the app itself changes.

## Status

Actively developed: 51 commits between 15 Nov–30 Nov 2026, from v8 to v28, plus the v28.12, v28.15 and v28.17 deploys on 1 Dec 2026. No open issues as of 28 Nov 2026.

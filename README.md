# Chaturanga

A chess app that runs as a single-page web app — play against a bot, solve puzzles, and replay legendary matches, with a coach that explains your moves.

**Live site:** https://suryansh9016-bot.github.io/chaturanga/
**Latest version:** v28 — 30 Nov 2026, “Deploy v28.1: design system, homepage, Game Review, stability, sw v28-1” (commit `b3dadd9`), building on v28.0 “Deploy v28: Chess.com-like game screen, captured corners, move nav with bubble history, Options sheet, sw v28” (commit `fb4b08a`)

## What it does

- **v28 — Chess.com-like game screen + professional polish** — captured-pieces corners with material count, move bar with current move underlined and bubble history on ‹ ›, Options / Resign / Hint / Undo bottom bar, always-visible 4-button nav (Home / Puzzles / Play / Save), fast splash, Chess.com-like home with big Play button, Learn + Daily Puzzle cards, Ratings and Challenges. One consistent Forest design system; smaller hero and dense opening cards; an “Only in Chaturanga” section surfacing alien coaches, Stockfish Best move + Game Review, live Lichess puzzles, openings/courses, famous games and PGN export. Game Review with per-move ?? / ? / ! / !! marks, eval, coach bubble, and Show / Best / Retry / Next. Stability: castling, en passant, promotion, checkmate/stalemate, exact undo, PGN import/export, and resume of an unfinished game after reload.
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
2. The repo also ships `manifest.json` and `sw.js` (service worker, currently v28-1).

## Android app

The Android app is a separate repo, `chaturanga-apk` — a minimal WebView wrapper that opens the live site full screen (package `com.chaturanga.app`). Because it just opens the live site, new packs, fixes and pieces on the website show at once; a new APK is only needed if the app itself changes.

## Status

Actively developed: 51 commits between 15 Nov–30 Nov 2026, from v8 to v28. No open issues as of 28 Nov 2026.

# Sammy's Snake Sounds

An offline-friendly, microphone-powered `/s/` ("snake sound") speech-therapy game built for a 5-year-old, featuring all 27 cleaned card illustrations (initial, medial, and final `/s/`), a 5-colored-coins practice loop, and a physics-driven **Magnetic Wand** treasure-chest reward minigame.

No `npm install`, Python, or ImageMagick is needed to run the app — all 27 cleaned PNGs are already committed in `assets/cards/`. You only need **Node.js**.

## Quick Start

### Windows
Double-click **`start.bat`** (or run from Command Prompt / PowerShell):
```bat
start.bat
```
It starts the local server (`server.mjs`) in a minimized window if port `8765` isn't already running, then opens `http://localhost:8765` in your default browser.

Or run directly:
```bat
node server.mjs
```

### Linux / Omarchy
Run **`./start.sh`** (launches the server and opens Chromium in app mode if available, otherwise your default browser):
```bash
./start.sh
```
Or run directly:
```bash
node server.mjs
```

Then open **http://localhost:8765**.

## Keeping Windows & Omarchy in Sync
```bash
# Before working on a machine
git pull

# After making changes
git add .
git commit -m "Describe your change"
git push
```

## Microphone Tips & Controls
- **Why localhost?** Browsers allow microphone access (`getUserMedia`) on `http://localhost` over HTTP, so running `server.mjs` locally gives full mic access with zero setup.
- **Best mic quality:** Built-in laptop or USB microphones at **44.1 / 48 kHz** work best for separating crisp `/s/` (`4.5–10.5 kHz`) from wet/lateral `"sh"` air (`1.8–4.1 kHz`). Low-bandwidth Bluetooth Hands-Free (`16 kHz`) headsets are flagged automatically in **Parent Controls**.
- **Short-window clarity detection:** Words can be spoken naturally — no need to drag out `"sssss"`. The engine inspects brief `/s/` bursts (`30–60 ms+`) and classifies each word as **Soft**, **Splashy**, or **Crisp S!**.
- **Parent Controls** (gear icon, top right):
  - **Smart Mic + Assist** vs. **Parent-Only** mode (live meter stays active in both).
  - **Tune to Your Mic (2 Words)**: say 1 crisp `"sun"` and 1 wet/sloppy `"shun"` to calibrate thresholds to your specific mic (`localStorage`).
  - **Mic Sensitivity** (`Easy` / `Balanced` / `Crisp S`), **Coins per Word** (`3` / `5`), **Words per Wand** (`2–5`), **Recalibrate Quiet Room**, and **Live Mic Meter**.
- **Keyboard shortcuts during practice:** `Space` awards a coin (`Great S!`), `Backspace` undoes the last coin, and `Esc` closes modals.

## Files
- `index.html`, `styles.css` — UI shell, animations, and responsive layout
- `js/app.js` — App state, mic event wiring, persistence, and parent controls
- `js/audio-engine.js` — Short-window Web Audio DSP, whole-word classifier, mic calibration, sound FX, and TTS
- `js/words.js` — 27 word definitions, phonetic `/s/` highlights, cues, praise, and unlockable hats
- `js/sammy.js` — Expressive SVG Sammy the Snake & unlockable hats
- `js/warmup.js` — Animated Tongue + Center-Air Mouth Guide & Snake Hiss bubble warm-up
- `js/wand-game.js` — Physics-driven Magnetic Wand coin-pickup canvas minigame
- `assets/cards/*.png` — 27 cleaned card illustrations (ready to use offline)
- `server.mjs` — Zero-dependency static HTTP server on `127.0.0.1:8765`
- `start.bat` / `start.sh` — Windows and Linux/Omarchy launchers
- `extract_cards.py` — Original extraction script used to prepare the card artwork from photos (only needed if re-extracting cards)

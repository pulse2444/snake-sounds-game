# Sammy's Snake Sounds

An offline-friendly, microphone-powered `/s/` ("snake sound") speech-therapy game built for a 5-year-old, featuring all 27 cleaned card illustrations (initial, medial, and final `/s/`), **6 switchable animal & robot buddies**, a **3-slot Dress-Up Studio** (21 unlockable treasures), a 5-colored-coins practice loop, and a physics-driven **Magnetic Wand** treasure-chest reward minigame.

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

## 6 Buddies & 3-Slot Dress-Up Studio
All 6 buddies are unlocked from the very start and react to your `/s/` sounds with animated moods (`happy`, `listen`, `cheer`, `celebrate`, `nudge`), plus themed **Bubble Meadow** warm-up emitters:
- **Sammy** (Snake) — emerald & sunny yellow
- **Sunny** (Dino) — teal with orange dorsal plates
- **Sparky** (Dragon) — sky blue with golden horns & wings
- **Socks** (Kitty) — warm ginger with white paws & whiskers
- **Splash** (Shark) — ocean blue with white belly & smiling teeth
- **Scoot** (Robot) — mint/silver with bouncing antenna & glowing visor

Coins earned from practice unlock **21 treasures** (10 to 200 coins) across **3 mix-and-match slots**:
- **Hats** (8 unlockables): Party Hat, Propeller Cap, Royal Crown, Pirate Hat, Master Chef Hat, Space Helmet, Wizard Hat, Dragon Knight Helm
- **Glasses & Masks** (5 unlockables): Cool Shades, Star Shades, Super Mask, Explorer Goggles, Laser Visor
- **Outfits & Gear** (8 unlockables): Polka Bowtie, Rainbow Scarf, Adventure Bandana, Gold Star Medal, Super Hero Cape, Rainbow Wings, Rocket Jetpack, Royal King Robe

Use the **Dress-Up Studio** to preview items directly on your active buddy, track progress toward the next unlock, hit **Surprise Mix!**, or **Take Off All**. Previous v1 saves migrate automatically.

## Samsung Tablet & Phone Wi-Fi HTTPS Setup
Browsers require a secure context (`HTTPS` or `localhost`) for microphone access. `server.mjs` automatically starts both:
- **HTTP** on `http://localhost:8765` (for PC)
- **HTTPS** on `https://<your-pc-lan-ip>:8443` (for tablets & phones on the same Wi-Fi), using a zero-dependency ECDSA P-256 self-signed certificate generated via `node:crypto` and cached in `.local-cert/` (auto-regenerated if missing, expired, or your LAN IP changes).

Steps:
1. Start the server on your PC (`start.bat`, `./start.sh`, or `node server.mjs`).
2. Note the `https://<LAN-IP>:8443` link printed in the terminal — or open **Parent Controls → Play on Tablet / Phone (Wi-Fi)** on your PC to copy it.
3. On your Samsung tablet or phone (connected to the same Wi-Fi), open that `https://...:8443` URL in Chrome or Samsung Internet.
4. On the first visit only, tap **Advanced → Proceed** to trust your PC's local certificate.
5. Optional: tap **Add to Home Screen** (`manifest.json`) to install it full-screen like an app!

> **Windows Firewall tip:** If your tablet/phone can't load `https://<LAN-IP>:8443`, make sure your Wi-Fi network is set to **Private** in Windows Settings and allow **Node.js** through Windows Defender Firewall for Private networks (ports `8765` and `8443`).
>
> **Disable HTTPS if not needed:** Set `DISABLE_HTTPS=1` before starting `node server.mjs`.
>
> **Zero-warning HTTPS tip (GitHub Pages):** Because this is a pure static web app with no build step, enabling **GitHub Pages** on the repository gives you automatic trusted HTTPS for any tablet or phone on any network — no self-signed cert prompt needed (the LAN-info card simply hides itself when static-hosted).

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
- `index.html`, `styles.css` — UI shell, animations, and tablet/phone responsive layout
- `manifest.json` — PWA manifest for Add-to-Home-Screen full-screen play
- `js/app.js` — App state, mic event wiring, Wake Lock, persistence, Dress-Up Studio, and parent controls
- `js/characters.js` — 6 buddies, 3-slot 21-item accessory catalog, v1 save migration, and layered SVG renderer
- `js/audio-engine.js` — Short-window Web Audio DSP, whole-word classifier, device picker, mic calibration, sound FX, and TTS
- `js/words.js` — 27 word definitions, phonetic `/s/` highlights, cues, and buddy-aware praise
- `js/sammy.js` — Backwards-compatible wrapper around `renderCharacterSVG`
- `js/warmup.js` — Animated Tongue + Center-Air Mouth Guide & themed Bubble Meadow warm-up
- `js/wand-game.js` — Touch-friendly, physics-driven Magnetic Wand coin-pickup canvas minigame
- `assets/cards/*.png` — 27 cleaned card illustrations (ready to use offline)
- `server.mjs` — Zero-dependency HTTP (`:8765`) + auto-cert HTTPS (`:8443`) server with `/api/lan-info`
- `start.bat` / `start.sh` — Windows and Linux/Omarchy launchers
- `extract_cards.py` — Original extraction script used to prepare the card artwork from photos (only needed if re-extracting cards)

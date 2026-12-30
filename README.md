# Sammy's Snake Sounds

An offline-friendly, microphone-powered `/s/` ("snake sound") speech-therapy game built for a 5-year-old, featuring all 27 cleaned card illustrations (initial, medial, and final `/s/`), **6 switchable animal & robot buddies**, a **4-slot Dress-Up Studio** (100 unlockable treasures), a 5-colored-coins practice loop, and a physics-driven **Magnetic Wand** treasure-chest reward minigame.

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

## 6 Buddies & 4-Slot Dress-Up Studio
All 6 buddies are unlocked from the very start and react to your `/s/` sounds with animated moods (`happy`, `listen`, `cheer`, `celebrate`, `nudge`), plus themed **Bubble Meadow** warm-up emitters:
- **Sammy** (Snake) — emerald & sunny yellow
- **Sunny** (Dino) — teal with orange dorsal plates
- **Sparky** (Dragon) — sky blue with golden horns & wings
- **Socks** (Kitty) — warm ginger with white paws & whiskers
- **Splash** (Shark) — ocean blue with white belly & smiling teeth
- **Scoot** (Robot) — mint/silver with bouncing antenna & glowing visor

Coins earned from practice unlock **100 treasures** (**5 to 500 coins**, every 5 coins) across **4 mix-and-match slots**:
- **Hats** (28 unlockables): Sporty Cap, Party Hat, Propeller Cap, Royal Crown, Pirate Hat, Cozy Pom Beanie, Master Chef Hat, Bunny Ears, Space Helmet, Cowboy Hat, Flower Crown, Wizard Hat, Firefighter Helmet, Safari Explorer Hat, Dragon Knight Helm, Unicorn Horn, Viking Helmet, Officer Cap, Magician Top Hat, Fiesta Sombrero, Smart Grad Cap, DJ Headphones, Starlight Tiara, Buzzy Bee Boppers, Ninja Headband, Dino Spike Cap, Martian Boopers, Solar Star Crown
- **Glasses & Masks** (20 unlockables): Cool Shades, Star Shades, Super Mask, Heart Shades, Explorer Goggles, Smart Glasses, Laser Visor, Pixel Shades, 3D Movie Glasses, Butterfly Mask, Pilot Aviators, Fancy Monocle, Snow Goggles, Groovy Cat-Eye, Gear Goggles, Dreamy Sleep Mask, Silly Clown Glasses, Shadow Mask, Flame Shades, Diamond Shades
- **Outfits & Gear** (28 unlockables): Polka Bowtie, Rainbow Scarf, Adventure Bandana, Gold Star Medal, Super Hero Cape, Rainbow Wings, Adventure Backpack, Rocket Jetpack, Island Flower Lei, Star Hero Vest, Royal King Robe, Rock Star Guitar, Monarch Wings, Sheriff Star Vest, Turbo Skateboard, Emerald Dragon Wings, Cozy Hoodie, Cloud Angel Wings, Pirate Treasure Sash, Starlight Wizard Cloak, Rescue Suspenders, Rainbow Bead Necklace, Rainbow Power Cape, Dragon Knight Shield, Space Life-Pack, Fancy Tuxedo, Buzzy Bee Wings, Cosmic Galaxy Cape
- **Magic & Pets** (24 unlockables): Floating Balloon, Golden Sparkles, Buzzy Bee Pal, Baby Duckling, Sunny Rainbow Arc, Dancing Notes, Pink Heart Cloud, Twin Butterflies, Saturn Planet, Magic Bubbles, Firefly Glow, Winter Snowflakes, Lucky Clover, Pocket Rocket, Baby Chick Pal, Zap Aura, Hatching Dino Egg, Sunbeam Halo, Mini Parrot Pal, Shooting Star, Star Magic Wand, Champion Trophy, Moon & Stars, Party Disco Ball

Use the **Dress-Up Studio** to preview items directly on your active buddy, filter by **All / Unlocked / Locked**, track your overall **X / 100 Treasures** progress pill and next unlock bar, hit **Surprise Mix!**, or **Take Off All**. Multi-item unlocks in a single Magnetic Wand round celebrate every new treasure together. Previous v1 (`equippedHat`) and v2 (3-slot) saves migrate automatically to v3 (4-slot).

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
  - **Child Voice Learning (Auto-Learn)**: tap **✓ Great S!** or **💧 Wet** right after your child speaks during normal play. After **3 crisp + 3 wet** real examples, the detector automatically locks onto his exact voice (no fake lisps needed!) and keeps adapting over a rolling window of up to 15 samples each. Tapping **💧 Wet** within 4 seconds of an accidental auto-awarded mic coin also undoes that coin in one tap.
  - **Quick Mic Tuner (3+3 Words)**: averages 3 crisp + 3 wet samples, with a **Parent (+child shift)** vs. **Child** speaker toggle (parent mode applies a `+350 Hz / +0.6 dB` adult-to-child vocal-tract adjustment; child mode uses natural `"sun"` vs. `"shoe"`/`"sheep"` words).
  - **Mic Sensitivity** (`Easy` / `Balanced` / `Crisp S`), **Coins per Word** (`3` / `5`), **Words per Wand** (`2–5`), **Recalibrate Quiet Room**, and **Live Mic Meter**.
- **Keyboard shortcuts during practice:** `Space` awards a coin (`Great S!`), `W` marks a wet attempt (`💧 Wet`), `Backspace` undoes the last coin, and `Esc` closes modals.

## Files
- `index.html`, `styles.css` — UI shell, animations, and tablet/phone responsive layout
- `manifest.json` — PWA manifest for Add-to-Home-Screen full-screen play
- `js/app.js` — App state, mic event wiring, Wake Lock, persistence, Dress-Up Studio, and parent controls
- `js/characters.js` — 6 buddies, 4-slot 100-item accessory catalog, v1/v2 → v3 save migration, and layered SVG renderer
- `js/accessories/` — Modular SVG accessory packs:
  - `hats.js` — 28 unlockable hats (+ `none`)
  - `eyewear.js` — 20 unlockable glasses & masks (+ `none`)
  - `outfits.js` — 28 unlockable back/front outfits & gear (+ `none`, `HIDES_DRAGON_WINGS`)
  - `flair.js` — 24 unlockable background magic effects & margin pets (+ `none`)
- `js/audio-engine.js` — Short-window Web Audio DSP, whole-word classifier, device picker, mic calibration, sound FX, and TTS
- `js/words.js` — 27 word definitions, phonetic `/s/` highlights, cues, and buddy-aware praise
- `js/sammy.js` — Backwards-compatible wrapper around `renderCharacterSVG`
- `js/warmup.js` — Animated Tongue + Center-Air Mouth Guide & themed Bubble Meadow warm-up
- `js/wand-game.js` — Touch-friendly, physics-driven Magnetic Wand coin-pickup canvas minigame
- `assets/cards/*.png` — 27 cleaned card illustrations (ready to use offline)
- `server.mjs` — Zero-dependency HTTP (`:8765`) + auto-cert HTTPS (`:8443`) server with `/api/lan-info`
- `start.bat` / `start.sh` — Windows and Linux/Omarchy launchers
- `extract_cards.py` — Original extraction script used to prepare the card artwork from photos (only needed if re-extracting cards)

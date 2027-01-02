// Eyewear & Masks accessory pack 2 (15 Monster Hunter–inspired + kawaii cartoon items)
// Centered around (0, 0) where eyes sit at x = -17 and x = +17, head width ~88.
// Wrapped by characters.js inside <g transform="translate(eyes.x, eyes.y) scale(eyes.scale)">.

export const EYEWEAR_ITEMS_PACK2 = [
  { id: 'kittyGlasses', slot: 'eyewear', name: 'Whisker Glasses', cost: 18, desc: 'Purr-fect style!' },
  { id: 'palicoBell', slot: 'eyewear', name: 'Palico Goggles', cost: 28, desc: 'Ready to forage!' },
  { id: 'rainbowHeartGlasses', slot: 'eyewear', name: 'Pastel Round Shades', cost: 48, desc: 'Dreamy cloud vibes!' },
  { id: 'wyvernVisor', slot: 'eyewear', name: 'Wyvern Flame Visor', cost: 68, desc: 'Fiery hunter eyes!' },
  { id: 'kawaiiBlush', slot: 'eyewear', name: 'Sparkle Anime Eyes', cost: 88, desc: 'Twinkling star gaze!' },
  { id: 'retroShutter', slot: 'eyewear', name: 'Neon Shutter Shades', cost: 108, desc: '80s arcade cool!' },
  { id: 'warPaint', slot: 'eyewear', name: 'Hunter Stripes', cost: 138, desc: 'Brave fossil tracker!' },
  { id: 'leafMask', slot: 'eyewear', name: 'Forest Leaf Mask', cost: 168, desc: 'Woodland sprite charm!' },
  { id: 'thunderGoggles', slot: 'eyewear', name: 'Volt Spark Goggles', cost: 198, desc: 'Zapping thunder lenses!' },
  { id: 'goldAviatorGoggles', slot: 'eyewear', name: 'Sky Captain Goggles', cost: 248, desc: 'Brass cloud cruiser!' },
  { id: 'oniHalfMask', slot: 'eyewear', name: 'Kitsune Neon Mask', cost: 298, desc: 'Playful cyber fox!' },
  { id: 'abyssGoggles', slot: 'eyewear', name: 'Deep-Sea Visor', cost: 368, desc: 'Bioluminescent glow!' },
  { id: 'rainbowMonocle', slot: 'eyewear', name: 'Prism Monocle', cost: 448, desc: 'Shimmering rainbow gem!' },
  { id: 'mechaHud', slot: 'eyewear', name: 'Mecha Targeting HUD', cost: 560, desc: 'Hologram lock-on!' },
  { id: 'frostVisor', slot: 'eyewear', name: 'Crystal Frost Visor', cost: 660, desc: 'Glacial dragon sight!' },
];

export function renderEyewearPack2SVG(id, uid = 'e2') {
  switch (id) {
    case 'kittyGlasses':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-e2-kitty-rim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fda4af"/>
              <stop offset="50%" stop-color="#fb7185"/>
              <stop offset="100%" stop-color="#fb923c"/>
            </linearGradient>
            <linearGradient id="${uid}-e2-kitty-lens" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fff1f2" stop-opacity="0.52"/>
              <stop offset="100%" stop-color="#fecdd3" stop-opacity="0.28"/>
            </linearGradient>
          </defs>
          <!-- Playful curled whisker accents on left and right -->
          <path d="M-31 -3 Q-42 -8 -47 -4 Q-50 -1 -46 1" fill="none" stroke="#9f1239" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M-32 3 Q-42 4 -47 8 Q-49 11 -45 12" fill="none" stroke="#9f1239" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="-46" cy="1" r="1.6" fill="#fda4af" stroke="#9f1239" stroke-width="0.9"/>
          <circle cx="-45" cy="12" r="1.6" fill="#fdba74" stroke="#9f1239" stroke-width="0.9"/>
          <path d="M31 -3 Q42 -8 47 -4 Q50 -1 46 1" fill="none" stroke="#9f1239" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M32 3 Q42 4 47 8 Q49 11 45 12" fill="none" stroke="#9f1239" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="46" cy="1" r="1.6" fill="#fda4af" stroke="#9f1239" stroke-width="0.9"/>
          <circle cx="45" cy="12" r="1.6" fill="#fdba74" stroke="#9f1239" stroke-width="0.9"/>
          <!-- Cute pointy cat ears perched on the top outer frames -->
          <path d="M-29 -9 L-33 -22 L-19 -14 Z" fill="url(#${uid}-e2-kitty-rim)" stroke="#9f1239" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M-28 -11 L-30.5 -18.5 L-22.5 -13.5 Z" fill="#ffe4e6"/>
          <path d="M29 -9 L33 -22 L19 -14 Z" fill="url(#${uid}-e2-kitty-rim)" stroke="#9f1239" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M28 -11 L30.5 -18.5 L22.5 -13.5 Z" fill="#ffe4e6"/>
          <!-- Curved peach-gold kitty bridge with tiny nose heart -->
          <path d="M-5 -1 Q0 -5 5 -1" fill="none" stroke="#9f1239" stroke-width="4.4" stroke-linecap="round"/>
          <path d="M-5 -1 Q0 -5 5 -1" fill="none" stroke="#fdba74" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M0 3.2 C-1.4 1.6 -3.5 0 -3.5 -1.4 C-3.5 -2.8 -1.8 -3.4 0 -1.8 C1.8 -3.4 3.5 -2.8 3.5 -1.4 C3.5 0 1.4 1.6 0 3.2 Z"
            fill="#fb7185" stroke="#9f1239" stroke-width="1.2" stroke-linejoin="round"/>
          <!-- Left round cat frame -->
          <circle cx="-17" cy="0" r="14" fill="url(#${uid}-e2-kitty-lens)" stroke="#9f1239" stroke-width="5"/>
          <circle cx="-17" cy="0" r="14" fill="none" stroke="url(#${uid}-e2-kitty-rim)" stroke-width="2.8"/>
          <!-- Right round cat frame -->
          <circle cx="17" cy="0" r="14" fill="url(#${uid}-e2-kitty-lens)" stroke="#9f1239" stroke-width="5"/>
          <circle cx="17" cy="0" r="14" fill="none" stroke="url(#${uid}-e2-kitty-rim)" stroke-width="2.8"/>
          <!-- Glossy curved reflections & pearl shine dots -->
          <path d="M-25 -5 Q-22 -10 -14 -9" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.9"/>
          <circle cx="-25" cy="2" r="1.5" fill="#ffffff" opacity="0.85"/>
          <path d="M9 -5 Q12 -10 20 -9" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.9"/>
          <circle cx="9" cy="2" r="1.5" fill="#ffffff" opacity="0.85"/>
        </g>
      `;

    case 'palicoBell':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-e2-pal-brass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="48%" stop-color="#f59e0b"/>
              <stop offset="100%" stop-color="#b45309"/>
            </linearGradient>
            <radialGradient id="${uid}-e2-pal-lens" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stop-color="#a5f3fc"/>
              <stop offset="45%" stop-color="#22d3ee"/>
              <stop offset="100%" stop-color="#0e7490"/>
            </radialGradient>
            <radialGradient id="${uid}-e2-pal-bell" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stop-color="#fef9c3"/>
              <stop offset="45%" stop-color="#facc15"/>
              <stop offset="100%" stop-color="#b45309"/>
            </radialGradient>
          </defs>
          <!-- Chunky stitched brown leather scout strap -->
          <rect x="-45" y="-5.5" width="90" height="11" rx="4" fill="#78350f" stroke="#451a03" stroke-width="2.4"/>
          <line x1="-42" y1="-2" x2="42" y2="-2" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3 2.5" opacity="0.85"/>
          <line x1="-42" y1="2" x2="42" y2="2" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3 2.5" opacity="0.85"/>
          <!-- Side brass buckles -->
          <rect x="-41.5" y="-7" width="6" height="14" rx="1.8" fill="url(#${uid}-e2-pal-brass)" stroke="#451a03" stroke-width="1.6"/>
          <rect x="35.5" y="-7" width="6" height="14" rx="1.8" fill="url(#${uid}-e2-pal-brass)" stroke="#451a03" stroke-width="1.6"/>
          <!-- Leather nose bridge pad & brass clasp -->
          <path d="M-7 -3 Q0 -6 7 -3 L6 4 Q0 1 -6 4 Z" fill="#92400e" stroke="#451a03" stroke-width="2" stroke-linejoin="round"/>
          <!-- Cute little red ribbon & dangling golden Palico scout bell -->
          <path d="M-4 3 L0 7 L4 3" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="0" cy="11.5" r="5.6" fill="url(#${uid}-e2-pal-bell)" stroke="#78350f" stroke-width="2"/>
          <line x1="-4.8" y1="12.2" x2="4.8" y2="12.2" stroke="#78350f" stroke-width="1.6"/>
          <circle cx="0" cy="13.8" r="1.4" fill="#451a03"/>
          <circle cx="-1.8" cy="9.4" r="1.4" fill="#ffffff" opacity="0.9"/>
          <!-- Left chunky leather & brass goggle cup -->
          <circle cx="-17" cy="0" r="15.5" fill="#92400e" stroke="#451a03" stroke-width="2.6"/>
          <circle cx="-17" cy="0" r="13" fill="url(#${uid}-e2-pal-brass)" stroke="#78350f" stroke-width="1.6"/>
          <circle cx="-17" cy="0" r="9.8" fill="url(#${uid}-e2-pal-lens)" stroke="#164e63" stroke-width="1.8"/>
          <!-- Right chunky leather & brass goggle cup -->
          <circle cx="17" cy="0" r="15.5" fill="#92400e" stroke="#451a03" stroke-width="2.6"/>
          <circle cx="17" cy="0" r="13" fill="url(#${uid}-e2-pal-brass)" stroke="#78350f" stroke-width="1.6"/>
          <circle cx="17" cy="0" r="9.8" fill="url(#${uid}-e2-pal-lens)" stroke="#164e63" stroke-width="1.8"/>
          <!-- Brass rivets around bezels -->
          <circle cx="-17" cy="-11.5" r="1.2" fill="#fef9c3"/>
          <circle cx="-17" cy="11.5" r="1.2" fill="#fef9c3"/>
          <circle cx="-28.5" cy="0" r="1.2" fill="#fef9c3"/>
          <circle cx="17" cy="-11.5" r="1.2" fill="#fef9c3"/>
          <circle cx="17" cy="11.5" r="1.2" fill="#fef9c3"/>
          <circle cx="28.5" cy="0" r="1.2" fill="#fef9c3"/>
          <!-- Shiny cyan lens diagonal glints -->
          <path d="M-23 -3 Q-20 -7 -13 -6" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.92"/>
          <circle cx="-12" cy="4" r="1.6" fill="#e0f2fe" opacity="0.85"/>
          <path d="M11 -3 Q14 -7 21 -6" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.92"/>
          <circle cx="22" cy="4" r="1.6" fill="#e0f2fe" opacity="0.85"/>
        </g>
      `;

    case 'rainbowHeartGlasses':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-e2-pastel-l" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fbcfe8" stop-opacity="0.88"/>
              <stop offset="28%" stop-color="#fef08a" stop-opacity="0.82"/>
              <stop offset="56%" stop-color="#bbf7d0" stop-opacity="0.82"/>
              <stop offset="80%" stop-color="#bae6fd" stop-opacity="0.86"/>
              <stop offset="100%" stop-color="#ddd6fe" stop-opacity="0.9"/>
            </linearGradient>
            <linearGradient id="${uid}-e2-pastel-r" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fbcfe8" stop-opacity="0.88"/>
              <stop offset="28%" stop-color="#fef08a" stop-opacity="0.82"/>
              <stop offset="56%" stop-color="#bbf7d0" stop-opacity="0.82"/>
              <stop offset="80%" stop-color="#bae6fd" stop-opacity="0.86"/>
              <stop offset="100%" stop-color="#ddd6fe" stop-opacity="0.9"/>
            </linearGradient>
          </defs>
          <!-- Delicate pastel gold temples & curved bridge -->
          <path d="M-44 -2 L-33 -1 M33 -1 L44 -2" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
          <path d="M-4 -2 Q0 -7 4 -2" fill="none" stroke="#f59e0b" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Oversized dreamy pastel rainbow round lenses -->
          <circle cx="-18" cy="0" r="15.5" fill="url(#${uid}-e2-pastel-l)" stroke="#9333ea" stroke-width="4.4"/>
          <circle cx="-18" cy="0" r="15.5" fill="none" stroke="#fffbeb" stroke-width="2.4"/>
          <circle cx="18" cy="0" r="15.5" fill="url(#${uid}-e2-pastel-r)" stroke="#9333ea" stroke-width="4.4"/>
          <circle cx="18" cy="0" r="15.5" fill="none" stroke="#fffbeb" stroke-width="2.4"/>
          <!-- Glossy rainbow shine arcs -->
          <path d="M-27 -6 Q-22 -12 -13 -10" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" opacity="0.92"/>
          <path d="M9 -6 Q14 -12 23 -10" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" opacity="0.92"/>
          <!-- Cute fluffy mini clouds tucked at the outer corners -->
          <path d="M-38 7 C-40 7 -41 4.5 -39 3.2 C-39.2 1 -36.5 0 -34.8 1.5 C-33.5 -0.2 -30.5 0.6 -30.2 2.8 C-28.2 3 -27.8 6.5 -30.2 7 Z"
            fill="#ffffff" stroke="#a855f7" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="M30.2 7 C27.8 6.5 28.2 3 30.2 2.8 C30.5 0.6 33.5 -0.2 34.8 1.5 C36.5 0 39.2 1 39 3.2 C41 4.5 40 7 38 7 Z"
            fill="#ffffff" stroke="#a855f7" stroke-width="1.5" stroke-linejoin="round"/>
          <!-- Twinkling pastel star sparkles -->
          <path d="M-11 -9 L-9.8 -6 L-6.8 -4.8 L-9.8 -3.6 L-11 -0.6 L-12.2 -3.6 L-15.2 -4.8 L-12.2 -6 Z" fill="#ffffff"/>
          <path d="M25 -9 L26.2 -6 L29.2 -4.8 L26.2 -3.6 L25 -0.6 L23.8 -3.6 L20.8 -4.8 L23.8 -6 Z" fill="#ffffff"/>
          <circle cx="-24" cy="7" r="1.6" fill="#f472b6"/>
          <circle cx="12" cy="7" r="1.6" fill="#38bdf8"/>
        </g>
      `;

    case 'wyvernVisor':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-e2-wyv-red" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ef4444"/>
              <stop offset="55%" stop-color="#b91c1c"/>
              <stop offset="100%" stop-color="#7f1d1d"/>
            </linearGradient>
            <linearGradient id="${uid}-e2-wyv-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="50%" stop-color="#f59e0b"/>
              <stop offset="100%" stop-color="#b45309"/>
            </linearGradient>
            <linearGradient id="${uid}-e2-wyv-glow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#f59e0b"/>
              <stop offset="50%" stop-color="#fef08a"/>
              <stop offset="100%" stop-color="#f97316"/>
            </linearGradient>
          </defs>
          <!-- Swept-back golden Rathalos wing-horns at temples -->
          <path d="M-36 -7 L-49 -18 L-41 -4 L-47 3 L-35 5 Z" fill="url(#${uid}-e2-wyv-gold)" stroke="#450a0a" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M36 -7 L49 -18 L41 -4 L47 3 L35 5 Z" fill="url(#${uid}-e2-wyv-gold)" stroke="#450a0a" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Dark obsidian visor eye recess -->
          <path d="M-38 -8 Q0 -14 38 -8 L34 10 Q18 14 5 7 Q0 4 -5 7 Q-18 14 -34 10 Z"
            fill="#1c1917" stroke="#450a0a" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Fierce glowing amber dragon-slit highlights inside lenses -->
          <path d="M-32 -2 Q-20 -6 -8 1 Q-19 8 -30 4 Z" fill="url(#${uid}-e2-wyv-glow)" stroke="#ea580c" stroke-width="1.4" stroke-linejoin="round"/>
          <path d="M32 -2 Q20 -6 8 1 Q19 8 30 4 Z" fill="url(#${uid}-e2-wyv-glow)" stroke="#ea580c" stroke-width="1.4" stroke-linejoin="round"/>
          <!-- Dragon vertical slit pupils + fiery glints -->
          <ellipse cx="-19" cy="1" rx="2.1" ry="4.5" fill="#450a0a"/>
          <ellipse cx="19" cy="1" rx="2.1" ry="4.5" fill="#450a0a"/>
          <circle cx="-17.5" cy="-1.2" r="1.3" fill="#ffffff"/>
          <circle cx="20.5" cy="-1.2" r="1.3" fill="#ffffff"/>
          <!-- Sculpted crimson wyvern scale brow armor plate -->
          <path d="M-40 -10 L-26 -17 L-10 -12 L0 -18 L10 -12 L26 -17 L40 -10 L35 -2 L21 -8 L8 -3 L0 5 L-8 -3 L-21 -8 L-35 -2 Z"
            fill="url(#${uid}-e2-wyv-red)" stroke="#450a0a" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Golden brow trim & spiked nose crest -->
          <path d="M-35 -8 L-23 -13 L-9 -8 M35 -8 L23 -13 L9 -8" fill="none" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>
          <polygon points="0,-16 4.5,-6 0,6 -4.5,-6" fill="url(#${uid}-e2-wyv-gold)" stroke="#450a0a" stroke-width="1.8" stroke-linejoin="round"/>
          <circle cx="0" cy="-6" r="2" fill="#ef4444" stroke="#7f1d1d" stroke-width="1"/>
        </g>
      `;

    case 'kawaiiBlush':
      return `
        <g>
          <defs>
            <radialGradient id="${uid}-e2-kw-blush" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#fb7185" stop-opacity="0.72"/>
              <stop offset="100%" stop-color="#fda4af" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="${uid}-e2-kw-glass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.45"/>
              <stop offset="50%" stop-color="#fce7f3" stop-opacity="0.16"/>
              <stop offset="100%" stop-color="#e0f2fe" stop-opacity="0.32"/>
            </linearGradient>
          </defs>
          <!-- Extra rosy glowing kawaii cheek blushes below lenses -->
          <ellipse cx="-27" cy="14" rx="10" ry="5.5" fill="url(#${uid}-e2-kw-blush)"/>
          <ellipse cx="27" cy="14" rx="10" ry="5.5" fill="url(#${uid}-e2-kw-blush)"/>
          <!-- Tiny rosy blush hearts on each cheek -->
          <path d="M-30 16.5 C-31.3 15 -34 13.4 -34 11.7 C-34 10.2 -32 9.5 -30 11.2 C-28 9.5 -26 10.2 -26 11.7 C-26 13.4 -28.7 15 -30 16.5 Z"
            fill="#f43f5e" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M30 16.5 C28.7 15 26 13.4 26 11.7 C26 10.2 28 9.5 30 11.2 C32 9.5 34 10.2 34 11.7 C34 13.4 31.3 15 30 16.5 Z"
            fill="#f43f5e" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>
          <!-- Ultra-delicate rose-gold rimless temples & curved nose bridge -->
          <path d="M-42 -2 L-32 -1 M32 -1 L42 -2" stroke="#f472b6" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M-4 -1 Q0 -4 4 -1" fill="none" stroke="#f472b6" stroke-width="2.6" stroke-linecap="round"/>
          <!-- Clear rimless crystal oval lenses -->
          <ellipse cx="-17" cy="0" rx="14.5" ry="12.5" fill="url(#${uid}-e2-kw-glass)" stroke="#f9a8d4" stroke-width="2.2"/>
          <ellipse cx="17" cy="0" rx="14.5" ry="12.5" fill="url(#${uid}-e2-kw-glass)" stroke="#f9a8d4" stroke-width="2.2"/>
          <!-- Big joyful twinkling anime 4-point star reflections! -->
          <path d="M-23 -12 L-20.8 -6.2 L-15 -4 L-20.8 -1.8 L-23 4 L-25.2 -1.8 L-31 -4 L-25.2 -6.2 Z"
            fill="#ffffff" stroke="#fbbf24" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M23 -12 L25.2 -6.2 L31 -4 L25.2 -1.8 L23 4 L20.8 -1.8 L15 -4 L20.8 -6.2 Z"
            fill="#ffffff" stroke="#fbbf24" stroke-width="1.2" stroke-linejoin="round"/>
          <!-- Secondary sparkling anime twinkle stars & highlight bubbles -->
          <path d="M-11 2 L-9.9 5 L-7 6.1 L-9.9 7.2 L-11 10.2 L-12.1 7.2 L-15 6.1 L-12.1 5 Z" fill="#fef08a"/>
          <path d="M11 2 L12.1 5 L15 6.1 L12.1 7.2 L11 10.2 L9.9 7.2 L7 6.1 L9.9 5 Z" fill="#fef08a"/>
          <circle cx="-12" cy="-7" r="2.2" fill="#ffffff" opacity="0.95"/>
          <circle cx="12" cy="-7" r="2.2" fill="#ffffff" opacity="0.95"/>
          <circle cx="-26" cy="5" r="1.4" fill="#fbcfe8"/>
          <circle cx="26" cy="5" r="1.4" fill="#fbcfe8"/>
        </g>
      `;

    case 'retroShutter':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-e2-shut-frame" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f43f5e"/>
              <stop offset="45%" stop-color="#ec4899"/>
              <stop offset="100%" stop-color="#06b6d4"/>
            </linearGradient>
            <linearGradient id="${uid}-e2-shut-slat" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#ff2e97"/>
              <stop offset="50%" stop-color="#22d3ee"/>
              <stop offset="100%" stop-color="#fde047"/>
            </linearGradient>
          </defs>
          <!-- Bold 80s neon shutter side temples -->
          <path d="M-44 -9 L-35 -9 L-35 -2 L-43 -3 Z" fill="#ec4899" stroke="#1e1b4b" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M44 -9 L35 -9 L35 -2 L43 -3 Z" fill="#06b6d4" stroke="#1e1b4b" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Chunky dark synthwave backing shell -->
          <path d="M-38 -13 L38 -13 L36 8 Q34 14 25 14 L10 14 Q4 14 3 4 L-3 4 Q-4 14 -10 14 L-25 14 Q-34 14 -36 8 Z"
            fill="#1e1b4b" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Outer neon gradient rim -->
          <path d="M-37 -12 L37 -12 L35 7 Q33 12.5 25 12.5 L10 12.5 Q5 12.5 4 3 L-4 3 Q-5 12.5 -10 12.5 L-25 12.5 Q-33 12.5 -35 7 Z"
            fill="none" stroke="url(#${uid}-e2-shut-frame)" stroke-width="3.6" stroke-linejoin="round"/>
          <!-- Left lens horizontal neon slats (5 crisp arcade louvers) -->
          <rect x="-33" y="-9" width="27" height="3" rx="1.2" fill="#f472b6"/>
          <rect x="-33" y="-4" width="27" height="3" rx="1.2" fill="#22d3ee"/>
          <rect x="-32" y="1" width="26" height="3" rx="1.2" fill="#f472b6"/>
          <rect x="-30" y="6" width="23" height="3" rx="1.2" fill="#22d3ee"/>
          <!-- Right lens horizontal neon slats -->
          <rect x="6" y="-9" width="27" height="3" rx="1.2" fill="#22d3ee"/>
          <rect x="6" y="-4" width="27" height="3" rx="1.2" fill="#f472b6"/>
          <rect x="6" y="1" width="26" height="3" rx="1.2" fill="#22d3ee"/>
          <rect x="7" y="6" width="23" height="3" rx="1.2" fill="#f472b6"/>
          <!-- Vertical nose-bridge neon bar -->
          <rect x="-3" y="-11" width="6" height="14" rx="1.5" fill="url(#${uid}-e2-shut-slat)"/>
          <!-- Crisp 80s glossy white diagonal highlight bars -->
          <path d="M-28 -10 L-22 -10 L-27 9 L-31 9 Z" fill="#ffffff" opacity="0.34"/>
          <path d="M12 -10 L18 -10 L13 9 L9 9 Z" fill="#ffffff" opacity="0.34"/>
          <!-- Corner arcade pixel rivets -->
          <rect x="-35.5" y="-10.5" width="3" height="3" fill="#fde047"/>
          <rect x="32.5" y="-10.5" width="3" height="3" fill="#fde047"/>
        </g>
      `;

    case 'warPaint':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-e2-wp-bone" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fffbeb"/>
              <stop offset="55%" stop-color="#fde68a"/>
              <stop offset="100%" stop-color="#d6b47e"/>
            </linearGradient>
            <linearGradient id="${uid}-e2-wp-amber" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fde047"/>
              <stop offset="45%" stop-color="#f59e0b"/>
              <stop offset="100%" stop-color="#b45309"/>
            </linearGradient>
          </defs>
          <!-- Friendly tribal red & gold cheek war-paint stripes below shades -->
          <path d="M-38 12 Q-28 15 -18 13" fill="none" stroke="#dc2626" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M-35 17.5 Q-27 20 -20 18.5" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="-14.5" cy="15.5" r="1.7" fill="#dc2626"/>
          <path d="M38 12 Q28 15 18 13" fill="none" stroke="#dc2626" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M35 17.5 Q27 20 20 18.5" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="14.5" cy="15.5" r="1.7" fill="#dc2626"/>
          <!-- Side carved bone temple fangs -->
          <path d="M-44 -7 L-34 -9 L-34 0 L-42 -1 Z" fill="url(#${uid}-e2-wp-bone)" stroke="#57391c" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M44 -7 L34 -9 L34 0 L42 -1 Z" fill="url(#${uid}-e2-wp-bone)" stroke="#57391c" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Left carved bone-rimmed adventure frame -->
          <path d="M-36 -8 Q-36 -14 -24 -14 L-11 -13 Q-3 -12 -3 -3 L-5 6 Q-7 12 -18 12 Q-31 12 -35 4 Z"
            fill="url(#${uid}-e2-wp-bone)" stroke="#57391c" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Right carved bone-rimmed adventure frame -->
          <path d="M36 -8 Q36 -14 24 -14 L11 -13 Q3 -12 3 -3 L5 6 Q7 12 18 12 Q31 12 35 4 Z"
            fill="url(#${uid}-e2-wp-bone)" stroke="#57391c" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Leather-wrapped tracker nose bridge -->
          <rect x="-5" y="-6.5" width="10" height="7" rx="2.5" fill="#92400e" stroke="#451a03" stroke-width="1.8"/>
          <path d="M-2.5 -6 L2.5 0 M2.5 -6 L-2.5 0" stroke="#fbbf24" stroke-width="1.3" stroke-linecap="round"/>
          <!-- Bold glowing amber lenses -->
          <path d="M-31 -6 Q-31 -9.5 -22 -9.5 L-12 -9 Q-7 -8.5 -7 -2.5 L-8.5 4.5 Q-10 8 -18.5 8 Q-27.5 8 -30.5 2 Z"
            fill="url(#${uid}-e2-wp-amber)" stroke="#78350f" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M31 -6 Q31 -9.5 22 -9.5 L12 -9 Q7 -8.5 7 -2.5 L8.5 4.5 Q10 8 18.5 8 Q27.5 8 30.5 2 Z"
            fill="url(#${uid}-e2-wp-amber)" stroke="#78350f" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Carved bone notch accents & glossy amber glints -->
          <path d="M-33 -11 L-30 -8 M33 -11 L30 -8" stroke="#dc2626" stroke-width="2" stroke-linecap="round"/>
          <path d="M-26 -5 L-18 -5 L-23 4" fill="none" stroke="#fef9c3" stroke-width="2.4" stroke-linecap="round" opacity="0.9"/>
          <path d="M12 -5 L20 -5 L15 4" fill="none" stroke="#fef9c3" stroke-width="2.4" stroke-linecap="round" opacity="0.9"/>
        </g>
      `;

    case 'leafMask':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-e2-leaf-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#4ade80"/>
              <stop offset="52%" stop-color="#22c55e"/>
              <stop offset="100%" stop-color="#15803d"/>
            </linearGradient>
            <linearGradient id="${uid}-e2-leaf-dew" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fef9c3"/>
              <stop offset="50%" stop-color="#fde047"/>
              <stop offset="100%" stop-color="#f59e0b"/>
            </linearGradient>
          </defs>
          <!-- Cute woodland stem & sprouting baby leaf at top center -->
          <path d="M0 -11 Q2 -20 9 -22" fill="none" stroke="#713f12" stroke-width="3" stroke-linecap="round"/>
          <path d="M3 -18 C-2 -25 -12 -24 -12 -17 C-7 -15 -1 -15 3 -18 Z"
            fill="#86efac" stroke="#14532d" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Adorable organic Korok-style woodland leaf mask body -->
          <path d="M0 -13 C-12 -16 -24 -22 -36 -15 C-45 -9 -46 1 -39 7 C-43 13 -34 18 -22 14 C-11 11 -5 10 0 12 C5 10 11 11 22 14 C34 18 43 13 39 7 C46 1 45 -9 36 -15 C24 -22 12 -16 0 -13 Z"
            fill="url(#${uid}-e2-leaf-bg)" stroke="#14532d" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Soft pale-green organic leaf veins -->
          <path d="M0 -11 L0 9" stroke="#bbf7d0" stroke-width="1.8" stroke-linecap="round" opacity="0.75"/>
          <path d="M-36 -7 Q-26 -11 -16 -10 M36 -7 Q26 -11 16 -10" fill="none" stroke="#bbf7d0" stroke-width="1.5" stroke-linecap="round" opacity="0.7"/>
          <path d="M-35 9 Q-25 11 -16 9 M35 9 Q25 11 16 9" fill="none" stroke="#bbf7d0" stroke-width="1.5" stroke-linecap="round" opacity="0.65"/>
          <!-- Cozy forest-spirit eye cutouts with bright joyful eyes -->
          <ellipse cx="-17" cy="0" rx="10.2" ry="7.6" fill="#fefce8" stroke="#14532d" stroke-width="2.2"/>
          <ellipse cx="17" cy="0" rx="10.2" ry="7.6" fill="#fefce8" stroke="#14532d" stroke-width="2.2"/>
          <circle cx="-15.5" cy="0" r="3.7" fill="#14532d"/>
          <circle cx="18.5" cy="0" r="3.7" fill="#14532d"/>
          <circle cx="-14" cy="-1.6" r="1.4" fill="#ffffff"/>
          <circle cx="20" cy="-1.6" r="1.4" fill="#ffffff"/>
          <!-- Shimmering golden dewdrop accents -->
          <path d="M-37 -12 C-39 -9 -40 -7.5 -37 -6.2 C-34 -7.5 -35 -9 -37 -12 Z" fill="url(#${uid}-e2-leaf-dew)" stroke="#92400e" stroke-width="1.2"/>
          <path d="M35 8 C33 11 32 13 35 14.5 C38 13 37 11 35 8 Z" fill="url(#${uid}-e2-leaf-dew)" stroke="#92400e" stroke-width="1.2"/>
          <circle cx="29" cy="-12" r="2.2" fill="#fef08a" stroke="#92400e" stroke-width="1"/>
          <circle cx="-29" cy="11" r="1.8" fill="#fef08a"/>
        </g>
      `;

    case 'thunderGoggles':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-e2-volt-teal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#2dd4bf"/>
              <stop offset="52%" stop-color="#0d9488"/>
              <stop offset="100%" stop-color="#115e59"/>
            </linearGradient>
            <linearGradient id="${uid}-e2-volt-gold" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="60%" stop-color="#f59e0b"/>
              <stop offset="100%" stop-color="#b45309"/>
            </linearGradient>
            <radialGradient id="${uid}-e2-volt-lens" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stop-color="#0369a1"/>
              <stop offset="60%" stop-color="#1e3a8a"/>
              <stop offset="100%" stop-color="#0f172a"/>
            </radialGradient>
          </defs>
          <!-- Heavy insulated hunter strap -->
          <rect x="-45" y="-5" width="90" height="10" rx="3.5" fill="#1e293b" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Zinogre-inspired spiky gold horn fins flaring from outer rims -->
          <path d="M-32 -10 L-46 -20 L-39 -6 L-48 -2 L-36 4 Z" fill="url(#${uid}-e2-volt-gold)" stroke="#134e4a" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M32 -10 L46 -20 L39 -6 L48 -2 L36 4 Z" fill="url(#${uid}-e2-volt-gold)" stroke="#134e4a" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Armored teal-jade Zinogre goggle bridge -->
          <path d="M-7 -4 L7 -4 L5 4 L-5 4 Z" fill="url(#${uid}-e2-volt-gold)" stroke="#134e4a" stroke-width="2" stroke-linejoin="round"/>
          <!-- Left hexagonal armored teal goggle frame -->
          <polygon points="-35,-5 -27,-14 -8,-14 -3,-4 -8,12 -27,12"
            fill="url(#${uid}-e2-volt-teal)" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round"/>
          <polygon points="-30,-4 -24,-10 -11,-10 -7,-3 -11,8 -24,8"
            fill="url(#${uid}-e2-volt-lens)" stroke="#22d3ee" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Right hexagonal armored teal goggle frame -->
          <polygon points="35,-5 27,-14 8,-14 3,-4 8,12 27,12"
            fill="url(#${uid}-e2-volt-teal)" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round"/>
          <polygon points="30,-4 24,-10 11,-10 7,-3 11,8 24,8"
            fill="url(#${uid}-e2-volt-lens)" stroke="#22d3ee" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Crackling electric cyan lightning bolts inside each lens! -->
          <polyline points="-25,-7 -18,-1 -22,0 -13,6" fill="none" stroke="#67e8f9" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="-25,-7 -18,-1 -22,0 -13,6" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="13,-7 20,-1 16,0 25,6" fill="none" stroke="#67e8f9" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="13,-7 20,-1 16,0 25,6" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Popping electric cyan spark arcs around edges -->
          <path d="M-43 -13 L-47 -10 L-44 -7" fill="none" stroke="#22d3ee" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M43 -13 L47 -10 L44 -7" fill="none" stroke="#22d3ee" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="-39" cy="11" r="1.8" fill="#67e8f9"/>
          <circle cx="39" cy="11" r="1.8" fill="#67e8f9"/>
        </g>
      `;

    case 'goldAviatorGoggles':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-e2-sky-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="45%" stop-color="#fbbf24"/>
              <stop offset="100%" stop-color="#b45309"/>
            </linearGradient>
            <linearGradient id="${uid}-e2-sky-lens" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#0284c7"/>
              <stop offset="52%" stop-color="#38bdf8"/>
              <stop offset="82%" stop-color="#bae6fd"/>
              <stop offset="100%" stop-color="#f0f9ff"/>
            </linearGradient>
          </defs>
          <!-- Warm padded chestnut leather airship strap -->
          <rect x="-45" y="-6" width="90" height="12" rx="4" fill="#92400e" stroke="#451a03" stroke-width="2.4"/>
          <!-- Plush padded leather goggle cushion silhouette -->
          <path d="M-39 -6 Q-39 -16 -24 -16 L-10 -15 Q0 -11 10 -15 L24 -16 Q39 -16 39 -6 L37 7 Q34 16 20 15 Q9 14 4 6 Q0 2 -4 6 Q-9 14 -20 15 Q-34 16 -37 7 Z"
            fill="#b45309" stroke="#451a03" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Chunky brushed-gold pilot lens rims -->
          <path d="M-34 -5 Q-34 -12 -22 -12 L-11 -11 Q-5 -10 -5 -2 L-7 6 Q-9 12 -19 12 Q-30 12 -33 4 Z"
            fill="url(#${uid}-e2-sky-gold)" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M34 -5 Q34 -12 22 -12 L11 -11 Q5 -10 5 -2 L7 6 Q9 12 19 12 Q30 12 33 4 Z"
            fill="url(#${uid}-e2-sky-gold)" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Tinted sky-blue airship lenses -->
          <path d="M-30 -4 Q-30 -9 -21 -9 L-12 -8.5 Q-8 -8 -8 -2 L-9.5 4.5 Q-11 9 -19 9 Q-27 9 -29.5 2.5 Z"
            fill="url(#${uid}-e2-sky-lens)" stroke="#0c4a6e" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M30 -4 Q30 -9 21 -9 L12 -8.5 Q8 -8 8 -2 L9.5 4.5 Q11 9 19 9 Q27 9 29.5 2.5 Z"
            fill="url(#${uid}-e2-sky-lens)" stroke="#0c4a6e" stroke-width="1.6" stroke-linejoin="round"/>
          <!-- Crisp horizon & tiny reflected cloud glints -->
          <path d="M-26 -3 L-13 -3" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.88"/>
          <path d="M-25 3 Q-22 1 -19 3 Q-16 1.5 -14 3.5" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.82"/>
          <path d="M13 -3 L26 -3" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.88"/>
          <path d="M14 3 Q17 1 20 3 Q23 1.5 25 3.5" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.82"/>
          <!-- Tiny golden winged airship captain crest on the center bridge -->
          <path d="M-8 -5 L-3 -3 L0 -7 L3 -3 L8 -5 L5 0 L0 -1 L-5 0 Z" fill="url(#${uid}-e2-sky-gold)" stroke="#78350f" stroke-width="1.4" stroke-linejoin="round"/>
          <circle cx="0" cy="-3" r="1.8" fill="#38bdf8" stroke="#78350f" stroke-width="1"/>
          <!-- Gold corner rivets -->
          <circle cx="-33" cy="-9" r="1.3" fill="#fef08a"/>
          <circle cx="33" cy="-9" r="1.3" fill="#fef08a"/>
        </g>
      `;

    case 'oniHalfMask':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-e2-kit-white" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="68%" stop-color="#f1f5f9"/>
              <stop offset="100%" stop-color="#cbd5e1"/>
            </linearGradient>
            <linearGradient id="${uid}-e2-kit-red" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ff2e63"/>
              <stop offset="55%" stop-color="#ef4444"/>
              <stop offset="100%" stop-color="#b91c1c"/>
            </linearGradient>
          </defs>
          <!-- Festive crimson cord straps -->
          <path d="M-45 -1 L-37 -1 M37 -1 L45 -1" stroke="#dc2626" stroke-width="4.2" stroke-linecap="round"/>
          <!-- Tall pointy kitsune fox ears rising cleanly above the mask -->
          <path d="M-33 -9 L-36 -27 L-17 -14 Z" fill="url(#${uid}-e2-kit-white)" stroke="#334155" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M-31 -12 L-33 -22.5 L-21 -14 Z" fill="url(#${uid}-e2-kit-red)"/>
          <path d="M33 -9 L36 -27 L17 -14 Z" fill="url(#${uid}-e2-kit-white)" stroke="#334155" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M31 -12 L33 -22.5 L21 -14 Z" fill="url(#${uid}-e2-kit-red)"/>
          <!-- Sleek sculpted porcelain-white cyber-fox half mask -->
          <path d="M-41 -6 Q-28 -16 -12 -14 Q0 -16 12 -14 Q28 -16 41 -6 L37 9 Q24 16 10 12 Q0 8 -10 12 Q-24 16 -37 9 Z"
            fill="url(#${uid}-e2-kit-white)" stroke="#334155" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Golden cyber-fox brow trim & forehead diamond crest -->
          <path d="M-34 -9 Q-22 -13 -11 -10 M34 -9 Q22 -13 11 -10" fill="none" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round"/>
          <polygon points="0,-14.5 4.2,-8.5 0,-2.5 -4.2,-8.5" fill="url(#${uid}-e2-kit-red)" stroke="#f59e0b" stroke-width="1.5" stroke-linejoin="round"/>
          <!-- Playful upturned kitsune eye openings with crimson eyeliner wings -->
          <path d="M-32 -3 Q-20 -9 -7 -2 Q-16 6 -29 4 Z" fill="#1e1b4b" stroke="#ef4444" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M32 -3 Q20 -9 7 -2 Q16 6 29 4 Z" fill="#1e1b4b" stroke="#ef4444" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Cheerful glowing neon-gold cyber fox pupils -->
          <ellipse cx="-18" cy="-1" rx="4.2" ry="3.2" fill="#fde047"/>
          <ellipse cx="18" cy="-1" rx="4.2" ry="3.2" fill="#fde047"/>
          <circle cx="-16.8" cy="-2" r="1.4" fill="#ffffff"/>
          <circle cx="19.2" cy="-2" r="1.4" fill="#ffffff"/>
          <!-- Cute crimson-neon swirl cheek markings! -->
          <path d="M-31 7.5 C-28 5.5 -24 6.5 -24 9 C-24 11 -27 11.5 -28 10 C-28.6 9 -27.5 8 -26.5 8.5"
            fill="none" stroke="#ff2e63" stroke-width="2.1" stroke-linecap="round"/>
          <path d="M31 7.5 C28 5.5 24 6.5 24 9 C24 11 27 11.5 28 10 C28.6 9 27.5 8 26.5 8.5"
            fill="none" stroke="#ff2e63" stroke-width="2.1" stroke-linecap="round"/>
          <!-- Gold bell-bead temple knots -->
          <circle cx="-39" cy="1" r="2.6" fill="#fbbf24" stroke="#92400e" stroke-width="1.3"/>
          <circle cx="39" cy="1" r="2.6" fill="#fbbf24" stroke="#92400e" stroke-width="1.3"/>
        </g>
      `;

    case 'abyssGoggles':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-e2-abyss-shell" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#2563eb"/>
              <stop offset="55%" stop-color="#1d4ed8"/>
              <stop offset="100%" stop-color="#1e3a8a"/>
            </linearGradient>
            <linearGradient id="${uid}-e2-abyss-lens" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#67e8f9" stop-opacity="0.72"/>
              <stop offset="48%" stop-color="#0284c7" stop-opacity="0.78"/>
              <stop offset="100%" stop-color="#1e1b4b" stop-opacity="0.86"/>
            </linearGradient>
            <linearGradient id="${uid}-e2-abyss-coral" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#5eead4"/>
              <stop offset="100%" stop-color="#06b6d4"/>
            </linearGradient>
          </defs>
          <!-- Hydrodynamic Lagiacrus aqua fin crests on temples -->
          <path d="M-36 -8 Q-47 -16 -50 -9 Q-45 -3 -48 3 Q-42 7 -35 5 Z"
            fill="url(#${uid}-e2-abyss-coral)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M36 -8 Q47 -16 50 -9 Q45 -3 48 3 Q42 7 35 5 Z"
            fill="url(#${uid}-e2-abyss-coral)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Sculpted sapphire deep-sea visor frame -->
          <path d="M-38 -8 Q-37 -16 -22 -16 L22 -16 Q37 -16 38 -8 L36 8 Q34 15 20 14 L8 12 Q0 7 -8 12 L-20 14 Q-34 15 -36 8 Z"
            fill="url(#${uid}-e2-abyss-shell)" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Glowing bioluminescent aqua coral brow trim -->
          <path d="M-32 -12 Q-18 -16 -8 -12 Q0 -15 8 -12 Q18 -16 32 -12"
            fill="none" stroke="#5eead4" stroke-width="3" stroke-linecap="round"/>
          <!-- Wide curved deep-ocean translucent visor glass -->
          <path d="M-32 -6 Q-31 -11 -20 -11 L20 -11 Q31 -11 32 -6 L30 6 Q28 10.5 18 10 L7 8 Q0 4 -7 8 L-18 10 Q-28 10.5 -30 6 Z"
            fill="url(#${uid}-e2-abyss-lens)" stroke="#22d3ee" stroke-width="2" stroke-linejoin="round"/>
          <!-- Bioluminescent wave shimmer & underwater bubble reflections -->
          <path d="M-26 -5 Q-14 -8 -4 -4 Q8 -1 22 -6" fill="none" stroke="#a5f3fc" stroke-width="2.2" stroke-linecap="round" opacity="0.72"/>
          <circle cx="-22" cy="3" r="3" fill="rgba(255,255,255,0.28)" stroke="#cffafe" stroke-width="1.3"/>
          <circle cx="-23" cy="2" r="0.9" fill="#ffffff"/>
          <circle cx="-15" cy="-3" r="1.8" fill="rgba(255,255,255,0.35)" stroke="#cffafe" stroke-width="1.1"/>
          <circle cx="19" cy="2" r="3.4" fill="rgba(255,255,255,0.28)" stroke="#cffafe" stroke-width="1.3"/>
          <circle cx="17.8" cy="0.8" r="1" fill="#ffffff"/>
          <circle cx="25" cy="-4" r="1.9" fill="rgba(255,255,255,0.35)" stroke="#cffafe" stroke-width="1.1"/>
          <circle cx="12" cy="-5" r="1.4" fill="#a5f3fc"/>
          <!-- Glowing central sea-gem node -->
          <circle cx="0" cy="-12.5" r="3" fill="#2dd4bf" stroke="#0f172a" stroke-width="1.4"/>
          <circle cx="-0.8" cy="-13.3" r="1" fill="#ffffff"/>
        </g>
      `;

    case 'rainbowMonocle':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-e2-prism-gem" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f472b6" stop-opacity="0.58"/>
              <stop offset="25%" stop-color="#fde047" stop-opacity="0.48"/>
              <stop offset="52%" stop-color="#34d399" stop-opacity="0.48"/>
              <stop offset="76%" stop-color="#38bdf8" stop-opacity="0.55"/>
              <stop offset="100%" stop-color="#c084fc" stop-opacity="0.62"/>
            </linearGradient>
            <linearGradient id="${uid}-e2-prism-rim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="50%" stop-color="#f472b6"/>
              <stop offset="100%" stop-color="#818cf8"/>
            </linearGradient>
          </defs>
          <!-- Sweeping dangling prismatic star charm chain on right side -->
          <path d="M32 1 Q42 13 39 27 Q37 34 32 37" fill="none" stroke="#6b21a8" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M32 1 Q42 13 39 27 Q37 34 32 37" fill="none" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="2.4 3.2"/>
          <!-- Dangling sparkling star charm at bottom of chain -->
          <polygon points="32,32 34,36.2 38.5,36.8 35.2,39.8 36,44.2 32,42 28,44.2 28.8,39.8 25.5,36.8 30,36.2"
            fill="#fde047" stroke="#7e22ce" stroke-width="1.6" stroke-linejoin="round"/>
          <circle cx="32" cy="38.5" r="1.7" fill="#f472b6"/>
          <!-- Ornate octagonal faceted rainbow crystal monocle on right eye (x=+17) -->
          <polygon points="11,-14.5 23,-14.5 31.5,-6 31.5,6 23,14.5 11,14.5 2.5,6 2.5,-6"
            fill="url(#${uid}-e2-prism-gem)" stroke="#581c87" stroke-width="4.6" stroke-linejoin="round"/>
          <polygon points="11,-14.5 23,-14.5 31.5,-6 31.5,6 23,14.5 11,14.5 2.5,6 2.5,-6"
            fill="none" stroke="url(#${uid}-e2-prism-rim)" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Internal shimmering prism facet lines -->
          <polygon points="13,-9.5 21,-9.5 26.5,-4 26.5,4 21,9.5 13,9.5 7.5,4 7.5,-4"
            fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.72" stroke-linejoin="round"/>
          <path d="M11 -14.5 L13 -9.5 M23 -14.5 L21 -9.5 M31.5 -6 L26.5 -4 M31.5 6 L26.5 4 M23 14.5 L21 9.5 M11 14.5 L13 9.5 M2.5 6 L7.5 4 M2.5 -6 L7.5 -4"
            stroke="#ffffff" stroke-width="1.1" opacity="0.65"/>
          <!-- Ornate crown-gem clasp on outer rim -->
          <circle cx="32.5" cy="0" r="3.4" fill="#fde047" stroke="#581c87" stroke-width="1.6"/>
          <circle cx="32.5" cy="0" r="1.4" fill="#38bdf8"/>
          <!-- Bright prism star twinkle & glossy highlight -->
          <path d="M10 -12 L11.4 -8.2 L15.2 -6.8 L11.4 -5.4 L10 -1.6 L8.6 -5.4 L4.8 -6.8 L8.6 -8.2 Z" fill="#ffffff"/>
          <circle cx="24" cy="7" r="1.6" fill="#fef08a"/>
        </g>
      `;

    case 'mechaHud':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-e2-hud-glass" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#10b981" stop-opacity="0.34"/>
              <stop offset="50%" stop-color="#22d3ee" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="#34d399" stop-opacity="0.38"/>
            </linearGradient>
            <linearGradient id="${uid}-e2-hud-pod" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#f8fafc"/>
              <stop offset="55%" stop-color="#cbd5e1"/>
              <stop offset="100%" stop-color="#64748b"/>
            </linearGradient>
          </defs>
          <!-- Translucent holographic green/cyan HUD visor screen -->
          <path d="M-36 -11 L32 -11 L40 -5 L37 9 L28 12 L-28 12 L-36 7 Z"
            fill="url(#${uid}-e2-hud-glass)" stroke="#22d3ee" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Subtle holographic top glow rail -->
          <path d="M-33 -9 L30 -9" stroke="#6ee7b7" stroke-width="1.6" stroke-linecap="round" opacity="0.85"/>
          <!-- Left mecha headset projector pod -->
          <path d="M-45 -8 L-34 -12 L-32 9 L-42 11 L-46 5 Z"
            fill="url(#${uid}-e2-hud-pod)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
          <rect x="-41" y="-5" width="4.5" height="9" rx="1.5" fill="#10b981" stroke="#064e3b" stroke-width="1.2"/>
          <circle cx="-38.8" cy="-2.2" r="1.2" fill="#a7f3d0"/>
          <!-- Left eye HUD corner targeting brackets -->
          <path d="M-27 -5 L-27 -8 L-23 -8 M-7 -5 L-7 -8 L-11 -8 M-27 5 L-27 8 L-23 8 M-7 5 L-7 8 L-11 8"
            fill="none" stroke="#34d399" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Left tiny holographic telemetry bars -->
          <line x1="-24" y1="3" x2="-19" y2="3" stroke="#67e8f9" stroke-width="1.8" stroke-linecap="round"/>
          <line x1="-24" y1="6" x2="-15" y2="6" stroke="#34d399" stroke-width="1.8" stroke-linecap="round"/>
          <!-- Right eye glowing holographic lock-on reticle crosshair! -->
          <circle cx="17" cy="0" r="9.2" fill="none" stroke="#34d399" stroke-width="2" stroke-dasharray="7 4"/>
          <circle cx="17" cy="0" r="4.8" fill="none" stroke="#67e8f9" stroke-width="1.5"/>
          <circle cx="17" cy="0" r="1.8" fill="#a7f3d0"/>
          <!-- Crosshair ticks -->
          <path d="M17 -12 L17 -7 M17 7 L17 12 M5 0 L10 0 M24 0 L29 0"
            stroke="#34d399" stroke-width="2" stroke-linecap="round"/>
          <!-- Floating HUD status dots & mini antenna -->
          <path d="M-38 -11 L-35 -20" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
          <circle cx="-35" cy="-20.5" r="2.2" fill="#22d3ee" stroke="#0f172a" stroke-width="1.2"/>
          <circle cx="33" cy="-5" r="1.5" fill="#67e8f9"/>
          <circle cx="33" cy="-1" r="1.5" fill="#34d399"/>
          <circle cx="33" cy="3" r="1.5" fill="#fde047"/>
        </g>
      `;

    case 'frostVisor':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-e2-ice-lens" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f0f9ff" stop-opacity="0.88"/>
              <stop offset="38%" stop-color="#7dd3fc" stop-opacity="0.72"/>
              <stop offset="75%" stop-color="#0284c7" stop-opacity="0.75"/>
              <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.86"/>
            </linearGradient>
            <linearGradient id="${uid}-e2-ice-crown" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="45%" stop-color="#bae6fd"/>
              <stop offset="100%" stop-color="#0369a1"/>
            </linearGradient>
          </defs>
          <!-- Swept Velkhana-inspired diamond-cut crystal frost wings at temples -->
          <polygon points="-34,-6 -49,-19 -42,-4 -49,4 -35,6"
            fill="url(#${uid}-e2-ice-crown)" stroke="#0c4a6e" stroke-width="2.2" stroke-linejoin="round"/>
          <polygon points="34,-6 49,-19 42,-4 49,4 35,6"
            fill="url(#${uid}-e2-ice-crown)" stroke="#0c4a6e" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Translucent diamond-cut glacier blue crystal visor shield -->
          <polygon points="-38,-6 -24,-15 0,-11 24,-15 38,-6 33,10 15,14 0,6 -15,14 -33,10"
            fill="url(#${uid}-e2-ice-lens)" stroke="#0c4a6e" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Crisp inner crystalline diamond facets -->
          <path d="M-24 -15 L-18 -1 L-38 -6 M-18 -1 L-33 10 M-18 -1 L-15 14 M-18 -1 L0 -11 M-18 -1 L0 6"
            fill="none" stroke="#ffffff" stroke-width="1.3" opacity="0.78" stroke-linejoin="round"/>
          <path d="M24 -15 L18 -1 L38 -6 M18 -1 L33 10 M18 -1 L15 14 M18 -1 L0 -11 M18 -1 L0 6"
            fill="none" stroke="#ffffff" stroke-width="1.3" opacity="0.78" stroke-linejoin="round"/>
          <!-- Regal sculpted glacial-tiara brow spikes & center prism -->
          <polygon points="0,-20 5,-10 0,-1 -5,-10" fill="url(#${uid}-e2-ice-crown)" stroke="#0c4a6e" stroke-width="1.8" stroke-linejoin="round"/>
          <polygon points="-16,-14 -11,-20 -7,-12" fill="#e0f2fe" stroke="#0c4a6e" stroke-width="1.6" stroke-linejoin="round"/>
          <polygon points="16,-14 11,-20 7,-12" fill="#e0f2fe" stroke="#0c4a6e" stroke-width="1.6" stroke-linejoin="round"/>
          <!-- Shimmering frost snowflake star glints -->
          <path d="M-24 -8 L-22.4 -4.4 L-18.8 -2.8 L-22.4 -1.2 L-24 2.4 L-25.6 -1.2 L-29.2 -2.8 L-25.6 -4.4 Z" fill="#ffffff"/>
          <path d="M24 -8 L25.6 -4.4 L29.2 -2.8 L25.6 -1.2 L24 2.4 L22.4 -1.2 L18.8 -2.8 L22.4 -4.4 Z" fill="#ffffff"/>
          <circle cx="-43" cy="-14" r="1.6" fill="#ffffff"/>
          <circle cx="43" cy="-14" r="1.6" fill="#ffffff"/>
          <circle cx="0" cy="-10" r="1.8" fill="#ffffff"/>
        </g>
      `;

    default:
      return '';
  }
}

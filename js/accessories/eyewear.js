// Eyewear & Masks accessory pack (1 default + 20 unlockable items)
// Centered around (0, 0) where eyes sit at x = -17 and x = +17, head width ~88.
// Wrapped by characters.js inside <g transform="translate(eyes.x, eyes.y) scale(eyes.scale)">.

export const EYEWEAR_ITEMS = [
  { id: 'none', slot: 'eyewear', name: 'No Glasses', cost: 0, desc: 'Bright eyes!' },
  { id: 'sunglasses', slot: 'eyewear', name: 'Cool Shades', cost: 30, desc: 'Sssss-super cool!' },
  { id: 'starShades', slot: 'eyewear', name: 'Star Shades', cost: 50, desc: 'Pop-star sparkle!' },
  { id: 'heroMask', slot: 'eyewear', name: 'Super Mask', cost: 70, desc: 'Ready to save the day!' },
  { id: 'heartShades', slot: 'eyewear', name: 'Heart Shades', cost: 90, desc: 'Lovely rosy sparkle!' },
  { id: 'snorkel', slot: 'eyewear', name: 'Explorer Goggles', cost: 105, desc: 'Splashy adventure!' },
  { id: 'nerdGlasses', slot: 'eyewear', name: 'Smart Glasses', cost: 125, desc: 'Clever reading style!' },
  { id: 'cyberVisor', slot: 'eyewear', name: 'Laser Visor', cost: 145, desc: 'Future superstar!' },
  { id: 'pixelShades', slot: 'eyewear', name: 'Pixel Shades', cost: 170, desc: 'Retro gamer shades!' },
  { id: 'movie3d', slot: 'eyewear', name: '3D Movie Glasses', cost: 195, desc: 'Popcorn movie night!' },
  { id: 'butterflyMask', slot: 'eyewear', name: 'Butterfly Mask', cost: 215, desc: 'Fluttery fairy wings!' },
  { id: 'aviators', slot: 'eyewear', name: 'Pilot Aviators', cost: 235, desc: 'Ready for takeoff!' },
  { id: 'monocle', slot: 'eyewear', name: 'Fancy Monocle', cost: 260, desc: 'Ooh, so very fancy!' },
  { id: 'skiGoggles', slot: 'eyewear', name: 'Snow Goggles', cost: 280, desc: 'Zoom down the slopes!' },
  { id: 'catEye', slot: 'eyewear', name: 'Groovy Cat-Eye', cost: 310, desc: 'Retro rock-and-roll!' },
  { id: 'steampunk', slot: 'eyewear', name: 'Gear Goggles', cost: 335, desc: 'Tick-tock inventor!' },
  { id: 'sleepMask', slot: 'eyewear', name: 'Dreamy Sleep Mask', cost: 360, desc: 'Sweet cozy naps!' },
  { id: 'clownNose', slot: 'eyewear', name: 'Silly Clown Glasses', cost: 385, desc: 'Honk honk! So silly!' },
  { id: 'ninjaMask', slot: 'eyewear', name: 'Shadow Mask', cost: 415, desc: 'Stealthy swift hero!' },
  { id: 'fireVisor', slot: 'eyewear', name: 'Flame Shades', cost: 450, desc: 'Blazing fast style!' },
  { id: 'diamondShades', slot: 'eyewear', name: 'Diamond Shades', cost: 485, desc: 'Ultimate bling sparkle!' },
];

export function renderEyewearSVG(id, uid = 'ew') {
  switch (id) {
    // Original preserved look
    case 'sunglasses':
      return `
        <g>
          <rect x="-34" y="-10" width="30" height="20" rx="7" fill="#0f172a" stroke="#fbbf24" stroke-width="3"/>
          <rect x="4" y="-10" width="30" height="20" rx="7" fill="#0f172a" stroke="#fbbf24" stroke-width="3"/>
          <path d="M-4 -2 L4 -2" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M-28 -5 L-20 -5 L-25 4" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" opacity="0.85"/>
          <path d="M10 -5 L18 -5 L13 4" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" opacity="0.85"/>
        </g>
      `;

    // Original preserved look
    case 'starShades':
      return `
        <g>
          <path d="M-4 -1 L4 -1" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Left star lens -->
          <polygon points="-19,-18 -14,-7 -2,-6 -11,2 -8,14 -19,8 -30,14 -27,2 -36,-6 -24,-7"
            fill="#ec4899" stroke="#fde047" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M-24 -3 L-18 -5 L-21 3" stroke="#fbcfe8" stroke-width="2" stroke-linecap="round" opacity="0.9"/>
          <!-- Right star lens -->
          <polygon points="19,-18 24,-7 36,-6 27,2 30,14 19,8 8,14 11,2 2,-6 14,-7"
            fill="#ec4899" stroke="#fde047" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M14 -3 L20 -5 L17 3" stroke="#fbcfe8" stroke-width="2" stroke-linecap="round" opacity="0.9"/>
        </g>
      `;

    // Original preserved look
    case 'heroMask':
      return `
        <g>
          <path d="M-44 -14 Q-22 -4 0 -10 Q22 -4 44 -14 L38 11 Q20 14 6 6 Q0 2 -6 6 Q-20 14 -38 11 Z"
            fill="#ef4444" stroke="#fbbf24" stroke-width="2.8" stroke-linejoin="round"/>
          <ellipse cx="-17" cy="0" rx="10" ry="7.5" fill="#ffffff" stroke="#991b1b" stroke-width="2"/>
          <ellipse cx="17" cy="0" rx="10" ry="7.5" fill="#ffffff" stroke="#991b1b" stroke-width="2"/>
          <circle cx="-15" cy="0" r="3.6" fill="#0f172a"/>
          <circle cx="19" cy="0" r="3.6" fill="#0f172a"/>
          <circle cx="-13.5" cy="-1.5" r="1.4" fill="#ffffff"/>
          <circle cx="20.5" cy="-1.5" r="1.4" fill="#ffffff"/>
        </g>
      `;

    case 'heartShades':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-ew-heart" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f472b6"/>
              <stop offset="55%" stop-color="#ec4899"/>
              <stop offset="100%" stop-color="#be123c"/>
            </linearGradient>
          </defs>
          <!-- Arms & golden bridge -->
          <path d="M-43 -3 L-32 -2 M32 -2 L43 -3" stroke="#fdf2f8" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M-5 -2 Q0 -5 5 -2" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" fill="none"/>
          <!-- Left heart frame & lens -->
          <path d="M-18 14 C-20 12 -34 3 -34 -6 C-34 -13 -25 -16 -18 -9 C-11 -16 -2 -13 -2 -6 C-2 3 -16 12 -18 14 Z"
            fill="url(#${uid}-ew-heart)" stroke="#fdf2f8" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M-18 14 C-20 12 -34 3 -34 -6 C-34 -13 -25 -16 -18 -9 C-11 -16 -2 -13 -2 -6 C-2 3 -16 12 -18 14 Z"
            fill="none" stroke="#9d174d" stroke-width="1.4" stroke-linejoin="round"/>
          <!-- Right heart frame & lens -->
          <path d="M18 14 C16 12 2 3 2 -6 C2 -13 11 -16 18 -9 C25 -16 34 -13 34 -6 C34 3 20 12 18 14 Z"
            fill="url(#${uid}-ew-heart)" stroke="#fdf2f8" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M18 14 C16 12 2 3 2 -6 C2 -13 11 -16 18 -9 C25 -16 34 -13 34 -6 C34 3 20 12 18 14 Z"
            fill="none" stroke="#9d174d" stroke-width="1.4" stroke-linejoin="round"/>
          <!-- Glossy curved highlights & sparkle dots -->
          <path d="M-29 -5 Q-28 -10 -22 -9" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0.9"/>
          <circle cx="-26" cy="1" r="1.7" fill="#fbcfe8" opacity="0.9"/>
          <path d="M7 -5 Q8 -10 14 -9" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0.9"/>
          <circle cx="10" cy="1" r="1.7" fill="#fbcfe8" opacity="0.9"/>
        </g>
      `;

    // Original preserved look
    case 'snorkel':
      return `
        <g>
          <!-- Strap -->
          <path d="M-44 0 L-36 0 M36 0 L44 0" stroke="#facc15" stroke-width="5" stroke-linecap="round"/>
          <!-- Snorkel tube rising on the right -->
          <path d="M36 16 Q48 16 48 -4 L48 -24" stroke="#f97316" stroke-width="6.5" stroke-linecap="round" fill="none"/>
          <rect x="43" y="-29" width="10" height="8" rx="3" fill="#fde047" stroke="#c2410c" stroke-width="2"/>
          <!-- Goggles frame -->
          <rect x="-36" y="-13" width="72" height="26" rx="12" fill="rgba(56,189,248,0.28)" stroke="#0284c7" stroke-width="4.5"/>
          <path d="M-26 -7 L-14 -7 L-20 5" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
          <path d="M12 -7 L24 -7 L18 5" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
          <!-- Nose notch -->
          <path d="M-6 13 Q0 6 6 13" stroke="#0284c7" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        </g>
      `;

    case 'nerdGlasses':
      return `
        <g>
          <!-- Thick chunky arms -->
          <path d="M-43 -4 L-33 -3 M33 -3 L43 -4" stroke="#0f172a" stroke-width="4.2" stroke-linecap="round"/>
          <!-- Left chunky frame with clear sky-tinted glass -->
          <rect x="-33" y="-13" width="29" height="26" rx="8" fill="rgba(224,242,254,0.34)" stroke="#1e293b" stroke-width="4"/>
          <!-- Right chunky frame with clear sky-tinted glass -->
          <rect x="4" y="-13" width="29" height="26" rx="8" fill="rgba(224,242,254,0.34)" stroke="#1e293b" stroke-width="4"/>
          <!-- Nose bridge + silly white tape wrap! -->
          <path d="M-4 -1 L4 -1" stroke="#1e293b" stroke-width="4.2" stroke-linecap="round"/>
          <rect x="-5.5" y="-5.5" width="11" height="9" rx="2" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.6"/>
          <path d="M-3 -3 L3 1.5 M-3 1.5 L3 -3" stroke="#cbd5e1" stroke-width="1.2" stroke-linecap="round"/>
          <!-- Glossy glass glints -->
          <path d="M-27 -7 L-21 -7 L-26 3" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.85"/>
          <path d="M10 -7 L16 -7 L11 3" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.85"/>
          <!-- Cute corner hinge rivets -->
          <circle cx="-30" cy="-9" r="1.4" fill="#fde047"/>
          <circle cx="30" cy="-9" r="1.4" fill="#fde047"/>
        </g>
      `;

    // Original preserved look
    case 'cyberVisor':
      return `
        <g>
          <path d="M-38 -10 Q0 -15 38 -10 L35 9 Q0 14 -35 9 Z"
            fill="url(#${uid}-visor)" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" opacity="0.92"/>
          <path d="M-28 -2 L28 -2" stroke="#f8fafc" stroke-width="3" stroke-linecap="round" opacity="0.78"/>
          <rect x="-42" y="-7" width="7" height="14" rx="3" fill="#334155" stroke="#22d3ee" stroke-width="1.8"/>
          <rect x="35" y="-7" width="7" height="14" rx="3" fill="#334155" stroke="#22d3ee" stroke-width="1.8"/>
          <circle cx="-18" cy="3" r="2.2" fill="#ffffff" opacity="0.85"/>
          <circle cx="18" cy="3" r="2.2" fill="#ffffff" opacity="0.85"/>
        </g>
      `;

    case 'pixelShades':
      return `
        <g shape-rendering="crispEdges">
          <!-- Crisp outer highlight rim so dark pixels pop on every buddy -->
          <path d="M-43 -9 H43 V-3 H36 V3 H30 V9 H24 V13 H12 V9 H6 V3 H-6 V9 H-12 V13 H-24 V9 H-30 V3 H-36 V-3 H-43 Z"
            fill="#0f172a" stroke="#475569" stroke-width="1.4"/>
          <!-- Side pixel steps -->
          <rect x="-43" y="-9" width="7" height="6" fill="#0f172a"/>
          <rect x="36" y="-9" width="7" height="6" fill="#0f172a"/>
          <!-- Left pixel lens stepped white/cyan sheen -->
          <rect x="-32" y="-5" width="4" height="4" fill="#f8fafc"/>
          <rect x="-28" y="-1" width="4" height="4" fill="#f8fafc"/>
          <rect x="-24" y="3" width="4" height="4" fill="#7dd3fc"/>
          <rect x="-24" y="-5" width="4" height="4" fill="#f8fafc"/>
          <rect x="-20" y="-1" width="4" height="4" fill="#7dd3fc"/>
          <rect x="-16" y="3" width="4" height="4" fill="#38bdf8"/>
          <!-- Right pixel lens stepped white/cyan sheen -->
          <rect x="8" y="-5" width="4" height="4" fill="#f8fafc"/>
          <rect x="12" y="-1" width="4" height="4" fill="#f8fafc"/>
          <rect x="16" y="3" width="4" height="4" fill="#7dd3fc"/>
          <rect x="16" y="-5" width="4" height="4" fill="#f8fafc"/>
          <rect x="20" y="-1" width="4" height="4" fill="#7dd3fc"/>
          <rect x="24" y="3" width="4" height="4" fill="#38bdf8"/>
          <!-- Top crisp brow bar highlight -->
          <rect x="-34" y="-9" width="68" height="2.2" fill="#334155"/>
        </g>
      `;

    case 'movie3d':
      return `
        <g>
          <!-- Classic white cardboard theater frame -->
          <path d="M-43 -12 L-39 -12 L-37 -14 L37 -14 L39 -12 L43 -12 L43 1 L37 3 L35 12 Q20 14 7 12 L4 3 Q0 0 -4 3 L-7 12 Q-20 14 -35 12 L-37 3 L-43 1 Z"
            fill="#f8fafc" stroke="#334155" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Cute theater corner accent stripes -->
          <rect x="-39" y="-9" width="4" height="7" rx="1" fill="#ef4444"/>
          <rect x="35" y="-9" width="4" height="7" rx="1" fill="#06b6d4"/>
          <!-- Left red 3D lens -->
          <rect x="-32" y="-9" width="27" height="17" rx="3" fill="rgba(239,68,68,0.72)" stroke="#b91c1c" stroke-width="2"/>
          <!-- Right cyan 3D lens -->
          <rect x="5" y="-9" width="27" height="17" rx="3" fill="rgba(6,182,212,0.72)" stroke="#0e7490" stroke-width="2"/>
          <!-- Diagonal lens glare -->
          <path d="M-27 -6 L-21 -6 L-26 5" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.82"/>
          <path d="M10 -6 L16 -6 L11 5" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.82"/>
          <circle cx="-12" cy="4" r="1.4" fill="#fee2e2" opacity="0.9"/>
          <circle cx="25" cy="4" r="1.4" fill="#cffafe" opacity="0.9"/>
        </g>
      `;

    case 'butterflyMask':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-ew-bfly" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fde047"/>
              <stop offset="32%" stop-color="#ec4899"/>
              <stop offset="68%" stop-color="#a855f7"/>
              <stop offset="100%" stop-color="#38bdf8"/>
            </linearGradient>
          </defs>
          <!-- Cute curled fairy antennae -->
          <path d="M-3 -10 Q-8 -22 -14 -21 Q-17 -20 -14 -16" fill="none" stroke="#581c87" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M3 -10 Q8 -22 14 -21 Q17 -20 14 -16" fill="none" stroke="#581c87" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="-14" cy="-18" r="2.2" fill="#fde047" stroke="#581c87" stroke-width="1.2"/>
          <circle cx="14" cy="-18" r="2.2" fill="#fde047" stroke="#581c87" stroke-width="1.2"/>
          <!-- Sweeping butterfly wing mask -->
          <path d="M0 -10 C-10 -14 -30 -28 -46 -18 C-52 -14 -46 -1 -38 2 C-46 6 -43 17 -30 14 C-18 12 -8 10 0 6 C8 10 18 12 30 14 C43 17 46 6 38 2 C46 -1 52 -14 46 -18 C30 -28 10 -14 0 -10 Z"
            fill="url(#${uid}-ew-bfly)" stroke="#581c87" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Colorful outer wing spots -->
          <circle cx="-39" cy="-13" r="4" fill="#2dd4bf" stroke="#581c87" stroke-width="1.4"/>
          <circle cx="39" cy="-13" r="4" fill="#2dd4bf" stroke="#581c87" stroke-width="1.4"/>
          <circle cx="-33" cy="8" r="2.8" fill="#fef08a"/>
          <circle cx="33" cy="8" r="2.8" fill="#fef08a"/>
          <circle cx="-42" cy="-5" r="1.8" fill="#ffffff" opacity="0.9"/>
          <circle cx="42" cy="-5" r="1.8" fill="#ffffff" opacity="0.9"/>
          <!-- Center jewel -->
          <polygon points="0,-11 3.5,-3 0,4 -3.5,-3" fill="#fef08a" stroke="#581c87" stroke-width="1.4" stroke-linejoin="round"/>
          <!-- Bright eye cutouts -->
          <ellipse cx="-17" cy="0" rx="10.5" ry="7.2" fill="#ffffff" stroke="#581c87" stroke-width="2"/>
          <ellipse cx="17" cy="0" rx="10.5" ry="7.2" fill="#ffffff" stroke="#581c87" stroke-width="2"/>
          <circle cx="-15" cy="0" r="3.6" fill="#0f172a"/>
          <circle cx="19" cy="0" r="3.6" fill="#0f172a"/>
          <circle cx="-13.5" cy="-1.6" r="1.4" fill="#ffffff"/>
          <circle cx="20.5" cy="-1.6" r="1.4" fill="#ffffff"/>
        </g>
      `;

    case 'aviators':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-ew-av" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#0f172a"/>
              <stop offset="48%" stop-color="#0284c7"/>
              <stop offset="78%" stop-color="#22d3ee"/>
              <stop offset="100%" stop-color="#fef08a"/>
            </linearGradient>
          </defs>
          <!-- Gold side arms & double pilot brow bar -->
          <path d="M-43 -7 L-34 -7 M34 -7 L43 -7" stroke="#f59e0b" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M-12 -11 L12 -11" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M-6 -4 Q0 -7 6 -4" stroke="#b45309" stroke-width="2.4" stroke-linecap="round" fill="none"/>
          <!-- Left teardrop lens -->
          <path d="M-34 -6 C-34 -12 -10 -14 -5 -6 C-3 2 -9 14 -20 14 C-31 14 -35 3 -34 -6 Z"
            fill="url(#${uid}-ew-av)" stroke="#fbbf24" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Right teardrop lens -->
          <path d="M34 -6 C34 -12 10 -14 5 -6 C3 2 9 14 20 14 C31 14 35 3 34 -6 Z"
            fill="url(#${uid}-ew-av)" stroke="#fbbf24" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Crisp horizon & sky reflections -->
          <path d="M-29 -4 L-11 -4" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.65"/>
          <path d="M-27 1 L-17 1" stroke="#bae6fd" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/>
          <path d="M11 -4 L29 -4" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.65"/>
          <path d="M17 1 L27 1" stroke="#bae6fd" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/>
        </g>
      `;

    case 'monocle':
      return `
        <g>
          <!-- Dangling shiny gold chain -->
          <path d="M32 3 Q42 15 38 30 Q35 38 29 41"
            fill="none" stroke="#b45309" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M32 3 Q42 15 38 30 Q35 38 29 41"
            fill="none" stroke="#fde047" stroke-width="2" stroke-linecap="round" stroke-dasharray="2.5 3.5"/>
          <circle cx="29" cy="41" r="2.8" fill="url(#${uid}-gold)" stroke="#92400e" stroke-width="1.2"/>
          <!-- Ornate gold rim & clasp knob -->
          <circle cx="17" cy="0" r="14.5" fill="rgba(186,230,253,0.34)" stroke="#b45309" stroke-width="4.2"/>
          <circle cx="17" cy="0" r="14.5" fill="none" stroke="url(#${uid}-gold)" stroke-width="2.4"/>
          <circle cx="32.5" cy="1" r="3" fill="url(#${uid}-gold)" stroke="#92400e" stroke-width="1.5"/>
          <!-- Specular crystal sheen & sparkle -->
          <path d="M8 -6 Q12 -11 20 -10" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0.88"/>
          <path d="M10 6 L12 8" stroke="#e0f2fe" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
          <path d="M27 -13 L28.5 -9 L32.5 -7.5 L28.5 -6 L27 -2 L25.5 -6 L21.5 -7.5 L25.5 -9 Z" fill="#fef08a" stroke="#b45309" stroke-width="0.8"/>
        </g>
      `;

    case 'skiGoggles':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-ew-ski" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#22d3ee"/>
              <stop offset="40%" stop-color="#2563eb"/>
              <stop offset="72%" stop-color="#a855f7"/>
              <stop offset="100%" stop-color="#fb7185"/>
            </linearGradient>
          </defs>
          <!-- Wide alpine strap with white racing stripe -->
          <rect x="-45" y="-6" width="90" height="12" rx="4" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="-44" y1="0" x2="44" y2="0" stroke="#e0f2fe" stroke-width="2.4" opacity="0.85"/>
          <!-- Chunky orange cushioned goggle body -->
          <path d="M-38 -8 Q-38 -17 -26 -17 L26 -17 Q38 -17 38 -8 L38 6 Q38 15 24 15 L10 15 Q0 5 -10 15 L-24 15 Q-38 15 -38 6 Z"
            fill="#f97316" stroke="#7c2d12" stroke-width="3" stroke-linejoin="round"/>
          <!-- Iridescent mirrored alpine shield -->
          <path d="M-32 -7 Q-32 -12 -24 -12 L24 -12 Q32 -12 32 -7 L32 5 Q32 10 23 10 L11 10 Q0 0 -11 10 L-23 10 Q-32 10 -32 5 Z"
            fill="url(#${uid}-ew-ski)" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Diagonal glacier reflections -->
          <path d="M-24 -10 L-12 -10 L-22 8 L-28 8 Z" fill="#ffffff" opacity="0.48"/>
          <path d="M-6 -10 L2 -10 L-8 4 L-13 4 Z" fill="#e0f2fe" opacity="0.34"/>
          <path d="M16 -9 L23 -9 L14 7 L9 7 Z" fill="#ffffff" opacity="0.36"/>
          <!-- Little top air vent dots -->
          <circle cx="-18" cy="-14.5" r="1.2" fill="#fed7aa"/>
          <circle cx="-9" cy="-14.5" r="1.2" fill="#fed7aa"/>
          <circle cx="0" cy="-14.5" r="1.2" fill="#fed7aa"/>
          <circle cx="9" cy="-14.5" r="1.2" fill="#fed7aa"/>
          <circle cx="18" cy="-14.5" r="1.2" fill="#fed7aa"/>
        </g>
      `;

    case 'catEye':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-ew-cat" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#4c1d95"/>
              <stop offset="55%" stop-color="#1e1b4b"/>
              <stop offset="100%" stop-color="#0f172a"/>
            </linearGradient>
          </defs>
          <!-- Bridge -->
          <path d="M-5 -2 Q0 -6 5 -2" stroke="#06b6d4" stroke-width="4" stroke-linecap="round" fill="none"/>
          <!-- Left upswept cat-eye frame -->
          <path d="M-43 -15 Q-22 -13 -3 -8 Q-2 6 -12 11 Q-26 14 -33 3 Q-36 -6 -43 -15 Z"
            fill="#06b6d4" stroke="#155e75" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Left dark retro lens -->
          <path d="M-34 -10 Q-20 -10 -7 -5 Q-6 5 -14 8 Q-25 10 -30 1 Q-32 -5 -34 -10 Z"
            fill="url(#${uid}-ew-cat)"/>
          <!-- Right upswept cat-eye frame -->
          <path d="M43 -15 Q22 -13 3 -8 Q2 6 12 11 Q26 14 33 3 Q36 -6 43 -15 Z"
            fill="#06b6d4" stroke="#155e75" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Right dark retro lens -->
          <path d="M34 -10 Q20 -10 7 -5 Q6 5 14 8 Q25 10 30 1 Q32 -5 34 -10 Z"
            fill="url(#${uid}-ew-cat)"/>
          <!-- Glossy curved reflections -->
          <path d="M-27 -6 Q-20 -8 -15 -5" stroke="#a5f3fc" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.85"/>
          <path d="M15 -5 Q20 -8 27 -6" stroke="#a5f3fc" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.85"/>
          <!-- Sparkling rhinestone corner accents -->
          <circle cx="-39" cy="-12.5" r="2" fill="#fef08a"/>
          <circle cx="-35" cy="-11" r="1.4" fill="#ffffff"/>
          <circle cx="39" cy="-12.5" r="2" fill="#fef08a"/>
          <circle cx="35" cy="-11" r="1.4" fill="#ffffff"/>
        </g>
      `;

    case 'steampunk':
      return `
        <g>
          <!-- Warm leather strap -->
          <rect x="-45" y="-5" width="90" height="10" rx="3" fill="#78350f" stroke="#451a03" stroke-width="2.2"/>
          <!-- Side brass buckles -->
          <rect x="-41" y="-6.5" width="6" height="13" rx="1.5" fill="url(#${uid}-gold)" stroke="#78350f" stroke-width="1.5"/>
          <rect x="35" y="-6.5" width="6" height="13" rx="1.5" fill="url(#${uid}-gold)" stroke="#78350f" stroke-width="1.5"/>
          <!-- Decorative brass gear cog (upper right) -->
          <g transform="translate(29, -13)">
            <circle cx="0" cy="0" r="6.8" fill="#fbbf24" stroke="#78350f" stroke-width="1.8" stroke-dasharray="3.2 2.2"/>
            <circle cx="0" cy="0" r="5" fill="url(#${uid}-gold)" stroke="#92400e" stroke-width="1.4"/>
            <circle cx="0" cy="0" r="2" fill="#78350f"/>
          </g>
          <!-- Smaller bronze gear cog (upper left) -->
          <g transform="translate(-31, -11)">
            <circle cx="0" cy="0" r="5.2" fill="#d97706" stroke="#78350f" stroke-width="1.6" stroke-dasharray="2.8 2"/>
            <circle cx="0" cy="0" r="3.6" fill="#f59e0b" stroke="#78350f" stroke-width="1.2"/>
            <circle cx="0" cy="0" r="1.5" fill="#451a03"/>
          </g>
          <!-- Brass bridge -->
          <rect x="-5" y="-3" width="10" height="6" rx="2" fill="url(#${uid}-gold)" stroke="#78350f" stroke-width="1.8"/>
          <!-- Left brass goggle ring -->
          <circle cx="-17" cy="0" r="15.5" fill="#b45309" stroke="#451a03" stroke-width="2.6"/>
          <circle cx="-17" cy="0" r="12.5" fill="url(#${uid}-gold)" stroke="#78350f" stroke-width="1.4"/>
          <circle cx="-17" cy="0" r="9.6" fill="rgba(56,189,248,0.55)" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Right brass goggle ring -->
          <circle cx="17" cy="0" r="15.5" fill="#b45309" stroke="#451a03" stroke-width="2.6"/>
          <circle cx="17" cy="0" r="12.5" fill="url(#${uid}-gold)" stroke="#78350f" stroke-width="1.4"/>
          <circle cx="17" cy="0" r="9.6" fill="rgba(56,189,248,0.55)" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Rivet studs & lens glint -->
          <circle cx="-17" cy="-12.5" r="1.3" fill="#fef08a"/>
          <circle cx="-17" cy="12.5" r="1.3" fill="#fef08a"/>
          <circle cx="17" cy="-12.5" r="1.3" fill="#fef08a"/>
          <circle cx="17" cy="12.5" r="1.3" fill="#fef08a"/>
          <path d="M-22 -4 Q-19 -7 -13 -6" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.88"/>
          <path d="M12 -4 Q15 -7 21 -6" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.88"/>
        </g>
      `;

    case 'sleepMask':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-ew-sleep" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#e9d5ff"/>
              <stop offset="45%" stop-color="#a855f7"/>
              <stop offset="100%" stop-color="#6366f1"/>
            </linearGradient>
          </defs>
          <!-- Soft elastic side straps -->
          <path d="M-44 -1 L-37 -1 M37 -1 L44 -1" stroke="#c084fc" stroke-width="5" stroke-linecap="round"/>
          <!-- Plush padded sleep mask pillow shape -->
          <path d="M-39 -2 C-39 -15 -22 -16 -10 -13 Q0 -11 10 -13 C22 -16 39 -15 39 -2 C39 10 28 16 14 14 Q0 10 -14 14 C-28 16 -39 10 -39 -2 Z"
            fill="url(#${uid}-ew-sleep)" stroke="#4c1d95" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Soft piped satin sheen edge -->
          <path d="M-32 -8 Q-18 -13 -8 -10" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0.65"/>
          <!-- Cute closed sleepy eyelashes -->
          <path d="M-25 1 Q-17 8 -9 1" stroke="#312e81" stroke-width="2.8" stroke-linecap="round" fill="none"/>
          <path d="M-24 3 L-27 6 M-17 6 L-17 9 M-10 3 L-7 6" stroke="#312e81" stroke-width="2" stroke-linecap="round"/>
          <path d="M9 1 Q17 8 25 1" stroke="#312e81" stroke-width="2.8" stroke-linecap="round" fill="none"/>
          <path d="M10 3 L7 6 M17 6 L17 9 M24 3 L27 6" stroke="#312e81" stroke-width="2" stroke-linecap="round"/>
          <!-- Tiny golden crescent moon & dreamy stars -->
          <path d="M0 -8 A4.2 4.2 0 1 0 3.5 -2 A3.2 3.2 0 1 1 0 -8 Z" fill="#fef08a"/>
          <circle cx="-17" cy="-7" r="1.6" fill="#fef08a"/>
          <circle cx="19" cy="-7.5" r="1.4" fill="#fef08a"/>
          <circle cx="30" cy="-3" r="1.2" fill="#ffffff" opacity="0.9"/>
        </g>
      `;

    case 'clownNose':
      return `
        <g>
          <defs>
            <radialGradient id="${uid}-ew-nose" cx="35%" cy="32%" r="65%">
              <stop offset="0%" stop-color="#ff8fa3"/>
              <stop offset="32%" stop-color="#ef4444"/>
              <stop offset="100%" stop-color="#b91c1c"/>
            </radialGradient>
          </defs>
          <!-- Wacky colorful curved eyebrows -->
          <path d="M-32 -16 Q-20 -25 -8 -16" stroke="#ec4899" stroke-width="4" stroke-linecap="round" fill="none"/>
          <path d="M8 -16 Q20 -25 32 -16" stroke="#8b5cf6" stroke-width="4" stroke-linecap="round" fill="none"/>
          <!-- Side arms & bright blue chunky bridge -->
          <path d="M-43 -2 L-33 -2 M33 -2 L43 -2" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
          <path d="M-6 0 Q0 -5 6 0" stroke="#0284c7" stroke-width="4.5" stroke-linecap="round" fill="none"/>
          <!-- Goofy oversized sunny yellow round glasses frames -->
          <circle cx="-18" cy="-2" r="14.5" fill="rgba(255,255,255,0.22)" stroke="#eab308" stroke-width="4.6"/>
          <circle cx="-18" cy="-2" r="14.5" fill="none" stroke="#92400e" stroke-width="1.4"/>
          <circle cx="18" cy="-2" r="14.5" fill="rgba(255,255,255,0.22)" stroke="#eab308" stroke-width="4.6"/>
          <circle cx="18" cy="-2" r="14.5" fill="none" stroke="#92400e" stroke-width="1.4"/>
          <!-- Cute polka dots on the yellow rims -->
          <circle cx="-30" cy="-10" r="2" fill="#ef4444"/>
          <circle cx="-28" cy="9" r="2" fill="#38bdf8"/>
          <circle cx="30" cy="-10" r="2" fill="#38bdf8"/>
          <circle cx="28" cy="9" r="2" fill="#ef4444"/>
          <!-- Silly swirling lens highlights -->
          <path d="M-24 -7 Q-21 -11 -14 -10" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.9"/>
          <path d="M12 -7 Q15 -11 22 -10" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.9"/>
          <!-- BIG shiny red clown nose right below the bridge! -->
          <circle cx="0" cy="13" r="9.6" fill="url(#${uid}-ew-nose)" stroke="#991b1b" stroke-width="2.6"/>
          <ellipse cx="-3.4" cy="9.4" rx="3.4" ry="2.2" fill="#ffffff" opacity="0.88" transform="rotate(-28 -3.4 9.4)"/>
          <circle cx="2.5" cy="11.2" r="1.2" fill="#fecaca" opacity="0.9"/>
        </g>
      `;

    case 'ninjaMask':
      return `
        <g>
          <!-- Dynamic fluttering crimson & navy ribbon tails -->
          <path d="M40 -6 Q51 -11 56 -3 Q48 2 39 0 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/>
          <path d="M40 1 Q52 4 54 14 Q45 10 38 6 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/>
          <!-- Sleek wrapped dark navy shadow band -->
          <path d="M-44 -14 Q0 -19 44 -14 L43 10 Q24 14 6 9 Q0 6 -6 9 Q-24 14 -43 10 Z"
            fill="#1e293b" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Crimson hero headband accent stripe -->
          <path d="M-42 -11 Q0 -15 42 -11" stroke="#ef4444" stroke-width="3.6" stroke-linecap="round" fill="none"/>
          <!-- Little steel forehead plate badge -->
          <rect x="-12" y="-15.5" width="24" height="6.5" rx="2" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/>
          <circle cx="-8.5" cy="-12.2" r="1" fill="#475569"/>
          <circle cx="8.5" cy="-12.2" r="1" fill="#475569"/>
          <!-- Sharp heroic glowing eye-slit openings -->
          <path d="M-31 -4 L-6 1 L-11 7 L-28 5 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
          <path d="M31 -4 L6 1 L11 7 L28 5 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
          <!-- Bright cyan glowing hero pupils -->
          <circle cx="-17" cy="2" r="3.4" fill="#0ea5e9"/>
          <circle cx="17" cy="2" r="3.4" fill="#0ea5e9"/>
          <circle cx="-16" cy="0.8" r="1.4" fill="#ffffff"/>
          <circle cx="18" cy="0.8" r="1.4" fill="#ffffff"/>
          <!-- Side headband knot -->
          <circle cx="42" cy="-2" r="4" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.8"/>
        </g>
      `;

    case 'fireVisor':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-ew-fire" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stop-color="#991b1b"/>
              <stop offset="38%" stop-color="#ef4444"/>
              <stop offset="72%" stop-color="#f97316"/>
              <stop offset="100%" stop-color="#fde047"/>
            </linearGradient>
          </defs>
          <!-- Sweeping flame-tongue outer frames -->
          <path d="M-47 -16 L-36 -11 L-40 -22 L-28 -11 L-20 -16 L-14 -9 Q0 -4 14 -9 L20 -16 L28 -11 L40 -22 L36 -11 L47 -16 L40 -1 L44 3 Q36 14 20 13 Q7 12 2 1 Q0 -3 -2 1 Q-7 12 -20 13 Q-36 14 -44 3 L-40 -1 Z"
            fill="#1e293b" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Blazing fire gradient left lens -->
          <path d="M-39 -12 L-29 -7 L-33 -15 L-23 -7 L-17 -11 L-12 -5 L-6 -2 Q-8 9 -20 9.5 Q-32 10 -37 1 Z"
            fill="url(#${uid}-ew-fire)"/>
          <!-- Blazing fire gradient right lens -->
          <path d="M39 -12 L29 -7 L33 -15 L23 -7 L17 -11 L12 -5 L6 -2 Q8 9 20 9.5 Q32 10 37 1 Z"
            fill="url(#${uid}-ew-fire)"/>
          <!-- Glowing golden inner streaks -->
          <path d="M-29 3 Q-24 -2 -14 -2" stroke="#fef08a" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.9"/>
          <path d="M14 -2 Q24 -2 29 3" stroke="#fef08a" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.9"/>
          <!-- Little rising spark dots -->
          <circle cx="-44" cy="-21" r="2" fill="#fde047"/>
          <circle cx="44" cy="-21" r="2" fill="#fde047"/>
          <circle cx="-30" cy="-21" r="1.4" fill="#fb923c"/>
          <circle cx="30" cy="-21" r="1.4" fill="#fb923c"/>
        </g>
      `;

    case 'diamondShades':
      return `
        <g>
          <defs>
            <linearGradient id="${uid}-ew-diam" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f8fafc"/>
              <stop offset="28%" stop-color="#7dd3fc"/>
              <stop offset="64%" stop-color="#e879f9"/>
              <stop offset="100%" stop-color="#38bdf8"/>
            </linearGradient>
          </defs>
          <!-- Gleaming platinum-gold side arms & bridge -->
          <path d="M-43 -3 L-35 -3 M35 -3 L43 -3" stroke="#cbd5e1" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M-6 -2 L6 -2" stroke="url(#${uid}-gold)" stroke-width="4" stroke-linecap="round"/>
          <!-- Left faceted diamond lens -->
          <polygon points="-36,-3 -27,-12 -10,-12 -3,-3 -10,11 -27,11"
            fill="url(#${uid}-ew-diam)" stroke="#e2e8f0" stroke-width="3.2" stroke-linejoin="round"/>
          <polygon points="-36,-3 -27,-12 -10,-12 -3,-3 -10,11 -27,11"
            fill="none" stroke="#475569" stroke-width="1.3" stroke-linejoin="round"/>
          <!-- Left geometric crystal facet lines -->
          <path d="M-27 -12 L-22 -2 L-36 -3 M-10 -12 L-15 -2 L-3 -3 M-22 -2 L-15 -2 M-22 -2 L-27 11 M-15 -2 L-10 11"
            stroke="#ffffff" stroke-width="1.2" opacity="0.72" fill="none"/>
          <!-- Right faceted diamond lens -->
          <polygon points="3,-3 10,-12 27,-12 36,-3 27,11 10,11"
            fill="url(#${uid}-ew-diam)" stroke="#e2e8f0" stroke-width="3.2" stroke-linejoin="round"/>
          <polygon points="3,-3 10,-12 27,-12 36,-3 27,11 10,11"
            fill="none" stroke="#475569" stroke-width="1.3" stroke-linejoin="round"/>
          <!-- Right geometric crystal facet lines -->
          <path d="M10 -12 L15 -2 L3 -3 M27 -12 L22 -2 L36 -3 M15 -2 L22 -2 M15 -2 L10 11 M22 -2 L27 11"
            stroke="#ffffff" stroke-width="1.2" opacity="0.72" fill="none"/>
          <!-- Studded bling gems on outer corners -->
          <circle cx="-35" cy="-4" r="2.2" fill="#ffffff" stroke="#64748b" stroke-width="1"/>
          <circle cx="35" cy="-4" r="2.2" fill="#ffffff" stroke="#64748b" stroke-width="1"/>
          <circle cx="0" cy="-2" r="2.5" fill="#fef08a" stroke="#b45309" stroke-width="1"/>
          <!-- Joyful big 4-point star twinkles -->
          <path d="M-25 -9 L-23.4 -4.6 L-19 -3 L-23.4 -1.4 L-25 3 L-26.6 -1.4 L-31 -3 L-26.6 -4.6 Z" fill="#ffffff"/>
          <path d="M24 -10 L25.3 -6.3 L29 -5 L25.3 -3.7 L24 0 L22.7 -3.7 L19 -5 L22.7 -6.3 Z" fill="#fef08a"/>
        </g>
      `;

    default:
      return '';
  }
}

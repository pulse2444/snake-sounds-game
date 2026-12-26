// Hand-crafted outfit catalog & layered SVG renderer (back + front layers)
// Back layer: centered at (0, 0), placed at anchors.body (~x=99, y=118), kept inside x: -88..+88, y: -36..+84
// Front layer: centered at (0, 0), placed at anchors.neck (~x=99, y=112)

export const OUTFIT_ITEMS = [
  { id: 'none', slot: 'outfit', name: 'No Outfit', cost: 0, desc: 'Comfy and cozy!' },
  { id: 'bowtie', slot: 'outfit', name: 'Polka Bowtie', cost: 10, desc: 'So fancy!' },
  { id: 'scarf', slot: 'outfit', name: 'Rainbow Scarf', cost: 20, desc: 'Warm and bright!' },
  { id: 'bandana', slot: 'outfit', name: 'Adventure Bandana', cost: 35, desc: 'Trail ready!' },
  { id: 'medal', slot: 'outfit', name: 'Gold Star Medal', cost: 55, desc: 'Champion prize!' },
  { id: 'cape', slot: 'outfit', name: 'Super Hero Cape', cost: 85, desc: 'Ultimate S Hero!' },
  { id: 'wings', slot: 'outfit', name: 'Rainbow Wings', cost: 110, desc: 'Soar sky high!' },
  { id: 'backpack', slot: 'outfit', name: 'Adventure Backpack', cost: 130, desc: 'Packed for fun!' },
  { id: 'jetpack', slot: 'outfit', name: 'Rocket Jetpack', cost: 150, desc: 'Blast off!' },
  { id: 'flowerLei', slot: 'outfit', name: 'Island Flower Lei', cost: 160, desc: 'Sunny aloha vibes!' },
  { id: 'heroVest', slot: 'outfit', name: 'Star Hero Vest', cost: 185, desc: 'Brave and bold!' },
  { id: 'royalRobe', slot: 'outfit', name: 'Royal King Robe', cost: 200, desc: 'Ultimate treasure!' },
  { id: 'guitar', slot: 'outfit', name: 'Rock Star Guitar', cost: 220, desc: 'Strum big sounds!' },
  { id: 'butterflyWings', slot: 'outfit', name: 'Monarch Wings', cost: 240, desc: 'Flutter so bright!' },
  { id: 'sheriffBadge', slot: 'outfit', name: 'Sheriff Star Vest', cost: 255, desc: 'Howdy, partner!' },
  { id: 'skateboard', slot: 'outfit', name: 'Turbo Skateboard', cost: 275, desc: 'Roll super fast!' },
  { id: 'dragonWings', slot: 'outfit', name: 'Emerald Dragon Wings', cost: 295, desc: 'Mighty sky flyer!' },
  { id: 'hoodieCollar', slot: 'outfit', name: 'Cozy Hoodie', cost: 315, desc: 'Snuggly soft!' },
  { id: 'angelWings', slot: 'outfit', name: 'Cloud Angel Wings', cost: 330, desc: 'Float on clouds!' },
  { id: 'pirateSash', slot: 'outfit', name: 'Pirate Treasure Sash', cost: 350, desc: 'Gold coin style!' },
  { id: 'wizardCloak', slot: 'outfit', name: 'Starlight Wizard Cloak', cost: 375, desc: 'Shimmering magic!' },
  { id: 'fireGear', slot: 'outfit', name: 'Rescue Suspenders', cost: 395, desc: 'Ready to help!' },
  { id: 'pearlNecklace', slot: 'outfit', name: 'Rainbow Bead Necklace', cost: 420, desc: 'Candy bright beads!' },
  { id: 'rainbowCape', slot: 'outfit', name: 'Rainbow Power Cape', cost: 440, desc: 'All the colors!' },
  { id: 'knightShield', slot: 'outfit', name: 'Dragon Knight Shield', cost: 460, desc: 'Defend the realm!' },
  { id: 'astroPack', slot: 'outfit', name: 'Space Life-Pack', cost: 470, desc: 'Orbit explorer!' },
  { id: 'tuxedo', slot: 'outfit', name: 'Fancy Tuxedo', cost: 480, desc: 'Red carpet ready!' },
  { id: 'beeWings', slot: 'outfit', name: 'Buzzy Bee Wings', cost: 490, desc: 'Sweet honey buzz!' },
  { id: 'galaxyCape', slot: 'outfit', name: 'Cosmic Galaxy Cape', cost: 500, desc: 'Ultimate starlight!' },
];

export const HIDES_DRAGON_WINGS = new Set([
  'wings',
  'butterflyWings',
  'dragonWings',
  'angelWings',
  'beeWings',
]);

// Small geometry helper for crisp cartoon flowers on the Island Flower Lei
function flowerBloom(cx, cy, r, petalFill, stroke, centerFill) {
  const petals = [0, 72, 144, 216, 288]
    .map((deg) => {
      const rad = (deg * Math.PI) / 180;
      const px = (cx + Math.cos(rad) * (r * 0.62)).toFixed(1);
      const py = (cy + Math.sin(rad) * (r * 0.62)).toFixed(1);
      return `<circle cx="${px}" cy="${py}" r="${(r * 0.56).toFixed(1)}" fill="${petalFill}" stroke="${stroke}" stroke-width="1.6"/>`;
    })
    .join('');
  return `${petals}<circle cx="${cx}" cy="${cy}" r="${(r * 0.42).toFixed(1)}" fill="${centerFill}" stroke="#b45309" stroke-width="1.2"/>`;
}

// Crisp 4-point twinkle sparkle helper
function sparkle4(cx, cy, s, fill = '#fef08a', opacity = 1) {
  const inner = (s * 0.32).toFixed(1);
  return `<path d="M${cx} ${cy - s} L${(cx + +inner).toFixed(1)} ${(cy - +inner).toFixed(1)} L${cx + s} ${cy} L${(cx + +inner).toFixed(1)} ${(cy + +inner).toFixed(1)} L${cx} ${cy + s} L${(cx - +inner).toFixed(1)} ${(cy + +inner).toFixed(1)} L${cx - s} ${cy} L${(cx - +inner).toFixed(1)} ${(cy - +inner).toFixed(1)} Z" fill="${fill}" opacity="${opacity}"/>`;
}

// ==================== BACK OUTFITS (anchors.body) ====================

export function renderOutfitBackSVG(id, uid = 'o') {
  const p = uid || 'o';
  switch (id) {
    // --- Preserved original ---
    case 'cape':
      return `
        <g>
          <path d="M-46 -4 Q-72 34 -80 78 Q-36 62 -10 78 Q12 66 42 78 Q66 64 78 78 Q72 34 46 -4 Z"
            fill="#ef4444" stroke="#991b1b" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M-40 4 Q-54 34 -64 66" stroke="#fca5a5" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.55"/>
          <path d="M40 4 Q54 34 64 66" stroke="#fca5a5" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.45"/>
          <path d="M-58 48 L-54 40 L-50 48 L-42 50 L-48 56 L-46 64 L-54 60 L-62 64 L-60 56 L-66 50 Z" fill="#fde047" opacity="0.88"/>
        </g>
      `;

    // --- Preserved original ---
    case 'wings':
      return `
        <g>
          <!-- Left rainbow wing -->
          <path d="M-24 10 C-74 -34 -88 4 -74 26 C-86 34 -78 54 -60 50 C-66 66 -44 74 -24 52 Z"
            fill="#fde047" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>
          <path d="M-26 16 C-64 -16 -74 10 -62 24 C-70 30 -62 44 -48 40 C-52 50 -38 56 -26 42 Z"
            fill="#38bdf8" opacity="0.9"/>
          <path d="M-28 22 C-52 2 -58 18 -48 28 C-52 34 -42 42 -32 36 Z"
            fill="#f472b6" opacity="0.9"/>
          <!-- Right rainbow wing -->
          <path d="M24 10 C74 -34 88 4 74 26 C86 34 78 54 60 50 C66 66 44 74 24 52 Z"
            fill="#fde047" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>
          <path d="M26 16 C64 -16 74 10 62 24 C70 30 62 44 48 40 C52 50 38 56 26 42 Z"
            fill="#38bdf8" opacity="0.9"/>
          <path d="M28 22 C52 2 58 18 48 28 C52 34 42 42 32 36 Z"
            fill="#f472b6" opacity="0.9"/>
        </g>
      `;

    case 'backpack':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-ob-bp" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#2dd4bf"/>
              <stop offset="100%" stop-color="#0d9488"/>
            </linearGradient>
          </defs>
          <!-- Rolled sunny coral bedroll strapped on top -->
          <rect x="-46" y="-22" width="92" height="19" rx="9.5" fill="#fb7185" stroke="#9f1239" stroke-width="2.8"/>
          <ellipse cx="-41" cy="-12.5" rx="4.5" ry="7.5" fill="#fda4af" stroke="#9f1239" stroke-width="2"/>
          <path d="M-39 -12.5 C-39 -15 -42 -15 -42 -11" stroke="#9f1239" stroke-width="1.6" fill="none"/>
          <ellipse cx="41" cy="-12.5" rx="4.5" ry="7.5" fill="#fda4af" stroke="#9f1239" stroke-width="2"/>
          <path d="M-24 -22 L-24 -3 M24 -22 L24 -3" stroke="#92400e" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Side water bottle peeking on right -->
          <rect x="46" y="4" width="15" height="28" rx="6" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.4"/>
          <rect x="49" y="-2" width="9" height="7" rx="2.5" fill="#facc15" stroke="#b45309" stroke-width="1.8"/>
          <path d="M50 12 L50 24" stroke="#e0f2fe" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>
          <!-- Side map roll peeking on left -->
          <rect x="-61" y="6" width="15" height="26" rx="6" fill="#fef3c7" stroke="#92400e" stroke-width="2.4"/>
          <path d="M-61 18 L-46 18" stroke="#dc2626" stroke-width="3.5"/>
          <!-- Main rugged canvas pack body peeking behind torso -->
          <rect x="-50" y="-6" width="100" height="66" rx="18" fill="url(#${p}-ob-bp)" stroke="#115e59" stroke-width="3.4"/>
          <!-- Side pouch gussets -->
          <rect x="-56" y="20" width="16" height="32" rx="7" fill="#0f766e" stroke="#115e59" stroke-width="2.6"/>
          <rect x="40" y="20" width="16" height="32" rx="7" fill="#0f766e" stroke="#115e59" stroke-width="2.6"/>
          <!-- Rounded top flap & brass buckle corners -->
          <path d="M-49 6 Q-49 -6 -32 -6 L32 -6 Q49 -6 49 6 L46 22 Q0 30 -46 22 Z" fill="#14b8a6" stroke="#115e59" stroke-width="2.8"/>
          <rect x="-42" y="16" width="8" height="10" rx="2.5" fill="#fbbf24" stroke="#92400e" stroke-width="1.8"/>
          <rect x="34" y="16" width="8" height="10" rx="2.5" fill="#fbbf24" stroke="#92400e" stroke-width="1.8"/>
          <!-- Bottom amber suede base trim -->
          <path d="M-48 48 L48 48 C48 56 40 60 32 60 L-32 60 C-40 60 -48 56 -48 48 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2.4"/>
        </g>
      `;

    // --- Preserved original ---
    case 'jetpack':
      return `
        <g>
          <!-- Left rocket pod -->
          <rect x="-56" y="-8" width="22" height="50" rx="10" fill="#cbd5e1" stroke="#334155" stroke-width="3"/>
          <path d="M-56 36 L-64 46 L-54 44 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/>
          <path d="M-52 2 L-38 2" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>
          <path d="M-52 42 L-45 64 L-38 42 Z" fill="#f97316"/>
          <path d="M-49 42 L-45 55 L-41 42 Z" fill="#fde047"/>
          <!-- Right rocket pod -->
          <rect x="34" y="-8" width="22" height="50" rx="10" fill="#cbd5e1" stroke="#334155" stroke-width="3"/>
          <path d="M56 36 L64 46 L54 44 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/>
          <path d="M38 2 L52 2" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>
          <path d="M38 42 L45 64 L52 42 Z" fill="#f97316"/>
          <path d="M41 42 L45 55 L49 42 Z" fill="#fde047"/>
        </g>
      `;

    case 'heroVest':
      return `
        <g>
          <!-- Bold superhero shoulder wing-flares peeking behind shoulders -->
          <path d="M-32 -6 Q-58 -20 -60 4 Q-52 14 -34 12 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M-52 -4 Q-44 0 -36 4" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
          <path d="M32 -6 Q58 -20 60 4 Q52 14 34 12 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M52 -4 Q44 0 36 4" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
        </g>
      `;

    // --- Preserved original ---
    case 'royalRobe':
      return `
        <g>
          <!-- Velvet crimson royal mantle -->
          <path d="M-46 -4 Q-78 30 -84 80 Q-42 66 0 82 Q42 66 84 80 Q78 30 46 -4 Z"
            fill="url(#${p}-robe)" stroke="#7f1d1d" stroke-width="3.5" stroke-linejoin="round"/>
          <!-- Plush white ermine trim along edges -->
          <path d="M-48 -2 Q-76 30 -81 78" stroke="#f8fafc" stroke-width="9" stroke-linecap="round" fill="none"/>
          <path d="M48 -2 Q76 30 81 78" stroke="#f8fafc" stroke-width="9" stroke-linecap="round" fill="none"/>
          <circle cx="-62" cy="24" r="2" fill="#0f172a"/>
          <circle cx="-72" cy="48" r="2" fill="#0f172a"/>
          <circle cx="-76" cy="68" r="2" fill="#0f172a"/>
          <circle cx="62" cy="24" r="2" fill="#0f172a"/>
          <circle cx="72" cy="48" r="2" fill="#0f172a"/>
          <circle cx="76" cy="68" r="2" fill="#0f172a"/>
          <!-- Golden trim line -->
          <path d="M-40 6 Q-62 34 -70 72 M40 6 Q62 34 70 72" stroke="#fbbf24" stroke-width="2.2" fill="none" opacity="0.7"/>
        </g>
      `;

    case 'guitar':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-ob-gtr" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f472b6"/>
              <stop offset="55%" stop-color="#ec4899"/>
              <stop offset="100%" stop-color="#be185d"/>
            </linearGradient>
          </defs>
          <!-- Electric guitar neck peeking diagonally up-left -->
          <g transform="rotate(-38 -18 14)">
            <rect x="-26" y="-50" width="11" height="84" rx="3" fill="#fef3c7" stroke="#451a03" stroke-width="2.5"/>
            <line x1="-23" y1="-44" x2="-23" y2="28" stroke="#94a3b8" stroke-width="1"/>
            <line x1="-20.5" y1="-44" x2="-20.5" y2="28" stroke="#94a3b8" stroke-width="1"/>
            <line x1="-18" y1="-44" x2="-18" y2="28" stroke="#94a3b8" stroke-width="1"/>
            <!-- Headstock + tuning pegs -->
            <path d="M-28 -48 L-13 -48 L-11 -66 Q-20 -72 -29 -64 Z" fill="url(#${p}-ob-gtr)" stroke="#831843" stroke-width="2.6" stroke-linejoin="round"/>
            <circle cx="-32" cy="-54" r="2.6" fill="#fde047" stroke="#92400e" stroke-width="1.4"/>
            <circle cx="-32" cy="-61" r="2.6" fill="#fde047" stroke="#92400e" stroke-width="1.4"/>
            <circle cx="-9" cy="-54" r="2.6" fill="#fde047" stroke="#92400e" stroke-width="1.4"/>
            <circle cx="-9" cy="-61" r="2.6" fill="#fde047" stroke="#92400e" stroke-width="1.4"/>
          </g>
          <!-- Chunky star-style rock guitar body peeking lower-right -->
          <g transform="translate(36, 48) rotate(-38)">
            <path d="M-22 -22 L-10 -12 L8 -26 L16 -8 L32 2 L18 14 L22 30 L2 22 L-12 32 L-16 14 L-32 4 L-18 -8 Z"
              fill="url(#${p}-ob-gtr)" stroke="#831843" stroke-width="3" stroke-linejoin="round"/>
            <circle cx="-1" cy="2" r="9" fill="#fdf2f8" stroke="#831843" stroke-width="2"/>
            <polygon points="-2,-6 4,2 -1,2 1,10 -5,1 0,1" fill="#fde047" stroke="#b45309" stroke-width="1.2" stroke-linejoin="round"/>
          </g>
          <!-- Little musical note popping above guitar -->
          <path d="M-64 -18 L-64 -30 L-54 -33 L-54 -21" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <circle cx="-67" cy="-17" r="3.4" fill="#38bdf8"/>
          <circle cx="-57" cy="-20" r="3.4" fill="#38bdf8"/>
        </g>
      `;

    case 'butterflyWings':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-ob-monarch" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fde047"/>
              <stop offset="48%" stop-color="#fb923c"/>
              <stop offset="100%" stop-color="#ea580c"/>
            </linearGradient>
          </defs>
          <!-- Left Monarch upper & lower wings -->
          <path d="M-20 12 C-44 -28 -88 -34 -82 6 C-78 24 -56 30 -24 28 Z"
            fill="url(#${p}-ob-monarch)" stroke="#1e293b" stroke-width="4.2" stroke-linejoin="round"/>
          <path d="M-22 26 C-58 28 -78 44 -64 64 C-52 80 -30 70 -20 48 Z"
            fill="url(#${p}-ob-monarch)" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
          <!-- Bold black monarch veins -->
          <path d="M-24 14 L-68 -10 M-25 18 L-74 6 M-26 22 L-64 20 M-26 32 L-60 44 M-24 38 L-52 60" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/>
          <!-- Pearly white scalloped border dots -->
          <circle cx="-75" cy="-12" r="2.6" fill="#ffffff"/>
          <circle cx="-78" cy="-2" r="2.6" fill="#ffffff"/>
          <circle cx="-74" cy="9" r="2.4" fill="#ffffff"/>
          <circle cx="-63" cy="20" r="2.2" fill="#ffffff"/>
          <circle cx="-62" cy="48" r="2.4" fill="#ffffff"/>
          <circle cx="-57" cy="59" r="2.5" fill="#ffffff"/>
          <circle cx="-46" cy="67" r="2.4" fill="#ffffff"/>
          <!-- Right Monarch upper & lower wings -->
          <path d="M20 12 C44 -28 88 -34 82 6 C78 24 56 30 24 28 Z"
            fill="url(#${p}-ob-monarch)" stroke="#1e293b" stroke-width="4.2" stroke-linejoin="round"/>
          <path d="M22 26 C58 28 78 44 64 64 C52 80 30 70 20 48 Z"
            fill="url(#${p}-ob-monarch)" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
          <path d="M24 14 L68 -10 M25 18 L74 6 M26 22 L64 20 M26 32 L60 44 M24 38 L52 60" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="75" cy="-12" r="2.6" fill="#ffffff"/>
          <circle cx="78" cy="-2" r="2.6" fill="#ffffff"/>
          <circle cx="74" cy="9" r="2.4" fill="#ffffff"/>
          <circle cx="63" cy="20" r="2.2" fill="#ffffff"/>
          <circle cx="62" cy="48" r="2.4" fill="#ffffff"/>
          <circle cx="57" cy="59" r="2.5" fill="#ffffff"/>
          <circle cx="46" cy="67" r="2.4" fill="#ffffff"/>
        </g>
      `;

    case 'sheriffBadge':
      return `
        <g>
          <!-- Suede western vest flaps peeking softly past shoulders -->
          <path d="M-34 2 L-48 16 L-44 48 L-32 46 Z" fill="#b45309" stroke="#78350f" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M34 2 L48 16 L44 48 L32 46 Z" fill="#b45309" stroke="#78350f" stroke-width="2.6" stroke-linejoin="round"/>
        </g>
      `;

    case 'skateboard':
      return `
        <g transform="rotate(-32 0 24)">
          <defs>
            <linearGradient id="${p}-ob-deck" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#06b6d4"/>
              <stop offset="50%" stop-color="#38bdf8"/>
              <stop offset="100%" stop-color="#0284c7"/>
            </linearGradient>
          </defs>
          <!-- Bright neon urethane wheels peeking past both ends -->
          <rect x="-66" y="4" width="11" height="10" rx="3.5" fill="#f43f5e" stroke="#881337" stroke-width="2"/>
          <rect x="-66" y="34" width="11" height="10" rx="3.5" fill="#f43f5e" stroke="#881337" stroke-width="2"/>
          <rect x="55" y="4" width="11" height="10" rx="3.5" fill="#fde047" stroke="#b45309" stroke-width="2"/>
          <rect x="55" y="34" width="11" height="10" rx="3.5" fill="#fde047" stroke="#b45309" stroke-width="2"/>
          <!-- Skateboard maple deck -->
          <rect x="-78" y="6" width="156" height="36" rx="18" fill="url(#${p}-ob-deck)" stroke="#0c4a6e" stroke-width="3.4"/>
          <!-- Bold racing stripe & turbo flames on visible tips -->
          <path d="M-74 24 L74 24" stroke="#fde047" stroke-width="6" stroke-linecap="round"/>
          <path d="M-72 18 L-48 18 M-72 30 L-48 30" stroke="#f97316" stroke-width="3" stroke-linecap="round"/>
          <path d="M48 18 L72 18 M48 30 L72 30" stroke="#f43f5e" stroke-width="3" stroke-linecap="round"/>
          <!-- Silver metal trucks & bolts -->
          <rect x="-62" y="13" width="6" height="22" rx="2" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
          <rect x="56" y="13" width="6" height="22" rx="2" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
          <circle cx="-53" cy="18" r="2" fill="#0f172a"/>
          <circle cx="-53" cy="30" r="2" fill="#0f172a"/>
          <circle cx="53" cy="18" r="2" fill="#0f172a"/>
          <circle cx="53" cy="30" r="2" fill="#0f172a"/>
        </g>
      `;

    case 'dragonWings':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-ob-dwing" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#4ade80"/>
              <stop offset="55%" stop-color="#10b981"/>
              <stop offset="100%" stop-color="#047857"/>
            </linearGradient>
          </defs>
          <!-- Left emerald dragon wing -->
          <path d="M-22 14 L-52 -24 L-84 -10 Q-72 10 -78 30 Q-62 24 -54 44 Q-40 34 -26 52 Z"
            fill="url(#${p}-ob-dwing)" stroke="#064e3b" stroke-width="3.6" stroke-linejoin="round"/>
          <!-- Wing finger bones & highlight -->
          <path d="M-22 14 L-52 -24 M-52 -24 L-78 30 M-52 -24 L-54 44 M-52 -24 L-36 38" stroke="#065f46" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M-50 -16 L-74 -4" stroke="#86efac" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>
          <!-- Golden wing claw thumb -->
          <path d="M-52 -24 L-58 -34 L-45 -27 Z" fill="#fbbf24" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>
          <!-- Right emerald dragon wing -->
          <path d="M22 14 L52 -24 L84 -10 Q72 10 78 30 Q62 24 54 44 Q40 34 26 52 Z"
            fill="url(#${p}-ob-dwing)" stroke="#064e3b" stroke-width="3.6" stroke-linejoin="round"/>
          <path d="M22 14 L52 -24 M52 -24 L78 30 M52 -24 L54 44 M52 -24 L36 38" stroke="#065f46" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M50 -16 L74 -4" stroke="#86efac" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>
          <path d="M52 -24 L58 -34 L45 -27 Z" fill="#fbbf24" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>
        </g>
      `;

    case 'hoodieCollar':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-ob-hood" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#c4b5fd"/>
              <stop offset="100%" stop-color="#8b5cf6"/>
            </linearGradient>
          </defs>
          <!-- Slouchy plush folded hood resting softly behind neck -->
          <path d="M-52 0 Q-58 -22 -24 -20 L24 -20 Q58 -22 52 0 Q46 22 24 22 L-24 22 Q-46 22 -52 0 Z"
            fill="url(#${p}-ob-hood)" stroke="#4c1d95" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M-40 -10 Q0 -4 40 -10" stroke="#ddd6fe" stroke-width="3.2" stroke-linecap="round" fill="none" opacity="0.7"/>
        </g>
      `;

    case 'angelWings':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-ob-angel" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="70%" stop-color="#f0f9ff"/>
              <stop offset="100%" stop-color="#bae6fd"/>
            </linearGradient>
          </defs>
          <!-- Left fluffy angel wing -->
          <path d="M-22 14 C-46 -32 -88 -26 -84 2 C-82 14 -72 16 -78 24 C-72 34 -60 32 -66 42 C-58 52 -46 46 -50 56 C-40 66 -26 56 -20 44 Z"
            fill="url(#${p}-ob-angel)" stroke="#64748b" stroke-width="3" stroke-linejoin="round"/>
          <path d="M-32 10 Q-54 0 -72 8 M-30 22 Q-52 16 -66 28 M-28 34 Q-44 32 -54 44" stroke="#93c5fd" stroke-width="2.4" stroke-linecap="round" fill="none"/>
          <!-- Right fluffy angel wing -->
          <path d="M22 14 C46 -32 88 -26 84 2 C82 14 72 16 78 24 C72 34 60 32 66 42 C58 52 46 46 50 56 C40 66 26 56 20 44 Z"
            fill="url(#${p}-ob-angel)" stroke="#64748b" stroke-width="3" stroke-linejoin="round"/>
          <path d="M32 10 Q54 0 72 8 M30 22 Q52 16 66 28 M28 34 Q44 32 54 44" stroke="#93c5fd" stroke-width="2.4" stroke-linecap="round" fill="none"/>
          <!-- Tiny golden celestial sparkles -->
          ${sparkle4(-76, -18, 6, '#fde047')}
          ${sparkle4(78, -16, 6, '#fde047')}
          ${sparkle4(-62, 62, 4.5, '#fef08a', 0.9)}
          ${sparkle4(64, 60, 4.5, '#fef08a', 0.9)}
        </g>
      `;

    case 'pirateSash':
      return `
        <g>
          <!-- Fluttering crimson pirate sash ribbon tails peeking on lower-left -->
          <path d="M-36 30 Q-60 28 -74 44 L-62 48 L-68 62 Q-48 56 -34 46 Z"
            fill="#dc2626" stroke="#7f1d1d" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M-72 44 L-76 47 M-67 52 L-72 56 M-64 59 L-68 64" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
        </g>
      `;

    case 'wizardCloak':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-ob-wiz" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#6d28d9"/>
              <stop offset="60%" stop-color="#4c1d95"/>
              <stop offset="100%" stop-color="#1e1b4b"/>
            </linearGradient>
          </defs>
          <!-- Starlight midnight wizard cloak -->
          <path d="M-48 -6 Q-76 28 -84 78 Q-58 68 -36 80 Q-16 68 0 82 Q16 68 36 80 Q58 68 84 78 Q76 28 48 -6 Z"
            fill="url(#${p}-ob-wiz)" stroke="#2e1065" stroke-width="3.4" stroke-linejoin="round"/>
          <!-- Glowing golden scalloped edge trim -->
          <path d="M-82 74 Q-58 64 -36 76 Q-16 64 0 78 Q16 64 36 76 Q58 64 82 74"
            stroke="#fbbf24" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <!-- Crescent moon & stars -->
          <path d="M-60 28 A8 8 0 1 0 -51 39 A6 6 0 1 1 -60 28 Z" fill="#fef08a"/>
          ${sparkle4(58, 30, 7, '#fde047')}
          ${sparkle4(-54, 58, 5, '#38bdf8')}
          ${sparkle4(64, 56, 5.5, '#f0abfc')}
          <circle cx="-68" cy="14" r="2" fill="#fde047"/>
          <circle cx="68" cy="12" r="2" fill="#bae6fd"/>
          <circle cx="-48" cy="46" r="1.8" fill="#ffffff"/>
          <circle cx="48" cy="48" r="1.8" fill="#ffffff"/>
        </g>
      `;

    case 'fireGear':
      return `
        <g>
          <!-- Rescue bright-red oxygen cylinder peeking neatly behind right shoulder -->
          <rect x="34" y="-12" width="22" height="54" rx="10" fill="#ef4444" stroke="#7f1d1d" stroke-width="3"/>
          <rect x="36" y="10" width="18" height="7" fill="#fde047"/>
          <rect x="40" y="-19" width="10" height="8" rx="2.5" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
          <!-- Left rescue yellow tank rim peeking slightly -->
          <rect x="-54" y="-8" width="18" height="44" rx="9" fill="#facc15" stroke="#92400e" stroke-width="2.8"/>
          <rect x="-52" y="10" width="14" height="6" fill="#f8fafc"/>
        </g>
      `;

    case 'rainbowCape':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-ob-rcape" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#ef4444"/>
              <stop offset="20%" stop-color="#f97316"/>
              <stop offset="40%" stop-color="#facc15"/>
              <stop offset="60%" stop-color="#22c55e"/>
              <stop offset="80%" stop-color="#38bdf8"/>
              <stop offset="100%" stop-color="#a855f7"/>
            </linearGradient>
          </defs>
          <!-- Wide sweeping rainbow power cape -->
          <path d="M-44 -4 Q-74 30 -84 74 Q-42 66 0 78 Q42 66 84 74 Q74 30 44 -4 Z"
            fill="url(#${p}-ob-rcape)" stroke="#334155" stroke-width="3.2" stroke-linejoin="round"/>
          <!-- Crisp white cloud puffs along the hem -->
          <circle cx="-72" cy="70" r="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
          <circle cx="-54" cy="72" r="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
          <circle cx="54" cy="72" r="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
          <circle cx="72" cy="70" r="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
          <!-- White sheen & star bursts -->
          ${sparkle4(-56, 32, 6.5, '#ffffff')}
          ${sparkle4(58, 28, 6, '#ffffff')}
          ${sparkle4(-64, 52, 4.5, '#fef08a')}
          ${sparkle4(64, 52, 4.5, '#fef08a')}
        </g>
      `;

    case 'knightShield':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-ob-steel" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f8fafc"/>
              <stop offset="55%" stop-color="#cbd5e1"/>
              <stop offset="100%" stop-color="#64748b"/>
            </linearGradient>
          </defs>
          <!-- Heroic broadsword hilt peeking diagonally behind right shoulder -->
          <g transform="translate(52, -10) rotate(32)">
            <rect x="-4" y="0" width="8" height="24" rx="2" fill="url(#${p}-ob-steel)" stroke="#334155" stroke-width="2"/>
            <rect x="-15" y="-5" width="30" height="7" rx="3" fill="#fbbf24" stroke="#92400e" stroke-width="2.2"/>
            <rect x="-4.5" y="-21" width="9" height="16" rx="2.5" fill="#7c2d12" stroke="#451a03" stroke-width="2"/>
            <circle cx="0" cy="-24" r="5.5" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2"/>
          </g>
          <!-- Gleaming heater shield strapped visibly at left side -->
          <g transform="translate(-54, 34) rotate(-14)">
            <path d="M-24 -28 L24 -28 L24 0 Q24 24 0 34 Q-24 24 -24 0 Z"
              fill="url(#${p}-ob-steel)" stroke="#334155" stroke-width="3.2" stroke-linejoin="round"/>
            <!-- Royal blue & crimson heraldic inner shield -->
            <path d="M-18 -22 L18 -22 L18 -2 Q18 17 0 26 Q-18 17 -18 -2 Z"
              fill="#2563eb" stroke="#1e3a8a" stroke-width="1.8"/>
            <path d="M0 -22 L18 -22 L18 -2 L0 -2 Z M-18 -2 L0 -2 L0 26 Q-18 17 -18 -2 Z"
              fill="#dc2626"/>
            <!-- Golden shield cross & center gem -->
            <rect x="-3" y="-22" width="6" height="48" fill="#fbbf24"/>
            <rect x="-18" y="-5" width="36" height="6" fill="#fbbf24"/>
            <circle cx="0" cy="-2" r="5" fill="#fef08a" stroke="#b45309" stroke-width="1.8"/>
          </g>
        </g>
      `;

    case 'astroPack':
      return `
        <g>
          <!-- Extendable mini comm antenna peeking above left shoulder -->
          <line x1="-50" y1="-10" x2="-54" y2="-30" stroke="#475569" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="-54" cy="-31" r="4.5" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.8"/>
          <path d="M-46 -28 Q-40 -34 -34 -28" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" fill="none"/>
          <!-- Side cryo blue oxygen tanks -->
          <rect x="-62" y="2" width="16" height="46" rx="8" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.6"/>
          <rect x="46" y="2" width="16" height="46" rx="8" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.6"/>
          <path d="M-59 18 L-49 18 M49 18 L59 18" stroke="#e0f2fe" stroke-width="3" stroke-linecap="round"/>
          <!-- Chunky white PLSS life-support pack -->
          <rect x="-50" y="-12" width="100" height="72" rx="14" fill="#f1f5f9" stroke="#475569" stroke-width="3.2"/>
          <!-- Gold thermal foil panel & top vents -->
          <rect x="-42" y="-4" width="84" height="12" rx="4" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
          <line x1="-30" y1="0" x2="-14" y2="0" stroke="#92400e" stroke-width="2" stroke-linecap="round"/>
          <line x1="14" y1="0" x2="30" y2="0" stroke="#92400e" stroke-width="2" stroke-linecap="round"/>
          <!-- Bottom warning stripes -->
          <rect x="-42" y="46" width="84" height="7" rx="3" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>
          <circle cx="-32" cy="49.5" r="2.2" fill="#22c55e"/>
          <circle cx="32" cy="49.5" r="2.2" fill="#ef4444"/>
        </g>
      `;

    case 'tuxedo':
      return `
        <g>
          <!-- Sweeping crisp black tuxedo coattails peeking below torso -->
          <path d="M-38 22 Q-52 50 -56 78 Q-36 74 -26 60 L-18 30 Z"
            fill="#1e293b" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
          <path d="M38 22 Q52 50 56 78 Q36 74 26 60 L18 30 Z"
            fill="#1e293b" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
          <path d="M-40 38 Q-46 54 -48 70" stroke="#475569" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.65"/>
          <path d="M40 38 Q46 54 48 70" stroke="#475569" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.65"/>
        </g>
      `;

    case 'beeWings':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-ob-bee" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.95"/>
              <stop offset="65%" stop-color="#fef9c3" stop-opacity="0.88"/>
              <stop offset="100%" stop-color="#bae6fd" stop-opacity="0.92"/>
            </linearGradient>
          </defs>
          <!-- Cute buzzing motion curves -->
          <path d="M-82 -4 Q-88 8 -80 20" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3 4" fill="none"/>
          <path d="M82 -4 Q88 8 80 20" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3 4" fill="none"/>
          <!-- Left upper & lower gossamer bee wings -->
          <ellipse cx="-52" cy="8" rx="30" ry="18" transform="rotate(-24 -52 8)" fill="url(#${p}-ob-bee)" stroke="#334155" stroke-width="2.8"/>
          <ellipse cx="-44" cy="34" rx="21" ry="12" transform="rotate(14 -44 34)" fill="url(#${p}-ob-bee)" stroke="#334155" stroke-width="2.6"/>
          <path d="M-30 14 Q-52 6 -70 -2 M-34 28 Q-46 32 -58 38" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round" fill="none"/>
          <ellipse cx="-58" cy="2" rx="10" ry="4" transform="rotate(-24 -58 2)" fill="#ffffff" opacity="0.72"/>
          <!-- Right upper & lower gossamer bee wings -->
          <ellipse cx="52" cy="8" rx="30" ry="18" transform="rotate(24 52 8)" fill="url(#${p}-ob-bee)" stroke="#334155" stroke-width="2.8"/>
          <ellipse cx="44" cy="34" rx="21" ry="12" transform="rotate(-14 44 34)" fill="url(#${p}-ob-bee)" stroke="#334155" stroke-width="2.6"/>
          <path d="M30 14 Q52 6 70 -2 M34 28 Q46 32 58 38" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round" fill="none"/>
          <ellipse cx="58" cy="2" rx="10" ry="4" transform="rotate(24 58 2)" fill="#ffffff" opacity="0.72"/>
          <!-- Sweet floating honey-pollen sparkles -->
          <circle cx="-74" cy="30" r="3" fill="#fde047" stroke="#b45309" stroke-width="1.2"/>
          <circle cx="76" cy="28" r="3" fill="#fde047" stroke="#b45309" stroke-width="1.2"/>
        </g>
      `;

    case 'galaxyCape':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-ob-gal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#0f172a"/>
              <stop offset="40%" stop-color="#4c1d95"/>
              <stop offset="72%" stop-color="#be185d"/>
              <stop offset="100%" stop-color="#0ea5e9"/>
            </linearGradient>
          </defs>
          <!-- Cosmic flowing galaxy nebula cape -->
          <path d="M-46 -4 Q-78 30 -86 80 Q-44 64 0 80 Q44 64 86 80 Q78 30 46 -4 Z"
            fill="url(#${p}-ob-gal)" stroke="#1e1b4b" stroke-width="3.4" stroke-linejoin="round"/>
          <!-- Iridescent nebula swoosh ribbons -->
          <path d="M-44 12 Q-66 42 -74 72" stroke="#38bdf8" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.45"/>
          <path d="M46 14 Q68 42 74 70" stroke="#f472b6" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.5"/>
          <!-- Shooting star trail on left -->
          <path d="M-66 22 Q-52 30 -44 40" stroke="#fef08a" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0.8"/>
          ${sparkle4(-68, 20, 6.5, '#fef08a')}
          <!-- Cute tiny ringed Saturn planet on right -->
          <g transform="translate(60, 42) rotate(-20)">
            <circle cx="0" cy="0" r="8" fill="#fbbf24" stroke="#92400e" stroke-width="1.6"/>
            <ellipse cx="0" cy="0" rx="14" ry="3.8" fill="none" stroke="#38bdf8" stroke-width="2.4"/>
          </g>
          <!-- Starfield speckles -->
          ${sparkle4(-58, 56, 5, '#e0f2fe')}
          ${sparkle4(52, 18, 5, '#f0abfc')}
          <circle cx="-72" cy="40" r="1.8" fill="#ffffff"/>
          <circle cx="-48" cy="64" r="1.8" fill="#fde047"/>
          <circle cx="72" cy="62" r="2" fill="#ffffff"/>
          <circle cx="64" cy="24" r="1.5" fill="#bae6fd"/>
        </g>
      `;

    default:
      return '';
  }
}

// ==================== FRONT OUTFITS / NECKWEAR (anchors.neck) ====================

export function renderOutfitFrontSVG(id, uid = 'o') {
  const p = uid || 'o';
  switch (id) {
    // --- Preserved original ---
    case 'bowtie':
      return `
        <g>
          <polygon points="0,0 -22,-11 -22,11" fill="#f43f5e" stroke="#9f1239" stroke-width="2.8" stroke-linejoin="round"/>
          <polygon points="0,0 22,-11 22,11" fill="#f43f5e" stroke="#9f1239" stroke-width="2.8" stroke-linejoin="round"/>
          <circle cx="-13" cy="-3" r="2.2" fill="#fef08a"/>
          <circle cx="-14" cy="4" r="2" fill="#fef08a"/>
          <circle cx="13" cy="-3" r="2.2" fill="#fef08a"/>
          <circle cx="14" cy="4" r="2" fill="#fef08a"/>
          <rect x="-6.5" y="-6.5" width="13" height="13" rx="4.5" fill="#fbbf24" stroke="#b45309" stroke-width="2.4"/>
        </g>
      `;

    // --- Preserved original ---
    case 'scarf':
      return `
        <g>
          <!-- Fluttering rainbow scarf tail -->
          <path d="M10 4 L22 36 L6 40 L-2 8 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M5 17 L16 15 M8 27 L19 25" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
          <path d="M10 38 L10 44 M15 37 L16 43 M20 35 L21 41" stroke="#f43f5e" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Main wrapped scarf -->
          <path d="M-34 -4 Q0 12 34 -4 L32 10 Q0 24 -32 10 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M-24 2 Q0 12 24 2" stroke="#fde047" stroke-width="4" stroke-linecap="round" fill="none"/>
          <path d="M-18 8 Q0 15 18 8" stroke="#34d399" stroke-width="3.5" stroke-linecap="round" fill="none"/>
        </g>
      `;

    // --- Preserved original ---
    case 'bandana':
      return `
        <g>
          <path d="M-34 -4 Q0 10 34 -4 L0 26 Z" fill="#f97316" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/>
          <path d="M-20 4 L0 16 L20 4" stroke="#fde047" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-dasharray="4 3.5"/>
          <circle cx="0" cy="10" r="3" fill="#ffffff" opacity="0.85"/>
        </g>
      `;

    // --- Preserved original ---
    case 'medal':
      return `
        <g>
          <!-- Royal ribbon -->
          <path d="M-24 -6 L-4 18 L4 18 L24 -6" fill="none" stroke="#2563eb" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M-24 -6 L-4 18 L4 18 L24 -6" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Gleaming scalloped gold medal -->
          <circle cx="0" cy="24" r="12" fill="url(#${p}-gold)" stroke="#b45309" stroke-width="2.6"/>
          <path d="M0 16 L2.3 21 L7.6 21.6 L3.6 25.2 L4.7 30.5 L0 27.8 L-4.7 30.5 L-3.6 25.2 L-7.6 21.6 L-2.3 21 Z" fill="#fffbeb" stroke="#b45309" stroke-width="1.2" stroke-linejoin="round"/>
        </g>
      `;

    // --- Preserved original ---
    case 'cape':
      return `
        <g>
          <path d="M-24 -4 Q0 6 24 -4" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" fill="none"/>
          <circle cx="-23" cy="-3" r="5.5" fill="url(#${p}-gold)" stroke="#b45309" stroke-width="2"/>
          <circle cx="23" cy="-3" r="5.5" fill="url(#${p}-gold)" stroke="#b45309" stroke-width="2"/>
        </g>
      `;

    case 'backpack':
      return `
        <g>
          <!-- Chunky brown explorer shoulder straps & chest buckle clip -->
          <path d="M-28 -5 Q-22 16 -24 38" fill="none" stroke="#78350f" stroke-width="8" stroke-linecap="round"/>
          <path d="M-28 -5 Q-22 16 -24 38" fill="none" stroke="#d97706" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M28 -5 Q22 16 24 38" fill="none" stroke="#78350f" stroke-width="8" stroke-linecap="round"/>
          <path d="M28 -5 Q22 16 24 38" fill="none" stroke="#d97706" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M-23 16 L23 16" stroke="#78350f" stroke-width="4.5" stroke-linecap="round"/>
          <rect x="-7" y="11" width="14" height="10" rx="3" fill="#fbbf24" stroke="#78350f" stroke-width="2"/>
          <circle cx="-25" cy="7" r="2.8" fill="#fef08a" stroke="#78350f" stroke-width="1.4"/>
          <circle cx="25" cy="7" r="2.8" fill="#fef08a" stroke="#78350f" stroke-width="1.4"/>
        </g>
      `;

    case 'flowerLei':
      return `
        <g>
          <!-- Green tropical leaf peeks -->
          <ellipse cx="-24" cy="10" rx="7" ry="3.5" transform="rotate(40 -24 10)" fill="#22c55e" stroke="#14532d" stroke-width="1.6"/>
          <ellipse cx="24" cy="10" rx="7" ry="3.5" transform="rotate(-40 24 10)" fill="#22c55e" stroke="#14532d" stroke-width="1.6"/>
          <ellipse cx="0" cy="21" rx="7" ry="3.5" fill="#22c55e" stroke="#14532d" stroke-width="1.6"/>
          <!-- Lush arc of 5-petal tropical blossoms -->
          ${flowerBloom(-30, 0, 7.2, '#fb7185', '#9f1239', '#fde047')}
          ${flowerBloom(-16, 11, 7.8, '#fde047', '#b45309', '#fb7185')}
          ${flowerBloom(0, 15, 8.6, '#f472b6', '#9d174d', '#fef08a')}
          ${flowerBloom(16, 11, 7.8, '#38bdf8', '#0369a1', '#fde047')}
          ${flowerBloom(30, 0, 7.2, '#fb923c', '#9a3412', '#fef08a')}
        </g>
      `;

    case 'heroVest':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-of-hero" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#3b82f6"/>
              <stop offset="100%" stop-color="#1d4ed8"/>
            </linearGradient>
          </defs>
          <!-- Sleek hero chest collar armor -->
          <path d="M-34 -6 L-12 22 L0 26 L12 22 L34 -6 Q18 2 0 -2 Q-18 2 -34 -6 Z"
            fill="url(#${p}-of-hero)" stroke="#1e3a8a" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Gold shoulder trim -->
          <path d="M-33 -4 L-12 20 M33 -4 L12 20" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
          <!-- Central diamond crest & red star -->
          <polygon points="0,1 11,11 0,21 -11,11" fill="#fbbf24" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>
          <path d="M0 5 L1.8 9 L6 9.5 L2.8 12.2 L3.6 16.2 L0 14 L-3.6 16.2 L-2.8 12.2 L-6 9.5 L-1.8 9 Z"
            fill="#ef4444" stroke="#7f1d1d" stroke-width="1"/>
        </g>
      `;

    // --- Preserved original ---
    case 'royalRobe':
      return `
        <g>
          <path d="M-34 -6 Q-18 14 0 12 Q18 14 34 -6 Q38 8 24 14 Q0 22 -24 14 Q-38 8 -34 -6 Z"
            fill="#f8fafc" stroke="#94a3b8" stroke-width="2.4" stroke-linejoin="round"/>
          <circle cx="-18" cy="8" r="1.8" fill="#0f172a"/>
          <circle cx="18" cy="8" r="1.8" fill="#0f172a"/>
          <circle cx="0" cy="12" r="5.5" fill="#e11d48" stroke="#fbbf24" stroke-width="2.6"/>
        </g>
      `;

    case 'guitar':
      return `
        <g>
          <!-- Checkered rock-star diagonal guitar strap -->
          <path d="M-28 -5 L26 30" stroke="#0f172a" stroke-width="10" stroke-linecap="round"/>
          <path d="M-25 -3 L23 28" stroke="#ffffff" stroke-width="5.5" stroke-dasharray="6 6"/>
          <!-- Silver strap button & yellow guitar pick charm -->
          <circle cx="-24" cy="-2" r="4" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
          <path d="M-2 10 Q4 8 6 14 Q5 20 0 22 Q-5 20 -6 14 Q-4 8 -2 10 Z"
            fill="#fde047" stroke="#b45309" stroke-width="1.8"/>
        </g>
      `;

    case 'sheriffBadge':
      return `
        <g>
          <!-- Sky-blue cowboy neckerchief tucked under collar -->
          <path d="M-24 -5 Q0 10 24 -5 L0 14 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.4" stroke-linejoin="round"/>
          <circle cx="0" cy="4" r="3" fill="#fde047" stroke="#92400e" stroke-width="1.4"/>
          <!-- Suede brown Western vest lapels -->
          <path d="M-34 -6 L-12 2 L-16 28 L-32 22 Z" fill="#d97706" stroke="#78350f" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M34 -6 L12 2 L16 28 L32 22 Z" fill="#d97706" stroke="#78350f" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Cute little bottom vest fringe notches -->
          <path d="M-30 22 L-28 28 M-24 24 L-22 30 M24 24 L22 30 M30 22 L28 28" stroke="#78350f" stroke-width="2.2" stroke-linecap="round"/>
          <!-- Big gleaming 6-point golden Sheriff star badge! -->
          <g transform="translate(20, 12)">
            <polygon points="0,-9 2.6,-3.2 8.5,-4.5 4.8,0 8.5,4.5 2.6,3.2 0,9 -2.6,3.2 -8.5,4.5 -4.8,0 -8.5,-4.5 -2.6,-3.2"
              fill="#fde047" stroke="#92400e" stroke-width="1.8" stroke-linejoin="round"/>
            <circle cx="0" cy="-9" r="1.6" fill="#fef08a"/>
            <circle cx="0" cy="9" r="1.6" fill="#fef08a"/>
            <circle cx="8.5" cy="-4.5" r="1.6" fill="#fef08a"/>
            <circle cx="-8.5" cy="-4.5" r="1.6" fill="#fef08a"/>
            <circle cx="8.5" cy="4.5" r="1.6" fill="#fef08a"/>
            <circle cx="-8.5" cy="4.5" r="1.6" fill="#fef08a"/>
          </g>
        </g>
      `;

    case 'skateboard':
      return `
        <g>
          <!-- Sporty cyan-and-yellow skate sling strap -->
          <path d="M26 -6 L-24 28" stroke="#0c4a6e" stroke-width="9" stroke-linecap="round"/>
          <path d="M26 -6 L-24 28" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Little lightning-bolt skate clasp -->
          <rect x="-8" y="6" width="16" height="12" rx="4" fill="#fde047" stroke="#b45309" stroke-width="2"/>
          <polygon points="1,7 -4,12 0,12 -1,17 4,12 0,12" fill="#ef4444"/>
        </g>
      `;

    case 'hoodieCollar':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-of-hood" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#a78bfa"/>
              <stop offset="100%" stop-color="#7c3aed"/>
            </linearGradient>
          </defs>
          <!-- Cozy ribbed hoodie collar ring -->
          <path d="M-34 -6 Q0 12 34 -6 L30 12 Q0 26 -30 12 Z"
            fill="url(#${p}-of-hood)" stroke="#4c1d95" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M-20 4 L-20 14 M-10 8 L-10 18 M10 8 L10 18 M20 4 L20 14" stroke="#6d28d9" stroke-width="1.8" stroke-linecap="round"/>
          <!-- Cute braided mint-yellow drawstrings with rounded beads -->
          <path d="M-9 10 Q-11 22 -8 30" stroke="#fde047" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <path d="M9 10 Q11 20 8 27" stroke="#fde047" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <circle cx="-8" cy="31" r="3.4" fill="#34d399" stroke="#065f46" stroke-width="1.6"/>
          <circle cx="8" cy="28" r="3.4" fill="#34d399" stroke="#065f46" stroke-width="1.6"/>
        </g>
      `;

    case 'pirateSash':
      return `
        <g>
          <!-- Diagonal striped pirate treasure bandolier sash -->
          <path d="M-28 -5 L26 26" stroke="#7f1d1d" stroke-width="12" stroke-linecap="round"/>
          <path d="M-28 -5 L26 26" stroke="#dc2626" stroke-width="8" stroke-linecap="round"/>
          <path d="M-22 -1 L-16 2 M-8 7 L-2 10 M6 15 L12 18" stroke="#fef08a" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Chunky brass pirate buckle -->
          <rect x="-10" y="3" width="16" height="14" rx="3" fill="#fbbf24" stroke="#78350f" stroke-width="2.2"/>
          <circle cx="-2" cy="10" r="2.8" fill="#dc2626"/>
          <!-- Dangling shiny gold doubloon coins -->
          <circle cx="10" cy="22" r="5" fill="#fde047" stroke="#b45309" stroke-width="1.8"/>
          <circle cx="19" cy="26" r="4.5" fill="#fbbf24" stroke="#b45309" stroke-width="1.8"/>
        </g>
      `;

    case 'wizardCloak':
      return `
        <g>
          <!-- Pointed violet wizard collar with gold border -->
          <path d="M-36 -6 L-22 14 L0 8 L22 14 L36 -6 Q0 2 -36 -6 Z"
            fill="#5b21b6" stroke="#2e1065" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M-30 2 L-21 12 L0 7 L21 12 L30 2" stroke="#fbbf24" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <!-- Glowing crescent-moon brooch clasp -->
          <circle cx="0" cy="8" r="7.5" fill="#fbbf24" stroke="#78350f" stroke-width="2"/>
          <path d="M-2 4 A4.5 4.5 0 1 0 3 11 A3.4 3.4 0 1 1 -2 4 Z" fill="#1e1b4b"/>
          <circle cx="3" cy="6" r="1.4" fill="#38bdf8"/>
        </g>
      `;

    case 'fireGear':
      return `
        <g>
          <!-- Bold neon-yellow & reflective silver firefighter suspenders -->
          <path d="M-24 -6 L-18 30" stroke="#1e293b" stroke-width="9" stroke-linecap="round"/>
          <path d="M-24 -6 L-18 30" stroke="#facc15" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M-22 2 L-19 20" stroke="#f8fafc" stroke-width="2" stroke-linecap="round"/>
          <path d="M24 -6 L18 30" stroke="#1e293b" stroke-width="9" stroke-linecap="round"/>
          <path d="M24 -6 L18 30" stroke="#facc15" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M22 2 L19 20" stroke="#f8fafc" stroke-width="2" stroke-linecap="round"/>
          <!-- Horizontal rescue strap + quick-release buckle -->
          <path d="M-22 14 L22 14" stroke="#dc2626" stroke-width="6.5" stroke-linecap="round"/>
          <rect x="-8" y="8.5" width="16" height="11" rx="3" fill="#334155" stroke="#0f172a" stroke-width="2"/>
          <rect x="-3" y="11" width="6" height="6" rx="1.5" fill="#fde047"/>
        </g>
      `;

    case 'pearlNecklace':
      return `
        <g>
          <!-- Connecting golden thread -->
          <path d="M-32 -2 Q0 24 32 -2" fill="none" stroke="#92400e" stroke-width="2"/>
          <!-- Glossy rainbow candy beads -->
          ${[
            [-28, 2, '#ef4444', '#991b1b'],
            [-20, 9, '#f97316', '#9a3412'],
            [-11, 13, '#fde047', '#b45309'],
            [0, 15, '#22c55e', '#14532d'],
            [11, 13, '#38bdf8', '#0369a1'],
            [20, 9, '#a855f7', '#581c87'],
            [28, 2, '#ec4899', '#9d174d'],
          ]
            .map(
              ([cx, cy, fill, stroke]) =>
                `<circle cx="${cx}" cy="${cy}" r="5.5" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/><circle cx="${cx - 1.6}" cy="${cy - 1.6}" r="1.6" fill="#ffffff" opacity="0.9"/>`,
            )
            .join('')}
          <!-- Cute golden heart charm dangling from center bead -->
          <path d="M0 30 C0 30 -7 25 -7 21 C-7 18.5 -4.5 17.5 -2.2 19 C-0.8 19.9 0 21 0 21 C0 21 0.8 19.9 2.2 19 C4.5 17.5 7 18.5 7 21 C7 25 0 30 0 30 Z"
            fill="#fbbf24" stroke="#92400e" stroke-width="1.8" stroke-linejoin="round"/>
        </g>
      `;

    case 'rainbowCape':
      return `
        <g>
          <!-- Fluffy white cloud shoulder puffs linked by golden star clasp -->
          <path d="M-24 -2 Q0 8 24 -2" stroke="#facc15" stroke-width="4" fill="none" stroke-linecap="round"/>
          <circle cx="-26" cy="-2" r="7.5" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
          <circle cx="-18" cy="-4" r="6" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
          <circle cx="26" cy="-2" r="7.5" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
          <circle cx="18" cy="-4" r="6" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
          <!-- Central gleaming rainbow star medallion -->
          <circle cx="0" cy="4" r="7.5" fill="#fde047" stroke="#b45309" stroke-width="2"/>
          <path d="M0 -1 L1.6 2.5 L5.4 3 L2.6 5.4 L3.4 9 L0 7.2 L-3.4 9 L-2.6 5.4 L-5.4 3 L-1.6 2.5 Z" fill="#ec4899"/>
        </g>
      `;

    case 'knightShield':
      return `
        <g>
          <!-- Leather diagonal sword-baldric strap -->
          <path d="M26 -6 L-24 24" stroke="#451a03" stroke-width="8.5" stroke-linecap="round"/>
          <path d="M26 -6 L-24 24" stroke="#92400e" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Golden shoulder epaulettes & shield buckle -->
          <ellipse cx="-26" cy="-3" rx="8.5" ry="5" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>
          <ellipse cx="26" cy="-3" rx="8.5" ry="5" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>
          <rect x="-7" y="4" width="14" height="12" rx="3" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
          <circle cx="0" cy="10" r="2.6" fill="#2563eb"/>
        </g>
      `;

    case 'astroPack':
      return `
        <g>
          <!-- White padded astronaut harness straps -->
          <path d="M-24 -6 L-18 22 M24 -6 L18 22" stroke="#475569" stroke-width="8.5" stroke-linecap="round"/>
          <path d="M-24 -6 L-18 22 M24 -6 L18 22" stroke="#f8fafc" stroke-width="5" stroke-linecap="round"/>
          <!-- Central mission-control chest box -->
          <rect x="-20" y="6" width="40" height="22" rx="6" fill="#e2e8f0" stroke="#475569" stroke-width="2.6"/>
          <rect x="-14" y="10" width="16" height="8" rx="2" fill="#0f172a"/>
          <path d="M-12 14 L-9 14 L-7 11 L-5 16 L-3 14 L0 14" stroke="#22c55e" stroke-width="1.4" fill="none" stroke-linecap="round"/>
          <!-- Cheerful colorful push-buttons -->
          <circle cx="8" cy="14" r="3" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.2"/>
          <circle cx="14" cy="14" r="3" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.2"/>
          <rect x="-13" y="21" width="10" height="4" rx="1.5" fill="#fbbf24"/>
          <rect x="2" y="21" width="10" height="4" rx="1.5" fill="#f97316"/>
        </g>
      `;

    case 'tuxedo':
      return `
        <g>
          <!-- Crisp white tuxedo shirt bib & classic V-cut lapels -->
          <path d="M-18 -6 L0 26 L18 -6 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
          <path d="M-32 -6 L-18 -6 L0 26 L-24 22 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M32 -6 L18 -6 L0 26 L24 22 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Cute shiny red rose boutonniere -->
          <circle cx="18" cy="7" r="4.2" fill="#f43f5e" stroke="#9f1239" stroke-width="1.5"/>
          <path d="M18 11 L21 15" stroke="#22c55e" stroke-width="2" stroke-linecap="round"/>
          <!-- Tiny dapper satin bowtie -->
          <polygon points="0,-1 -12,-7 -12,5" fill="#0f172a" stroke="#334155" stroke-width="1.6" stroke-linejoin="round"/>
          <polygon points="0,-1 12,-7 12,5" fill="#0f172a" stroke="#334155" stroke-width="1.6" stroke-linejoin="round"/>
          <rect x="-3.5" y="-4" width="7" height="6.5" rx="2" fill="#334155"/>
          <!-- Two golden waistcoat buttons -->
          <circle cx="0" cy="11" r="2.2" fill="#fbbf24" stroke="#92400e" stroke-width="1"/>
          <circle cx="0" cy="18" r="2.2" fill="#fbbf24" stroke="#92400e" stroke-width="1"/>
        </g>
      `;

    case 'galaxyCape':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-of-gal" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#38bdf8"/>
              <stop offset="50%" stop-color="#a855f7"/>
              <stop offset="100%" stop-color="#ec4899"/>
            </linearGradient>
          </defs>
          <!-- Sleek shimmering cosmic collar arc -->
          <path d="M-32 -5 Q0 12 32 -5 L28 6 Q0 20 -28 6 Z"
            fill="#1e1b4b" stroke="url(#${p}-of-gal)" stroke-width="3" stroke-linejoin="round"/>
          <!-- Gleaming ringed-planet clasp -->
          <g transform="translate(0, 8)">
            <circle cx="0" cy="0" r="7" fill="#fbbf24" stroke="#92400e" stroke-width="1.8"/>
            <ellipse cx="0" cy="0" rx="13" ry="3.4" transform="rotate(-18)" fill="none" stroke="#38bdf8" stroke-width="2.4"/>
          </g>
          <circle cx="-18" cy="3" r="1.6" fill="#fde047"/>
          <circle cx="18" cy="3" r="1.6" fill="#e0f2fe"/>
        </g>
      `;

    default:
      return '';
  }
}

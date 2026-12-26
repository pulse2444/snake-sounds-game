// Magic & Pets ('flair') accessory pack — 25 entries (none + 24 unlockables)
// Drawn inside root viewBox="0 0 200 220" coordinates.
// Foreground sidekicks & framing accents stay cleanly in outer margins
// (x: 8..46 or x: 154..192, y: 12..192) so they never block buddy faces, eyes, mouths, or hats.

export const FLAIR_ITEMS = [
  { id: 'none', slot: 'flair', name: 'No Magic', cost: 0, desc: 'Just me!' },
  { id: 'balloon', slot: 'flair', name: 'Floating Balloon', cost: 40, desc: 'Up, up, and away!' },
  { id: 'sparkles', slot: 'flair', name: 'Golden Sparkles', cost: 140, desc: 'Shining so bright!' },
  { id: 'tinyBee', slot: 'flair', name: 'Buzzy Bee Pal', cost: 175, desc: 'Bzzz hello, friend!' },
  { id: 'rubberDuck', slot: 'flair', name: 'Baby Duckling', cost: 190, desc: 'Quack-quack buddy!' },
  { id: 'rainbowArc', slot: 'flair', name: 'Sunny Rainbow Arc', cost: 210, desc: 'Colors in the sky!' },
  { id: 'musicNotes', slot: 'flair', name: 'Dancing Notes', cost: 230, desc: 'Sing it out loud!' },
  { id: 'heartCloud', slot: 'flair', name: 'Pink Heart Cloud', cost: 250, desc: 'Fluffy sweet love!' },
  { id: 'butterflies', slot: 'flair', name: 'Twin Butterflies', cost: 270, desc: 'Fluttering pals!' },
  { id: 'orbitPlanet', slot: 'flair', name: 'Saturn Planet', cost: 290, desc: 'Cosmic space rings!' },
  { id: 'bubbleRing', slot: 'flair', name: 'Magic Bubbles', cost: 300, desc: 'Pop, pop, shimmer!' },
  { id: 'fireflies', slot: 'flair', name: 'Firefly Glow', cost: 320, desc: 'Twinkling night lights!' },
  { id: 'snowflakes', slot: 'flair', name: 'Winter Snowflakes', cost: 340, desc: 'Frosty magic snow!' },
  { id: 'luckyClover', slot: 'flair', name: 'Lucky Clover', cost: 355, desc: 'Four leaves of luck!' },
  { id: 'miniRocket', slot: 'flair', name: 'Pocket Rocket', cost: 365, desc: '3, 2, 1, blast off!' },
  { id: 'babyChick', slot: 'flair', name: 'Baby Chick Pal', cost: 380, desc: 'Peep-peep cheerleader!' },
  { id: 'lightningAura', slot: 'flair', name: 'Zap Aura', cost: 390, desc: 'Electric superpower!' },
  { id: 'dinoEgg', slot: 'flair', name: 'Hatching Dino Egg', cost: 405, desc: 'Peekaboo hatchling!' },
  { id: 'sunbeam', slot: 'flair', name: 'Sunbeam Halo', cost: 410, desc: 'Golden superstar glow!' },
  { id: 'tinyParrot', slot: 'flair', name: 'Mini Parrot Pal', cost: 425, desc: 'Squawk, great job!' },
  { id: 'shootingStar', slot: 'flair', name: 'Shooting Star', cost: 430, desc: 'Make a big wish!' },
  { id: 'magicWand', slot: 'flair', name: 'Star Magic Wand', cost: 445, desc: 'Bibbidi-bobbidi yay!' },
  { id: 'goldenTrophy', slot: 'flair', name: 'Champion Trophy', cost: 455, desc: 'Number one winner!' },
  { id: 'moonAndStars', slot: 'flair', name: 'Moon & Stars', cost: 465, desc: 'Dreamy starry night!' },
  { id: 'discoLights', slot: 'flair', name: 'Party Disco Ball', cost: 495, desc: 'Boogie dance party!' },
];

// ==================== SMALL GEOMETRY HELPERS ====================

function f1(n) {
  return Number(n).toFixed(1);
}

function sparkleStar(cx, cy, r, fill, stroke = '', sw = 0) {
  const ir = r * 0.34;
  const s = stroke && sw > 0 ? ` stroke="${stroke}" stroke-width="${f1(sw)}" stroke-linejoin="round"` : '';
  return `<path d="M${f1(cx)} ${f1(cy - r)} L${f1(cx + ir)} ${f1(cy - ir)} L${f1(cx + r)} ${f1(cy)} L${f1(cx + ir)} ${f1(cy + ir)} L${f1(cx)} ${f1(cy + r)} L${f1(cx - ir)} ${f1(cy + ir)} L${f1(cx - r)} ${f1(cy)} L${f1(cx - ir)} ${f1(cy - ir)} Z" fill="${fill}"${s}/>`;
}

function fivePointStar(cx, cy, outerR, innerR, fill, stroke = '', sw = 0) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const angle = (-Math.PI / 2) + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? outerR : innerR;
    pts.push(`${f1(cx + Math.cos(angle) * rad)},${f1(cy + Math.sin(angle) * rad)}`);
  }
  const s = stroke && sw > 0 ? ` stroke="${stroke}" stroke-width="${f1(sw)}" stroke-linejoin="round"` : '';
  return `<polygon points="${pts.join(' ')}" fill="${fill}"${s}/>`;
}

function heartPath(cx, cy, s, fill, stroke = '', sw = 0) {
  const st = stroke && sw > 0 ? ` stroke="${stroke}" stroke-width="${f1(sw)}" stroke-linejoin="round"` : '';
  return `<path d="M${f1(cx)} ${f1(cy + s * 0.9)} C${f1(cx - s * 1.15)} ${f1(cy + s * 0.15)} ${f1(cx - s * 1.15)} ${f1(cy - s * 0.78)} ${f1(cx - s * 0.48)} ${f1(cy - s * 0.78)} C${f1(cx - s * 0.16)} ${f1(cy - s * 0.78)} ${f1(cx)} ${f1(cy - s * 0.48)} ${f1(cx)} ${f1(cy - s * 0.48)} C${f1(cx)} ${f1(cy - s * 0.48)} ${f1(cx + s * 0.16)} ${f1(cy - s * 0.78)} ${f1(cx + s * 0.48)} ${f1(cy - s * 0.78)} C${f1(cx + s * 1.15)} ${f1(cy - s * 0.78)} ${f1(cx + s * 1.15)} ${f1(cy + s * 0.15)} ${f1(cx)} ${f1(cy + s * 0.9)} Z" fill="${fill}"${st}/>`;
}

function snowflakeSVG(cx, cy, r, stroke, fill = '#e0f2fe') {
  const lines = [];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const x2 = cx + Math.cos(a) * r;
    const y2 = cy + Math.sin(a) * r;
    lines.push(`<line x1="${f1(cx)}" y1="${f1(cy)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${stroke}" stroke-width="${f1(Math.max(1.5, r * 0.2))}" stroke-linecap="round"/>`);
    // Little V branches near the tips
    const bx = cx + Math.cos(a) * (r * 0.62);
    const by = cy + Math.sin(a) * (r * 0.62);
    const br = r * 0.34;
    const xL = bx + Math.cos(a - 0.85) * br;
    const yL = by + Math.sin(a - 0.85) * br;
    const xR = bx + Math.cos(a + 0.85) * br;
    const yR = by + Math.sin(a + 0.85) * br;
    lines.push(`<path d="M${f1(xL)} ${f1(yL)} L${f1(bx)} ${f1(by)} L${f1(xR)} ${f1(yR)}" stroke="${stroke}" stroke-width="${f1(Math.max(1.2, r * 0.15))}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`);
  }
  return `<g>
    <circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r * 0.42)}" fill="${fill}" opacity="0.8"/>
    ${lines.join('')}
    <circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r * 0.22)}" fill="#ffffff" stroke="${stroke}" stroke-width="1"/>
  </g>`;
}

function bubbleSVG(cx, cy, r, uid, tint = '#38bdf8') {
  return `<g>
    <circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="url(#${uid}-bub)" stroke="${tint}" stroke-width="${f1(Math.max(1.4, r * 0.17))}"/>
    <path d="M${f1(cx - r * 0.56)} ${f1(cy - r * 0.18)} A${f1(r * 0.62)} ${f1(r * 0.62)} 0 0 1 ${f1(cx - r * 0.08)} ${f1(cy - r * 0.6)}" fill="none" stroke="#ffffff" stroke-width="${f1(Math.max(1.2, r * 0.2))}" stroke-linecap="round" opacity="0.92"/>
    <circle cx="${f1(cx + r * 0.34)}" cy="${f1(cy + r * 0.36)}" r="${f1(Math.max(1, r * 0.15))}" fill="#ffffff" opacity="0.72"/>
  </g>`;
}

// ==================== BACK LAYER (BEHIND BODY & BACK OUTFITS) ====================

export function renderFlairBackSVG(id, uid = 'fl') {
  if (!id || id === 'none') return '';

  switch (id) {
    case 'sparkles':
      return `<g>
        <defs>
          <radialGradient id="${uid}-spglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fef08a" stop-opacity="0.62"/>
            <stop offset="60%" stop-color="#fde047" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#fde047" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="112" r="88" fill="url(#${uid}-spglow)"/>
      </g>`;

    case 'rainbowArc':
      return `<g>
        <path d="M12 162 A88 88 0 0 1 188 162" fill="none" stroke="#ffffff" stroke-width="40" stroke-linecap="round" opacity="0.5"/>
        <path d="M16 162 A84 84 0 0 1 184 162" fill="none" stroke="#f43f5e" stroke-width="7.5" stroke-linecap="round"/>
        <path d="M23 162 A77 77 0 0 1 177 162" fill="none" stroke="#fb923c" stroke-width="7.5" stroke-linecap="round"/>
        <path d="M30 162 A70 70 0 0 1 170 162" fill="none" stroke="#fde047" stroke-width="7.5" stroke-linecap="round"/>
        <path d="M37 162 A63 63 0 0 1 163 162" fill="none" stroke="#34d399" stroke-width="7.5" stroke-linecap="round"/>
        <path d="M44 162 A56 56 0 0 1 156 162" fill="none" stroke="#38bdf8" stroke-width="7.5" stroke-linecap="round"/>
        <path d="M51 162 A49 49 0 0 1 149 162" fill="none" stroke="#a855f7" stroke-width="7.5" stroke-linecap="round"/>
      </g>`;

    case 'musicNotes':
      return `<g opacity="0.45">
        <path d="M44 74 Q22 106 44 138" fill="none" stroke="#a855f7" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M34 62 Q8 106 34 150" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M156 74 Q178 106 156 138" fill="none" stroke="#fb7185" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M166 62 Q192 106 166 150" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/>
      </g>`;

    case 'heartCloud':
      return `<g>
        <defs>
          <radialGradient id="${uid}-hcglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fbcfe8" stop-opacity="0.65"/>
            <stop offset="62%" stop-color="#fda4af" stop-opacity="0.2"/>
            <stop offset="100%" stop-color="#fda4af" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="112" r="88" fill="url(#${uid}-hcglow)"/>
      </g>`;

    case 'orbitPlanet':
      return `<g>
        <defs>
          <radialGradient id="${uid}-spcglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#c4b5fd" stop-opacity="0.52"/>
            <stop offset="60%" stop-color="#60a5fa" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#60a5fa" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="108" r="90" fill="url(#${uid}-spcglow)"/>
        <ellipse cx="100" cy="114" rx="88" ry="26" transform="rotate(-18 100 114)" fill="none" stroke="#6366f1" stroke-width="2.4" stroke-dasharray="6 5" opacity="0.45"/>
      </g>`;

    case 'bubbleRing':
      return `<g>
        <defs>
          <radialGradient id="${uid}-bgaura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#a5f3fc" stop-opacity="0.45"/>
            <stop offset="65%" stop-color="#e9d5ff" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#e9d5ff" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="112" r="88" fill="url(#${uid}-bgaura)"/>
      </g>`;

    case 'fireflies':
      return `<g>
        <defs>
          <radialGradient id="${uid}-ffaura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fef08a" stop-opacity="0.42"/>
            <stop offset="55%" stop-color="#818cf8" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#312e81" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="112" r="92" fill="url(#${uid}-ffaura)"/>
      </g>`;

    case 'snowflakes':
      return `<g>
        <defs>
          <radialGradient id="${uid}-snwaura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#bae6fd" stop-opacity="0.58"/>
            <stop offset="65%" stop-color="#7dd3fc" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="108" r="90" fill="url(#${uid}-snwaura)"/>
      </g>`;

    case 'luckyClover':
      return `<g>
        <defs>
          <radialGradient id="${uid}-clvglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#86efac" stop-opacity="0.48"/>
            <stop offset="65%" stop-color="#34d399" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#34d399" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="118" r="84" fill="url(#${uid}-clvglow)"/>
      </g>`;

    case 'miniRocket':
      return `<g>
        <defs>
          <radialGradient id="${uid}-rktglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#bae6fd" stop-opacity="0.45"/>
            <stop offset="60%" stop-color="#a5b4fc" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#a5b4fc" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="108" r="88" fill="url(#${uid}-rktglow)"/>
      </g>`;

    case 'lightningAura': {
      const spikes = [];
      const cx = 100;
      const cy = 110;
      const pts = 16;
      for (let i = 0; i < pts * 2; i++) {
        const a = (i * Math.PI) / pts;
        const rad = i % 2 === 0 ? 84 : 60;
        spikes.push(`${f1(cx + Math.cos(a) * rad)},${f1(cy + Math.sin(a) * rad)}`);
      }
      return `<g>
        <defs>
          <radialGradient id="${uid}-zapglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fef08a" stop-opacity="0.82"/>
            <stop offset="55%" stop-color="#38bdf8" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="110" r="94" fill="url(#${uid}-zapglow)"/>
        <polygon points="${spikes.join(' ')}" fill="#fde047" stroke="#0284c7" stroke-width="2.2" stroke-linejoin="round" opacity="0.48"/>
      </g>`;
    }

    case 'sunbeam': {
      const rays = [];
      const cx = 100;
      const cy = 104;
      const count = 12;
      for (let i = 0; i < count; i++) {
        const a1 = (i * 2 * Math.PI) / count - 0.14;
        const a2 = (i * 2 * Math.PI) / count + 0.14;
        const x1 = cx + Math.cos(a1) * 92;
        const y1 = cy + Math.sin(a1) * 92;
        const x2 = cx + Math.cos(a2) * 92;
        const y2 = cy + Math.sin(a2) * 92;
        const fill = i % 2 === 0 ? '#fde047' : '#fef08a';
        rays.push(`<path d="M${cx} ${cy} L${f1(x1)} ${f1(y1)} L${f1(x2)} ${f1(y2)} Z" fill="${fill}" opacity="${i % 2 === 0 ? '0.62' : '0.45'}"/>`);
      }
      return `<g>
        <defs>
          <radialGradient id="${uid}-sunglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.92"/>
            <stop offset="58%" stop-color="#fde047" stop-opacity="0.38"/>
            <stop offset="100%" stop-color="#fbbf24" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="104" r="94" fill="url(#${uid}-sunglow)"/>
        ${rays.join('')}
        <circle cx="100" cy="104" r="56" fill="#fef9c3" opacity="0.5"/>
      </g>`;
    }

    case 'shootingStar':
      return `<g>
        <defs>
          <linearGradient id="${uid}-sstail" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.1"/>
            <stop offset="40%" stop-color="#a855f7" stop-opacity="0.35"/>
            <stop offset="75%" stop-color="#fb7185" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="#fde047" stop-opacity="0.8"/>
          </linearGradient>
        </defs>
        <path d="M12 166 Q76 112 174 38" fill="none" stroke="url(#${uid}-sstail)" stroke-width="18" stroke-linecap="round"/>
        <path d="M14 174 Q82 122 170 48" fill="none" stroke="#fde047" stroke-width="4" stroke-linecap="round" stroke-dasharray="10 8" opacity="0.72"/>
      </g>`;

    case 'magicWand':
      return `<g>
        <defs>
          <radialGradient id="${uid}-mwglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#e9d5ff" stop-opacity="0.65"/>
            <stop offset="55%" stop-color="#fbcfe8" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#c4b5fd" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="108" r="90" fill="url(#${uid}-mwglow)"/>
      </g>`;

    case 'goldenTrophy':
      return `<g>
        <defs>
          <radialGradient id="${uid}-trglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fef08a" stop-opacity="0.56"/>
            <stop offset="62%" stop-color="#fbbf24" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#fbbf24" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="112" r="88" fill="url(#${uid}-trglow)"/>
      </g>`;

    case 'moonAndStars':
      return `<g>
        <defs>
          <radialGradient id="${uid}-mnglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#c7d2fe" stop-opacity="0.62"/>
            <stop offset="58%" stop-color="#818cf8" stop-opacity="0.24"/>
            <stop offset="100%" stop-color="#312e81" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="106" r="92" fill="url(#${uid}-mnglow)"/>
        <path d="M16 120 Q100 18 184 120" fill="none" stroke="#a5b4fc" stroke-width="2" stroke-dasharray="3 7" opacity="0.45"/>
      </g>`;

    case 'discoLights':
      return `<g>
        <defs>
          <radialGradient id="${uid}-dsglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#f5d0fe" stop-opacity="0.58"/>
            <stop offset="62%" stop-color="#bae6fd" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#bae6fd" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="106" r="92" fill="url(#${uid}-dsglow)"/>
        <polygon points="172,38 14,154 46,192" fill="#f472b6" opacity="0.22"/>
        <polygon points="172,38 56,198 106,204" fill="#38bdf8" opacity="0.22"/>
        <polygon points="172,38 118,204 166,196" fill="#fde047" opacity="0.24"/>
        <polygon points="172,38 8,78 16,126" fill="#34d399" opacity="0.2"/>
      </g>`;

    default:
      return '';
  }
}

// ==================== FRONT LAYER (OUTER FRAMING MARGINS ONLY) ====================

export function renderFlairFrontSVG(id, uid = 'fl') {
  if (!id || id === 'none') return '';

  switch (id) {
    case 'balloon':
      return `<g>
        <defs>
          <radialGradient id="${uid}-balR" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stop-color="#fda4af"/>
            <stop offset="48%" stop-color="#f43f5e"/>
            <stop offset="100%" stop-color="#be123c"/>
          </radialGradient>
          <radialGradient id="${uid}-balB" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stop-color="#bae6fd"/>
            <stop offset="48%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#0284c7"/>
          </radialGradient>
        </defs>
        <!-- Left glossy red balloon -->
        <path d="M26 67 Q18 82 28 96 Q36 108 24 128" fill="none" stroke="#9f1239" stroke-width="2" stroke-linecap="round"/>
        <polygon points="23,66 29,66 26,61" fill="#be123c" stroke="#881337" stroke-width="1.2" stroke-linejoin="round"/>
        <ellipse cx="26" cy="46" rx="14" ry="17" fill="url(#${uid}-balR)" stroke="#881337" stroke-width="2.4"/>
        <ellipse cx="20.5" cy="39" rx="3.4" ry="6" transform="rotate(24 20.5 39)" fill="#ffffff" opacity="0.72"/>
        <circle cx="24" cy="49" r="1.4" fill="#ffe4e6" opacity="0.85"/>
        <!-- Right cheerful sky-blue balloon -->
        <path d="M174 82 Q182 96 172 110 Q164 122 175 138" fill="none" stroke="#075985" stroke-width="2" stroke-linecap="round"/>
        <polygon points="171.5,81 176.5,81 174,76" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.2" stroke-linejoin="round"/>
        <ellipse cx="174" cy="63" rx="12" ry="14.5" fill="url(#${uid}-balB)" stroke="#0c4a6e" stroke-width="2.4"/>
        <ellipse cx="169" cy="57" rx="2.9" ry="5" transform="rotate(22 169 57)" fill="#ffffff" opacity="0.74"/>
        ${sparkleStar(38, 22, 5.5, '#fde047', '#b45309', 1)}
        ${sparkleStar(162, 34, 4.5, '#fde047', '#b45309', 0.9)}
      </g>`;

    case 'sparkles':
      return `<g>
        ${sparkleStar(26, 36, 11, '#fde047', '#b45309', 1.6)}
        ${sparkleStar(16, 78, 6.5, '#fef08a', '#d97706', 1.1)}
        ${sparkleStar(32, 116, 8.5, '#fbbf24', '#92400e', 1.3)}
        ${sparkleStar(22, 158, 7, '#fde047', '#b45309', 1.1)}
        ${sparkleStar(174, 34, 10.5, '#fde047', '#b45309', 1.6)}
        ${sparkleStar(182, 76, 6, '#fef08a', '#d97706', 1.1)}
        ${sparkleStar(168, 120, 9.5, '#fbbf24', '#92400e', 1.4)}
        ${sparkleStar(178, 160, 7.5, '#fde047', '#b45309', 1.2)}
        <circle cx="38" cy="62" r="2.6" fill="#fffbeb" stroke="#d97706" stroke-width="1"/>
        <circle cx="162" cy="62" r="2.4" fill="#fffbeb" stroke="#d97706" stroke-width="1"/>
        <circle cx="18" cy="134" r="2.2" fill="#fbbf24"/>
        <circle cx="182" cy="138" r="2.2" fill="#fbbf24"/>
      </g>`;

    case 'tinyBee':
      return `<g>
        <!-- Flight loop trail -->
        <path d="M184 96 Q164 90 176 74 Q186 64 176 58" fill="none" stroke="#92400e" stroke-width="1.8" stroke-dasharray="3.5 3.5" stroke-linecap="round" opacity="0.65"/>
        <!-- Buzzy Bee Pal in upper right margin -->
        <g transform="translate(173, 44)">
          <!-- Translucent wings -->
          <ellipse cx="-3" cy="-12" rx="7" ry="10" transform="rotate(-24 -3 -12)" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6" opacity="0.92"/>
          <ellipse cx="6" cy="-11" rx="6.5" ry="9" transform="rotate(24 6 -11)" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.6" opacity="0.92"/>
          <!-- Tiny stinger -->
          <polygon points="11,1 17,3 11,5" fill="#451a03"/>
          <!-- Round plump striped body -->
          <ellipse cx="0" cy="2" rx="12" ry="9.5" fill="#fde047" stroke="#78350f" stroke-width="2.2"/>
          <path d="M-2 -7 C0 -2 0 6 -2 11 M4 -6 C6 -1 6 5 4 10" stroke="#451a03" stroke-width="3.6" stroke-linecap="round" fill="none"/>
          <!-- Cute eyes, rosy cheek & smile -->
          <circle cx="-6" cy="0" r="2" fill="#1e293b"/>
          <circle cx="-6.6" cy="-0.8" r="0.8" fill="#ffffff"/>
          <circle cx="-8.5" cy="4" r="2" fill="#fb7185" opacity="0.7"/>
          <path d="M-9.5 4.8 Q-6.5 7.2 -4 5" stroke="#451a03" stroke-width="1.2" fill="none" stroke-linecap="round"/>
          <!-- Cute antennae -->
          <path d="M-6 -6 Q-10 -13 -13 -12" stroke="#451a03" stroke-width="1.4" fill="none" stroke-linecap="round"/>
          <circle cx="-13" cy="-12" r="1.8" fill="#fbbf24" stroke="#451a03" stroke-width="1"/>
        </g>
        <!-- Tiny cheerful daisy flower in lower left margin -->
        <g transform="translate(26, 160)">
          <path d="M0 10 L0 28" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
          <ellipse cx="-6" cy="21" rx="6" ry="3.2" transform="rotate(-24 -6 21)" fill="#4ade80" stroke="#15803d" stroke-width="1.4"/>
          <circle cx="0" cy="-7" r="4.6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <circle cx="7" cy="-2" r="4.6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <circle cx="5" cy="6" r="4.6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <circle cx="-5" cy="6" r="4.6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <circle cx="-7" cy="-2" r="4.6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <circle cx="0" cy="0" r="5" fill="#fbbf24" stroke="#b45309" stroke-width="1.4"/>
        </g>
        ${sparkleStar(162, 22, 4.5, '#fde047', '#b45309', 0.9)}
      </g>`;

    case 'rubberDuck':
      return `<g>
        <!-- Water puddle shadow under duckling -->
        <ellipse cx="27" cy="186" rx="18" ry="5" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.4" opacity="0.72"/>
        <!-- Baby rubber duckling in left lower margin -->
        <g transform="translate(27, 170)">
          <!-- Plump body & upturned tail -->
          <path d="M-14 4 Q-18 -6 -10 -4 Q-4 0 4 0 Q14 0 13 8 Q12 15 -2 15 Q-15 15 -14 4 Z"
            fill="#fde047" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Cute little wing -->
          <path d="M-7 5 Q-1 2 4 7 Q-1 12 -8 9 Z" fill="#facc15" stroke="#b45309" stroke-width="1.6" stroke-linejoin="round"/>
          <!-- Round duck head -->
          <circle cx="5" cy="-8" r="10.5" fill="#fde047" stroke="#b45309" stroke-width="2.2"/>
          <!-- Top feather tuft -->
          <path d="M3 -18 Q5 -24 8 -18" fill="none" stroke="#b45309" stroke-width="2" stroke-linecap="round"/>
          <!-- Glossy head shine -->
          <ellipse cx="1" cy="-13" rx="3.4" ry="1.8" transform="rotate(-24 1 -13)" fill="#ffffff" opacity="0.72"/>
          <!-- Bright orange bill -->
          <path d="M12 -8 Q20 -7 18 -3 Q15 -1 11 -4 Z" fill="#f97316" stroke="#9a3412" stroke-width="1.6" stroke-linejoin="round"/>
          <!-- Bright eye & rosy cheek -->
          <circle cx="8" cy="-9.5" r="2.3" fill="#0f172a"/>
          <circle cx="8.8" cy="-10.3" r="0.85" fill="#ffffff"/>
          <circle cx="4.5" cy="-4.5" r="2.1" fill="#fb7185" opacity="0.6"/>
        </g>
        <!-- Tiny cheerful soap bubbles on right side -->
        <circle cx="174" cy="176" r="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8" opacity="0.88"/>
        <path d="M170 174 A4 4 0 0 1 174 171" stroke="#ffffff" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        <circle cx="182" cy="161" r="4.5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5" opacity="0.86"/>
        <circle cx="166" cy="156" r="3" fill="#bae6fd" stroke="#0284c7" stroke-width="1.2"/>
      </g>`;

    case 'rainbowArc':
      return `<g>
        <!-- Fluffy left cloud anchoring rainbow end -->
        <g transform="translate(26, 170)">
          <path d="M-16 8 C-21 8 -21 -2 -13 -3 C-12 -11 0 -13 4 -6 C9 -10 17 -5 16 2 C21 3 19 10 13 10 Z"
            fill="#ffffff" stroke="#93c5fd" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="-5" cy="1" r="1.4" fill="#334155"/>
          <circle cx="5" cy="1" r="1.4" fill="#334155"/>
          <path d="M-2.5 3.5 Q0 6 2.5 3.5" stroke="#334155" stroke-width="1.3" fill="none" stroke-linecap="round"/>
          <circle cx="-9" cy="3.5" r="2" fill="#fda4af" opacity="0.72"/>
          <circle cx="9" cy="3.5" r="2" fill="#fda4af" opacity="0.72"/>
        </g>
        <!-- Fluffy right cloud anchoring rainbow end -->
        <g transform="translate(174, 170)">
          <path d="M-16 8 C-21 8 -21 -2 -13 -3 C-12 -11 0 -13 4 -6 C9 -10 17 -5 16 2 C21 3 19 10 13 10 Z"
            fill="#ffffff" stroke="#93c5fd" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="-5" cy="1" r="1.4" fill="#334155"/>
          <circle cx="5" cy="1" r="1.4" fill="#334155"/>
          <path d="M-2.5 3.5 Q0 6 2.5 3.5" stroke="#334155" stroke-width="1.3" fill="none" stroke-linecap="round"/>
          <circle cx="-9" cy="3.5" r="2" fill="#fda4af" opacity="0.72"/>
          <circle cx="9" cy="3.5" r="2" fill="#fda4af" opacity="0.72"/>
        </g>
        ${sparkleStar(24, 52, 7.5, '#fde047', '#b45309', 1.2)}
        ${sparkleStar(176, 48, 8, '#fde047', '#b45309', 1.2)}
        <circle cx="38" cy="36" r="2.6" fill="#fb7185"/>
        <circle cx="162" cy="32" r="2.6" fill="#38bdf8"/>
      </g>`;

    case 'musicNotes':
      return `<g>
        <!-- Left beamed eighth notes (coral) -->
        <g transform="translate(26, 56) rotate(-10)">
          <ellipse cx="-6" cy="10" rx="5.5" ry="4.2" transform="rotate(-18 -6 10)" fill="#f43f5e" stroke="#881337" stroke-width="1.8"/>
          <ellipse cx="8" cy="6" rx="5.5" ry="4.2" transform="rotate(-18 8 6)" fill="#f43f5e" stroke="#881337" stroke-width="1.8"/>
          <path d="M-1 9 L-1 -12 L13 -16 L13 5" fill="none" stroke="#881337" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M-1 -9 L13 -13" stroke="#fb7185" stroke-width="4.2" stroke-linecap="round"/>
        </g>
        <!-- Left lower single note (sunny gold) -->
        <g transform="translate(24, 146) rotate(12)">
          <ellipse cx="0" cy="8" rx="5.8" ry="4.3" transform="rotate(-18 0 8)" fill="#fbbf24" stroke="#92400e" stroke-width="1.8"/>
          <path d="M5 7 L5 -12 Q14 -10 12 -1" fill="none" stroke="#92400e" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="-1.5" cy="7" r="1.4" fill="#fef9c3"/>
        </g>
        <!-- Right upper single note (sky blue) -->
        <g transform="translate(174, 48) rotate(-8)">
          <ellipse cx="0" cy="8" rx="5.8" ry="4.3" transform="rotate(-18 0 8)" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.8"/>
          <path d="M5 7 L5 -12 Q14 -10 12 -1" fill="none" stroke="#0c4a6e" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="-1.5" cy="7" r="1.4" fill="#e0f2fe"/>
        </g>
        <!-- Right lower beamed notes (purple) -->
        <g transform="translate(173, 142) rotate(8)">
          <ellipse cx="-6" cy="10" rx="5.2" ry="4" transform="rotate(-18 -6 10)" fill="#a855f7" stroke="#581c87" stroke-width="1.8"/>
          <ellipse cx="8" cy="7" rx="5.2" ry="4" transform="rotate(-18 8 7)" fill="#a855f7" stroke="#581c87" stroke-width="1.8"/>
          <path d="M-1 9 L-1 -10 L13 -13 L13 6" fill="none" stroke="#581c87" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M-1 -7 L13 -10" stroke="#c084fc" stroke-width="4" stroke-linecap="round"/>
        </g>
        ${sparkleStar(38, 102, 4.8, '#fde047', '#b45309', 0.9)}
        ${sparkleStar(162, 98, 4.8, '#fb7185', '#9f1239', 0.9)}
      </g>`;

    case 'heartCloud':
      return `<g>
        <!-- Left sweet pink cloud raining little hearts -->
        <g transform="translate(27, 46)">
          <path d="M-14 8 C-19 8 -19 -2 -12 -3 C-10 -11 1 -12 5 -6 C10 -10 17 -5 16 2 C20 3 18 10 12 10 Z"
            fill="#fbcfe8" stroke="#db2777" stroke-width="2.1" stroke-linejoin="round"/>
          <circle cx="-4" cy="1" r="1.4" fill="#831843"/>
          <circle cx="5" cy="1" r="1.4" fill="#831843"/>
          <path d="M-2 3.5 Q0.5 6 3 3.5" stroke="#831843" stroke-width="1.3" fill="none" stroke-linecap="round"/>
          <circle cx="-8.5" cy="3.5" r="2" fill="#fb7185" opacity="0.72"/>
          <circle cx="9" cy="3.5" r="2" fill="#fb7185" opacity="0.72"/>
        </g>
        ${heartPath(19, 72, 5.5, '#f43f5e', '#9f1239', 1.2)}
        ${heartPath(33, 86, 4.6, '#fb7185', '#be123c', 1.1)}
        ${heartPath(24, 152, 6, '#f472b6', '#9d174d', 1.2)}
        <!-- Right fluffy cloud + floating hearts -->
        <g transform="translate(173, 52)">
          <path d="M-12 7 C-17 7 -17 -2 -10 -3 C-8 -10 1 -10 4 -5 C9 -8 15 -4 14 2 C18 3 16 9 11 9 Z"
            fill="#ffe4e6" stroke="#e11d48" stroke-width="2" stroke-linejoin="round"/>
          <ellipse cx="-2" cy="-3" rx="4" ry="2" fill="#ffffff" opacity="0.7"/>
        </g>
        ${heartPath(172, 82, 6.2, '#f43f5e', '#881337', 1.3)}
        ${heartPath(180, 108, 4.4, '#fda4af', '#be123c', 1.1)}
        ${heartPath(168, 156, 5.5, '#ec4899', '#831843', 1.2)}
      </g>`;

    case 'butterflies':
      return `<g>
        <!-- Left purple-pink butterfly -->
        <path d="M14 96 Q24 88 26 76" fill="none" stroke="#9333ea" stroke-width="1.6" stroke-dasharray="3 3" stroke-linecap="round" opacity="0.65"/>
        <g transform="translate(27, 58) rotate(14)">
          <ellipse cx="-7" cy="-5" rx="8.5" ry="6.2" transform="rotate(-20 -7 -5)" fill="#e879f9" stroke="#701a75" stroke-width="1.8"/>
          <ellipse cx="-6" cy="5" rx="6.2" ry="4.8" transform="rotate(18 -6 5)" fill="#c084fc" stroke="#701a75" stroke-width="1.8"/>
          <ellipse cx="7" cy="-5" rx="8.5" ry="6.2" transform="rotate(20 7 -5)" fill="#f472b6" stroke="#831843" stroke-width="1.8"/>
          <ellipse cx="6" cy="5" rx="6.2" ry="4.8" transform="rotate(-18 6 5)" fill="#fb7185" stroke="#831843" stroke-width="1.8"/>
          <circle cx="-8.5" cy="-5.5" r="2.2" fill="#fef08a"/>
          <circle cx="8.5" cy="-5.5" r="2.2" fill="#fef08a"/>
          <ellipse cx="0" cy="0" rx="2.6" ry="8.5" fill="#4c1d95" stroke="#2e1065" stroke-width="1.2"/>
          <path d="M-1.5 -8 Q-5 -14 -7 -13 M1.5 -8 Q5 -14 7 -13" stroke="#4c1d95" stroke-width="1.3" fill="none" stroke-linecap="round"/>
        </g>
        <!-- Right sky-gold butterfly -->
        <path d="M186 106 Q176 96 174 84" fill="none" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="3 3" stroke-linecap="round" opacity="0.65"/>
        <g transform="translate(173, 66) rotate(-14)">
          <ellipse cx="-7" cy="-5" rx="8.5" ry="6.2" transform="rotate(-20 -7 -5)" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.8"/>
          <ellipse cx="-6" cy="5" rx="6.2" ry="4.8" transform="rotate(18 -6 5)" fill="#7dd3fc" stroke="#0c4a6e" stroke-width="1.8"/>
          <ellipse cx="7" cy="-5" rx="8.5" ry="6.2" transform="rotate(20 7 -5)" fill="#fde047" stroke="#92400e" stroke-width="1.8"/>
          <ellipse cx="6" cy="5" rx="6.2" ry="4.8" transform="rotate(-18 6 5)" fill="#fbbf24" stroke="#92400e" stroke-width="1.8"/>
          <circle cx="-8.5" cy="-5.5" r="2.1" fill="#ffffff"/>
          <circle cx="8.5" cy="-5.5" r="2.1" fill="#ffffff"/>
          <ellipse cx="0" cy="0" rx="2.6" ry="8.5" fill="#1e3a8a" stroke="#0f172a" stroke-width="1.2"/>
          <path d="M-1.5 -8 Q-5 -14 -7 -13 M1.5 -8 Q5 -14 7 -13" stroke="#1e3a8a" stroke-width="1.3" fill="none" stroke-linecap="round"/>
        </g>
        <!-- Cute tiny flower accents in lower corners -->
        <circle cx="22" cy="166" r="4.5" fill="#fda4af" stroke="#be123c" stroke-width="1.2"/>
        <circle cx="22" cy="166" r="2" fill="#fde047"/>
        <circle cx="178" cy="168" r="4.5" fill="#c4b5fd" stroke="#6d28d9" stroke-width="1.2"/>
        <circle cx="178" cy="168" r="2" fill="#fde047"/>
      </g>`;

    case 'orbitPlanet':
      return `<g>
        <!-- Cute Saturn Planet in upper-right margin -->
        <g transform="translate(173, 42) rotate(-20)">
          <!-- Back half of ring -->
          <path d="M-18 0 A18 6 0 0 1 18 0" fill="none" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Planet sphere -->
          <circle cx="0" cy="0" r="11" fill="#fdba74" stroke="#9a3412" stroke-width="2"/>
          <path d="M-9.8 -3 Q0 -6 9.8 -3" stroke="#fb7185" stroke-width="2.6" fill="none"/>
          <path d="M-10.2 3 Q0 0 10.2 3" stroke="#fef08a" stroke-width="2.8" fill="none"/>
          <ellipse cx="-4" cy="-5" rx="3" ry="1.8" transform="rotate(-24 -4 -5)" fill="#ffffff" opacity="0.65"/>
          <!-- Front half of ring -->
          <path d="M-18 0 A18 6 0 0 0 18 0" fill="none" stroke="#22d3ee" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M-18 0 A18 6 0 0 0 18 0" fill="none" stroke="#0c4a6e" stroke-width="1.2" opacity="0.65"/>
        </g>
        <!-- Mini crater moon in lower-left margin -->
        <g transform="translate(26, 138)">
          <circle cx="0" cy="0" r="10.5" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
          <circle cx="-3.5" cy="-3" r="2.6" fill="#cbd5e1" stroke="#64748b" stroke-width="0.9"/>
          <circle cx="4" cy="2.5" r="2.2" fill="#cbd5e1" stroke="#64748b" stroke-width="0.9"/>
          <circle cx="-2" cy="5" r="1.4" fill="#94a3b8"/>
        </g>
        ${sparkleStar(24, 38, 7, '#fde047', '#b45309', 1.1)}
        ${sparkleStar(178, 128, 6, '#7dd3fc', '#0369a1', 1)}
        <circle cx="36" cy="76" r="2.2" fill="#a855f7"/>
        <circle cx="164" cy="82" r="2" fill="#fde047"/>
      </g>`;

    case 'bubbleRing':
      return `<g>
        <defs>
          <radialGradient id="${uid}-bub" cx="32%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.82"/>
            <stop offset="55%" stop-color="#bae6fd" stop-opacity="0.34"/>
            <stop offset="85%" stop-color="#f5d0fe" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.6"/>
          </radialGradient>
        </defs>
        ${bubbleSVG(26, 36, 11, uid, '#0284c7')}
        ${bubbleSVG(38, 64, 5.5, uid, '#a855f7')}
        ${bubbleSVG(20, 96, 8.5, uid, '#ec4899')}
        ${bubbleSVG(34, 134, 6.5, uid, '#06b6d4')}
        ${bubbleSVG(24, 168, 10, uid, '#38bdf8')}
        ${bubbleSVG(174, 32, 9.5, uid, '#a855f7')}
        ${bubbleSVG(162, 62, 5.5, uid, '#0284c7')}
        ${bubbleSVG(178, 96, 11.5, uid, '#06b6d4')}
        ${bubbleSVG(166, 132, 6, uid, '#ec4899')}
        ${bubbleSVG(176, 166, 8.5, uid, '#38bdf8')}
      </g>`;

    case 'fireflies': {
      const flies = [
        { x: 26, y: 40, tx: 14, ty: 54 },
        { x: 34, y: 112, tx: 18, ty: 124 },
        { x: 22, y: 162, tx: 36, ty: 174 },
        { x: 174, y: 38, tx: 186, ty: 54 },
        { x: 166, y: 106, tx: 182, ty: 122 },
        { x: 176, y: 160, tx: 162, ty: 172 },
      ];
      return `<g>
        <defs>
          <radialGradient id="${uid}-ffdot" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fef9c3" stop-opacity="1"/>
            <stop offset="40%" stop-color="#fde047" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="#facc15" stop-opacity="0"/>
          </radialGradient>
        </defs>
        ${flies.map((f) => `
          <path d="M${f.tx} ${f.ty} Q${f.x} ${f.ty - 2} ${f.x} ${f.y}" fill="none" stroke="#eab308" stroke-width="1.4" stroke-dasharray="2.5 3" stroke-linecap="round" opacity="0.75"/>
          <circle cx="${f.x}" cy="${f.y}" r="11" fill="url(#${uid}-ffdot)"/>
          <ellipse cx="${f.x - 2.5}" cy="${f.y - 3}" rx="3.4" ry="2.2" transform="rotate(-24 ${f.x - 2.5} ${f.y - 3})" fill="#e0f2fe" stroke="#64748b" stroke-width="0.8" opacity="0.9"/>
          <ellipse cx="${f.x + 2.5}" cy="${f.y - 3}" rx="3.4" ry="2.2" transform="rotate(24 ${f.x + 2.5} ${f.y - 3})" fill="#e0f2fe" stroke="#64748b" stroke-width="0.8" opacity="0.9"/>
          <circle cx="${f.x}" cy="${f.y + 1}" r="3.4" fill="#fef08a" stroke="#b45309" stroke-width="1"/>
          <circle cx="${f.x}" cy="${f.y - 1.5}" r="1.8" fill="#451a03"/>
        `).join('')}
      </g>`;
    }

    case 'snowflakes':
      return `<g>
        ${snowflakeSVG(26, 40, 11.5, '#0284c7')}
        ${snowflakeSVG(20, 108, 7.5, '#0ea5e9')}
        ${snowflakeSVG(30, 162, 10, '#0284c7')}
        ${snowflakeSVG(174, 38, 10.5, '#0284c7')}
        ${snowflakeSVG(178, 104, 8, '#0ea5e9')}
        ${snowflakeSVG(169, 160, 11, '#0284c7')}
        <circle cx="38" cy="76" r="3" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.2"/>
        <circle cx="162" cy="72" r="2.8" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.2"/>
        <circle cx="14" cy="136" r="2.6" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.1"/>
        <circle cx="186" cy="132" r="2.6" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.1"/>
      </g>`;

    case 'luckyClover': {
      const clover = (cx, cy, s, rot) => `
        <g transform="translate(${cx}, ${cy}) rotate(${rot}) scale(${s})">
          <path d="M0 4 Q-2 22 6 32" fill="none" stroke="#15803d" stroke-width="3.6" stroke-linecap="round"/>
          ${heartPath(0, -10, 9.5, '#22c55e', '#14532d', 1.8)}
          <g transform="rotate(90)">${heartPath(0, -10, 9.5, '#16a34a', '#14532d', 1.8)}</g>
          <g transform="rotate(180)">${heartPath(0, -10, 9.5, '#22c55e', '#14532d', 1.8)}</g>
          <g transform="rotate(270)">${heartPath(0, -10, 9.5, '#16a34a', '#14532d', 1.8)}</g>
          <circle cx="0" cy="0" r="3.4" fill="#86efac" stroke="#14532d" stroke-width="1.2"/>
          <ellipse cx="-4" cy="-12" rx="2.2" ry="1.2" transform="rotate(-30 -4 -12)" fill="#bbf7d0" opacity="0.8"/>
        </g>
      `;
      return `<g>
        ${clover(27, 152, 0.92, -10)}
        ${clover(173, 50, 0.72, 16)}
        <!-- Tiny cheerful golden charm sparks -->
        ${sparkleStar(24, 52, 7.5, '#fde047', '#b45309', 1.2)}
        ${sparkleStar(176, 154, 7.5, '#fde047', '#b45309', 1.2)}
        <circle cx="38" cy="118" r="2.8" fill="#86efac" stroke="#15803d" stroke-width="1"/>
        <circle cx="162" cy="126" r="2.8" fill="#fde047" stroke="#b45309" stroke-width="1"/>
      </g>`;
    }

    case 'miniRocket':
      return `<g>
        <!-- Smoke puffs & rocket in right margin -->
        <circle cx="166" cy="96" r="5" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.4"/>
        <circle cx="160" cy="105" r="4" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
        <g transform="translate(174, 56) rotate(22)">
          <!-- Fiery exhaust flame -->
          <path d="M-5 21 L0 36 L5 21 Z" fill="#f97316" stroke="#9a3412" stroke-width="1.4" stroke-linejoin="round"/>
          <path d="M-2.8 21 L0 30 L2.8 21 Z" fill="#fde047"/>
          <!-- Side fins -->
          <path d="M-9 10 L-16 21 L-7 19 Z" fill="#f43f5e" stroke="#881337" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M9 10 L16 21 L7 19 Z" fill="#f43f5e" stroke="#881337" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Main cream rocket body -->
          <path d="M0 -24 C9 -14 10 -2 10 18 L-10 18 C-10 -2 -9 -14 0 -24 Z" fill="#f8fafc" stroke="#334155" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Red nose cone -->
          <path d="M0 -24 C6 -17 8.5 -11 9 -7 L-9 -7 C-8.5 -11 -6 -17 0 -24 Z" fill="#f43f5e" stroke="#881337" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Round porthole window -->
          <circle cx="0" cy="4" r="5" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2"/>
          <circle cx="-1.5" cy="2.5" r="1.5" fill="#ffffff" opacity="0.85"/>
          <!-- Nozzle base band -->
          <rect x="-8" y="16" width="16" height="5" rx="2" fill="#64748b" stroke="#334155" stroke-width="1.5"/>
        </g>
        <!-- Outer space twinkle stars in left margin -->
        ${sparkleStar(24, 38, 8.5, '#fde047', '#b45309', 1.2)}
        ${sparkleStar(34, 86, 5.5, '#7dd3fc', '#0369a1', 1)}
        ${sparkleStar(20, 148, 6.5, '#fde047', '#b45309', 1)}
      </g>`;

    case 'babyChick':
      return `<g>
        <!-- Soft grass shadow under baby chick -->
        <ellipse cx="173" cy="187" rx="16" ry="4.5" fill="#86efac" stroke="#15803d" stroke-width="1.4" opacity="0.8"/>
        <!-- Baby chick in right lower margin -->
        <g transform="translate(173, 168)">
          <!-- Tiny orange feet -->
          <path d="M-5 15 L-8 19 M-5 15 L-3 19 M5 15 L3 19 M5 15 L8 19" stroke="#ea580c" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Little flapping wings -->
          <ellipse cx="-12.5" cy="5" rx="4.5" ry="7" transform="rotate(28 -12.5 5)" fill="#facc15" stroke="#b45309" stroke-width="1.8"/>
          <ellipse cx="12.5" cy="5" rx="4.5" ry="7" transform="rotate(-28 12.5 5)" fill="#facc15" stroke="#b45309" stroke-width="1.8"/>
          <!-- Round fluffy yellow body -->
          <circle cx="0" cy="3" r="13.5" fill="#fde047" stroke="#b45309" stroke-width="2.2"/>
          <!-- 3 cute hair tufts on top -->
          <path d="M-3 -10 Q-5 -16 -1 -14 Q1 -19 3 -14 Q6 -16 5 -10" fill="none" stroke="#b45309" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Soft shine highlight -->
          <ellipse cx="-5" cy="-5" rx="4" ry="2.2" transform="rotate(-22 -5 -5)" fill="#ffffff" opacity="0.65"/>
          <!-- Cute eyes & rosy cheeks -->
          <circle cx="-4.5" cy="0" r="2.2" fill="#0f172a"/>
          <circle cx="-3.8" cy="-0.8" r="0.85" fill="#ffffff"/>
          <circle cx="4.5" cy="0" r="2.2" fill="#0f172a"/>
          <circle cx="5.2" cy="-0.8" r="0.85" fill="#ffffff"/>
          <circle cx="-7.8" cy="4" r="2.2" fill="#fb7185" opacity="0.65"/>
          <circle cx="7.8" cy="4" r="2.2" fill="#fb7185" opacity="0.65"/>
          <!-- Tiny orange diamond beak -->
          <polygon points="0,1.5 -3.6,5 0,7.2 3.6,5" fill="#f97316" stroke="#9a3412" stroke-width="1.3" stroke-linejoin="round"/>
        </g>
        <!-- Little floating heart above chick & tiny flower on left -->
        ${heartPath(173, 140, 4.5, '#fb7185', '#9f1239', 1)}
        <g transform="translate(24, 174)">
          <path d="M-6 12 Q-8 4 -10 2 M0 12 L0 0 M6 12 Q8 5 10 3" stroke="#16a34a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          <circle cx="0" cy="-2" r="4" fill="#fb7185" stroke="#9f1239" stroke-width="1.2"/>
          <circle cx="0" cy="-2" r="1.6" fill="#fde047"/>
        </g>
      </g>`;

    case 'lightningAura':
      return `<g>
        <!-- Crisp cartoon lightning bolts in outer margins -->
        <polygon points="28,26 14,58 26,58 18,86 40,48 28,48 36,26" fill="#fde047" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="172,26 164,48 176,48 158,86 184,54 172,54 182,26" fill="#fde047" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="22,118 14,138 24,138 18,162 36,132 26,132 32,118" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="178,118 168,132 178,132 164,162 186,138 176,138 186,118" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2" stroke-linejoin="round"/>
        ${sparkleStar(38, 102, 5.5, '#fef08a', '#0284c7', 1)}
        ${sparkleStar(162, 102, 5.5, '#fef08a', '#0284c7', 1)}
      </g>`;

    case 'dinoEgg':
      return `<g>
        <!-- Ground shadow under hatching egg -->
        <ellipse cx="27" cy="187" rx="16" ry="4.5" fill="rgba(15,23,42,0.14)"/>
        <!-- Hatching spotted dino egg in left lower margin -->
        <g transform="translate(27, 166)">
          <!-- Tiny peeking teal baby dino head -->
          <circle cx="0" cy="-6" r="10" fill="#2dd4bf" stroke="#0f766e" stroke-width="2"/>
          <circle cx="-3.6" cy="-6.5" r="2" fill="#0f172a"/>
          <circle cx="-3" cy="-7.2" r="0.75" fill="#ffffff"/>
          <circle cx="3.6" cy="-6.5" r="2" fill="#0f172a"/>
          <circle cx="4.2" cy="-7.2" r="0.75" fill="#ffffff"/>
          <circle cx="-6" cy="-3.5" r="1.6" fill="#fb7185" opacity="0.7"/>
          <circle cx="6" cy="-3.5" r="1.6" fill="#fb7185" opacity="0.7"/>
          <!-- Popped top eggshell tilted playfully -->
          <g transform="translate(-4, -18) rotate(-22)">
            <path d="M-11 6 C-11 -6 11 -6 11 6 L6 2 L2 7 L-2 2 L-7 6 Z" fill="#fef9c3" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>
            <circle cx="2" cy="-1" r="2.2" fill="#f97316" opacity="0.8"/>
          </g>
          <!-- Bottom cracked eggshell -->
          <path d="M-13 0 L-8 4 L-4 -1 L0 4 L5 -1 L9 4 L13 0 C14 13 9 21 0 21 C-9 21 -14 13 -13 0 Z"
            fill="#fef9c3" stroke="#92400e" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Cheerful colorful egg spots -->
          <circle cx="-6" cy="11" r="3" fill="#2dd4bf" opacity="0.85"/>
          <circle cx="5" cy="9" r="3.4" fill="#fb7185" opacity="0.82"/>
          <circle cx="1" cy="16" r="2" fill="#a855f7" opacity="0.75"/>
        </g>
        <!-- Tiny fern leaf & sparkle on right lower margin -->
        <g transform="translate(174, 174)">
          <path d="M-4 12 Q2 0 6 -12" stroke="#15803d" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          <ellipse cx="-2" cy="2" rx="6" ry="2.6" transform="rotate(-24 -2 2)" fill="#4ade80" stroke="#15803d" stroke-width="1.2"/>
          <ellipse cx="7" cy="0" rx="5.5" ry="2.4" transform="rotate(20 7 0)" fill="#4ade80" stroke="#15803d" stroke-width="1.2"/>
          <ellipse cx="2" cy="-6" rx="5" ry="2.2" transform="rotate(-14 2 -6)" fill="#22c55e" stroke="#15803d" stroke-width="1.2"/>
        </g>
        ${sparkleStar(39, 134, 5.2, '#fde047', '#b45309', 1)}
        ${sparkleStar(166, 148, 5, '#fde047', '#b45309', 1)}
      </g>`;

    case 'sunbeam':
      return `<g>
        <!-- Cute smiling mini-sun charm in upper-left margin -->
        <g transform="translate(26, 36)">
          <circle cx="0" cy="0" r="10" fill="#fde047" stroke="#d97706" stroke-width="2"/>
          <path d="M0 -15 L0 -12.5 M0 12.5 L0 15 M-15 0 L-12.5 0 M12.5 0 L15 0 M-10.5 -10.5 L-8.6 -8.6 M8.6 8.6 L10.5 10.5 M10.5 -10.5 L8.6 -8.6 M-8.6 8.6 L-10.5 10.5"
            stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="-3.2" cy="-1.2" r="1.4" fill="#92400e"/>
          <circle cx="3.2" cy="-1.2" r="1.4" fill="#92400e"/>
          <path d="M-2.8 2.4 Q0 5 2.8 2.4" stroke="#92400e" stroke-width="1.3" fill="none" stroke-linecap="round"/>
          <circle cx="-5.5" cy="1.5" r="1.5" fill="#fb7185" opacity="0.65"/>
          <circle cx="5.5" cy="1.5" r="1.5" fill="#fb7185" opacity="0.65"/>
        </g>
        ${sparkleStar(176, 34, 9.5, '#fef08a', '#d97706', 1.4)}
        ${sparkleStar(168, 120, 6.5, '#fde047', '#b45309', 1.1)}
        ${sparkleStar(24, 134, 7, '#fde047', '#b45309', 1.1)}
        <circle cx="182" cy="82" r="2.8" fill="#fef08a" stroke="#d97706" stroke-width="1"/>
        <circle cx="18" cy="86" r="2.4" fill="#fbbf24"/>
      </g>`;

    case 'tinyParrot':
      return `<g>
        <!-- Mini wooden perch branch on left margin -->
        <path d="M10 102 L44 96" stroke="#78350f" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M11 101 L43 95" stroke="#b45309" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
        <!-- Mini cheerful tropical parrot -->
        <g transform="translate(27, 78)">
          <!-- Lush green tail feathers -->
          <path d="M-4 15 L-11 32 L-3 28 L0 35 L4 18 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.6" stroke-linejoin="round"/>
          <!-- Scarlet round parrot body -->
          <ellipse cx="0" cy="4" rx="10.5" ry="13.5" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.1"/>
          <!-- Cobalt blue & sunny yellow folded wing -->
          <path d="M-8 -1 C-14 6 -10 16 -2 14 C-1 8 -3 2 -8 -1 Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M-7 4 L-5 11" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
          <!-- Cute crest tuft -->
          <path d="M-2 -9 Q-5 -16 1 -13 Q4 -17 5 -9" fill="#fde047" stroke="#92400e" stroke-width="1.4" stroke-linejoin="round"/>
          <!-- Golden curved beak -->
          <path d="M8 -3 Q16 -2 14 4 Q10 6 7 2 Z" fill="#fbbf24" stroke="#92400e" stroke-width="1.6" stroke-linejoin="round"/>
          <!-- Big friendly eye & rosy cheek -->
          <circle cx="4" cy="-3.5" r="3.4" fill="#ffffff" stroke="#7f1d1d" stroke-width="1.1"/>
          <circle cx="4.8" cy="-3.5" r="1.9" fill="#0f172a"/>
          <circle cx="5.4" cy="-4.2" r="0.7" fill="#ffffff"/>
          <circle cx="1.5" cy="1.5" r="2" fill="#fda4af" opacity="0.72"/>
          <!-- Tiny feet gripping perch -->
          <circle cx="-2" cy="18" r="2.2" fill="#fbbf24" stroke="#92400e" stroke-width="1.2"/>
          <circle cx="4" cy="17" r="2.2" fill="#fbbf24" stroke="#92400e" stroke-width="1.2"/>
        </g>
        <!-- Two floating tropical feathers on right margin -->
        <path d="M170 50 Q186 38 182 26 Q168 32 170 50 Z" fill="#2dd4bf" stroke="#0f766e" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M172 48 L180 30" stroke="#99f6e4" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M174 148 Q188 138 182 126 Q168 134 174 148 Z" fill="#fb7185" stroke="#9f1239" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M175 146 L181 130" stroke="#ffe4e6" stroke-width="1.2" stroke-linecap="round"/>
      </g>`;

    case 'shootingStar':
      return `<g>
        <!-- Hero golden shooting star in upper-right margin -->
        <g transform="translate(174, 38) rotate(12)">
          ${fivePointStar(0, 0, 14.5, 6.6, '#fde047', '#b45309', 2.2)}
          <circle cx="-3.5" cy="-2" r="1.6" fill="#78350f"/>
          <circle cx="3.5" cy="-2" r="1.6" fill="#78350f"/>
          <path d="M-2.2 1.8 Q0 4.2 2.2 1.8" stroke="#78350f" stroke-width="1.3" fill="none" stroke-linecap="round"/>
          <circle cx="-6" cy="1.2" r="1.6" fill="#fb7185" opacity="0.68"/>
          <circle cx="6" cy="1.2" r="1.6" fill="#fb7185" opacity="0.68"/>
        </g>
        <!-- Shimmering trailing dust in left margin -->
        ${sparkleStar(24, 152, 9.5, '#fde047', '#b45309', 1.4)}
        ${sparkleStar(34, 118, 6.5, '#f472b6', '#9d174d', 1.1)}
        ${sparkleStar(20, 74, 7, '#38bdf8', '#0369a1', 1.1)}
        <circle cx="38" cy="142" r="2.6" fill="#a855f7"/>
        <circle cx="164" cy="128" r="2.6" fill="#fb7185"/>
        <circle cx="180" cy="88" r="2.2" fill="#38bdf8"/>
      </g>`;

    case 'magicWand':
      return `<g>
        <!-- Star Magic Wand angled neatly inside right margin -->
        <g transform="translate(174, 84) rotate(14)">
          <!-- Candy-striped wand stick -->
          <rect x="-4" y="-20" width="8" height="62" rx="4" fill="#f472b6" stroke="#831843" stroke-width="2"/>
          <path d="M-3.5 -6 L3.5 -10 M-3.5 8 L3.5 4 M-3.5 22 L3.5 18" stroke="#fef08a" stroke-width="3" stroke-linecap="round"/>
          <!-- Sweet bow ribbon around handle -->
          <path d="M-12 2 Q-6 -4 0 2 Q6 -4 12 2 Q6 8 0 2 Q-6 8 -12 2 Z" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.4" stroke-linejoin="round"/>
          <circle cx="0" cy="2" r="2.4" fill="#fde047" stroke="#92400e" stroke-width="1"/>
          <!-- Big gleaming golden star tip -->
          ${fivePointStar(0, -28, 14, 6.5, '#fde047', '#b45309', 2.2)}
          <circle cx="-3" cy="-31" r="2.2" fill="#ffffff" opacity="0.88"/>
        </g>
        <!-- Pixie dust swirl on left margin -->
        <path d="M16 146 Q38 118 22 86 Q12 62 32 36" fill="none" stroke="#c084fc" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round"/>
        ${sparkleStar(30, 38, 9, '#fde047', '#b45309', 1.3)}
        ${sparkleStar(18, 86, 7.5, '#f472b6', '#9d174d', 1.1)}
        ${sparkleStar(34, 128, 6.5, '#38bdf8', '#0369a1', 1.1)}
        ${sparkleStar(20, 162, 5.5, '#c084fc', '#6b21a8', 1)}
      </g>`;

    case 'goldenTrophy':
      return `<g>
        <!-- Ground shadow under trophy -->
        <ellipse cx="173" cy="187" rx="15" ry="4" fill="rgba(15,23,42,0.16)"/>
        <!-- Shiny Champion Trophy in right lower margin -->
        <g transform="translate(173, 160)">
          <!-- Curved trophy handles -->
          <path d="M-9 -12 C-20 -12 -20 3 -8 5" fill="none" stroke="#d97706" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M-9 -12 C-20 -12 -20 3 -8 5" fill="none" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M9 -12 C20 -12 20 3 8 5" fill="none" stroke="#d97706" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M9 -12 C20 -12 20 3 8 5" fill="none" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>
          <!-- Pedestal base -->
          <rect x="-11" y="18" width="22" height="9" rx="2.5" fill="#78350f" stroke="#451a03" stroke-width="1.8"/>
          <rect x="-6.5" y="21" width="13" height="3.5" rx="1" fill="#fde047"/>
          <!-- Stem -->
          <rect x="-3.5" y="9" width="7" height="10" fill="#f59e0b" stroke="#92400e" stroke-width="1.6"/>
          <!-- Cup bowl -->
          <path d="M-11 -16 L11 -16 L9 -1 C8 7 4 11 0 11 C-4 11 -8 7 -9 -1 Z" fill="#fbbf24" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>
          <rect x="-12.5" y="-18" width="25" height="4" rx="2" fill="#fde047" stroke="#92400e" stroke-width="1.6"/>
          <!-- White sheen & star emblem -->
          <path d="M-7 -12 L-5 2" stroke="#fef9c3" stroke-width="2.4" stroke-linecap="round" opacity="0.82"/>
          ${fivePointStar(0, -4, 5.2, 2.4, '#fffbeb', '#b45309', 0.9)}
        </g>
        <!-- Celebration confetti & star on left margin -->
        ${sparkleStar(26, 44, 9.5, '#fde047', '#b45309', 1.4)}
        <rect x="16" y="76" width="8" height="4" rx="1.5" transform="rotate(-28 20 78)" fill="#f43f5e"/>
        <rect x="28" y="108" width="8" height="4" rx="1.5" transform="rotate(24 32 110)" fill="#38bdf8"/>
        <rect x="18" y="142" width="8" height="4" rx="1.5" transform="rotate(-18 22 144)" fill="#a855f7"/>
        ${sparkleStar(166, 126, 6, '#fde047', '#b45309', 1)}
      </g>`;

    case 'moonAndStars':
      return `<g>
        <!-- Sweet smiling crescent moon in upper-left margin -->
        <g transform="translate(27, 42)">
          <path d="M6 -16 A16 16 0 1 0 10 14 A12.5 12.5 0 1 1 6 -16 Z"
            fill="#fde047" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Sleepy smiling eye & rosy cheek -->
          <path d="M-8 0 Q-5.5 3 -3 0" stroke="#78350f" stroke-width="1.5" fill="none" stroke-linecap="round"/>
          <path d="M-6 5.5 Q-3 7.8 0 5.5" stroke="#78350f" stroke-width="1.3" fill="none" stroke-linecap="round"/>
          <circle cx="-10" cy="4" r="1.8" fill="#fb7185" opacity="0.72"/>
        </g>
        <!-- Hanging golden star on delicate string in upper-right margin -->
        <line x1="173" y1="12" x2="173" y2="38" stroke="#d97706" stroke-width="1.6" stroke-dasharray="2.5 2"/>
        ${fivePointStar(173, 46, 11.5, 5.2, '#fde047', '#b45309', 1.8)}
        <!-- Extra twinkling night stars in outer margins -->
        ${fivePointStar(178, 96, 6.5, 3, '#fef08a', '#b45309', 1.2)}
        ${sparkleStar(22, 114, 7.5, '#c7d2fe', '#4338ca', 1.1)}
        ${sparkleStar(30, 162, 6, '#fde047', '#b45309', 1)}
        ${sparkleStar(168, 152, 7.5, '#fde047', '#b45309', 1.1)}
      </g>`;

    case 'discoLights':
      return `<g>
        <!-- Hanging glittering disco ball in upper-right margin -->
        <line x1="173" y1="12" x2="173" y2="23" stroke="#475569" stroke-width="2.2" stroke-linecap="round"/>
        <g transform="translate(173, 38)">
          <circle cx="0" cy="0" r="15" fill="#e2e8f0" stroke="#334155" stroke-width="2.2"/>
          <!-- Mirror tile grid lines -->
          <path d="M-14.5 -4 L14.5 -4 M-15 2 L15 2 M-12 8 L12 8 M-11 -9 L11 -9" stroke="#64748b" stroke-width="1.1"/>
          <path d="M0 -15 L0 15 M-6 -13.5 C-9 -4 -9 4 -6 13.5 M6 -13.5 C9 -4 9 4 6 13.5" fill="none" stroke="#64748b" stroke-width="1.1"/>
          <!-- Shimmering rainbow mirror tile pops -->
          <rect x="-5" y="-9" width="5" height="5" fill="#f472b6" opacity="0.88"/>
          <rect x="0" y="-4" width="6" height="6" fill="#38bdf8" opacity="0.88"/>
          <rect x="-6" y="2" width="5.5" height="5.5" fill="#fde047" opacity="0.9"/>
          <rect x="6" y="2" width="4" height="5" fill="#34d399" opacity="0.86"/>
          <rect x="0" y="-14" width="4.5" height="4.5" fill="#ffffff" opacity="0.92"/>
          ${sparkleStar(-11, -10, 5.5, '#ffffff', '#38bdf8', 0.8)}
        </g>
        <!-- Party confetti & sparkles in left & lower-right margins -->
        <path d="M14 48 Q26 36 22 24" fill="none" stroke="#ec4899" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M36 98 Q22 108 26 122" fill="none" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>
        <polygon points="18,76 28,70 26,84" fill="#fde047" stroke="#b45309" stroke-width="1.2" stroke-linejoin="round"/>
        <polygon points="168,128 180,122 178,136" fill="#f472b6" stroke="#9d174d" stroke-width="1.2" stroke-linejoin="round"/>
        ${sparkleStar(24, 146, 8.5, '#34d399', '#047857', 1.2)}
        ${sparkleStar(176, 162, 8.5, '#fde047', '#b45309', 1.2)}
        <circle cx="34" cy="170" r="3" fill="#a855f7"/>
        <circle cx="164" cy="92" r="2.8" fill="#38bdf8"/>
      </g>`;

    default:
      return '';
  }
}

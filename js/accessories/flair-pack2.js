// Magic & Pets ('flair') accessory pack 2 — 15 Monster Hunter–inspired & cute companion entries
// Drawn inside root viewBox="0 0 200 220" coordinates.
// Foreground sidekicks & framing accents stay strictly in outer margins
// (x: 8..46 or x: 154..192, y: 12..192) so buddy faces, eyes, mouths, and hats stay 100% unobstructed.

export const FLAIR_ITEMS_PACK2 = [
  { id: 'poogiePig', slot: 'flair', name: 'Pajama Piggy Pal', cost: 14, desc: 'Lucky striped piggy friend!' },
  { id: 'palicoBuddy', slot: 'flair', name: 'Palico Helper Pal', cost: 34, desc: 'Tiny armored kitty sidekick!' },
  { id: 'floatingCorgi', slot: 'flair', name: 'Cloud Puppy Pal', cost: 44, desc: 'Bouncy floating pup!' },
  { id: 'kinsectFire', slot: 'flair', name: 'Fire Kinsect Pal', cost: 64, desc: 'Glowing beetle buddy!' },
  { id: 'axolotlPal', slot: 'flair', name: 'Baby Axolotl Pal', cost: 84, desc: 'Smiling pink water pal!' },
  { id: 'donutFloat', slot: 'flair', name: 'Sprinkle Donut', cost: 112, desc: 'Yummy frosted floatie!' },
  { id: 'scoutflies', slot: 'flair', name: 'Emerald Scoutflies', cost: 142, desc: 'Glowing trail guides!' },
  { id: 'meatRoast', slot: 'flair', name: 'Campfire Drumstick', cost: 172, desc: 'So tasty! Hunter snack!' },
  { id: 'fulgurBugs', slot: 'flair', name: 'Electric Fulgurbugs', cost: 208, desc: 'Crackling blue bugs!' },
  { id: 'ufoBuddy', slot: 'flair', name: 'Friendly Mini UFO', cost: 258, desc: 'Tiny saucer saying hi!' },
  { id: 'sakuraBlossoms', slot: 'flair', name: 'Sakura Petals', cost: 308, desc: 'Swirling pink blossoms!' },
  { id: 'miniOctopus', slot: 'flair', name: 'Baby Octopus Pal', cost: 378, desc: 'Wiggly coral sea friend!' },
  { id: 'miniDragon', slot: 'flair', name: 'Pocket Wyvern Pal', cost: 458, desc: 'Tiny flapping dragon!' },
  { id: 'miniDrone', slot: 'flair', name: 'Helper Mecha Drone', cost: 540, desc: 'Floating robot scout!' },
  { id: 'iceSprite', slot: 'flair', name: 'Frost Snow Owl', cost: 800, desc: 'Legendary winter companion!' },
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

function heartPath(cx, cy, s, fill, stroke = '', sw = 0) {
  const st = stroke && sw > 0 ? ` stroke="${stroke}" stroke-width="${f1(sw)}" stroke-linejoin="round"` : '';
  return `<path d="M${f1(cx)} ${f1(cy + s * 0.9)} C${f1(cx - s * 1.15)} ${f1(cy + s * 0.15)} ${f1(cx - s * 1.15)} ${f1(cy - s * 0.78)} ${f1(cx - s * 0.48)} ${f1(cy - s * 0.78)} C${f1(cx - s * 0.16)} ${f1(cy - s * 0.78)} ${f1(cx)} ${f1(cy - s * 0.48)} ${f1(cx)} ${f1(cy - s * 0.48)} C${f1(cx)} ${f1(cy - s * 0.48)} ${f1(cx + s * 0.16)} ${f1(cy - s * 0.78)} ${f1(cx + s * 0.48)} ${f1(cy - s * 0.78)} C${f1(cx + s * 1.15)} ${f1(cy - s * 0.78)} ${f1(cx + s * 1.15)} ${f1(cy + s * 0.15)} ${f1(cx)} ${f1(cy + s * 0.9)} Z" fill="${fill}"${st}/>`;
}

function bubbleSVG(cx, cy, r, gradId, tint = '#38bdf8') {
  return `<g>
    <circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="url(#${gradId})" stroke="${tint}" stroke-width="${f1(Math.max(1.2, r * 0.17))}"/>
    <path d="M${f1(cx - r * 0.54)} ${f1(cy - r * 0.16)} A${f1(r * 0.6)} ${f1(r * 0.6)} 0 0 1 ${f1(cx - r * 0.08)} ${f1(cy - r * 0.58)}" fill="none" stroke="#ffffff" stroke-width="${f1(Math.max(1.1, r * 0.2))}" stroke-linecap="round" opacity="0.92"/>
    <circle cx="${f1(cx + r * 0.34)}" cy="${f1(cy + r * 0.34)}" r="${f1(Math.max(0.9, r * 0.15))}" fill="#ffffff" opacity="0.72"/>
  </g>`;
}

function sakuraFlowerSVG(cx, cy, r, rot = 0) {
  const petals = [];
  for (let i = 0; i < 5; i++) {
    const deg = i * 72;
    const fill = i % 2 === 0 ? '#fbcfe8' : '#fce7f3';
    petals.push(`<path transform="rotate(${deg})" d="M0 0 C${f1(-r * 0.42)} ${f1(-r * 0.28)} ${f1(-r * 0.48)} ${f1(-r * 0.86)} ${f1(-r * 0.16)} ${f1(-r)} L0 ${f1(-r * 0.8)} L${f1(r * 0.16)} ${f1(-r)} C${f1(r * 0.48)} ${f1(-r * 0.86)} ${f1(r * 0.42)} ${f1(-r * 0.28)} 0 0 Z" fill="${fill}" stroke="#db2777" stroke-width="${f1(Math.max(1.1, r * 0.12))}" stroke-linejoin="round"/>`);
  }
  const stamens = [];
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    const sx = Math.cos(a) * (r * 0.27);
    const sy = Math.sin(a) * (r * 0.27);
    stamens.push(`<line x1="0" y1="0" x2="${f1(sx)}" y2="${f1(sy)}" stroke="#be185d" stroke-width="0.9"/>`);
    stamens.push(`<circle cx="${f1(sx)}" cy="${f1(sy)}" r="${f1(Math.max(1, r * 0.1))}" fill="#fde047"/>`);
  }
  return `<g transform="translate(${f1(cx)}, ${f1(cy)}) rotate(${f1(rot)})">
    ${petals.join('')}
    <circle cx="0" cy="0" r="${f1(r * 0.22)}" fill="#f472b6" opacity="0.72"/>
    ${stamens.join('')}
    <circle cx="0" cy="0" r="${f1(r * 0.13)}" fill="#fef08a"/>
  </g>`;
}

function sakuraPetalSVG(cx, cy, s, rot = 0) {
  return `<g transform="translate(${f1(cx)}, ${f1(cy)}) rotate(${f1(rot)})">
    <path d="M0 ${f1(s)} C${f1(-s * 0.72)} ${f1(s * 0.4)} ${f1(-s * 0.75)} ${f1(-s * 0.65)} ${f1(-s * 0.22)} ${f1(-s)} L0 ${f1(-s * 0.65)} L${f1(s * 0.22)} ${f1(-s)} C${f1(s * 0.75)} ${f1(-s * 0.65)} ${f1(s * 0.72)} ${f1(s * 0.4)} 0 ${f1(s)} Z" fill="#fbcfe8" stroke="#ec4899" stroke-width="1.2" stroke-linejoin="round"/>
  </g>`;
}

function snowflakeMiniSVG(cx, cy, r, stroke, fill = '#e0f2fe') {
  const lines = [];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const x2 = cx + Math.cos(a) * r;
    const y2 = cy + Math.sin(a) * r;
    lines.push(`<line x1="${f1(cx)}" y1="${f1(cy)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${stroke}" stroke-width="${f1(Math.max(1.3, r * 0.18))}" stroke-linecap="round"/>`);
    const bx = cx + Math.cos(a) * (r * 0.6);
    const by = cy + Math.sin(a) * (r * 0.6);
    const br = r * 0.34;
    const xL = bx + Math.cos(a - 0.85) * br;
    const yL = by + Math.sin(a - 0.85) * br;
    const xR = bx + Math.cos(a + 0.85) * br;
    const yR = by + Math.sin(a + 0.85) * br;
    lines.push(`<path d="M${f1(xL)} ${f1(yL)} L${f1(bx)} ${f1(by)} L${f1(xR)} ${f1(yR)}" stroke="${stroke}" stroke-width="${f1(Math.max(1.1, r * 0.14))}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`);
  }
  return `<g>
    <circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r * 0.38)}" fill="${fill}" opacity="0.82"/>
    ${lines.join('')}
    <circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r * 0.2)}" fill="#ffffff" stroke="${stroke}" stroke-width="0.9"/>
  </g>`;
}

// ==================== BACK LAYER (BEHIND BODY & BACK OUTFITS) ====================

export function renderFlairBackPack2SVG(id, uid = 'f2') {
  if (!id || id === 'none') return '';

  switch (id) {
    case 'kinsectFire':
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-kin-bg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fde047" stop-opacity="0.46"/>
            <stop offset="52%" stop-color="#fb923c" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#ef4444" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="108" r="88" fill="url(#${uid}-f2-kin-bg)"/>
        <path d="M22 152 Q86 122 174 58" fill="none" stroke="#fb923c" stroke-width="10" stroke-linecap="round" opacity="0.22"/>
        <path d="M20 158 Q92 128 176 66" fill="none" stroke="#fde047" stroke-width="2.6" stroke-dasharray="6 7" stroke-linecap="round" opacity="0.62"/>
      </g>`;

    case 'axolotlPal':
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-axo-bg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#bae6fd" stop-opacity="0.44"/>
            <stop offset="60%" stop-color="#fbcfe8" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="114" r="86" fill="url(#${uid}-f2-axo-bg)"/>
      </g>`;

    case 'donutFloat':
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-don-bg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fbcfe8" stop-opacity="0.54"/>
            <stop offset="58%" stop-color="#fef08a" stop-opacity="0.2"/>
            <stop offset="100%" stop-color="#f472b6" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="110" r="88" fill="url(#${uid}-f2-don-bg)"/>
      </g>`;

    case 'scoutflies':
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-sf-bg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#a7f3d0" stop-opacity="0.52"/>
            <stop offset="56%" stop-color="#34d399" stop-opacity="0.24"/>
            <stop offset="100%" stop-color="#059669" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="110" r="92" fill="url(#${uid}-f2-sf-bg)"/>
        <!-- Swirling luminous emerald scoutfly ribbons looping behind buddy -->
        <path d="M16 154 C42 74 158 148 184 54" fill="none" stroke="#34d399" stroke-width="11" stroke-linecap="round" opacity="0.24"/>
        <path d="M16 154 C42 74 158 148 184 54" fill="none" stroke="#a7f3d0" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round" opacity="0.82"/>
        <path d="M20 58 C68 142 138 72 182 152" fill="none" stroke="#10b981" stroke-width="8" stroke-linecap="round" opacity="0.2"/>
        <path d="M20 58 C68 142 138 72 182 152" fill="none" stroke="#6ee7b7" stroke-width="2.4" stroke-dasharray="5 7" stroke-linecap="round" opacity="0.72"/>
      </g>`;

    case 'meatRoast':
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-meat-bg" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stop-color="#fef08a" stop-opacity="0.42"/>
            <stop offset="58%" stop-color="#fb923c" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#ea580c" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="116" r="84" fill="url(#${uid}-f2-meat-bg)"/>
      </g>`;

    case 'fulgurBugs': {
      const bolts = [];
      const cx = 100;
      const cy = 108;
      const pts = 18;
      for (let i = 0; i < pts * 2; i++) {
        const a = (i * Math.PI) / pts;
        const rad = i % 2 === 0 ? 82 : 68;
        bolts.push(`${f1(cx + Math.cos(a) * rad)},${f1(cy + Math.sin(a) * rad)}`);
      }
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-fb-bg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#a5f3fc" stop-opacity="0.62"/>
            <stop offset="52%" stop-color="#38bdf8" stop-opacity="0.32"/>
            <stop offset="82%" stop-color="#0284c7" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="108" r="94" fill="url(#${uid}-f2-fb-bg)"/>
        <polygon points="${bolts.join(' ')}" fill="none" stroke="#22d3ee" stroke-width="2.6" stroke-linejoin="round" opacity="0.62"/>
        <circle cx="100" cy="108" r="73" fill="none" stroke="#fef08a" stroke-width="1.8" stroke-dasharray="7 8" opacity="0.65"/>
      </g>`;
    }

    case 'ufoBuddy':
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-ufo-bg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#a7f3d0" stop-opacity="0.46"/>
            <stop offset="58%" stop-color="#818cf8" stop-opacity="0.2"/>
            <stop offset="100%" stop-color="#312e81" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="106" r="90" fill="url(#${uid}-f2-ufo-bg)"/>
        <ellipse cx="100" cy="112" rx="86" ry="24" transform="rotate(-14 100 112)" fill="none" stroke="#34d399" stroke-width="2" stroke-dasharray="5 6" opacity="0.48"/>
      </g>`;

    case 'sakuraBlossoms':
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-sak-bg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fce7f3" stop-opacity="0.72"/>
            <stop offset="58%" stop-color="#fbcfe8" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#f472b6" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="108" r="92" fill="url(#${uid}-f2-sak-bg)"/>
        <!-- Soft pink cherry blossom breeze swirl behind buddy -->
        <path d="M14 164 C46 112 72 44 184 62" fill="none" stroke="#f9a8d4" stroke-width="14" stroke-linecap="round" opacity="0.3"/>
        <path d="M16 74 C68 158 136 168 186 120" fill="none" stroke="#fbcfe8" stroke-width="12" stroke-linecap="round" opacity="0.38"/>
        <path d="M20 156 C56 106 86 52 178 68" fill="none" stroke="#f472b6" stroke-width="2.2" stroke-dasharray="6 8" stroke-linecap="round" opacity="0.46"/>
      </g>`;

    case 'miniOctopus':
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-oct-bg" cx="50%" cy="52%" r="50%">
            <stop offset="0%" stop-color="#a5f3fc" stop-opacity="0.46"/>
            <stop offset="58%" stop-color="#fecdd3" stop-opacity="0.2"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="112" r="88" fill="url(#${uid}-f2-oct-bg)"/>
      </g>`;

    case 'miniDragon':
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-drg-bg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fef08a" stop-opacity="0.54"/>
            <stop offset="52%" stop-color="#fb923c" stop-opacity="0.26"/>
            <stop offset="82%" stop-color="#ef4444" stop-opacity="0.12"/>
            <stop offset="100%" stop-color="#b91c1c" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="108" r="92" fill="url(#${uid}-f2-drg-bg)"/>
      </g>`;

    case 'miniDrone':
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-drn-bg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#bae6fd" stop-opacity="0.52"/>
            <stop offset="56%" stop-color="#38bdf8" stop-opacity="0.2"/>
            <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="108" r="90" fill="url(#${uid}-f2-drn-bg)"/>
        <circle cx="100" cy="108" r="78" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="10 6 3 6" opacity="0.48"/>
        <circle cx="100" cy="108" r="68" fill="none" stroke="#7dd3fc" stroke-width="1.2" opacity="0.42"/>
      </g>`;

    case 'iceSprite': {
      const shards = [];
      const cx = 100;
      const cy = 106;
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const innerR = 66;
        const outerR = i % 2 === 0 ? 88 : 80;
        const spread = 0.085;
        const x0 = cx + Math.cos(a) * innerR;
        const y0 = cy + Math.sin(a) * innerR;
        const xL = cx + Math.cos(a - spread) * (innerR + 9);
        const yL = cy + Math.sin(a - spread) * (innerR + 9);
        const xTip = cx + Math.cos(a) * outerR;
        const yTip = cy + Math.sin(a) * outerR;
        const xR = cx + Math.cos(a + spread) * (innerR + 9);
        const yR = cy + Math.sin(a + spread) * (innerR + 9);
        const fill = i % 2 === 0 ? '#e0f2fe' : '#bae6fd';
        shards.push(`<polygon points="${f1(x0)},${f1(y0)} ${f1(xL)},${f1(yL)} ${f1(xTip)},${f1(yTip)} ${f1(xR)},${f1(yR)}" fill="${fill}" stroke="#0284c7" stroke-width="1.4" stroke-linejoin="round" opacity="0.72"/>`);
      }
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-owl-bg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#f0f9ff" stop-opacity="0.82"/>
            <stop offset="48%" stop-color="#7dd3fc" stop-opacity="0.42"/>
            <stop offset="78%" stop-color="#2563eb" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#1e3a8a" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="106" r="95" fill="url(#${uid}-f2-owl-bg)"/>
        <circle cx="100" cy="106" r="74" fill="none" stroke="#bae6fd" stroke-width="3.2" opacity="0.72"/>
        <circle cx="100" cy="106" r="68" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4 5" opacity="0.7"/>
        ${shards.join('')}
      </g>`;
    }

    default:
      return '';
  }
}

// ==================== FRONT LAYER (OUTER FRAMING MARGINS ONLY) ====================

export function renderFlairFrontPack2SVG(id, uid = 'f2') {
  if (!id || id === 'none') return '';

  switch (id) {
    case 'poogiePig':
      return `<g>
        <defs>
          <clipPath id="${uid}-f2-poogie-clip">
            <ellipse cx="-2" cy="4" rx="11.5" ry="9.5"/>
          </clipPath>
        </defs>
        <!-- Soft meadow ground shadow -->
        <ellipse cx="27" cy="187" rx="15" ry="4" fill="rgba(15,23,42,0.14)"/>
        <!-- Poogie Pajama Piggy Pal in lower-left margin (x: 10..44, y: 132..191) -->
        <g transform="translate(27, 168)">
          <!-- Tiny curly pink piggy tail -->
          <path d="M-12 3 Q-17 1 -15 -3 Q-13 -5 -11 -2" fill="none" stroke="#be185d" stroke-width="2" stroke-linecap="round"/>
          <!-- Four stubby pink trotters -->
          <rect x="-10" y="10" width="4.4" height="6.5" rx="2" fill="#f9a8d4" stroke="#9d174d" stroke-width="1.6"/>
          <rect x="-4" y="11" width="4.4" height="6.5" rx="2" fill="#fbcfe8" stroke="#9d174d" stroke-width="1.6"/>
          <rect x="2" y="11" width="4.4" height="6.5" rx="2" fill="#fbcfe8" stroke="#9d174d" stroke-width="1.6"/>
          <rect x="7" y="10" width="4.4" height="6.5" rx="2" fill="#f9a8d4" stroke="#9d174d" stroke-width="1.6"/>
          <!-- Chubby body in classic blue-and-white striped pajamas -->
          <ellipse cx="-2" cy="4" rx="11.5" ry="9.5" fill="#ffffff"/>
          <g clip-path="url(#${uid}-f2-poogie-clip)">
            <rect x="-14" y="-6" width="4.2" height="22" fill="#2563eb"/>
            <rect x="-5.6" y="-6" width="4.2" height="22" fill="#2563eb"/>
            <rect x="2.8" y="-6" width="4.2" height="22" fill="#2563eb"/>
          </g>
          <ellipse cx="-2" cy="4" rx="11.5" ry="9.5" fill="none" stroke="#1e3a8a" stroke-width="2.1"/>
          <!-- Cute sunny pajama collar trim -->
          <path d="M3 -4 Q7 3 4 11" fill="none" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
          <!-- Floppy back ear -->
          <path d="M1 -12 Q-4 -18 2 -16 Z" fill="#f472b6" stroke="#9d174d" stroke-width="1.5" stroke-linejoin="round"/>
          <!-- Chubby pink piggy head -->
          <circle cx="6.5" cy="-5.5" r="9" fill="#fbcfe8" stroke="#9d174d" stroke-width="2.1"/>
          <!-- Floppy front ear -->
          <path d="M7 -13 Q13 -19 14 -11 Q11 -10 7 -13 Z" fill="#f472b6" stroke="#9d174d" stroke-width="1.6" stroke-linejoin="round"/>
          <!-- Glossy forehead shine -->
          <ellipse cx="4" cy="-10" rx="3" ry="1.5" transform="rotate(-20 4 -10)" fill="#ffffff" opacity="0.7"/>
          <!-- Classic big pink piggy snout -->
          <ellipse cx="13.2" cy="-3.5" rx="4" ry="3.2" fill="#f472b6" stroke="#9d174d" stroke-width="1.7"/>
          <circle cx="12.1" cy="-3.6" r="0.9" fill="#831843"/>
          <circle cx="14.4" cy="-3.6" r="0.9" fill="#831843"/>
          <!-- Happy sparkling eye, rosy cheek & smile -->
          <circle cx="8" cy="-7" r="2.1" fill="#0f172a"/>
          <circle cx="8.6" cy="-7.7" r="0.75" fill="#ffffff"/>
          <circle cx="5.2" cy="-2.5" r="2" fill="#fb7185" opacity="0.65"/>
          <path d="M7.5 -0.8 Q9.8 1.2 11.6 -0.6" stroke="#831843" stroke-width="1.2" fill="none" stroke-linecap="round"/>
        </g>
        <!-- Classic happy Poogie heart floating above -->
        ${heartPath(28, 139, 4.8, '#fb7185', '#9f1239', 1.1)}
        <!-- Lucky charm sparkle accents on right margin -->
        ${sparkleStar(175, 160, 7, '#fde047', '#b45309', 1.2)}
        ${sparkleStar(165, 144, 4.5, '#fbcfe8', '#db2777', 0.9)}
      </g>`;

    case 'palicoBuddy':
      return `<g>
        <!-- Ground shadow -->
        <ellipse cx="173" cy="187" rx="15" ry="4" fill="rgba(15,23,42,0.15)"/>
        <!-- Palico Helper Pal in lower-right margin (x: 155..191, y: 132..191) -->
        <g transform="translate(173, 164)">
          <!-- Curled ginger tabby cat tail -->
          <path d="M8 10 Q17 8 16 -2 Q15 -6 12 -4" fill="none" stroke="#ea580c" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M8 10 Q17 8 16 -2 Q15 -6 12 -4" fill="none" stroke="#9a3412" stroke-width="1.2" stroke-linecap="round"/>
          <!-- Little sturdy kitty paws -->
          <ellipse cx="-4.5" cy="19" rx="3.8" ry="2.8" fill="#fef3c7" stroke="#78350f" stroke-width="1.6"/>
          <ellipse cx="5" cy="19" rx="3.8" ry="2.8" fill="#fef3c7" stroke="#78350f" stroke-width="1.6"/>
          <!-- Mini leather & brass hunter armor tunic -->
          <path d="M-8 1 L8 1 L10 16 Q0 19 -10 16 Z" fill="#16a34a" stroke="#14532d" stroke-width="2" stroke-linejoin="round"/>
          <rect x="-9" y="8" width="18" height="4" rx="1.5" fill="#92400e" stroke="#451a03" stroke-width="1.3"/>
          <rect x="-2.4" y="7.5" width="4.8" height="5" rx="1" fill="#fde047" stroke="#78350f" stroke-width="1.1"/>
          <!-- Cute cream & ginger Palico head -->
          <circle cx="0" cy="-8" r="10.2" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>
          <!-- Pointy kitty ears peeking beneath acorn cap -->
          <polygon points="-9,-14 -12,-23 -4,-17" fill="#fb923c" stroke="#9a3412" stroke-width="1.6" stroke-linejoin="round"/>
          <polygon points="9,-14 12,-23 4,-17" fill="#fb923c" stroke="#9a3412" stroke-width="1.6" stroke-linejoin="round"/>
          <polygon points="-9.6,-15.5 -10.8,-20.2 -6,-17" fill="#fda4af"/>
          <polygon points="9.6,-15.5 10.8,-20.2 6,-17" fill="#fda4af"/>
          <!-- Cream muzzle patch -->
          <ellipse cx="0" cy="-4.5" rx="5.5" ry="3.8" fill="#fffbeb"/>
          <!-- Iconic Monster Hunter Acorn Cap -->
          <path d="M-11.5 -13 C-12 -24 12 -24 11.5 -13 Z" fill="#b45309" stroke="#451a03" stroke-width="1.9" stroke-linejoin="round"/>
          <path d="M-8 -16 L-5 -21 M-2 -15 L1 -22 M4 -15 L7 -20" stroke="#78350f" stroke-width="1.2" stroke-linecap="round"/>
          <rect x="-12" y="-14.5" width="24" height="3.2" rx="1.5" fill="#78350f" stroke="#451a03" stroke-width="1.3"/>
          <!-- Acorn stem & tiny green leaf -->
          <path d="M0 -22 L1 -27" stroke="#451a03" stroke-width="2.4" stroke-linecap="round"/>
          <ellipse cx="5" cy="-24" rx="4.2" ry="2.2" transform="rotate(-18 5 -24)" fill="#4ade80" stroke="#15803d" stroke-width="1.2"/>
          <!-- Bright kitty eyes, pink nose & :3 smile -->
          <circle cx="-4" cy="-8" r="2.1" fill="#0f172a"/>
          <circle cx="-3.3" cy="-8.7" r="0.75" fill="#ffffff"/>
          <circle cx="4" cy="-8" r="2.1" fill="#0f172a"/>
          <circle cx="4.7" cy="-8.7" r="0.75" fill="#ffffff"/>
          <polygon points="0,-6 -1.6,-4.4 1.6,-4.4" fill="#fb7185"/>
          <path d="M-2.6 -3.4 Q-1.2 -1.8 0 -3.4 Q1.2 -1.8 2.6 -3.4" stroke="#78350f" stroke-width="1.2" fill="none" stroke-linecap="round"/>
          <circle cx="-6.6" cy="-5.2" r="1.7" fill="#fb7185" opacity="0.58"/>
          <circle cx="6.6" cy="-5.2" r="1.7" fill="#fb7185" opacity="0.58"/>
          <!-- Tiny round wooden buckler shield held on left -->
          <g transform="translate(-10.5, 7)">
            <circle cx="0" cy="0" r="7.2" fill="#d97706" stroke="#451a03" stroke-width="1.9"/>
            <circle cx="0" cy="0" r="5" fill="#f59e0b" stroke="#92400e" stroke-width="1"/>
            <!-- Tiny paw-pad boss emblem -->
            <circle cx="0" cy="0.8" r="1.8" fill="#fef08a"/>
            <circle cx="-2" cy="-1.6" r="0.9" fill="#fef08a"/>
            <circle cx="0" cy="-2.3" r="0.9" fill="#fef08a"/>
            <circle cx="2" cy="-1.6" r="0.9" fill="#fef08a"/>
          </g>
        </g>
        <!-- Tiny healing herb sprout & sparkle on lower-left margin -->
        <g transform="translate(26, 174)">
          <path d="M0 10 Q-2 0 -7 -6 M0 10 Q1 -2 0 -10 M0 10 Q3 0 8 -5" stroke="#15803d" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <ellipse cx="-7" cy="-6" rx="4.5" ry="2.2" transform="rotate(-32 -7 -6)" fill="#4ade80" stroke="#15803d" stroke-width="1.1"/>
          <ellipse cx="0" cy="-10" rx="2.6" ry="4.6" fill="#22c55e" stroke="#15803d" stroke-width="1.1"/>
          <ellipse cx="8" cy="-5" rx="4.5" ry="2.2" transform="rotate(28 8 -5)" fill="#4ade80" stroke="#15803d" stroke-width="1.1"/>
        </g>
        ${sparkleStar(163, 134, 5, '#fde047', '#b45309', 1)}
      </g>`;

    case 'floatingCorgi':
      return `<g>
        <!-- Cloud Puppy Pal in upper-left margin (x: 10..44, y: 40..92) -->
        <g transform="translate(27, 68)">
          <!-- Fluffy white cloud base -->
          <path d="M-14 14 C-18 14 -18 5 -12 4 C-11 -3 -1 -5 3 0 C8 -4 16 0 15 6 C18 7 17 14 12 14 Z"
            fill="#ffffff" stroke="#60a5fa" stroke-width="2.1" stroke-linejoin="round"/>
          <path d="M-11 11 Q0 13 11 11" stroke="#dbeafe" stroke-width="2.5" stroke-linecap="round" fill="none"/>
          <!-- Iconic big pointy corgi ears -->
          <path d="M-9 -9 L-14 -24 L-2 -15 Z" fill="#f59e0b" stroke="#92400e" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M-9 -12 L-11.8 -20.5 L-4.5 -15 Z" fill="#fda4af"/>
          <path d="M9 -9 L14 -24 L2 -15 Z" fill="#f59e0b" stroke="#92400e" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M9 -12 L11.8 -20.5 L4.5 -15 Z" fill="#fda4af"/>
          <!-- Plump golden corgi head -->
          <ellipse cx="0" cy="-7" rx="11.5" ry="9.8" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>
          <!-- Classic white corgi blaze & fluffy cheeks -->
          <path d="M-2.2 -15.5 Q0 -10 2.2 -15.5 L4.5 -6 C8 -5 9 -1 6 1.5 Q0 4 -6 1.5 C-9 -1 -8 -5 -4.5 -6 Z" fill="#ffffff"/>
          <!-- Sparkling happy puppy eyes -->
          <circle cx="-4.6" cy="-8.2" r="2.1" fill="#0f172a"/>
          <circle cx="-3.9" cy="-8.9" r="0.75" fill="#ffffff"/>
          <circle cx="4.6" cy="-8.2" r="2.1" fill="#0f172a"/>
          <circle cx="5.3" cy="-8.9" r="0.75" fill="#ffffff"/>
          <!-- Rosy cheeks, dark button nose & happy pink tongue -->
          <circle cx="-7.8" cy="-4.6" r="1.8" fill="#fb7185" opacity="0.65"/>
          <circle cx="7.8" cy="-4.6" r="1.8" fill="#fb7185" opacity="0.65"/>
          <ellipse cx="0" cy="-5.2" rx="2.3" ry="1.6" fill="#1e293b"/>
          <path d="M-3 -3.2 Q0 -0.4 3 -3.2" stroke="#78350f" stroke-width="1.3" fill="none" stroke-linecap="round"/>
          <path d="M-1.5 -1.8 Q0 2.4 1.5 -1.8 Z" fill="#fb7185" stroke="#be123c" stroke-width="0.9"/>
          <!-- Tiny golden paws perched on cloud edge -->
          <ellipse cx="-6.5" cy="4.2" rx="3.4" ry="2.4" fill="#fde68a" stroke="#92400e" stroke-width="1.5"/>
          <ellipse cx="6.5" cy="4.2" rx="3.4" ry="2.4" fill="#fde68a" stroke="#92400e" stroke-width="1.5"/>
        </g>
        <!-- Bouncy trailing mini cloudlet below pup -->
        <g transform="translate(22, 102)">
          <path d="M-8 4 C-11 4 -11 -2 -6 -2 C-5 -6 1 -6 3 -2 C6 -3 10 0 9 4 Z" fill="#ffffff" stroke="#93c5fd" stroke-width="1.6" stroke-linejoin="round"/>
        </g>
        <!-- Cute matching mini cloudlet & sparkles in right margin -->
        <g transform="translate(174, 54)">
          <path d="M-10 5 C-14 5 -14 -2 -8 -2 C-6 -8 2 -8 4 -3 C8 -5 13 -1 12 4 C14 5 12 7 9 7 Z" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8" stroke-linejoin="round"/>
        </g>
        ${sparkleStar(170, 32, 6, '#fde047', '#b45309', 1.1)}
        ${sparkleStar(34, 34, 5.5, '#fde047', '#b45309', 1)}
        ${sparkleStar(176, 148, 6.5, '#7dd3fc', '#0284c7', 1.1)}
      </g>`;

    case 'kinsectFire':
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-kin-shell" cx="35%" cy="28%" r="70%">
            <stop offset="0%" stop-color="#fda4af"/>
            <stop offset="45%" stop-color="#ef4444"/>
            <stop offset="100%" stop-color="#991b1b"/>
          </radialGradient>
          <linearGradient id="${uid}-f2-kin-wing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fef08a" stop-opacity="0.92"/>
            <stop offset="52%" stop-color="#fb923c" stop-opacity="0.86"/>
            <stop offset="100%" stop-color="#ef4444" stop-opacity="0.72"/>
          </linearGradient>
          <radialGradient id="${uid}-f2-kin-emb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fef9c3" stop-opacity="1"/>
            <stop offset="45%" stop-color="#fb923c" stop-opacity="0.7"/>
            <stop offset="100%" stop-color="#ef4444" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <!-- Soft warm ember flight trail down right margin -->
        <path d="M174 78 Q162 102 180 124 Q166 146 174 166" fill="none" stroke="#f97316" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round" opacity="0.75"/>
        <circle cx="168" cy="98" r="6" fill="url(#${uid}-f2-kin-emb)"/>
        <circle cx="179" cy="126" r="7" fill="url(#${uid}-f2-kin-emb)"/>
        <circle cx="168" cy="152" r="5.5" fill="url(#${uid}-f2-kin-emb)"/>
        <!-- Fire Kinsect Pal hovering in upper-right margin (x: 155..191, y: 34..78) -->
        <g transform="translate(173, 56)">
          <!-- Translucent fiery wings -->
          <path d="M-2 -2 C-14 -18 -20 -6 -13 4 C-9 8 -4 5 -2 2 Z" fill="url(#${uid}-f2-kin-wing)" stroke="#b91c1c" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="M2 -2 C14 -18 20 -6 13 4 C9 8 4 5 2 2 Z" fill="url(#${uid}-f2-kin-wing)" stroke="#b91c1c" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="M-4 -4 L-12 -6 M4 -4 L12 -6" stroke="#fef9c3" stroke-width="1.1" stroke-linecap="round" opacity="0.85"/>
          <!-- Lower mini flame wings -->
          <ellipse cx="-8" cy="7" rx="5.5" ry="3.2" transform="rotate(-28 -8 7)" fill="#fde047" stroke="#c2410c" stroke-width="1.3" opacity="0.88"/>
          <ellipse cx="8" cy="7" rx="5.5" ry="3.2" transform="rotate(28 8 7)" fill="#fde047" stroke="#c2410c" stroke-width="1.3" opacity="0.88"/>
          <!-- Gold segmented tail tip -->
          <path d="M-4 10 L0 18 L4 10 Z" fill="#fbbf24" stroke="#92400e" stroke-width="1.5" stroke-linejoin="round"/>
          <!-- Shiny ruby armored beetle carapace -->
          <ellipse cx="0" cy="2" rx="7.6" ry="10.2" fill="url(#${uid}-f2-kin-shell)" stroke="#7f1d1d" stroke-width="2"/>
          <line x1="0" y1="-4" x2="0" y2="11.5" stroke="#7f1d1d" stroke-width="1.3"/>
          <!-- Gold thorax collar -->
          <path d="M-6.8 -3 Q0 -6.5 6.8 -3 L5.5 0.5 Q0 -2 -5.5 0.5 Z" fill="#fde047" stroke="#92400e" stroke-width="1.2"/>
          <!-- Cute ruby beetle head & golden kinsect horn -->
          <circle cx="0" cy="-8.5" r="5.2" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.8"/>
          <path d="M-2.2 -13 L0 -20 L2.2 -13 Z" fill="#fde047" stroke="#92400e" stroke-width="1.3" stroke-linejoin="round"/>
          <!-- Glowing golden eyes & glossy highlight -->
          <circle cx="-2.4" cy="-9" r="1.4" fill="#fef08a"/>
          <circle cx="2.4" cy="-9" r="1.4" fill="#fef08a"/>
          <ellipse cx="-2.8" cy="1" rx="1.6" ry="3.8" transform="rotate(14 -2.8 1)" fill="#ffffff" opacity="0.58"/>
        </g>
        <!-- Balancing warm glowing embers in left margin -->
        <circle cx="26" cy="54" r="7.5" fill="url(#${uid}-f2-kin-emb)"/>
        ${sparkleStar(26, 54, 6, '#fde047', '#b45309', 1)}
        <circle cx="20" cy="128" r="6" fill="url(#${uid}-f2-kin-emb)"/>
        ${sparkleStar(28, 154, 7, '#fb923c', '#9a3412', 1.1)}
      </g>`;

    case 'axolotlPal':
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-axo-bub" cx="32%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.88"/>
            <stop offset="55%" stop-color="#bae6fd" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.65"/>
          </radialGradient>
        </defs>
        <!-- Baby Axolotl Pal floating in lower-right margin (x: 155..191, y: 130..186) -->
        <g transform="translate(173, 156)">
          <!-- Cute swimming pink tail with translucent coral dorsal fin -->
          <path d="M5 6 C14 4 17 12 15 20 C12 24 6 20 3 14 Z" fill="#fda4af" stroke="#be185d" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M4 9 C10 9 13 14 11 19" fill="none" stroke="#fbcfe8" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Plump baby axolotl body & tiny stubby limbs -->
          <ellipse cx="0" cy="11" rx="7.6" ry="9.5" fill="#fbcfe8" stroke="#be185d" stroke-width="1.9"/>
          <ellipse cx="-8.5" cy="9" rx="3.4" ry="2.1" transform="rotate(-24 -8.5 9)" fill="#f9a8d4" stroke="#be185d" stroke-width="1.4"/>
          <ellipse cx="8.5" cy="9" rx="3.4" ry="2.1" transform="rotate(24 8.5 9)" fill="#f9a8d4" stroke="#be185d" stroke-width="1.4"/>
          <ellipse cx="-6.5" cy="18.5" rx="3.2" ry="2" transform="rotate(18 -6.5 18.5)" fill="#f9a8d4" stroke="#be185d" stroke-width="1.4"/>
          <ellipse cx="6.5" cy="18.5" rx="3.2" ry="2" transform="rotate(-18 6.5 18.5)" fill="#f9a8d4" stroke="#be185d" stroke-width="1.4"/>
          <!-- Soft pale belly patch -->
          <ellipse cx="0" cy="12" rx="4.2" ry="5.5" fill="#fce7f3"/>
          <!-- Iconic feathery coral-pink gill frills (3 per side) -->
          <g fill="#fb7185" stroke="#9f1239" stroke-width="1.3">
            <ellipse cx="-13" cy="-9.5" rx="4.5" ry="2.2" transform="rotate(28 -13 -9.5)"/>
            <ellipse cx="-14.2" cy="-5" rx="4.5" ry="2.2" transform="rotate(4 -14.2 -5)"/>
            <ellipse cx="-13" cy="-0.5" rx="4.2" ry="2.1" transform="rotate(-22 -13 -0.5)"/>
            <ellipse cx="13" cy="-9.5" rx="4.5" ry="2.2" transform="rotate(-28 13 -9.5)"/>
            <ellipse cx="14.2" cy="-5" rx="4.5" ry="2.2" transform="rotate(-4 14.2 -5)"/>
            <ellipse cx="13" cy="-0.5" rx="4.2" ry="2.1" transform="rotate(22 13 -0.5)"/>
          </g>
          <!-- Big round smiling pink axolotl head -->
          <ellipse cx="0" cy="-5" rx="10.8" ry="9.2" fill="#fbcfe8" stroke="#be185d" stroke-width="2"/>
          <ellipse cx="-3.5" cy="-10" rx="3.2" ry="1.6" transform="rotate(-18 -3.5 -10)" fill="#ffffff" opacity="0.72"/>
          <!-- Wide-set sparkly eyes, rosy cheeks & sweet wide smile -->
          <circle cx="-4.6" cy="-5.2" r="2.1" fill="#0f172a"/>
          <circle cx="-3.9" cy="-5.9" r="0.75" fill="#ffffff"/>
          <circle cx="4.6" cy="-5.2" r="2.1" fill="#0f172a"/>
          <circle cx="5.3" cy="-5.9" r="0.75" fill="#ffffff"/>
          <circle cx="-7.2" cy="-2.2" r="1.9" fill="#fb7185" opacity="0.62"/>
          <circle cx="7.2" cy="-2.2" r="1.9" fill="#fb7185" opacity="0.62"/>
          <path d="M-3.4 -2.2 Q0 1.2 3.4 -2.2" stroke="#9f1239" stroke-width="1.4" fill="none" stroke-linecap="round"/>
        </g>
        <!-- Tiny rising water bubbles in right & left margins -->
        ${bubbleSVG(166, 122, 5.2, `${uid}-f2-axo-bub`, '#0284c7')}
        ${bubbleSVG(178, 102, 6.8, `${uid}-f2-axo-bub`, '#38bdf8')}
        ${bubbleSVG(165, 80, 4.2, `${uid}-f2-axo-bub`, '#0ea5e9')}
        ${bubbleSVG(26, 160, 7.2, `${uid}-f2-axo-bub`, '#38bdf8')}
        ${bubbleSVG(34, 138, 4.8, `${uid}-f2-axo-bub`, '#0284c7')}
        ${bubbleSVG(20, 122, 3.6, `${uid}-f2-axo-bub`, '#38bdf8')}
      </g>`;

    case 'donutFloat':
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-don-cake" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#fde68a"/>
            <stop offset="55%" stop-color="#f59e0b"/>
            <stop offset="100%" stop-color="#b45309"/>
          </radialGradient>
          <radialGradient id="${uid}-f2-don-frost" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#fbcfe8"/>
            <stop offset="52%" stop-color="#f472b6"/>
            <stop offset="100%" stop-color="#db2777"/>
          </radialGradient>
        </defs>
        <!-- Floating glossy pink-frosted sprinkle donut in upper-left margin (x: 11..43, y: 40..72) -->
        <g transform="translate(27, 56)">
          <!-- Golden baked cake ring -->
          <path fill-rule="evenodd" d="M0 -16 A16 16 0 1 0 0 16 A16 16 0 1 0 0 -16 Z M0 -5.6 A5.6 5.6 0 1 1 0 5.6 A5.6 5.6 0 1 1 0 -5.6 Z"
            fill="url(#${uid}-f2-don-cake)" stroke="#92400e" stroke-width="2.1"/>
          <!-- Glossy wavy strawberry-pink frosting layer -->
          <path fill-rule="evenodd" d="M0 -14.5 C6 -14.5 11 -11 13.5 -6 C15 -2 12.5 2 13.5 6 C11 10.5 7 10 4 13 C0 14.5 -3 11 -7 12.5 C-11.5 11 -14.5 6.5 -14 1.5 C-14.5 -3 -12 -6 -13 -9.5 C-10 -13 -5 -14.5 0 -14.5 Z M0 -6.4 A6.4 6.4 0 1 1 0 6.4 A6.4 6.4 0 1 1 0 -6.4 Z"
            fill="url(#${uid}-f2-don-frost)" stroke="#9d174d" stroke-width="1.5" stroke-linejoin="round"/>
          <!-- Glossy icing shine highlight -->
          <path d="M-9.5 -7.5 A11.5 11.5 0 0 1 3 -11.5" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.78"/>
          <!-- Colorful rainbow sprinkles -->
          <line x1="-8" y1="-8" x2="-5" y2="-10" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="4" y1="-10" x2="7.5" y2="-8.5" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="9.5" y1="-2" x2="10.5" y2="1.5" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="5" y1="7.5" x2="8.5" y2="6.5" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="-4" y1="9" x2="-1" y2="10.5" stroke="#c084fc" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="-10.5" y1="2" x2="-9" y2="5.5" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="-10.5" y1="-2.5" x2="-8" y2="-1" stroke="#38bdf8" stroke-width="2.1" stroke-linecap="round"/>
        </g>
        <!-- Mini mint-glazed donut pal in lower-right margin -->
        <g transform="translate(173, 156)">
          <path fill-rule="evenodd" d="M0 -11.5 A11.5 11.5 0 1 0 0 11.5 A11.5 11.5 0 1 0 0 -11.5 Z M0 -4 A4 4 0 1 1 0 4 A4 4 0 1 1 0 -4 Z"
            fill="url(#${uid}-f2-don-cake)" stroke="#92400e" stroke-width="1.8"/>
          <path fill-rule="evenodd" d="M0 -10.2 C5 -10.2 9.5 -6 10 -1 C9.5 4 7 9 1.5 9.5 C-3 9.5 -8.5 7 -9.8 1.5 C-10 -4 -6 -10.2 0 -10.2 Z M0 -4.5 A4.5 4.5 0 1 1 0 4.5 A4.5 4.5 0 1 1 0 -4.5 Z"
            fill="#6ee7b7" stroke="#047857" stroke-width="1.3"/>
          <line x1="-5" y1="-6" x2="-2.5" y2="-7.5" stroke="#f472b6" stroke-width="1.9" stroke-linecap="round"/>
          <line x1="4" y1="-5.5" x2="6.5" y2="-3.5" stroke="#fde047" stroke-width="1.9" stroke-linecap="round"/>
          <line x1="4.5" y1="5" x2="1.5" y2="6.8" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round"/>
          <line x1="-6.5" y1="3" x2="-5" y2="5.5" stroke="#fb7185" stroke-width="1.9" stroke-linecap="round"/>
        </g>
        <!-- Mini sweet sparkles -->
        ${sparkleStar(38, 28, 5.5, '#fde047', '#b45309', 1)}
        ${sparkleStar(20, 140, 6.5, '#f472b6', '#9d174d', 1.1)}
        ${sparkleStar(175, 48, 7.5, '#fde047', '#b45309', 1.2)}
        ${sparkleStar(164, 128, 5, '#38bdf8', '#0369a1', 0.9)}
      </g>`;

    case 'scoutflies': {
      const bugs = [
        { x: 26, y: 40, r: 9.5, tx: 16, ty: 56 },
        { x: 34, y: 84, r: 7.5, tx: 18, ty: 96 },
        { x: 22, y: 144, r: 9, tx: 36, ty: 160 },
        { x: 174, y: 38, r: 9.5, tx: 184, ty: 54 },
        { x: 166, y: 88, r: 8, tx: 182, ty: 102 },
      ];
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-sf-dot" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ecfdf5" stop-opacity="1"/>
            <stop offset="36%" stop-color="#34d399" stop-opacity="0.86"/>
            <stop offset="72%" stop-color="#10b981" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#059669" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <!-- Glowing emerald scoutflies darting in both outer margins -->
        ${bugs.map((b) => `
          <path d="M${b.tx} ${b.ty} Q${b.x} ${b.ty - 4} ${b.x} ${b.y}" fill="none" stroke="#10b981" stroke-width="1.5" stroke-dasharray="2.5 3" stroke-linecap="round" opacity="0.82"/>
          <circle cx="${b.x}" cy="${b.y}" r="${f1(b.r)}" fill="url(#${uid}-f2-sf-dot)"/>
          <ellipse cx="${f1(b.x - 2.6)}" cy="${f1(b.y - 2.4)}" rx="3.2" ry="1.8" transform="rotate(-24 ${f1(b.x - 2.6)} ${f1(b.y - 2.4)})" fill="#d1fae5" stroke="#047857" stroke-width="0.7" opacity="0.92"/>
          <ellipse cx="${f1(b.x + 2.6)}" cy="${f1(b.y - 2.4)}" rx="3.2" ry="1.8" transform="rotate(24 ${f1(b.x + 2.6)} ${f1(b.y - 2.4)})" fill="#d1fae5" stroke="#047857" stroke-width="0.7" opacity="0.92"/>
          <circle cx="${b.x}" cy="${f1(b.y + 0.6)}" r="2.7" fill="#ecfdf5" stroke="#059669" stroke-width="1"/>
        `).join('')}
        <!-- Mini Hunter Scoutfly Cage lantern in lower-right margin (x: 162..184, y: 136..178) -->
        <g transform="translate(173, 158)">
          <circle cx="0" cy="2" r="14" fill="url(#${uid}-f2-sf-dot)"/>
          <path d="M-3 -14 C-3 -19 3 -19 3 -14" fill="none" stroke="#92400e" stroke-width="2" stroke-linecap="round"/>
          <path d="M-7 -11 L7 -11 L9 10 L-9 10 Z" fill="#a7f3d0" stroke="#78350f" stroke-width="1.9" stroke-linejoin="round" opacity="0.9"/>
          <line x1="-3" y1="-11" x2="-3.8" y2="10" stroke="#78350f" stroke-width="1.3"/>
          <line x1="3" y1="-11" x2="3.8" y2="10" stroke="#78350f" stroke-width="1.3"/>
          <rect x="-9" y="-13" width="18" height="3.2" rx="1.4" fill="#d97706" stroke="#78350f" stroke-width="1.3"/>
          <rect x="-10" y="9" width="20" height="3.6" rx="1.5" fill="#d97706" stroke="#78350f" stroke-width="1.3"/>
          <circle cx="-1" cy="0" r="3" fill="#ffffff" opacity="0.92"/>
          <circle cx="3" cy="-3" r="1.6" fill="#ecfdf5"/>
        </g>
        ${sparkleStar(24, 114, 5.5, '#6ee7b7', '#047857', 0.9)}
        ${sparkleStar(180, 122, 5, '#a7f3d0', '#047857', 0.9)}
      </g>`;
    }

    case 'meatRoast':
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-meat-grad" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#fde047"/>
            <stop offset="35%" stop-color="#ea580c"/>
            <stop offset="82%" stop-color="#9a3412"/>
            <stop offset="100%" stop-color="#7c2d12"/>
          </radialGradient>
        </defs>
        <!-- Iconic sizzling Monster Hunter bone-in meat drumstick in right margin (x: 155..191, y: 126..174) -->
        <g transform="translate(173, 152) rotate(-26)">
          <!-- Left protruding cartoon bone -->
          <rect x="-18" y="-3" width="10" height="6" rx="2" fill="#fef9c3" stroke="#78350f" stroke-width="1.7"/>
          <circle cx="-18" cy="-3" r="3" fill="#fef9c3" stroke="#78350f" stroke-width="1.6"/>
          <circle cx="-18" cy="3" r="3" fill="#fef9c3" stroke="#78350f" stroke-width="1.6"/>
          <!-- Right protruding cartoon bone -->
          <rect x="8" y="-3" width="10" height="6" rx="2" fill="#fef9c3" stroke="#78350f" stroke-width="1.7"/>
          <circle cx="18" cy="-3" r="3" fill="#fef9c3" stroke="#78350f" stroke-width="1.6"/>
          <circle cx="18" cy="3" r="3" fill="#fef9c3" stroke="#78350f" stroke-width="1.6"/>
          <!-- Plump roasted golden-brown meat -->
          <ellipse cx="0" cy="0" rx="13.5" ry="9.8" fill="url(#${uid}-f2-meat-grad)" stroke="#451a03" stroke-width="2.1"/>
          <!-- Classic sizzle grill marks -->
          <path d="M-6 -6 L-2 6 M1 -7 L5 6 M-9 -1 L9 -2" stroke="#451a03" stroke-width="1.4" stroke-linecap="round" opacity="0.65"/>
          <!-- Glossy tasty glaze shine -->
          <ellipse cx="-4.5" cy="-4.5" rx="4.2" ry="2" transform="rotate(-12 -4.5 -4.5)" fill="#fef08a" opacity="0.72"/>
        </g>
        <!-- Happy little steam curls rising above the drumstick -->
        <path d="M165 128 Q161 120 166 114 Q170 108 165 102" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.88"/>
        <path d="M165 128 Q161 120 166 114 Q170 108 165 102" fill="none" stroke="#fb923c" stroke-width="1.2" stroke-linecap="round" opacity="0.72"/>
        <path d="M177 124 Q173 116 178 110 Q182 104 177 98" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.88"/>
        <path d="M177 124 Q173 116 178 110 Q182 104 177 98" fill="none" stroke="#fb923c" stroke-width="1.2" stroke-linecap="round" opacity="0.72"/>
        <!-- Cute cozy mini campfire in lower-left margin (x: 13..41, y: 154..188) -->
        <g transform="translate(27, 174)">
          <rect x="-12" y="6" width="24" height="5" rx="2.2" transform="rotate(12 0 8)" fill="#92400e" stroke="#451a03" stroke-width="1.6"/>
          <rect x="-12" y="6" width="24" height="5" rx="2.2" transform="rotate(-12 0 8)" fill="#b45309" stroke="#451a03" stroke-width="1.6"/>
          <path d="M0 -14 C6 -6 10 0 8 7 C6 11 -6 11 -8 7 C-10 0 -6 -6 0 -14 Z" fill="#f97316" stroke="#9a3412" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M0 -7 C3.5 -2 5 2 4 6.5 C2.5 9 -2.5 9 -4 6.5 C-5 2 -3.5 -2 0 -7 Z" fill="#fde047"/>
        </g>
        <!-- "So tasty!" golden sparkles -->
        ${sparkleStar(174, 84, 7.5, '#fde047', '#b45309', 1.2)}
        ${sparkleStar(24, 146, 5.5, '#fde047', '#b45309', 1)}
      </g>`;

    case 'fulgurBugs': {
      const fbugs = [
        { x: 27, y: 50, rot: -14 },
        { x: 25, y: 146, rot: 12 },
        { x: 173, y: 56, rot: 14 },
        { x: 174, y: 148, rot: -12 },
      ];
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-fb-dot" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ecfeff" stop-opacity="1"/>
            <stop offset="40%" stop-color="#22d3ee" stop-opacity="0.82"/>
            <stop offset="76%" stop-color="#0284c7" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <!-- Crackling electric arcs connecting margin fulgurbugs -->
        <polyline points="27,66 20,86 32,96 22,116 27,130" fill="none" stroke="#22d3ee" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <polyline points="27,66 20,86 32,96 22,116 27,130" fill="none" stroke="#ecfeff" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"/>
        <polyline points="173,72 180,92 168,104 178,122 174,132" fill="none" stroke="#22d3ee" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <polyline points="173,72 180,92 168,104 178,122 174,132" fill="none" stroke="#ecfeff" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Zinogre-inspired glowing electric Fulgurbugs -->
        ${fbugs.map((fb) => `
          <g transform="translate(${fb.x}, ${fb.y}) rotate(${fb.rot})">
            <circle cx="0" cy="0" r="14" fill="url(#${uid}-f2-fb-dot)"/>
            <!-- Translucent electric wings -->
            <ellipse cx="-6.5" cy="-3.5" rx="6.2" ry="3.4" transform="rotate(-26 -6.5 -3.5)" fill="#a5f3fc" stroke="#0284c7" stroke-width="1.2" opacity="0.9"/>
            <ellipse cx="6.5" cy="-3.5" rx="6.2" ry="3.4" transform="rotate(26 6.5 -3.5)" fill="#a5f3fc" stroke="#0284c7" stroke-width="1.2" opacity="0.9"/>
            <!-- Sleek cyan & gold Fulgurbug body -->
            <ellipse cx="0" cy="1" rx="4.4" ry="6.2" fill="#06b6d4" stroke="#0c4a6e" stroke-width="1.5"/>
            <path d="M-3.5 0 L3.5 0 M-3 3 L3 3" stroke="#fde047" stroke-width="1.6" stroke-linecap="round"/>
            <circle cx="0" cy="-4.6" r="2.6" fill="#fef08a" stroke="#0c4a6e" stroke-width="1.2"/>
            <path d="M-1.5 -7 L-4 -11 M1.5 -7 L4 -11" stroke="#fef08a" stroke-width="1.2" stroke-linecap="round"/>
          </g>
        `).join('')}
        <!-- Mini gold thunder sparks -->
        ${sparkleStar(37, 98, 5.5, '#fde047', '#0284c7', 1)}
        ${sparkleStar(163, 102, 5.5, '#fde047', '#0284c7', 1)}
      </g>`;
    }

    case 'ufoBuddy':
      return `<g>
        <defs>
          <linearGradient id="${uid}-f2-ufo-beam" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#6ee7b7" stop-opacity="0.65"/>
            <stop offset="100%" stop-color="#34d399" stop-opacity="0.06"/>
          </linearGradient>
          <linearGradient id="${uid}-f2-ufo-hull" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#f8fafc"/>
            <stop offset="55%" stop-color="#cbd5e1"/>
            <stop offset="100%" stop-color="#64748b"/>
          </linearGradient>
          <radialGradient id="${uid}-f2-ufo-dome" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.82"/>
            <stop offset="55%" stop-color="#a5f3fc" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.52"/>
          </radialGradient>
        </defs>
        <!-- Friendly Mini UFO hovering in upper-left margin (x: 10..44, y: 34..92) -->
        <g transform="translate(27, 56)">
          <!-- Soft mint tractor beam cone -->
          <polygon points="-7,8 7,8 13,34 -13,34" fill="url(#${uid}-f2-ufo-beam)"/>
          <!-- Lower mint thruster ring -->
          <ellipse cx="0" cy="7.5" rx="9" ry="3.2" fill="#34d399" stroke="#065f46" stroke-width="1.5"/>
          <!-- Metallic silver saucer body -->
          <ellipse cx="0" cy="3.5" rx="16.5" ry="6.2" fill="url(#${uid}-f2-ufo-hull)" stroke="#334155" stroke-width="2"/>
          <!-- Cute smiling green alien waving inside dome -->
          <path d="M-2.2 -12 L-4.5 -16 M2.2 -12 L4.5 -16" stroke="#15803d" stroke-width="1.3" stroke-linecap="round"/>
          <circle cx="-4.5" cy="-16" r="1.4" fill="#86efac" stroke="#15803d" stroke-width="0.9"/>
          <circle cx="4.5" cy="-16" r="1.4" fill="#86efac" stroke="#15803d" stroke-width="0.9"/>
          <!-- Alien head & waving little arm -->
          <ellipse cx="0" cy="-7" rx="5.5" ry="5" fill="#4ade80" stroke="#15803d" stroke-width="1.4"/>
          <path d="M4.5 -4.5 Q8.5 -7 7.5 -10.5" fill="none" stroke="#4ade80" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="-2" cy="-7.6" r="1.3" fill="#0f172a"/>
          <circle cx="2" cy="-7.6" r="1.3" fill="#0f172a"/>
          <path d="M-2 -4.8 Q0 -3 2 -4.8" stroke="#14532d" stroke-width="1.1" fill="none" stroke-linecap="round"/>
          <!-- Glossy glass cockpit dome -->
          <path d="M-10.5 1.5 C-10.5 -16 10.5 -16 10.5 1.5 Z" fill="url(#${uid}-f2-ufo-dome)" stroke="#0284c7" stroke-width="1.6"/>
          <path d="M-7 -4 A7 7 0 0 1 -1 -10.5" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.88"/>
          <!-- Colorful rim saucer lights -->
          <circle cx="-11" cy="3.5" r="1.8" fill="#fde047" stroke="#92400e" stroke-width="0.8"/>
          <circle cx="-4" cy="5.2" r="1.8" fill="#f472b6" stroke="#9d174d" stroke-width="0.8"/>
          <circle cx="4" cy="5.2" r="1.8" fill="#38bdf8" stroke="#0369a1" stroke-width="0.8"/>
          <circle cx="11" cy="3.5" r="1.8" fill="#34d399" stroke="#065f46" stroke-width="0.8"/>
        </g>
        <!-- Cosmic sparkles & mini star-rings in right margin -->
        ${sparkleStar(174, 46, 8.5, '#fde047', '#b45309', 1.3)}
        ${sparkleStar(166, 108, 6, '#34d399', '#047857', 1)}
        ${sparkleStar(178, 156, 7, '#7dd3fc', '#0369a1', 1.1)}
        <circle cx="164" cy="74" r="2.6" fill="#a7f3d0" stroke="#059669" stroke-width="1"/>
        <circle cx="24" cy="148" r="2.8" fill="#fde047" stroke="#b45309" stroke-width="1"/>
      </g>`;

    case 'sakuraBlossoms':
      return `<g>
        <!-- Crisp 5-petal sakura blossoms & drifting petals in both margins -->
        ${sakuraFlowerSVG(27, 46, 13, -12)}
        ${sakuraPetalSVG(36, 86, 5.2, 28)}
        ${sakuraPetalSVG(17, 114, 5.8, -32)}
        ${sakuraFlowerSVG(26, 152, 11.5, 18)}
        ${sakuraPetalSVG(36, 178, 4.6, 16)}

        ${sakuraFlowerSVG(173, 52, 12.5, 14)}
        ${sakuraPetalSVG(164, 92, 5.4, -26)}
        ${sakuraPetalSVG(181, 118, 5.6, 34)}
        ${sakuraFlowerSVG(173, 150, 12, -16)}
        ${sakuraPetalSVG(164, 176, 4.8, -18)}

        ${sparkleStar(18, 78, 4.6, '#fef08a', '#db2777', 0.9)}
        ${sparkleStar(182, 82, 4.8, '#fef08a', '#db2777', 0.9)}
        <circle cx="38" cy="126" r="2.4" fill="#fbcfe8" stroke="#ec4899" stroke-width="0.9"/>
        <circle cx="162" cy="126" r="2.4" fill="#fbcfe8" stroke="#ec4899" stroke-width="0.9"/>
      </g>`;

    case 'miniOctopus':
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-oct-bub" cx="32%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.88"/>
            <stop offset="55%" stop-color="#bae6fd" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.65"/>
          </radialGradient>
        </defs>
        <!-- Smiling Baby Octopus Pal in lower-left margin (x: 10..44, y: 132..180) -->
        <g transform="translate(27, 156)">
          <!-- Six wiggly curled coral tentacles -->
          <path d="M-8 6 Q-17 10 -15 16 Q-13 19 -10 16" fill="none" stroke="#f43f5e" stroke-width="4.4" stroke-linecap="round"/>
          <path d="M-8 6 Q-17 10 -15 16 Q-13 19 -10 16" fill="none" stroke="#9f1239" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M-4 8 Q-9 18 -4 20 Q0 21 0 17" fill="none" stroke="#fb7185" stroke-width="4.4" stroke-linecap="round"/>
          <path d="M-4 8 Q-9 18 -4 20 Q0 21 0 17" fill="none" stroke="#9f1239" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M4 8 Q9 18 4 20 Q0 21 0 17" fill="none" stroke="#fb7185" stroke-width="4.4" stroke-linecap="round"/>
          <path d="M4 8 Q9 18 4 20 Q0 21 0 17" fill="none" stroke="#9f1239" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M8 6 Q17 10 15 16 Q13 19 10 16" fill="none" stroke="#f43f5e" stroke-width="4.4" stroke-linecap="round"/>
          <path d="M8 6 Q17 10 15 16 Q13 19 10 16" fill="none" stroke="#9f1239" stroke-width="1.2" stroke-linecap="round"/>
          <!-- Tiny pastel suction cup dots -->
          <circle cx="-13" cy="14" r="1.1" fill="#ffe4e6"/>
          <circle cx="-5" cy="18" r="1.1" fill="#ffe4e6"/>
          <circle cx="5" cy="18" r="1.1" fill="#ffe4e6"/>
          <circle cx="13" cy="14" r="1.1" fill="#ffe4e6"/>
          <!-- Big round coral-pink baby octopus head -->
          <circle cx="0" cy="-4" r="12" fill="#fb7185" stroke="#9f1239" stroke-width="2.1"/>
          <ellipse cx="-4.5" cy="-10" rx="3.4" ry="1.8" transform="rotate(-24 -4.5 -10)" fill="#ffffff" opacity="0.65"/>
          <circle cx="5.5" cy="-10" r="1.6" fill="#fda4af"/>
          <circle cx="8" cy="-7.5" r="1.1" fill="#fda4af"/>
          <!-- Big cute sparkly eyes, rosy cheeks & sweet smile -->
          <circle cx="-4.5" cy="-3.5" r="2.6" fill="#0f172a"/>
          <circle cx="-3.6" cy="-4.4" r="0.95" fill="#ffffff"/>
          <circle cx="-5.2" cy="-2.6" r="0.5" fill="#ffffff"/>
          <circle cx="4.5" cy="-3.5" r="2.6" fill="#0f172a"/>
          <circle cx="5.4" cy="-4.4" r="0.95" fill="#ffffff"/>
          <circle cx="3.8" cy="-2.6" r="0.5" fill="#ffffff"/>
          <circle cx="-7.8" cy="0.2" r="2" fill="#fecdd3" opacity="0.8"/>
          <circle cx="7.8" cy="0.2" r="2" fill="#fecdd3" opacity="0.8"/>
          <path d="M-2.4 0.8 Q0 3.2 2.4 0.8" stroke="#881337" stroke-width="1.4" fill="none" stroke-linecap="round"/>
        </g>
        <!-- Floating sea bubbles above octopus -->
        ${bubbleSVG(20, 120, 5.8, `${uid}-f2-oct-bub`, '#0284c7')}
        ${bubbleSVG(34, 102, 4.4, `${uid}-f2-oct-bub`, '#38bdf8')}
        ${bubbleSVG(24, 82, 6.4, `${uid}-f2-oct-bub`, '#0ea5e9')}
        <!-- Mini smiling golden-coral sea star & bubbles in right margin -->
        <g transform="translate(174, 166)">
          <polygon points="0,-11 3,-3.5 11,-3.5 4.8,1.5 7,9.5 0,4.8 -7,9.5 -4.8,1.5 -11,-3.5 -3,-3.5"
            fill="#fbbf24" stroke="#b45309" stroke-width="1.7" stroke-linejoin="round"/>
          <circle cx="-2.4" cy="-1" r="1.2" fill="#78350f"/>
          <circle cx="2.4" cy="-1" r="1.2" fill="#78350f"/>
          <path d="M-1.8 1.6 Q0 3.2 1.8 1.6" stroke="#78350f" stroke-width="1.1" fill="none" stroke-linecap="round"/>
        </g>
        ${bubbleSVG(168, 134, 5.4, `${uid}-f2-oct-bub`, '#38bdf8')}
        ${bubbleSVG(180, 114, 4, `${uid}-f2-oct-bub`, '#0284c7')}
      </g>`;

    case 'miniDragon':
      return `<g>
        <defs>
          <linearGradient id="${uid}-f2-drg-wing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fde047"/>
            <stop offset="100%" stop-color="#f59e0b"/>
          </linearGradient>
        </defs>
        <!-- Pocket Wyvern Pal flapping in upper-right margin (x: 155..191, y: 36..88) -->
        <g transform="translate(173, 60)">
          <!-- Flapping crimson & gold bat-style wyvern wings -->
          <path d="M-5 -2 C-14 -16 -19 -8 -17 4 C-13 2 -10 4 -6 6 Z" fill="url(#${uid}-f2-drg-wing)" stroke="#991b1b" stroke-width="1.9" stroke-linejoin="round"/>
          <path d="M5 -2 C14 -16 19 -8 17 4 C13 2 10 4 6 6 Z" fill="url(#${uid}-f2-drg-wing)" stroke="#991b1b" stroke-width="1.9" stroke-linejoin="round"/>
          <path d="M-6 -2 L-15 -7 M6 -2 L15 -7" stroke="#b91c1c" stroke-width="1.3" stroke-linecap="round"/>
          <!-- Curled barbed spade tail -->
          <path d="M4 12 Q14 14 12 22" fill="none" stroke="#dc2626" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M4 12 Q14 14 12 22" fill="none" stroke="#7f1d1d" stroke-width="1.1" stroke-linecap="round"/>
          <polygon points="12,25 8.5,20 15.5,20" fill="#fbbf24" stroke="#991b1b" stroke-width="1.2" stroke-linejoin="round"/>
          <!-- Chibi crimson dragon body & golden belly scales -->
          <ellipse cx="0" cy="8" rx="7.6" ry="8.5" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>
          <ellipse cx="0" cy="9" rx="4.4" ry="5.6" fill="#fde047"/>
          <path d="M-3.5 7 L3.5 7 M-3.5 10.5 L3.5 10.5" stroke="#d97706" stroke-width="1" stroke-linecap="round"/>
          <!-- Tiny tucked dragon claws -->
          <circle cx="-4.5" cy="15.5" r="2.2" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.3"/>
          <circle cx="4.5" cy="15.5" r="2.2" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.3"/>
          <!-- Tiny cream-gold wyvern horns -->
          <polygon points="-5,-13 -9,-22 -2,-15" fill="#fef08a" stroke="#92400e" stroke-width="1.4" stroke-linejoin="round"/>
          <polygon points="5,-13 9,-22 2,-15" fill="#fef08a" stroke="#92400e" stroke-width="1.4" stroke-linejoin="round"/>
          <!-- Adorable round dragon head -->
          <ellipse cx="0" cy="-6.5" rx="8.8" ry="7.8" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>
          <ellipse cx="-3" cy="-10.5" rx="2.6" ry="1.3" transform="rotate(-18 -3 -10.5)" fill="#ffffff" opacity="0.52"/>
          <!-- Expressive eyes, cute nostrils & happy grin -->
          <circle cx="-3.6" cy="-7.2" r="2" fill="#0f172a"/>
          <circle cx="-3" cy="-7.9" r="0.7" fill="#fef08a"/>
          <circle cx="3.6" cy="-7.2" r="2" fill="#0f172a"/>
          <circle cx="4.2" cy="-7.9" r="0.7" fill="#fef08a"/>
          <circle cx="-1.4" cy="-4.4" r="0.75" fill="#7f1d1d"/>
          <circle cx="1.4" cy="-4.4" r="0.75" fill="#7f1d1d"/>
          <path d="M-3 -2.2 Q0 0.2 3 -2.2" stroke="#7f1d1d" stroke-width="1.3" fill="none" stroke-linecap="round"/>
          <circle cx="-6" cy="-4" r="1.6" fill="#fda4af" opacity="0.72"/>
          <circle cx="6" cy="-4" r="1.6" fill="#fda4af" opacity="0.72"/>
        </g>
        <!-- Tiny playful flame puff & golden sparks in left margin -->
        <g transform="translate(26, 62)">
          <path d="M0 -10 C5 -4 8 1 6 6 C4 9 -4 9 -6 6 C-8 1 -5 -4 0 -10 Z" fill="#f97316" stroke="#9a3412" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M0 -5 C2.5 -1 4 2 3 5 C2 7 -2 7 -3 5 C-4 2 -2.5 -1 0 -5 Z" fill="#fde047"/>
        </g>
        ${sparkleStar(24, 148, 7.5, '#fde047', '#b45309', 1.2)}
        ${sparkleStar(35, 112, 5, '#fb923c', '#9a3412', 1)}
        ${sparkleStar(166, 126, 5.5, '#fde047', '#b45309', 1)}
      </g>`;

    case 'miniDrone':
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-drn-body" cx="35%" cy="28%" r="70%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="68%" stop-color="#e2e8f0"/>
            <stop offset="100%" stop-color="#94a3b8"/>
          </radialGradient>
          <linearGradient id="${uid}-f2-drn-beam" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <!-- Helper Mecha Drone hovering in upper-left margin (x: 10..44, y: 32..88) -->
        <g transform="translate(27, 56)">
          <!-- Glowing cyan thruster jet underneath -->
          <polygon points="-4,13 4,13 7,28 -7,28" fill="url(#${uid}-f2-drn-beam)"/>
          <ellipse cx="0" cy="18" rx="5.5" ry="1.8" fill="none" stroke="#7dd3fc" stroke-width="1.4" opacity="0.85"/>
          <ellipse cx="0" cy="23" rx="3.8" ry="1.3" fill="none" stroke="#bae6fd" stroke-width="1.1" opacity="0.7"/>
          <!-- Mini thruster nozzle -->
          <rect x="-4.5" y="11" width="9" height="3.5" rx="1.4" fill="#475569" stroke="#1e293b" stroke-width="1.4"/>
          <!-- Top scout antenna & glowing cyan beacon -->
          <line x1="0" y1="-12" x2="0" y2="-19" stroke="#475569" stroke-width="2" stroke-linecap="round"/>
          <circle cx="0" cy="-20.5" r="2.6" fill="#22d3ee" stroke="#0369a1" stroke-width="1.3"/>
          <!-- Floating cyan side stabilizer pods -->
          <rect x="-16.5" y="-4" width="4" height="9" rx="2" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.4"/>
          <rect x="12.5" y="-4" width="4" height="9" rx="2" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.4"/>
          <!-- Sleek spherical white robot body -->
          <circle cx="0" cy="0" r="12.5" fill="url(#${uid}-f2-drn-body)" stroke="#334155" stroke-width="2"/>
          <!-- Cyan accent stripe across forehead -->
          <path d="M-8 -8.5 Q0 -11.5 8 -8.5" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
          <!-- Dark glossy LED face visor -->
          <rect x="-8.5" y="-4.8" width="17" height="10.2" rx="5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.4"/>
          <!-- Glowing cyan LED happy eyes & smile -->
          <path d="M-5.5 -0.2 Q-3.8 -2.8 -2 -0.2" fill="none" stroke="#22d3ee" stroke-width="1.7" stroke-linecap="round"/>
          <path d="M2 -0.2 Q3.8 -2.8 5.5 -0.2" fill="none" stroke="#22d3ee" stroke-width="1.7" stroke-linecap="round"/>
          <path d="M-2.6 2.4 Q0 4.4 2.6 2.4" fill="none" stroke="#67e8f9" stroke-width="1.4" stroke-linecap="round"/>
        </g>
        <!-- Floating holographic cyan telemetry accents in right margin -->
        <g transform="translate(173, 52)">
          <polygon points="0,-10 10,0 0,10 -10,0" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6" opacity="0.82"/>
          <circle cx="0" cy="0" r="3" fill="#ffffff" stroke="#0284c7" stroke-width="1.1"/>
        </g>
        <rect x="164" y="100" width="16" height="4" rx="2" fill="#38bdf8" opacity="0.72"/>
        <rect x="168" y="108" width="10" height="3.2" rx="1.6" fill="#7dd3fc" opacity="0.72"/>
        ${sparkleStar(174, 150, 7, '#22d3ee', '#0369a1', 1.1)}
        ${sparkleStar(24, 146, 6, '#38bdf8', '#0c4a6e', 1)}
      </g>`;

    case 'iceSprite':
      return `<g>
        <defs>
          <radialGradient id="${uid}-f2-owl-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>
            <stop offset="52%" stop-color="#7dd3fc" stop-opacity="0.52"/>
            <stop offset="100%" stop-color="#2563eb" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="${uid}-f2-owl-crys" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f0f9ff"/>
            <stop offset="50%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#1d4ed8"/>
          </linearGradient>
        </defs>
        <!-- Frost Snow Owl hovering majestically in upper-right margin (x: 155..191, y: 34..86) -->
        <g transform="translate(173, 60)">
          <!-- Soft luminous sapphire winter halo behind owl -->
          <circle cx="0" cy="0" r="18" fill="url(#${uid}-f2-owl-aura)"/>
          <!-- Floating crystalline ice-perch arc underneath -->
          <polygon points="-11,18 0,23 11,18 0,15" fill="url(#${uid}-f2-owl-crys)" stroke="#1e3a8a" stroke-width="1.3" stroke-linejoin="round"/>
          <!-- Outspread fluffy white & sapphire-tipped wings -->
          <path d="M-8 1 C-17 -3 -19 7 -13 13 C-9 13 -6 10 -6 6 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M8 1 C17 -3 19 7 13 13 C9 13 6 10 6 6 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M-13 8 L-10 10 M13 8 L10 10" stroke="#2563eb" stroke-width="1.6" stroke-linecap="round"/>
          <!-- Fluffy snowy owl body -->
          <ellipse cx="0" cy="6.5" rx="9.5" ry="10.2" fill="#ffffff" stroke="#0369a1" stroke-width="2"/>
          <!-- Delicate sapphire feather flecks on snowy belly -->
          <path d="M-4 6 Q-2 8 0 6 M0 6 Q2 8 4 6 M-3 10.5 Q0 12.5 3 10.5" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-linecap="round"/>
          <!-- Fluffy owl head with cute ear tufts -->
          <path d="M-8 -11 L-11 -18 L-4 -14 Z" fill="#bae6fd" stroke="#0369a1" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="M8 -11 L11 -18 L4 -14 Z" fill="#bae6fd" stroke="#0369a1" stroke-width="1.5" stroke-linejoin="round"/>
          <ellipse cx="0" cy="-7" rx="9.8" ry="8.4" fill="#ffffff" stroke="#0369a1" stroke-width="2"/>
          <!-- Sparkling sapphire ice-crystal crown gem on forehead -->
          <polygon points="0,-17.5 3,-13.5 0,-10.5 -3,-13.5" fill="url(#${uid}-f2-owl-crys)" stroke="#1e3a8a" stroke-width="1.1" stroke-linejoin="round"/>
          <!-- Snowy facial disc & luminous sapphire eyes -->
          <circle cx="-3.8" cy="-6.4" r="3.4" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1"/>
          <circle cx="3.8" cy="-6.4" r="3.4" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1"/>
          <circle cx="-3.8" cy="-6.4" r="2.2" fill="#1e3a8a"/>
          <circle cx="-3.1" cy="-7.2" r="0.85" fill="#ffffff"/>
          <circle cx="3.8" cy="-6.4" r="2.2" fill="#1e3a8a"/>
          <circle cx="4.5" cy="-7.2" r="0.85" fill="#ffffff"/>
          <!-- Cute golden-amber owl beak & soft frosty blush -->
          <polygon points="0,-5.4 -2,-3.2 0,-1.4 2,-3.2" fill="#fbbf24" stroke="#92400e" stroke-width="1.1" stroke-linejoin="round"/>
          <circle cx="-6.6" cy="-3.6" r="1.5" fill="#f9a8d4" opacity="0.6"/>
          <circle cx="6.6" cy="-3.6" r="1.5" fill="#f9a8d4" opacity="0.6"/>
          <!-- Tiny tucked golden talons -->
          <circle cx="-3" cy="16" r="1.6" fill="#fbbf24" stroke="#92400e" stroke-width="1"/>
          <circle cx="3" cy="16" r="1.6" fill="#fbbf24" stroke="#92400e" stroke-width="1"/>
        </g>
        <!-- Faceted ice crystal, delicate snowflakes & sapphire sparkles in margins -->
        <g transform="translate(26, 48)">
          <polygon points="0,-13 7,0 0,13 -7,0" fill="url(#${uid}-f2-owl-crys)" stroke="#1e3a8a" stroke-width="1.6" stroke-linejoin="round"/>
          <line x1="0" y1="-12" x2="0" y2="12" stroke="#ffffff" stroke-width="1.1" opacity="0.78"/>
        </g>
        ${snowflakeMiniSVG(23, 108, 8.5, '#0284c7')}
        ${snowflakeMiniSVG(174, 152, 9.5, '#0284c7')}
        ${sparkleStar(30, 158, 7.5, '#e0f2fe', '#1d4ed8', 1.2)}
        ${sparkleStar(164, 114, 5.5, '#bae6fd', '#0369a1', 1)}
        <circle cx="37" cy="78" r="2.6" fill="#ffffff" stroke="#38bdf8" stroke-width="1.1"/>
        <circle cx="182" cy="126" r="2.4" fill="#ffffff" stroke="#38bdf8" stroke-width="1.1"/>
      </g>`;

    default:
      return '';
  }
}

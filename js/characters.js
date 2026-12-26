// Multi-character cast, 3-slot dress-up catalog, unlock helpers, and SVG renderer

export const CHARACTERS = [
  {
    id: 'sammy',
    name: 'Sammy',
    species: 'Snake',
    title: 'Sammy the Snake',
    tagline: 'Emerald hiss champion!',
    color: '#10b981',
    bg: '#ecfdf5',
    border: '#6ee7b7',
    dark: '#047857',
    cost: 0,
    palette: {
      primary: '#10b981',
      secondary: '#34d399',
      stroke: '#065f46',
      belly: '#fde047',
      accent: '#fb7185',
    },
    anchors: {
      hat: { x: 99, y: 39, scale: 1 },
      eyes: { x: 99, y: 64, scale: 1 },
      neck: { x: 99, y: 112, scale: 1 },
      body: { x: 99, y: 118, scale: 1 },
      helmet: { x: 99, y: 72, r: 50 },
    },
  },
  {
    id: 'sunny',
    name: 'Sunny',
    species: 'Dino',
    title: 'Sunny the Dino',
    tagline: 'Sunny teal trailblazer!',
    color: '#14b8a6',
    bg: '#f0fdfa',
    border: '#5eead4',
    dark: '#0f766e',
    cost: 0,
    palette: {
      primary: '#14b8a6',
      secondary: '#2dd4bf',
      stroke: '#115e59',
      belly: '#fde68a',
      accent: '#f97316',
    },
    anchors: {
      hat: { x: 99, y: 38, scale: 0.98 },
      eyes: { x: 99, y: 64, scale: 1 },
      neck: { x: 99, y: 112, scale: 1.04 },
      body: { x: 99, y: 120, scale: 1.04 },
      helmet: { x: 99, y: 72, r: 52 },
    },
  },
  {
    id: 'sparky',
    name: 'Sparky',
    species: 'Dragon',
    title: 'Sparky the Dragon',
    tagline: 'Sky-blue golden dreamer!',
    color: '#38bdf8',
    bg: '#f0f9ff',
    border: '#7dd3fc',
    dark: '#0369a1',
    cost: 0,
    palette: {
      primary: '#38bdf8',
      secondary: '#7dd3fc',
      stroke: '#0369a1',
      belly: '#fef9c3',
      accent: '#fbbf24',
    },
    anchors: {
      hat: { x: 99, y: 38, scale: 0.95 },
      eyes: { x: 99, y: 64, scale: 1 },
      neck: { x: 99, y: 111, scale: 1.02 },
      body: { x: 99, y: 118, scale: 1.02 },
      helmet: { x: 99, y: 70, r: 54 },
    },
  },
  {
    id: 'socks',
    name: 'Socks',
    species: 'Kitty',
    title: 'Socks the Kitty',
    tagline: 'Cozy peach purr pal!',
    color: '#fb923c',
    bg: '#fff7ed',
    border: '#fdba74',
    dark: '#c2410c',
    cost: 0,
    palette: {
      primary: '#fb923c',
      secondary: '#fdba74',
      stroke: '#9a3412',
      belly: '#fff7ed',
      accent: '#fb7185',
    },
    anchors: {
      hat: { x: 99, y: 40, scale: 0.9 },
      eyes: { x: 99, y: 65, scale: 1 },
      neck: { x: 99, y: 111, scale: 0.98 },
      body: { x: 99, y: 118, scale: 0.98 },
      helmet: { x: 99, y: 70, r: 53 },
    },
  },
  {
    id: 'splash',
    name: 'Splash',
    species: 'Shark',
    title: 'Splash the Shark',
    tagline: 'Big-smile ocean buddy!',
    color: '#0284c7',
    bg: '#e0f2fe',
    border: '#38bdf8',
    dark: '#075985',
    cost: 0,
    palette: {
      primary: '#0284c7',
      secondary: '#38bdf8',
      stroke: '#0c4a6e',
      belly: '#f8fafc',
      accent: '#22d3ee',
    },
    anchors: {
      hat: { x: 99, y: 37, scale: 1 },
      eyes: { x: 99, y: 63, scale: 1.02 },
      neck: { x: 99, y: 112, scale: 1.06 },
      body: { x: 99, y: 119, scale: 1.05 },
      helmet: { x: 99, y: 72, r: 52 },
    },
  },
  {
    id: 'scoot',
    name: 'Scoot',
    species: 'Robot',
    title: 'Scoot the Robot',
    tagline: 'Minty glowing bot pal!',
    color: '#34d399',
    bg: '#f1f5f9',
    border: '#94a3b8',
    dark: '#334155',
    cost: 0,
    palette: {
      primary: '#34d399',
      secondary: '#64748b',
      stroke: '#334155',
      belly: '#e2e8f0',
      accent: '#f43f5e',
    },
    anchors: {
      hat: { x: 99, y: 39, scale: 0.98 },
      eyes: { x: 99, y: 65, scale: 1 },
      neck: { x: 99, y: 112, scale: 1 },
      body: { x: 99, y: 119, scale: 1.02 },
      helmet: { x: 99, y: 72, r: 54 },
    },
  },
];

export const ACCESSORY_SLOTS = [
  { id: 'hat', label: 'Hats' },
  { id: 'eyewear', label: 'Glasses & Masks' },
  { id: 'outfit', label: 'Outfits & Gear' },
];

export const ACCESSORIES = {
  hat: [
    { id: 'none', slot: 'hat', name: 'No Hat', cost: 0, desc: 'Natural look!' },
    { id: 'party', slot: 'hat', name: 'Party Hat', cost: 15, desc: 'Time to celebrate!' },
    { id: 'propeller', slot: 'hat', name: 'Propeller Cap', cost: 25, desc: 'Spinning fun!' },
    { id: 'crown', slot: 'hat', name: 'Royal Crown', cost: 45, desc: 'King of Snake Sounds!' },
    { id: 'pirate', slot: 'hat', name: 'Pirate Hat', cost: 60, desc: 'Ahoy, treasure!' },
    { id: 'chef', slot: 'hat', name: 'Master Chef Hat', cost: 75, desc: 'Cooking crisp words!' },
    { id: 'astronaut', slot: 'hat', name: 'Space Helmet', cost: 95, desc: 'Out of this world!' },
    { id: 'wizard', slot: 'hat', name: 'Wizard Hat', cost: 120, desc: 'Magical S spells!' },
    { id: 'knight', slot: 'hat', name: 'Dragon Knight Helm', cost: 165, desc: 'Brave sound hero!' },
  ],
  eyewear: [
    { id: 'none', slot: 'eyewear', name: 'No Glasses', cost: 0, desc: 'Bright eyes!' },
    { id: 'sunglasses', slot: 'eyewear', name: 'Cool Shades', cost: 30, desc: 'Sssss-super cool!' },
    { id: 'starShades', slot: 'eyewear', name: 'Star Shades', cost: 50, desc: 'Pop-star sparkle!' },
    { id: 'heroMask', slot: 'eyewear', name: 'Super Mask', cost: 70, desc: 'Ready to save the day!' },
    { id: 'snorkel', slot: 'eyewear', name: 'Explorer Goggles', cost: 105, desc: 'Splashy adventure!' },
    { id: 'cyberVisor', slot: 'eyewear', name: 'Laser Visor', cost: 145, desc: 'Future superstar!' },
  ],
  outfit: [
    { id: 'none', slot: 'outfit', name: 'No Outfit', cost: 0, desc: 'Comfy and cozy!' },
    { id: 'bowtie', slot: 'outfit', name: 'Polka Bowtie', cost: 10, desc: 'So fancy!' },
    { id: 'scarf', slot: 'outfit', name: 'Rainbow Scarf', cost: 20, desc: 'Warm and bright!' },
    { id: 'bandana', slot: 'outfit', name: 'Adventure Bandana', cost: 35, desc: 'Trail ready!' },
    { id: 'medal', slot: 'outfit', name: 'Gold Star Medal', cost: 55, desc: 'Champion prize!' },
    { id: 'cape', slot: 'outfit', name: 'Super Hero Cape', cost: 85, desc: 'Ultimate S Hero!' },
    { id: 'wings', slot: 'outfit', name: 'Rainbow Wings', cost: 110, desc: 'Soar sky high!' },
    { id: 'jetpack', slot: 'outfit', name: 'Rocket Jetpack', cost: 150, desc: 'Blast off!' },
    { id: 'royalRobe', slot: 'outfit', name: 'Royal King Robe', cost: 200, desc: 'Ultimate treasure!' },
  ],
};

export const HATS = ACCESSORIES.hat;

export function getCharacterById(id) {
  return CHARACTERS.find((c) => c.id === id) || CHARACTERS[0];
}

export function getAccessoryById(slot, id) {
  const list = ACCESSORIES[slot];
  if (!list) return null;
  return list.find((item) => item.id === id) || list[0];
}

export function getAllUnlockableItems() {
  return [
    ...ACCESSORIES.hat,
    ...ACCESSORIES.eyewear,
    ...ACCESSORIES.outfit,
  ]
    .filter((item) => item.id !== 'none')
    .sort((a, b) => a.cost - b.cost);
}

export function getNewlyUnlockedItems(prevCoins, newCoins) {
  const prev = Number(prevCoins) || 0;
  const next = Number(newCoins) || 0;
  return getAllUnlockableItems().filter((item) => item.cost > prev && item.cost <= next);
}

export function getNextUnlock(totalCoins) {
  const coins = Math.max(0, Number(totalCoins) || 0);
  const all = getAllUnlockableItems();
  const idx = all.findIndex((item) => item.cost > coins);
  if (idx === -1) return null;

  const item = all[idx];
  const prevCost = idx === 0 ? 0 : all[idx - 1].cost;
  const span = Math.max(1, item.cost - prevCost);
  const progressPct = Math.max(0, Math.min(100, Math.round(((coins - prevCost) / span) * 100)));
  return {
    item,
    remaining: item.cost - coins,
    progressPct,
  };
}

function isValidAccessory(slot, id) {
  return Boolean(ACCESSORIES[slot]?.some((item) => item.id === id));
}

export function migrateEquippedFromLegacy(parsedState) {
  const src = parsedState && typeof parsedState === 'object' ? parsedState : {};
  const selectedCharacter = CHARACTERS.some((c) => c.id === src.selectedCharacter)
    ? src.selectedCharacter
    : 'sammy';

  const equipped = { hat: 'none', eyewear: 'none', outfit: 'none' };

  if (src.equipped && typeof src.equipped === 'object') {
    if (isValidAccessory('hat', src.equipped.hat)) equipped.hat = src.equipped.hat;
    if (isValidAccessory('eyewear', src.equipped.eyewear)) equipped.eyewear = src.equipped.eyewear;
    if (isValidAccessory('outfit', src.equipped.outfit)) equipped.outfit = src.equipped.outfit;
  } else if (typeof src.equippedHat === 'string') {
    const legacy = src.equippedHat;
    if (legacy === 'sunglasses') {
      equipped.eyewear = 'sunglasses';
    } else if (legacy === 'cape') {
      equipped.outfit = 'cape';
    } else if (isValidAccessory('hat', legacy)) {
      equipped.hat = legacy;
    }
  }

  return { selectedCharacter, equipped };
}

// ==================== SVG RENDERER ====================

let _charUid = 0;

export function renderCharacterSVG({
  character = 'sammy',
  hat = 'none',
  eyewear = 'none',
  outfit = 'none',
  mood = 'happy',
  className = 'sammy-svg',
} = {}) {
  const char = getCharacterById(character);
  const resolvedHat = getAccessoryById('hat', hat).id;
  const resolvedEyewear = getAccessoryById('eyewear', eyewear).id;
  const resolvedOutfit = getAccessoryById('outfit', outfit).id;
  const uid = `ch${++_charUid}`;
  const a = char.anchors;

  const backOutfitRaw = getBackOutfitMarkup(resolvedOutfit, uid);
  const backOutfit = backOutfitRaw
    ? `<g transform="translate(${a.body.x}, ${a.body.y}) scale(${a.body.scale})">${backOutfitRaw}</g>`
    : '';

  const frontOutfitRaw = getFrontOutfitMarkup(resolvedOutfit, uid);
  const frontOutfit = frontOutfitRaw
    ? `<g transform="translate(${a.neck.x}, ${a.neck.y}) scale(${a.neck.scale})">${frontOutfitRaw}</g>`
    : '';

  const eyewearRaw = getEyewearMarkup(resolvedEyewear, uid);
  const eyewearMarkup = eyewearRaw
    ? `<g transform="translate(${a.eyes.x}, ${a.eyes.y}) scale(${a.eyes.scale})">${eyewearRaw}</g>`
    : '';

  const hatMarkup = resolvedHat === 'astronaut'
    ? getAstronautHelmetMarkup(a.helmet, uid)
    : (() => {
        const raw = getHatMarkup(resolvedHat, uid);
        return raw
          ? `<g transform="translate(${a.hat.x}, ${a.hat.y}) scale(${a.hat.scale})">${raw}</g>`
          : '';
      })();

  const defs = getCharacterDefs(char.id, uid);
  const bodyMarkup = getCharacterBodyMarkup(char.id, uid, resolvedOutfit);
  const headMarkup = getCharacterHeadMarkup(char.id, uid, mood, resolvedHat);

  return `
    <svg class="${className} sammy-mood-${mood} char-${char.id}" viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${char.title}">
      <defs>
        ${defs}
      </defs>

      <!-- Soft ground shadow -->
      <ellipse cx="102" cy="202" rx="64" ry="12" fill="rgba(15, 23, 42, 0.12)"/>

      <!-- Back outfit layer (cape, wings, jetpack, royalRobe) -->
      ${backOutfit}

      <!-- Character body -->
      ${bodyMarkup}

      <!-- Front outfit / neckwear layer -->
      ${frontOutfit}

      <!-- Animated head group -->
      <g class="sammy-head">
        ${headMarkup}
        ${eyewearMarkup}
        ${hatMarkup}
      </g>

      <!-- Cheer sparkles (visible during cheer & celebrate moods) -->
      <g class="sammy-sparkles">
        <path d="M34 48 L37.5 39 L41 48 L50 51.5 L41 55 L37.5 64 L34 55 L25 51.5 Z" fill="#fbbf24"/>
        <path d="M164 42 L166.5 34 L169 42 L177 44.5 L169 47 L166.5 55 L164 47 L156 44.5 Z" fill="#38bdf8"/>
        <path d="M161 90 L163.5 84 L166 90 L172 92.5 L166 95 L163.5 101 L161 95 L155 92.5 Z" fill="#f43f5e"/>
        <circle cx="42" cy="96" r="4" fill="#a855f7" opacity="0.85"/>
      </g>
    </svg>
  `;
}

// ==================== SHARED GRADIENTS ====================

function getCharacterDefs(id, uid) {
  const shared = `
    <linearGradient id="${uid}-gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="50%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#d97706"/>
    </linearGradient>
    <linearGradient id="${uid}-robe" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#dc2626"/>
      <stop offset="60%" stop-color="#b91c1c"/>
      <stop offset="100%" stop-color="#7f1d1d"/>
    </linearGradient>
    <linearGradient id="${uid}-visor" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ec4899"/>
      <stop offset="50%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#22d3ee"/>
    </linearGradient>
  `;

  switch (id) {
    case 'sunny':
      return `${shared}
        <linearGradient id="${uid}-body" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#2dd4bf"/>
          <stop offset="55%" stop-color="#14b8a6"/>
          <stop offset="100%" stop-color="#0d9488"/>
        </linearGradient>
        <linearGradient id="${uid}-belly" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fef3c7"/>
          <stop offset="100%" stop-color="#fde68a"/>
        </linearGradient>`;
    case 'sparky':
      return `${shared}
        <linearGradient id="${uid}-body" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#7dd3fc"/>
          <stop offset="55%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#0284c7"/>
        </linearGradient>
        <linearGradient id="${uid}-belly" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fef9c3"/>
          <stop offset="100%" stop-color="#fde047"/>
        </linearGradient>`;
    case 'socks':
      return `${shared}
        <linearGradient id="${uid}-body" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fdba74"/>
          <stop offset="55%" stop-color="#fb923c"/>
          <stop offset="100%" stop-color="#ea580c"/>
        </linearGradient>
        <linearGradient id="${uid}-belly" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#fff7ed"/>
        </linearGradient>`;
    case 'splash':
      return `${shared}
        <linearGradient id="${uid}-body" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="52%" stop-color="#0284c7"/>
          <stop offset="100%" stop-color="#0369a1"/>
        </linearGradient>
        <linearGradient id="${uid}-belly" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#e0f2fe"/>
        </linearGradient>`;
    case 'scoot':
      return `${shared}
        <linearGradient id="${uid}-body" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f1f5f9"/>
          <stop offset="55%" stop-color="#cbd5e1"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </linearGradient>
        <linearGradient id="${uid}-mint" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#6ee7b7"/>
          <stop offset="60%" stop-color="#34d399"/>
          <stop offset="100%" stop-color="#10b981"/>
        </linearGradient>
        <linearGradient id="${uid}-screen" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>`;
    case 'sammy':
    default:
      return `${shared}
        <linearGradient id="${uid}-body" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#34d399"/>
          <stop offset="55%" stop-color="#10b981"/>
          <stop offset="100%" stop-color="#059669"/>
        </linearGradient>
        <linearGradient id="${uid}-belly" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="100%" stop-color="#fde047"/>
        </linearGradient>`;
  }
}

// ==================== SHARED MOOD EYES & MOUTHS ====================

function getEyesMarkup(mood, stroke, cx = 99, cy = 64, spread = 17, style = 'round') {
  const lx = cx - spread;
  const rx = cx + spread;

  if (mood === 'celebrate') {
    if (style === 'led') {
      return `
        <g class="sammy-eyes">
          <path d="M${lx - 9} ${cy + 2} L${lx - 3} ${cy - 6} L${lx + 3} ${cy + 2} L${lx + 9} ${cy - 6}" stroke="#6ee7b7" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.3"/>
          <path d="M${lx} ${cy - 9} L${lx + 3} ${cy - 3} L${lx + 9} ${cy - 2} L${lx + 4.5} ${cy + 2.5} L${lx + 5.5} ${cy + 9} L${lx} ${cy + 5.5} L${lx - 5.5} ${cy + 9} L${lx - 4.5} ${cy + 2.5} L${lx - 9} ${cy - 2} L${lx - 3} ${cy - 3} Z" fill="#fde047" stroke="#f59e0b" stroke-width="1.5"/>
          <path d="M${rx} ${cy - 9} L${rx + 3} ${cy - 3} L${rx + 9} ${cy - 2} L${rx + 4.5} ${cy + 2.5} L${rx + 5.5} ${cy + 9} L${rx} ${cy + 5.5} L${rx - 5.5} ${cy + 9} L${rx - 4.5} ${cy + 2.5} L${rx - 9} ${cy - 2} L${rx - 3} ${cy - 3} Z" fill="#fde047" stroke="#f59e0b" stroke-width="1.5"/>
        </g>
      `;
    }
    return `
      <g class="sammy-eyes">
        <path d="M${lx} ${cy - 10} L${lx + 3.2} ${cy - 3.2} L${lx + 10.5} ${cy - 2.2} L${lx + 5} ${cy + 3} L${lx + 6.4} ${cy + 10} L${lx} ${cy + 6.4} L${lx - 6.4} ${cy + 10} L${lx - 5} ${cy + 3} L${lx - 10.5} ${cy - 2.2} L${lx - 3.2} ${cy - 3.2} Z" fill="#fde047" stroke="#b45309" stroke-width="2" stroke-linejoin="round"/>
        <path d="M${rx} ${cy - 10} L${rx + 3.2} ${cy - 3.2} L${rx + 10.5} ${cy - 2.2} L${rx + 5} ${cy + 3} L${rx + 6.4} ${cy + 10} L${rx} ${cy + 6.4} L${rx - 6.4} ${cy + 10} L${rx - 5} ${cy + 3} L${rx - 10.5} ${cy - 2.2} L${rx - 3.2} ${cy - 3.2} Z" fill="#fde047" stroke="#b45309" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="${lx - 2.5}" cy="${cy - 2}" r="1.8" fill="#ffffff"/>
        <circle cx="${rx - 2.5}" cy="${cy - 2}" r="1.8" fill="#ffffff"/>
      </g>
    `;
  }

  if (mood === 'cheer') {
    const arcColor = style === 'led' ? '#6ee7b7' : stroke;
    return `
      <g class="sammy-eyes">
        <path d="M${lx - 9} ${cy + 4} Q${lx} ${cy - 9} ${lx + 9} ${cy + 4}" stroke="${arcColor}" stroke-width="5" stroke-linecap="round" fill="none"/>
        <path d="M${rx - 9} ${cy + 4} Q${rx} ${cy - 9} ${rx + 9} ${cy + 4}" stroke="${arcColor}" stroke-width="5" stroke-linecap="round" fill="none"/>
      </g>
    `;
  }

  if (style === 'led') {
    if (mood === 'listen' || mood === 'hiss') {
      return `
        <g class="sammy-eyes">
          <circle cx="${lx}" cy="${cy}" r="9.5" fill="#34d399" opacity="0.28"/>
          <circle cx="${rx}" cy="${cy}" r="9.5" fill="#34d399" opacity="0.28"/>
          <circle cx="${lx}" cy="${cy}" r="7.5" fill="#6ee7b7"/>
          <circle cx="${rx}" cy="${cy}" r="7.5" fill="#6ee7b7"/>
          <circle cx="${lx + 2}" cy="${cy - 2.5}" r="2.5" fill="#ffffff"/>
          <circle cx="${rx + 2}" cy="${cy - 2.5}" r="2.5" fill="#ffffff"/>
          <path d="M${lx - 8} ${cy - 13} Q${lx} ${cy - 16} ${lx + 8} ${cy - 12}" stroke="#6ee7b7" stroke-width="2.5" stroke-linecap="round" fill="none"/>
          <path d="M${rx - 8} ${cy - 12} Q${rx} ${cy - 16} ${rx + 8} ${cy - 13}" stroke="#6ee7b7" stroke-width="2.5" stroke-linecap="round" fill="none"/>
        </g>
      `;
    }
    if (mood === 'nudge') {
      return `
        <g class="sammy-eyes">
          <rect x="${lx - 7}" y="${cy - 5}" width="14" height="11" rx="5.5" fill="#6ee7b7"/>
          <rect x="${rx - 7}" y="${cy - 5}" width="14" height="11" rx="5.5" fill="#6ee7b7"/>
          <circle cx="${lx + 2}" cy="${cy - 2}" r="2" fill="#ffffff"/>
          <circle cx="${rx + 2}" cy="${cy - 2}" r="2" fill="#ffffff"/>
          <path d="M${lx - 7} ${cy - 11} L${lx + 6} ${cy - 13}" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M${rx - 6} ${cy - 13} L${rx + 7} ${cy - 11}" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/>
        </g>
      `;
    }
    return `
      <g class="sammy-eyes">
        <rect x="${lx - 7.5}" y="${cy - 8}" width="15" height="16" rx="7.5" fill="#6ee7b7"/>
        <rect x="${rx - 7.5}" y="${cy - 8}" width="15" height="16" rx="7.5" fill="#6ee7b7"/>
        <circle cx="${lx + 2.5}" cy="${cy - 3}" r="2.6" fill="#ffffff"/>
        <circle cx="${rx + 2.5}" cy="${cy - 3}" r="2.6" fill="#ffffff"/>
      </g>
    `;
  }

  if (mood === 'listen' || mood === 'hiss') {
    return `
      <g class="sammy-eyes">
        <circle cx="${lx}" cy="${cy}" r="11.5" fill="#ffffff" stroke="${stroke}" stroke-width="3"/>
        <circle cx="${rx}" cy="${cy}" r="11.5" fill="#ffffff" stroke="${stroke}" stroke-width="3"/>
        <circle cx="${lx + 1}" cy="${cy - 0.5}" r="6.2" fill="#0f172a"/>
        <circle cx="${rx + 1}" cy="${cy - 0.5}" r="6.2" fill="#0f172a"/>
        <circle cx="${lx + 3.2}" cy="${cy - 3}" r="2.4" fill="#ffffff"/>
        <circle cx="${rx + 3.2}" cy="${cy - 3}" r="2.4" fill="#ffffff"/>
        <path d="M${lx - 9} ${cy - 15} Q${lx} ${cy - 19} ${lx + 8} ${cy - 14}" stroke="${stroke}" stroke-width="2.8" stroke-linecap="round" fill="none"/>
        <path d="M${rx - 8} ${cy - 14} Q${rx} ${cy - 19} ${rx + 9} ${cy - 15}" stroke="${stroke}" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      </g>
    `;
  }

  if (mood === 'nudge') {
    return `
      <g class="sammy-eyes">
        <circle cx="${lx}" cy="${cy + 1}" r="10.5" fill="#ffffff" stroke="${stroke}" stroke-width="3"/>
        <circle cx="${rx}" cy="${cy + 1}" r="10.5" fill="#ffffff" stroke="${stroke}" stroke-width="3"/>
        <circle cx="${lx + 2}" cy="${cy + 2}" r="5.2" fill="#0f172a"/>
        <circle cx="${rx + 2}" cy="${cy + 2}" r="5.2" fill="#0f172a"/>
        <circle cx="${lx + 4}" cy="${cy - 0.5}" r="2" fill="#ffffff"/>
        <circle cx="${rx + 4}" cy="${cy - 0.5}" r="2" fill="#ffffff"/>
        <path d="M${lx - 8} ${cy - 12} Q${lx - 1} ${cy - 15} ${lx + 8} ${cy - 13.5}" stroke="${stroke}" stroke-width="2.8" stroke-linecap="round" fill="none"/>
        <path d="M${rx - 8} ${cy - 13.5} Q${rx + 1} ${cy - 15} ${rx + 8} ${cy - 12}" stroke="${stroke}" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      </g>
    `;
  }

  return `
    <g class="sammy-eyes">
      <circle cx="${lx}" cy="${cy}" r="11" fill="#ffffff" stroke="${stroke}" stroke-width="3"/>
      <circle cx="${rx}" cy="${cy}" r="11" fill="#ffffff" stroke="${stroke}" stroke-width="3"/>
      <circle cx="${lx + 2}" cy="${cy}" r="5.5" fill="#0f172a"/>
      <circle cx="${rx + 2}" cy="${cy}" r="5.5" fill="#0f172a"/>
      <circle cx="${lx + 4}" cy="${cy - 3}" r="2.2" fill="#ffffff"/>
      <circle cx="${rx + 4}" cy="${cy - 3}" r="2.2" fill="#ffffff"/>
    </g>
  `;
}

function getCheeksMarkup(mood, y = 82) {
  const op = mood === 'celebrate' ? 0.72 : mood === 'cheer' ? 0.62 : 0.46;
  const rx = mood === 'celebrate' ? 10 : 8.5;
  return `
    <ellipse cx="68" cy="${y}" rx="${rx}" ry="5.5" fill="#fb7185" opacity="${op}"/>
    <ellipse cx="130" cy="${y}" rx="${rx}" ry="5.5" fill="#fb7185" opacity="${op}"/>
  `;
}

function getMouthMarkup(mood, stroke, variant = 'sammy') {
  if (variant === 'scoot') {
    if (mood === 'listen' || mood === 'hiss') {
      return `
        <path d="M84 86 Q99 93 114 86" stroke="#6ee7b7" stroke-width="3.5" stroke-linecap="round" fill="none"/>
        <path d="M90 89 L108 89" stroke="#e2e8f0" stroke-width="2.5" stroke-dasharray="3 2.5" stroke-linecap="round"/>
      `;
    }
    if (mood === 'celebrate') {
      return `
        <path d="M78 83 Q99 104 120 83 Z" fill="#f43f5e" stroke="#6ee7b7" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M86 84 Q99 90 112 84" fill="#ffffff"/>
      `;
    }
    if (mood === 'cheer') {
      return `
        <path d="M81 84 Q99 100 117 84 Z" fill="#6ee7b7" stroke="#34d399" stroke-width="2" stroke-linejoin="round"/>
      `;
    }
    if (mood === 'nudge') {
      return `<path d="M88 88 Q99 92 110 88" stroke="#fde047" stroke-width="3.5" stroke-linecap="round" fill="none"/>`;
    }
    return `<path d="M83 84 Q99 96 115 84" stroke="#6ee7b7" stroke-width="3.8" stroke-linecap="round" fill="none"/>`;
  }

  if (variant === 'splash') {
    if (mood === 'listen' || mood === 'hiss') {
      return `
        <path d="M80 86 Q99 100 118 86 Z" fill="#0f172a" stroke="${stroke}" stroke-width="2.8" stroke-linejoin="round"/>
        <polygon points="85,87 89,93 93,87 99,93 105,87 109,93 113,87" fill="#ffffff"/>
        <path d="M93 98 Q99 102 105 98" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round" fill="none" class="sammy-tongue-hiss"/>
      `;
    }
    if (mood === 'celebrate') {
      return `
        <path d="M76 83 Q99 111 122 83 Z" fill="#f43f5e" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="83,84 87,90 91,84 95,90 99,84 103,90 107,84 111,90 115,84" fill="#ffffff"/>
      `;
    }
    if (mood === 'cheer') {
      return `
        <path d="M79 84 Q99 105 119 84 Z" fill="#f43f5e" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="85,85 90,91 95,85 99,91 103,85 108,91 113,85" fill="#ffffff"/>
      `;
    }
    if (mood === 'nudge') {
      return `
        <path d="M86 88 Q99 95 112 88" stroke="${stroke}" stroke-width="3.6" stroke-linecap="round" fill="none"/>
        <polygon points="94,90 99,95 104,90" fill="#ffffff"/>
      `;
    }
    return `
      <path d="M80 84 Q99 102 118 84" stroke="${stroke}" stroke-width="3.8" fill="#ffffff" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M87 88 L91 93 L95 88 M103 88 L107 93 L111 88" stroke="${stroke}" stroke-width="1.8" fill="none" stroke-linejoin="round"/>
    `;
  }

  if (variant === 'socks') {
    if (mood === 'listen' || mood === 'hiss') {
      return `
        <path d="M86 88 Q99 94 112 88" stroke="${stroke}" stroke-width="3.2" fill="#ffffff" stroke-linecap="round"/>
        <path d="M99 92 L99 99" stroke="#fb7185" stroke-width="3" stroke-linecap="round" class="sammy-tongue-hiss"/>
      `;
    }
    if (mood === 'celebrate') {
      return `
        <path d="M81 85 Q99 108 117 85 Z" fill="#f43f5e" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M88 86 Q99 91 110 86" fill="#ffffff"/>
      `;
    }
    if (mood === 'cheer') {
      return `
        <path d="M84 85 Q99 103 114 85 Z" fill="#fb7185" stroke="${stroke}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M89 86 Q99 90 109 86" fill="#ffffff"/>
      `;
    }
    if (mood === 'nudge') {
      return `<path d="M90 88 Q95 94 99 88 Q103 94 108 88" stroke="${stroke}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    }
    return `
      <path d="M99 83 L99 87 M87 86 Q93 95 99 87 Q105 95 111 86" stroke="${stroke}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    `;
  }

  // Sammy, Sunny, Sparky
  if (mood === 'listen' || mood === 'hiss') {
    const tongue = variant === 'sammy'
      ? `<path d="M99 93 L99 102 M99 100 L95 106 M99 100 L103 106" stroke="#f43f5e" stroke-width="2.8" stroke-linecap="round" fill="none" class="sammy-tongue-hiss"/>`
      : `<path d="M99 92 L99 100" stroke="#fb7185" stroke-width="3" stroke-linecap="round" class="sammy-tongue-hiss"/>`;
    return `
      <path d="M84 88 Q99 95 114 88" stroke="${stroke}" stroke-width="3.4" fill="#ffffff" stroke-linecap="round"/>
      ${tongue}
    `;
  }
  if (mood === 'celebrate') {
    return `
      <path d="M78 84 Q99 111 120 84 Z" fill="#f43f5e" stroke="${stroke}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M85 85 Q99 92 113 85" fill="#ffffff"/>
      <path d="M90 98 Q99 104 108 98" fill="#fda4af" opacity="0.7"/>
    `;
  }
  if (mood === 'cheer') {
    return `
      <path d="M82 86 Q99 105 116 86 Z" fill="#fb7185" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M88 87 Q99 92 110 87" fill="#ffffff"/>
    `;
  }
  if (mood === 'nudge') {
    return `<path d="M86 90 Q99 97 112 90" stroke="${stroke}" stroke-width="3.6" stroke-linecap="round" fill="none"/>`;
  }
  return `<path d="M81 86 Q99 102 117 86" stroke="${stroke}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
}

// ==================== CHARACTER BODIES ====================

function getCharacterBodyMarkup(id, uid, outfit) {
  switch (id) {
    case 'sunny':
      return `
        <!-- Sweeping dino tail + sunny orange spikes -->
        <path d="M126 164 Q168 164 182 138 Q186 130 176 134 Q158 148 124 148 Z"
          fill="url(#${uid}-body)" stroke="#115e59" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="146,149 152,136 159,147" fill="#f97316" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="160,144 167,132 172,140" fill="#fb923c" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/>
        <!-- Chunky back legs -->
        <ellipse cx="70" cy="186" rx="18" ry="13" fill="#0d9488" stroke="#115e59" stroke-width="3.8"/>
        <ellipse cx="128" cy="186" rx="18" ry="13" fill="#0d9488" stroke="#115e59" stroke-width="3.8"/>
        <!-- Main plump dino torso -->
        <path d="M62 178 C54 144 64 106 99 106 C134 106 144 144 136 178 C132 192 118 196 99 196 C80 196 66 192 62 178 Z"
          fill="url(#${uid}-body)" stroke="#115e59" stroke-width="4" stroke-linejoin="round"/>
        <!-- Soft cream tummy patch -->
        <ellipse cx="99" cy="154" rx="24" ry="30" fill="url(#${uid}-belly)"/>
        <path d="M84 142 Q99 138 114 142" stroke="#f59e0b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M81 156 Q99 152 117 156" stroke="#f59e0b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M84 170 Q99 166 114 170" stroke="#f59e0b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <!-- Cute waving little dino arms -->
        <path d="M68 128 C52 126 46 138 56 146 C62 150 69 144 72 138" fill="url(#${uid}-body)" stroke="#115e59" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M130 128 C146 126 152 138 142 146 C136 150 129 144 126 138" fill="url(#${uid}-body)" stroke="#115e59" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Little cream toes -->
        <circle cx="62" cy="191" r="4" fill="#fef3c7" stroke="#115e59" stroke-width="2"/>
        <circle cx="71" cy="193" r="4" fill="#fef3c7" stroke="#115e59" stroke-width="2"/>
        <circle cx="127" cy="193" r="4" fill="#fef3c7" stroke="#115e59" stroke-width="2"/>
        <circle cx="136" cy="191" r="4" fill="#fef3c7" stroke="#115e59" stroke-width="2"/>
        <!-- Cute side spots -->
        <circle cx="73" cy="166" r="4.5" fill="#f97316" opacity="0.65"/>
        <circle cx="126" cy="164" r="5" fill="#f97316" opacity="0.65"/>
      `;

    case 'sparky': {
      // Hide tiny default wings only when big rainbow wings outfit is equipped
      const tinyWings = outfit === 'wings'
        ? ''
        : `
          <path d="M74 128 Q42 104 34 128 Q44 134 50 144 Q62 138 72 148 Z"
            fill="url(#${uid}-gold)" stroke="#b45309" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M124 128 Q156 104 164 128 Q154 134 148 144 Q136 138 126 148 Z"
            fill="url(#${uid}-gold)" stroke="#b45309" stroke-width="3.2" stroke-linejoin="round"/>
        `;
      return `
        ${tinyWings}
        <!-- Bouncy dragon tail with golden flame tuft -->
        <path d="M128 166 Q168 172 178 142 Q180 134 170 140 Q154 156 126 150 Z"
          fill="url(#${uid}-body)" stroke="#0369a1" stroke-width="4" stroke-linejoin="round"/>
        <path d="M174 136 Q180 120 186 134 Q188 146 175 144 Z" fill="#fbbf24" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M177 137 Q180 128 183 136" fill="#f97316"/>
        <!-- Seated dragon feet -->
        <ellipse cx="72" cy="187" rx="18" ry="12" fill="#0284c7" stroke="#0369a1" stroke-width="3.6"/>
        <ellipse cx="126" cy="187" rx="18" ry="12" fill="#0284c7" stroke="#0369a1" stroke-width="3.6"/>
        <!-- Dragon torso -->
        <path d="M64 176 C56 142 66 106 99 106 C132 106 142 142 134 176 C129 192 117 196 99 196 C81 196 69 192 64 176 Z"
          fill="url(#${uid}-body)" stroke="#0369a1" stroke-width="4" stroke-linejoin="round"/>
        <!-- Plated golden belly -->
        <ellipse cx="99" cy="154" rx="22" ry="30" fill="url(#${uid}-belly)"/>
        <path d="M82 138 Q99 144 116 138" stroke="#f59e0b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <path d="M80 152 Q99 158 118 152" stroke="#f59e0b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <path d="M83 166 Q99 172 115 166" stroke="#f59e0b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <!-- Friendly dragon paws -->
        <path d="M69 130 C56 130 52 144 62 150 C68 152 72 146 74 140" fill="url(#${uid}-body)" stroke="#0369a1" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M129 130 C142 130 146 144 136 150 C130 152 126 146 124 140" fill="url(#${uid}-body)" stroke="#0369a1" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Golden foot claws -->
        <circle cx="64" cy="191" r="3.6" fill="#fef08a" stroke="#b45309" stroke-width="1.8"/>
        <circle cx="72" cy="193" r="3.6" fill="#fef08a" stroke="#b45309" stroke-width="1.8"/>
        <circle cx="126" cy="193" r="3.6" fill="#fef08a" stroke="#b45309" stroke-width="1.8"/>
        <circle cx="134" cy="191" r="3.6" fill="#fef08a" stroke="#b45309" stroke-width="1.8"/>
      `;
    }

    case 'socks':
      return `
        <!-- Curled ginger kitty tail with white sock tip -->
        <path d="M128 166 C164 168 182 142 172 124 C166 114 156 120 160 130 C166 144 154 154 126 152"
          fill="none" stroke="#9a3412" stroke-width="17" stroke-linecap="round"/>
        <path d="M128 166 C164 168 182 142 172 124 C166 114 156 120 160 130 C166 144 154 154 126 152"
          fill="none" stroke="#fb923c" stroke-width="10.5" stroke-linecap="round"/>
        <circle cx="164" cy="122" r="6" fill="#ffffff" stroke="#9a3412" stroke-width="2.6"/>
        <!-- Fluffy ginger body -->
        <path d="M62 176 C54 142 66 106 99 106 C132 106 144 142 136 176 C132 192 118 196 99 196 C80 196 66 192 62 176 Z"
          fill="url(#${uid}-body)" stroke="#9a3412" stroke-width="4" stroke-linejoin="round"/>
        <!-- White chest bib -->
        <path d="M78 118 Q99 112 120 118 C126 138 124 168 99 180 C74 168 72 138 78 118 Z"
          fill="url(#${uid}-belly)"/>
        <!-- Subtle ginger tiger stripes -->
        <path d="M62 146 Q70 144 74 148" stroke="#c2410c" stroke-width="3.2" stroke-linecap="round" fill="none" opacity="0.65"/>
        <path d="M60 158 Q68 156 72 160" stroke="#c2410c" stroke-width="3.2" stroke-linecap="round" fill="none" opacity="0.65"/>
        <path d="M136 146 Q128 144 124 148" stroke="#c2410c" stroke-width="3.2" stroke-linecap="round" fill="none" opacity="0.65"/>
        <path d="M138 158 Q130 156 126 160" stroke="#c2410c" stroke-width="3.2" stroke-linecap="round" fill="none" opacity="0.65"/>
        <!-- Front legs with white socks -->
        <path d="M76 146 L76 184 C76 192 92 192 92 184 L92 146" fill="url(#${uid}-body)" stroke="#9a3412" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M106 146 L106 184 C106 192 122 192 122 184 L122 146" fill="url(#${uid}-body)" stroke="#9a3412" stroke-width="3.2" stroke-linecap="round"/>
        <!-- White sock cuffs & paws -->
        <path d="M75 174 L93 174 L93 185 C93 193 75 193 75 185 Z" fill="#ffffff" stroke="#9a3412" stroke-width="3"/>
        <path d="M105 174 L123 174 L123 185 C123 193 105 193 105 185 Z" fill="#ffffff" stroke="#9a3412" stroke-width="3"/>
        <ellipse cx="64" cy="186" rx="13" ry="10" fill="#ffffff" stroke="#9a3412" stroke-width="3.2"/>
        <ellipse cx="134" cy="186" rx="13" ry="10" fill="#ffffff" stroke="#9a3412" stroke-width="3.2"/>
        <path d="M81 186 L81 190 M87 186 L87 190 M111 186 L111 190 M117 186 L117 190" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
      `;

    case 'splash':
      return `
        <!-- Big joyful shark tail fin -->
        <path d="M132 158 Q162 154 172 128 Q176 148 164 162 Q182 174 176 188 Q154 180 132 170 Z"
          fill="url(#${uid}-body)" stroke="#0c4a6e" stroke-width="4" stroke-linejoin="round"/>
        <!-- Cute back dorsal fin peeking -->
        <path d="M126 118 Q144 96 148 128 Z" fill="#0369a1" stroke="#0c4a6e" stroke-width="3.5" stroke-linejoin="round"/>
        <!-- Side flipper fins waving -->
        <path d="M64 134 Q36 122 34 148 Q50 158 66 154 Z"
          fill="url(#${uid}-body)" stroke="#0c4a6e" stroke-width="3.8" stroke-linejoin="round"/>
        <path d="M134 134 Q162 122 164 148 Q148 158 132 154 Z"
          fill="url(#${uid}-body)" stroke="#0c4a6e" stroke-width="3.8" stroke-linejoin="round"/>
        <!-- Plump ocean-blue shark torso -->
        <path d="M62 174 C52 138 64 104 99 104 C134 104 146 138 136 174 C130 194 116 198 99 198 C82 198 68 194 62 174 Z"
          fill="url(#${uid}-body)" stroke="#0c4a6e" stroke-width="4" stroke-linejoin="round"/>
        <!-- Bright white shark belly -->
        <path d="M74 118 Q99 112 124 118 C132 146 128 182 99 194 C70 182 66 146 74 118 Z"
          fill="url(#${uid}-belly)"/>
        <!-- Friendly little fin highlights & water droplets -->
        <path d="M72 130 Q74 142 70 154" stroke="#bae6fd" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.6"/>
        <circle cx="48" cy="176" r="4" fill="#7dd3fc" opacity="0.6"/>
        <circle cx="152" cy="182" r="3.2" fill="#38bdf8" opacity="0.55"/>
        <!-- Cute side gill arcs -->
        <path d="M66 122 Q70 126 67 131" stroke="#0c4a6e" stroke-width="2.6" stroke-linecap="round" fill="none"/>
        <path d="M132 122 Q128 126 131 131" stroke="#0c4a6e" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      `;

    case 'scoot':
      return `
        <!-- Cute articulated robot arms -->
        <path d="M60 128 L42 134" stroke="#334155" stroke-width="10" stroke-linecap="round"/>
        <path d="M60 128 L42 134" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M36 125 A10 10 0 1 0 36 143" fill="none" stroke="#34d399" stroke-width="5" stroke-linecap="round"/>
        <path d="M138 128 L156 134" stroke="#334155" stroke-width="10" stroke-linecap="round"/>
        <path d="M138 128 L156 134" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M162 125 A10 10 0 1 1 162 143" fill="none" stroke="#34d399" stroke-width="5" stroke-linecap="round"/>
        <!-- Little robot feet & legs -->
        <rect x="74" y="176" width="18" height="16" rx="5" fill="#64748b" stroke="#334155" stroke-width="3.2"/>
        <rect x="106" y="176" width="18" height="16" rx="5" fill="#64748b" stroke="#334155" stroke-width="3.2"/>
        <rect x="68" y="186" width="28" height="12" rx="6" fill="url(#${uid}-mint)" stroke="#334155" stroke-width="3.2"/>
        <rect x="102" y="186" width="28" height="12" rx="6" fill="url(#${uid}-mint)" stroke="#334155" stroke-width="3.2"/>
        <!-- Rounded friendly silver chassis -->
        <rect x="59" y="109" width="80" height="71" rx="22" fill="url(#${uid}-body)" stroke="#334155" stroke-width="4"/>
        <!-- Mint shoulder accents -->
        <path d="M62 124 Q62 111 76 111 L122 111 Q136 111 136 124" fill="none" stroke="#34d399" stroke-width="5" stroke-linecap="round"/>
        <!-- Chest heart display screen (positioned low enough so neckwear never hides the heart!) -->
        <rect x="72" y="130" width="54" height="39" rx="10" fill="url(#${uid}-screen)" stroke="#334155" stroke-width="3"/>
        <!-- Glowing heart -->
        <path d="M99 162 C99 162 84 152 84 143 C84 138 89 135 94 138 C96.5 139.5 99 142 99 142 C99 142 101.5 139.5 104 138 C109 135 114 138 114 143 C114 152 99 162 99 162 Z"
          fill="#fb7185" stroke="#f43f5e" stroke-width="1.5"/>
        <path d="M90 142 Q92 139.5 95 141" stroke="#fecdd3" stroke-width="2" stroke-linecap="round" fill="none"/>
        <!-- Cute corner bolts -->
        <circle cx="67" cy="171" r="2.5" fill="#475569"/>
        <circle cx="131" cy="171" r="2.5" fill="#475569"/>
      `;

    case 'sammy':
    default:
      return `
        <!-- Coiled tail back -->
        <path d="M148 164 C172 162 184 146 178 134 C174 126 164 130 162 138 C160 146 150 149 140 150"
          fill="url(#${uid}-body)" stroke="#065f46" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Little cute rattle/tail tip -->
        <circle cx="177" cy="131" r="5" fill="#fde047" stroke="#065f46" stroke-width="2.5"/>
        <!-- Main snake coils -->
        <path d="M54 188 C32 188 28 160 54 156 L142 156 C168 156 168 188 140 188 Z"
          fill="url(#${uid}-body)" stroke="#065f46" stroke-width="4" stroke-linejoin="round"/>
        <path d="M62 188 C52 188 52 168 68 168 L132 168 C148 168 148 188 136 188 Z"
          fill="url(#${uid}-belly)" opacity="0.9"/>
        <!-- Upright neck -->
        <path d="M74 162 C66 130 70 100 84 86 C98 72 122 86 118 118 C115 138 116 152 118 162 Z"
          fill="url(#${uid}-body)" stroke="#065f46" stroke-width="4" stroke-linejoin="round"/>
        <!-- Belly stripe on neck -->
        <path d="M84 158 C80 132 82 112 92 98 C99 94 105 104 102 128 C100 142 100 152 102 158 Z"
          fill="url(#${uid}-belly)" opacity="0.92"/>
        <!-- Cute belly stripes -->
        <path d="M83 116 Q93 113 102 116" stroke="#eab308" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M81 130 Q92 127 101 130" stroke="#eab308" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M81 144 Q92 141 101 144" stroke="#eab308" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <!-- Cute spots on coils -->
        <ellipse cx="52" cy="170" rx="7" ry="5" fill="#047857" opacity="0.45"/>
        <ellipse cx="144" cy="169" rx="8" ry="5" fill="#047857" opacity="0.45"/>
        <ellipse cx="110" cy="144" rx="5" ry="4" fill="#047857" opacity="0.4"/>
      `;
  }
}

// ==================== CHARACTER HEADS ====================

function getCharacterHeadMarkup(id, uid, mood, resolvedHat) {
  switch (id) {
    case 'sunny':
      return `
        <!-- Cute sunny orange dino side-crest plates -->
        <polygon points="56,64 44,56 54,48" fill="#f97316" stroke="#9a3412" stroke-width="2.6" stroke-linejoin="round"/>
        <polygon points="142,64 154,56 144,48" fill="#f97316" stroke="#9a3412" stroke-width="2.6" stroke-linejoin="round"/>
        ${resolvedHat === 'none' || resolvedHat === 'astronaut'
          ? `<polygon points="88,40 99,25 110,40" fill="#f97316" stroke="#9a3412" stroke-width="2.8" stroke-linejoin="round"/>`
          : ''}
        <!-- Friendly dino head -->
        <ellipse cx="99" cy="74" rx="44" ry="37" fill="url(#${uid}-body)" stroke="#115e59" stroke-width="4"/>
        <ellipse cx="86" cy="50" rx="18" ry="8" fill="#5eead4" opacity="0.5" transform="rotate(-12 86 50)"/>
        <!-- Cream cheek-snout hint -->
        <ellipse cx="99" cy="89" rx="22" ry="11" fill="#fef3c7" opacity="0.45"/>
        ${getCheeksMarkup(mood, 82)}
        ${getEyesMarkup(mood, '#115e59', 99, 64, 17, 'round')}
        ${getMouthMarkup(mood, '#115e59', 'sunny')}
        <circle cx="93" cy="76" r="2.4" fill="#115e59"/>
        <circle cx="105" cy="76" r="2.4" fill="#115e59"/>
      `;

    case 'sparky':
      return `
        <!-- Cute curved golden dragon horns wide enough for hats -->
        <path d="M68 50 Q58 32 67 26 Q75 33 78 46 Z" fill="url(#${uid}-gold)" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>
        <path d="M130 50 Q140 32 131 26 Q123 33 120 46 Z" fill="url(#${uid}-gold)" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>
        <!-- Little sky-blue cheek fins -->
        <polygon points="56,76 42,72 55,86" fill="#0ea5e9" stroke="#0369a1" stroke-width="2.6" stroke-linejoin="round"/>
        <polygon points="142,76 156,72 143,86" fill="#0ea5e9" stroke="#0369a1" stroke-width="2.6" stroke-linejoin="round"/>
        <!-- Friendly dragon head -->
        <ellipse cx="99" cy="74" rx="44" ry="37" fill="url(#${uid}-body)" stroke="#0369a1" stroke-width="4"/>
        <ellipse cx="86" cy="50" rx="18" ry="8" fill="#bae6fd" opacity="0.6" transform="rotate(-12 86 50)"/>
        <!-- Cream muzzle glow -->
        <ellipse cx="99" cy="88" rx="20" ry="10" fill="#fef9c3" opacity="0.5"/>
        ${getCheeksMarkup(mood, 82)}
        ${getEyesMarkup(mood, '#0369a1', 99, 64, 17, 'round')}
        ${getMouthMarkup(mood, '#0369a1', 'sparky')}
        <circle cx="92" cy="76" r="2.6" fill="#0369a1"/>
        <circle cx="106" cy="76" r="2.6" fill="#0369a1"/>
      `;

    case 'socks':
      return `
        <!-- Perky ginger kitty ears with soft pink inner ear -->
        <path d="M58 58 L54 24 L84 42 Z" fill="url(#${uid}-body)" stroke="#9a3412" stroke-width="3.8" stroke-linejoin="round"/>
        <path d="M62 50 L60 33 L76 43 Z" fill="#fda4af"/>
        <path d="M140 58 L144 24 L114 42 Z" fill="url(#${uid}-body)" stroke="#9a3412" stroke-width="3.8" stroke-linejoin="round"/>
        <path d="M136 50 L138 33 L122 43 Z" fill="#fda4af"/>
        <!-- Round kitty face -->
        <ellipse cx="99" cy="75" rx="44" ry="36" fill="url(#${uid}-body)" stroke="#9a3412" stroke-width="4"/>
        <!-- White muzzle heart -->
        <ellipse cx="99" cy="88" rx="18" ry="12" fill="#fff7ed" opacity="0.88"/>
        <!-- Cute tabby forehead markings -->
        <path d="M93 43 L94 50 M99 41 L99 51 M105 43 L104 50" stroke="#c2410c" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>
        <!-- Whiskers -->
        <path d="M44 76 L62 79 M44 85 L62 84 M154 76 L136 79 M154 85 L136 84" stroke="#9a3412" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>
        ${getCheeksMarkup(mood, 82)}
        ${getEyesMarkup(mood, '#9a3412', 99, 65, 17, 'round')}
        ${getMouthMarkup(mood, '#9a3412', 'socks')}
        <!-- Pink triangle kitty nose -->
        <polygon points="94,76 104,76 99,83" fill="#fb7185" stroke="#9a3412" stroke-width="1.8" stroke-linejoin="round"/>
      `;

    case 'splash':
      return `
        <!-- Cute shark top dorsal fin when no covering hat is worn -->
        ${resolvedHat === 'none' || resolvedHat === 'astronaut'
          ? `<path d="M88 42 Q99 18 112 42 Z" fill="url(#${uid}-body)" stroke="#0c4a6e" stroke-width="3.6" stroke-linejoin="round"/>`
          : ''}
        <!-- Friendly ocean-blue shark head -->
        <ellipse cx="99" cy="74" rx="45" ry="38" fill="url(#${uid}-body)" stroke="#0c4a6e" stroke-width="4"/>
        <!-- White lower jaw/cheek swoop -->
        <path d="M58 82 Q99 70 140 82 C136 100 120 111 99 111 C78 111 62 100 58 82 Z" fill="url(#${uid}-belly)"/>
        <!-- Glossy ocean highlight -->
        <ellipse cx="84" cy="48" rx="19" ry="7.5" fill="#7dd3fc" opacity="0.55" transform="rotate(-12 84 48)"/>
        ${getCheeksMarkup(mood, 82)}
        ${getEyesMarkup(mood, '#0c4a6e', 99, 63, 17.5, 'round')}
        ${getMouthMarkup(mood, '#0c4a6e', 'splash')}
        <circle cx="92" cy="74" r="2.2" fill="#0c4a6e"/>
        <circle cx="106" cy="74" r="2.2" fill="#0c4a6e"/>
      `;

    case 'scoot':
      return `
        <!-- Cute side ear dials -->
        <rect x="46" y="61" width="11" height="24" rx="5.5" fill="url(#${uid}-mint)" stroke="#334155" stroke-width="3"/>
        <rect x="141" y="61" width="11" height="24" rx="5.5" fill="url(#${uid}-mint)" stroke="#334155" stroke-width="3"/>
        <!-- Springy antenna when no crown/hat covers the top -->
        ${resolvedHat === 'none' || resolvedHat === 'astronaut'
          ? `
            <line x1="99" y1="39" x2="99" y2="28" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
            <circle cx="99" cy="24" r="6" fill="${mood === 'celebrate' ? '#fde047' : '#fb7185'}" stroke="#334155" stroke-width="2.6"/>
            <circle cx="97" cy="22" r="2" fill="#ffffff" opacity="0.85"/>
          `
          : ''}
        <!-- Rounded friendly robot head housing -->
        <rect x="56" y="39" width="86" height="69" rx="22" fill="url(#${uid}-body)" stroke="#334155" stroke-width="4"/>
        <!-- Inner glowing face screen -->
        <rect x="65" y="48" width="68" height="51" rx="14" fill="url(#${uid}-screen)" stroke="#475569" stroke-width="2.5"/>
        <!-- Soft top glare -->
        <path d="M72 44 L126 44" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
        ${getCheeksMarkup(mood, 82)}
        ${getEyesMarkup(mood, '#6ee7b7', 99, 65, 17, 'led')}
        ${getMouthMarkup(mood, '#6ee7b7', 'scoot')}
      `;

    case 'sammy':
    default:
      return `
        <ellipse cx="99" cy="74" rx="44" ry="37" fill="url(#${uid}-body)" stroke="#065f46" stroke-width="4"/>
        <!-- Soft top highlight -->
        <ellipse cx="86" cy="50" rx="18" ry="8" fill="#6ee7b7" opacity="0.55" transform="rotate(-12 86 50)"/>
        ${getCheeksMarkup(mood, 82)}
        ${getEyesMarkup(mood, '#064e3b', 99, 64, 17, 'round')}
        ${getMouthMarkup(mood, '#065f46', 'sammy')}
        <!-- Tiny nostrils -->
        <circle cx="93" cy="77" r="2.2" fill="#065f46"/>
        <circle cx="105" cy="77" r="2.2" fill="#065f46"/>
      `;
  }
}

// ==================== BACK OUTFITS (anchors.body) ====================

function getBackOutfitMarkup(outfit, uid) {
  switch (outfit) {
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

    case 'wings':
      return `
        <g>
          <!-- Left rainbow wing -->
          <path d="M-24 10 C-78 -36 -96 4 -78 26 C-92 34 -82 54 -62 50 C-70 66 -46 74 -24 52 Z"
            fill="#fde047" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>
          <path d="M-26 16 C-68 -18 -78 10 -66 24 C-74 30 -66 44 -50 40 C-54 50 -38 56 -26 42 Z"
            fill="#38bdf8" opacity="0.9"/>
          <path d="M-28 22 C-54 0 -60 18 -50 28 C-54 34 -44 42 -32 36 Z"
            fill="#f472b6" opacity="0.9"/>
          <!-- Right rainbow wing -->
          <path d="M24 10 C78 -36 96 4 78 26 C92 34 82 54 62 50 C70 66 46 74 24 52 Z"
            fill="#fde047" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>
          <path d="M26 16 C68 -18 78 10 66 24 C74 30 66 44 50 40 C54 50 38 56 26 42 Z"
            fill="#38bdf8" opacity="0.9"/>
          <path d="M28 22 C54 0 60 18 50 28 C54 34 44 42 32 36 Z"
            fill="#f472b6" opacity="0.9"/>
        </g>
      `;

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

    case 'royalRobe':
      return `
        <g>
          <!-- Velvet crimson royal mantle -->
          <path d="M-46 -4 Q-78 30 -86 80 Q-42 66 0 82 Q42 66 86 80 Q78 30 46 -4 Z"
            fill="url(#${uid}-robe)" stroke="#7f1d1d" stroke-width="3.5" stroke-linejoin="round"/>
          <!-- Plush white ermine trim along edges -->
          <path d="M-48 -2 Q-76 30 -83 78" stroke="#f8fafc" stroke-width="9" stroke-linecap="round" fill="none"/>
          <path d="M48 -2 Q76 30 83 78" stroke="#f8fafc" stroke-width="9" stroke-linecap="round" fill="none"/>
          <circle cx="-62" cy="24" r="2" fill="#0f172a"/>
          <circle cx="-72" cy="48" r="2" fill="#0f172a"/>
          <circle cx="-78" cy="68" r="2" fill="#0f172a"/>
          <circle cx="62" cy="24" r="2" fill="#0f172a"/>
          <circle cx="72" cy="48" r="2" fill="#0f172a"/>
          <circle cx="78" cy="68" r="2" fill="#0f172a"/>
          <!-- Golden trim line -->
          <path d="M-40 6 Q-62 34 -70 72 M40 6 Q62 34 70 72" stroke="#fbbf24" stroke-width="2.2" fill="none" opacity="0.7"/>
        </g>
      `;

    default:
      return '';
  }
}

// ==================== FRONT OUTFITS / NECKWEAR (anchors.neck) ====================

function getFrontOutfitMarkup(outfit, uid) {
  switch (outfit) {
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

    case 'bandana':
      return `
        <g>
          <!-- Cute side collar knot -->
          <path d="M-34 -4 Q0 10 34 -4 L0 26 Z" fill="#f97316" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/>
          <path d="M-20 4 L0 16 L20 4" stroke="#fde047" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-dasharray="4 3.5"/>
          <circle cx="0" cy="10" r="3" fill="#ffffff" opacity="0.85"/>
        </g>
      `;

    case 'medal':
      return `
        <g>
          <!-- Royal ribbon -->
          <path d="M-24 -6 L-4 18 L4 18 L24 -6" fill="none" stroke="#2563eb" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M-24 -6 L-4 18 L4 18 L24 -6" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Gleaming scalloped gold medal -->
          <circle cx="0" cy="24" r="12" fill="url(#${uid}-gold)" stroke="#b45309" stroke-width="2.6"/>
          <path d="M0 16 L2.3 21 L7.6 21.6 L3.6 25.2 L4.7 30.5 L0 27.8 L-4.7 30.5 L-3.6 25.2 L-7.6 21.6 L-2.3 21 Z" fill="#fffbeb" stroke="#b45309" stroke-width="1.2" stroke-linejoin="round"/>
        </g>
      `;

    case 'cape':
      return `
        <g>
          <!-- Hero cape collar & golden clasp -->
          <path d="M-24 -4 Q0 6 24 -4" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" fill="none"/>
          <circle cx="-23" cy="-3" r="5.5" fill="url(#${uid}-gold)" stroke="#b45309" stroke-width="2"/>
          <circle cx="23" cy="-3" r="5.5" fill="url(#${uid}-gold)" stroke="#b45309" stroke-width="2"/>
        </g>
      `;

    case 'royalRobe':
      return `
        <g>
          <!-- Plush white ermine collar -->
          <path d="M-34 -6 Q-18 14 0 12 Q18 14 34 -6 Q38 8 24 14 Q0 22 -24 14 Q-38 8 -34 -6 Z"
            fill="#f8fafc" stroke="#94a3b8" stroke-width="2.4" stroke-linejoin="round"/>
          <circle cx="-18" cy="8" r="1.8" fill="#0f172a"/>
          <circle cx="18" cy="8" r="1.8" fill="#0f172a"/>
          <circle cx="0" cy="12" r="5.5" fill="#e11d48" stroke="#fbbf24" stroke-width="2.6"/>
        </g>
      `;

    default:
      return '';
  }
}

// ==================== EYEWEAR (anchors.eyes) ====================

function getEyewearMarkup(eyewear, uid) {
  switch (eyewear) {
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

    default:
      return '';
  }
}

// ==================== HATS (anchors.hat & anchors.helmet) ====================

function getAstronautHelmetMarkup(helmet, uid) {
  const s = helmet.r / 50;
  return `
    <g transform="translate(${helmet.x}, ${helmet.y}) scale(${s})">
      <!-- Glass bubble helmet -->
      <circle cx="0" cy="-2" r="50" fill="rgba(186,230,253,0.22)" stroke="#e2e8f0" stroke-width="5"/>
      <circle cx="0" cy="-2" r="47" fill="none" stroke="#94a3b8" stroke-width="1.6"/>
      <path d="M-36 -26 Q-24 -42 0 -44" stroke="#ffffff" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.72"/>
      <!-- Little side helmet comm antenna -->
      <line x1="48" y1="-8" x2="56" y2="-24" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>
      <circle cx="56" cy="-26" r="4" fill="#ef4444" stroke="#f8fafc" stroke-width="1.5"/>
      <!-- Padded neck ring -->
      <rect x="-35" y="34" width="70" height="10" rx="5" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/>
      <circle cx="-18" cy="39" r="2.2" fill="#38bdf8"/>
      <circle cx="18" cy="39" r="2.2" fill="#38bdf8"/>
    </g>
  `;
}

function getHatMarkup(hat, uid) {
  switch (hat) {
    case 'party':
      return `
        <g transform="rotate(-8)">
          <polygon points="0,-34 -22,6 22,6" fill="#f43f5e" stroke="#9f1239" stroke-width="3" stroke-linejoin="round"/>
          <path d="M-14,-8 L14,-8 M-8,-19 L8,-19" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="0" cy="-36" r="7" fill="#fbbf24" stroke="#b45309" stroke-width="2.5"/>
        </g>
      `;

    case 'propeller':
      return `
        <g>
          <!-- Cap brim -->
          <path d="M-30,4 Q0,12 30,4" fill="#2563eb" stroke="#1e3a8a" stroke-width="3" stroke-linecap="round"/>
          <!-- Rainbow dome panels -->
          <path d="M-28,4 A28,24 0 0 1 28,4 Z" fill="#ef4444" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/>
          <path d="M-10,4 A10,24 0 0 1 10,4 Z" fill="#fde047"/>
          <path d="M10,4 Q20,-12 28,4 Z" fill="#22c55e"/>
          <!-- Propeller post & blades -->
          <rect x="-2.5" y="-26" width="5" height="9" rx="2" fill="#fbbf24" stroke="#b45309" stroke-width="1.8"/>
          <ellipse cx="-14" cy="-26" rx="13" ry="3.8" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
          <ellipse cx="14" cy="-26" rx="13" ry="3.8" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
          <circle cx="0" cy="-26" r="4" fill="#f43f5e" stroke="#9f1239" stroke-width="1.8"/>
        </g>
      `;

    case 'crown':
      return `
        <g>
          <polygon points="-28,6 -32,-18 -14,-4 0,-26 14,-4 32,-18 28,6" fill="url(#${uid}-gold)" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="-32" cy="-20" r="3" fill="#fef08a" stroke="#b45309" stroke-width="1.5"/>
          <circle cx="0" cy="-28" r="3.6" fill="#fef08a" stroke="#b45309" stroke-width="1.5"/>
          <circle cx="32" cy="-20" r="3" fill="#fef08a" stroke="#b45309" stroke-width="1.5"/>
          <circle cx="0" cy="-2" r="4" fill="#f43f5e"/>
          <circle cx="-15" cy="-1" r="3.2" fill="#0ea5e9"/>
          <circle cx="15" cy="-1" r="3.2" fill="#10b981"/>
        </g>
      `;

    case 'pirate':
      return `
        <g>
          <!-- Jaunty red feather -->
          <path d="M28,-8 Q44,-28 36,-38 Q22,-24 22,-4 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Tricorne hat -->
          <path d="M-40,6 Q-12,-28 0,-20 Q12,-28 40,6 Q0,16 -40,6 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
          <path d="M-34,4 Q0,12 34,4" stroke="#fbbf24" stroke-width="3" fill="none"/>
          <circle cx="0" cy="-7" r="6" fill="#f8fafc"/>
          <path d="M-6,-2 L6,-12 M6,-2 L-6,-12" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/>
        </g>
      `;

    case 'chef':
      return `
        <g>
          <!-- Puffy white chef toque -->
          <circle cx="-18" cy="-18" r="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
          <circle cx="0" cy="-25" r="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
          <circle cx="18" cy="-18" r="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
          <rect x="-24" y="-12" width="48" height="19" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.8"/>
          <!-- Clean pleated lines & cheerful red band -->
          <path d="M-10 -22 L-10 -12 M0 -26 L0 -12 M10 -22 L10 -12" stroke="#e2e8f0" stroke-width="2.5" stroke-linecap="round"/>
          <rect x="-24" y="-1" width="48" height="6" rx="2.5" fill="#ef4444" stroke="#b91c1c" stroke-width="1.6"/>
        </g>
      `;

    case 'wizard':
      return `
        <g>
          <ellipse cx="0" cy="4" rx="44" ry="10" fill="#5b21b6" stroke="#3b0764" stroke-width="3"/>
          <path d="M-26,4 Q-6,-26 8,-44 Q14,-28 26,4 Z" fill="#7c3aed" stroke="#3b0764" stroke-width="3" stroke-linejoin="round"/>
          <path d="M-2,-24 L0,-20 L4,-20 L1,-17 L2,-13 L-2,-15 L-5,-13 L-4,-17 L-7,-20 L-3,-20 Z" fill="#fde047"/>
          <circle cx="11" cy="-7" r="2.8" fill="#fde047"/>
          <circle cx="-11" cy="-5" r="2.2" fill="#38bdf8"/>
          <!-- Tiny crescent moon -->
          <path d="M-12,-14 A4.5,4.5 0 1 0 -7,-8 A3.4,3.4 0 1 1 -12,-14 Z" fill="#fef08a"/>
        </g>
      `;

    case 'knight':
      return `
        <g>
          <!-- Sweeping red/orange dragon plume -->
          <path d="M0,-24 Q-16,-48 16,-46 Q30,-42 36,-22 Q18,-30 8,-18 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M6,-34 Q18,-38 28,-28" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" fill="none"/>
          <!-- Gleaming steel dragon-knight helm -->
          <path d="M-34,6 Q-34,-28 0,-28 Q34,-28 34,6 Z" fill="#cbd5e1" stroke="#334155" stroke-width="3.2" stroke-linejoin="round"/>
          <!-- Golden brow guard & nose crest -->
          <path d="M-36,4 Q0,11 36,4 L34,-2 Q0,4 -34,-2 Z" fill="url(#${uid}-gold)" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
          <rect x="-4.5" y="-26" width="9" height="30" rx="3" fill="url(#${uid}-gold)" stroke="#b45309" stroke-width="2"/>
          <!-- Cute side helm ear-wings -->
          <polygon points="-33,-4 -43,-12 -33,-16" fill="#94a3b8" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="33,-4 43,-12 33,-16" fill="#94a3b8" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="-18" cy="-8" r="2.2" fill="#475569"/>
          <circle cx="18" cy="-8" r="2.2" fill="#475569"/>
        </g>
      `;

    default:
      return '';
  }
}

// Multi-character cast, 4-slot dress-up catalog (160 unlockables + 10 matching sets), unlock helpers, and SVG renderer

import { HAT_ITEMS, renderHatSVG } from './accessories/hats.js';
import { HAT_ITEMS_PACK2, renderHatPack2SVG } from './accessories/hats-pack2.js';
import { EYEWEAR_ITEMS, renderEyewearSVG } from './accessories/eyewear.js';
import { EYEWEAR_ITEMS_PACK2, renderEyewearPack2SVG } from './accessories/eyewear-pack2.js';
import {
  OUTFIT_ITEMS,
  HIDES_DRAGON_WINGS as HIDES_DRAGON_WINGS_PACK1,
  renderOutfitBackSVG,
  renderOutfitFrontSVG,
} from './accessories/outfits.js';
import {
  OUTFIT_ITEMS_PACK2,
  HIDES_DRAGON_WINGS_PACK2,
  renderOutfitBackPack2SVG,
  renderOutfitFrontPack2SVG,
} from './accessories/outfits-pack2.js';
import { FLAIR_ITEMS, renderFlairBackSVG, renderFlairFrontSVG } from './accessories/flair.js';
import {
  FLAIR_ITEMS_PACK2,
  renderFlairBackPack2SVG,
  renderFlairFrontPack2SVG,
} from './accessories/flair-pack2.js';

export const HIDES_DRAGON_WINGS = new Set([
  ...HIDES_DRAGON_WINGS_PACK1,
  ...HIDES_DRAGON_WINGS_PACK2,
]);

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
  { id: 'flair', label: 'Magic & Pets' },
];

function mergeSlotItems(pack1, pack2) {
  const combined = [...pack1, ...pack2];
  const noneItem = combined.find((item) => item.id === 'none');
  const unlockables = combined
    .filter((item) => item.id !== 'none')
    .sort((a, b) => a.cost - b.cost);
  return noneItem ? [noneItem, ...unlockables] : unlockables;
}

export const ACCESSORIES = {
  hat: mergeSlotItems(HAT_ITEMS, HAT_ITEMS_PACK2),
  eyewear: mergeSlotItems(EYEWEAR_ITEMS, EYEWEAR_ITEMS_PACK2),
  outfit: mergeSlotItems(OUTFIT_ITEMS, OUTFIT_ITEMS_PACK2),
  flair: mergeSlotItems(FLAIR_ITEMS, FLAIR_ITEMS_PACK2),
};

export const HATS = ACCESSORIES.hat;

export const COSTUME_SETS = [
  {
    id: 'palico',
    name: 'Palico Meowster',
    theme: 'hunter',
    badge: 'Hunter Set',
    desc: 'Acorn armor, paw-hammer & loyal kitty helper!',
    items: {
      hat: 'palicoHelm',
      eyewear: 'palicoBell',
      outfit: 'palicoArmor',
      flair: 'palicoBuddy',
    },
  },
  {
    id: 'corgiCloud',
    name: 'Cozy Froggy & Pup',
    theme: 'cute',
    badge: 'Cute Set',
    desc: 'Snuggly corgi beanie, froggy coat & cloud pup!',
    items: {
      hat: 'corgiBeanie',
      eyewear: 'rainbowHeartGlasses',
      outfit: 'frogRaincoat',
      flair: 'floatingCorgi',
    },
  },
  {
    id: 'wyvernFlame',
    name: 'Flame Wyvern Hunter',
    theme: 'hunter',
    badge: 'Hunter Set',
    desc: 'Crimson wyvern helm, greatsword & fire kinsect!',
    items: {
      hat: 'wyvernHelm',
      eyewear: 'wyvernVisor',
      outfit: 'wyvernArmor',
      flair: 'kinsectFire',
    },
  },
  {
    id: 'kawaiiAxolotl',
    name: 'Kawaii Axolotl & Boba',
    theme: 'cute',
    badge: 'Cute Set',
    desc: 'Smiling axolotl hood, boba pack & water pal!',
    items: {
      hat: 'axolotlHood',
      eyewear: 'kawaiiBlush',
      outfit: 'bobaBackpack',
      flair: 'axolotlPal',
    },
  },
  {
    id: 'boneFossil',
    name: 'Bone Fossil Hunter',
    theme: 'hunter',
    badge: 'Hunter Set',
    desc: 'Fossil skull helm, hunting horn & emerald scoutflies!',
    items: {
      hat: 'boneSkullHelm',
      eyewear: 'warPaint',
      outfit: 'boneArmor',
      flair: 'scoutflies',
    },
  },
  {
    id: 'thunderWolf',
    name: 'Thunder Wolf Hunter',
    theme: 'hunter',
    badge: 'Hunter Set',
    desc: 'Electric wolf helm, twin blades & crackling bugs!',
    items: {
      hat: 'thunderWolfHelm',
      eyewear: 'thunderGoggles',
      outfit: 'thunderWolfArmor',
      flair: 'fulgurBugs',
    },
  },
  {
    id: 'cyberSamurai',
    name: 'Cyber Samurai',
    theme: 'cool',
    badge: 'Cool Set',
    desc: 'Golden kabuto, oni mask, neon katanas & sakura!',
    items: {
      hat: 'samuraiKabuto',
      eyewear: 'oniHalfMask',
      outfit: 'samuraiArmor',
      flair: 'sakuraBlossoms',
    },
  },
  {
    id: 'abyssLeviathan',
    name: 'Sea Leviathan Hunter',
    theme: 'hunter',
    badge: 'Hunter Set',
    desc: 'Ocean sea-dragon helm, coral glaive & baby octopus!',
    items: {
      hat: 'leviathanHelm',
      eyewear: 'abyssGoggles',
      outfit: 'leviathanArmor',
      flair: 'miniOctopus',
    },
  },
  {
    id: 'mechaKaiju',
    name: 'Mecha Kaiju Bot',
    theme: 'cool',
    badge: 'Cool Set',
    desc: 'Heroic mecha helm, HUD visor, plasma wings & drone!',
    items: {
      hat: 'mechaHelm',
      eyewear: 'mechaHud',
      outfit: 'mechaWings',
      flair: 'miniDrone',
    },
  },
  {
    id: 'frostElder',
    name: 'Frost Elder Hunter',
    theme: 'hunter',
    badge: 'Legendary Set',
    desc: 'Ice dragon crown, crystal lance & frost snow owl!',
    items: {
      hat: 'frostDragonHelm',
      eyewear: 'frostVisor',
      outfit: 'frostDragonArmor',
      flair: 'iceSprite',
    },
  },
];

export function getCostumeSetProgress(set, totalCoins) {
  const coins = Math.max(0, Number(totalCoins) || 0);
  const slots = ['hat', 'eyewear', 'outfit', 'flair'];
  const pieces = slots
    .map((slot) => ACCESSORIES[slot]?.find((item) => item.id === set?.items?.[slot]) || null)
    .filter(Boolean);

  const unlockedItems = pieces.filter((item) => item.cost <= coins);
  const lockedItems = pieces
    .filter((item) => item.cost > coins)
    .sort((a, b) => a.cost - b.cost);

  return {
    unlockedCount: unlockedItems.length,
    totalCount: slots.length,
    unlockedItems,
    nextLockedItem: lockedItems[0] || null,
    complete: unlockedItems.length === slots.length,
  };
}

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
    ...ACCESSORIES.flair,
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

  const equipped = { hat: 'none', eyewear: 'none', outfit: 'none', flair: 'none' };

  if (src.equipped && typeof src.equipped === 'object') {
    if (isValidAccessory('hat', src.equipped.hat)) equipped.hat = src.equipped.hat;
    if (isValidAccessory('eyewear', src.equipped.eyewear)) equipped.eyewear = src.equipped.eyewear;
    if (isValidAccessory('outfit', src.equipped.outfit)) equipped.outfit = src.equipped.outfit;
    if (isValidAccessory('flair', src.equipped.flair)) equipped.flair = src.equipped.flair;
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
  flair = 'none',
  mood = 'happy',
  className = 'sammy-svg',
} = {}) {
  const char = getCharacterById(character);
  const resolvedHat = getAccessoryById('hat', hat).id;
  const resolvedEyewear = getAccessoryById('eyewear', eyewear).id;
  const resolvedOutfit = getAccessoryById('outfit', outfit).id;
  const resolvedFlair = getAccessoryById('flair', flair).id;
  const uid = `ch${++_charUid}`;
  const a = char.anchors;

  const flairBack =
    renderFlairBackSVG(resolvedFlair, uid) ||
    renderFlairBackPack2SVG(resolvedFlair, uid) ||
    '';

  const backOutfitRaw =
    renderOutfitBackSVG(resolvedOutfit, uid) ||
    renderOutfitBackPack2SVG(resolvedOutfit, uid) ||
    '';
  const backOutfit = backOutfitRaw
    ? `<g transform="translate(${a.body.x}, ${a.body.y}) scale(${a.body.scale})">${backOutfitRaw}</g>`
    : '';

  const frontOutfitRaw =
    renderOutfitFrontSVG(resolvedOutfit, uid) ||
    renderOutfitFrontPack2SVG(resolvedOutfit, uid) ||
    '';
  const frontOutfit = frontOutfitRaw
    ? `<g transform="translate(${a.neck.x}, ${a.neck.y}) scale(${a.neck.scale})">${frontOutfitRaw}</g>`
    : '';

  const eyewearRaw =
    renderEyewearSVG(resolvedEyewear, uid) ||
    renderEyewearPack2SVG(resolvedEyewear, uid) ||
    '';
  const eyewearMarkup = eyewearRaw
    ? `<g transform="translate(${a.eyes.x}, ${a.eyes.y}) scale(${a.eyes.scale})">${eyewearRaw}</g>`
    : '';

  const hatRaw =
    renderHatSVG(resolvedHat, uid, a.helmet) ||
    renderHatPack2SVG(resolvedHat, uid) ||
    '';
  const hatMarkup = !hatRaw
    ? ''
    : resolvedHat === 'astronaut'
      ? hatRaw
      : `<g transform="translate(${a.hat.x}, ${a.hat.y}) scale(${a.hat.scale})">${hatRaw}</g>`;

  const flairFront =
    renderFlairFrontSVG(resolvedFlair, uid) ||
    renderFlairFrontPack2SVG(resolvedFlair, uid) ||
    '';

  const defs = getCharacterDefs(char.id, uid);
  const bodyMarkup = getCharacterBodyMarkup(char.id, uid, HIDES_DRAGON_WINGS.has(resolvedOutfit));
  const headMarkup = getCharacterHeadMarkup(char.id, uid, mood, resolvedHat);

  return `
    <svg class="${className} sammy-mood-${mood} char-${char.id}" viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${char.title}">
      <defs>
        ${defs}
      </defs>

      <!-- Soft ground shadow -->
      <ellipse cx="102" cy="202" rx="64" ry="12" fill="rgba(15, 23, 42, 0.12)"/>

      <!-- Back flair layer (auras, arches, balloons, sidekicks behind body) -->
      ${flairBack}

      <!-- Back outfit layer (capes, wings, jetpacks, robes) -->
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

      <!-- Front flair layer (floating magic, sidekick pets, foreground charms) -->
      ${flairFront}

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

function getCharacterBodyMarkup(id, uid, hideDragonWings = false) {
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
      // Hide tiny default wings when any big wing outfit is equipped
      const tinyWings = hideDragonWings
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

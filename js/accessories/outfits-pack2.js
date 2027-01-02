// Hand-crafted Monster Hunter–inspired armor sets & kawaii outfit catalog (Pack 2)
// Back layer: centered at (0, 0), placed at anchors.body (~x=99, y=118), kept inside x: -88..+88, y: -36..+84
// Front layer: centered at (0, 0), placed at anchors.neck (~x=99, y=112)

export const OUTFIT_ITEMS_PACK2 = [
  { id: 'frogRaincoat', slot: 'outfit', name: 'Froggy Raincoat', cost: 32, desc: 'Splash-proof cozy coat!' },
  { id: 'palicoArmor', slot: 'outfit', name: 'Palico Paw-Hammer', cost: 42, desc: 'Acorn mail & paw hammer!' },
  { id: 'giantBow', slot: 'outfit', name: 'Jumbo Pastel Bow', cost: 58, desc: 'Oversized cute ribbon!' },
  { id: 'wyvernArmor', slot: 'outfit', name: 'Wyvern Greatsword', cost: 78, desc: 'Flame plate & giant blade!' },
  { id: 'bobaBackpack', slot: 'outfit', name: 'Boba Tea Backpack', cost: 98, desc: 'Sweet pearl milk tea!' },
  { id: 'dinoBackpack', slot: 'outfit', name: 'Plush Dino Pack', cost: 128, desc: 'Spiky dino buddy pack!' },
  { id: 'boneArmor', slot: 'outfit', name: 'Bone Hunting Horn', cost: 158, desc: 'Mammoth fur & musical horn!' },
  { id: 'pizzaCape', slot: 'outfit', name: 'Cheesy Pizza Cape', cost: 188, desc: 'Pepperoni party cape!' },
  { id: 'thunderWolfArmor', slot: 'outfit', name: 'Thunder Dual Blades', cost: 228, desc: 'Volt fur & twin blades!' },
  { id: 'treasurePack', slot: 'outfit', name: 'Gold Chest Backpack', cost: 278, desc: 'Overflowing coin loot!' },
  { id: 'samuraiArmor', slot: 'outfit', name: 'Cyber Katana Armor', cost: 318, desc: 'Lamellar plate & neon swords!' },
  { id: 'leviathanArmor', slot: 'outfit', name: 'Coral Glaive Armor', cost: 388, desc: 'Ocean scales & sea glaive!' },
  { id: 'starlightPaladin', slot: 'outfit', name: 'Sun Paladin Plate', cost: 468, desc: 'Radiant golden armor!' },
  { id: 'mechaWings', slot: 'outfit', name: 'Mecha Plasma Wings', cost: 600, desc: 'Turbo thruster armor!' },
  { id: 'frostDragonArmor', slot: 'outfit', name: 'Frost Elder Armor', cost: 740, desc: 'Ice mantle & crystal lance!' },
];

export const HIDES_DRAGON_WINGS_PACK2 = new Set(['mechaWings']);

// Crisp 4-point twinkle sparkle helper
function sparkle4(cx, cy, s, fill = '#fef08a', opacity = 1) {
  const inner = +(s * 0.32).toFixed(1);
  return `<path d="M${cx} ${(cy - s).toFixed(1)} L${(cx + inner).toFixed(1)} ${(cy - inner).toFixed(1)} L${(cx + s).toFixed(1)} ${cy} L${(cx + inner).toFixed(1)} ${(cy + inner).toFixed(1)} L${cx} ${(cy + s).toFixed(1)} L${(cx - inner).toFixed(1)} ${(cy + inner).toFixed(1)} L${(cx - s).toFixed(1)} ${cy} L${(cx - inner).toFixed(1)} ${(cy - inner).toFixed(1)} Z" fill="${fill}" opacity="${opacity}"/>`;
}

// ==================== BACK OUTFITS — PACK 2 (anchors.body) ====================

export function renderOutfitBackPack2SVG(id, uid = 'o2') {
  const p = uid || 'o2';
  switch (id) {
    case 'frogRaincoat':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-b-frog" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#4ade80"/>
              <stop offset="55%" stop-color="#22c55e"/>
              <stop offset="100%" stop-color="#15803d"/>
            </linearGradient>
          </defs>
          <!-- Folded froggy raincoat hood resting behind shoulders -->
          <path d="M-54 -4 Q-58 -24 -26 -20 L26 -20 Q58 -24 54 -4 Q46 14 26 14 L-26 14 Q-46 14 -54 -4 Z"
            fill="#4ade80" stroke="#14532d" stroke-width="3.2" stroke-linejoin="round"/>
          <!-- Cute little hood frog-eye bumps peeking on hood corners -->
          <circle cx="-46" cy="-16" r="8.5" fill="#4ade80" stroke="#14532d" stroke-width="2.6"/>
          <circle cx="-46" cy="-16" r="4.5" fill="#fef08a"/>
          <circle cx="46" cy="-16" r="8.5" fill="#4ade80" stroke="#14532d" stroke-width="2.6"/>
          <circle cx="46" cy="-16" r="4.5" fill="#fef08a"/>
          <!-- Splash-proof flaring raincoat cape -->
          <path d="M-46 -2 Q-74 28 -78 72 Q-42 64 0 74 Q42 64 78 72 Q74 28 46 -2 Z"
            fill="url(#${p}-o2-b-frog)" stroke="#14532d" stroke-width="3.4" stroke-linejoin="round"/>
          <!-- Cheerful sunny-yellow waterproof hem & hood trim -->
          <path d="M-76 68 Q-42 60 0 70 Q42 60 76 68" fill="none" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Glossy rain-slick highlights -->
          <path d="M-46 12 Q-60 34 -66 56" fill="none" stroke="#bbf7d0" stroke-width="3.6" stroke-linecap="round" opacity="0.72"/>
          <path d="M46 12 Q60 34 66 56" fill="none" stroke="#bbf7d0" stroke-width="3.6" stroke-linecap="round" opacity="0.6"/>
          <!-- Playful sky-blue raindrops splashing off the coat -->
          <path d="M-76 14 Q-82 22 -76 26 Q-70 22 -76 14 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M77 18 Q83 26 77 30 Q71 26 77 18 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M-66 -12 Q-70 -6 -66 -3 Q-62 -6 -66 -12 Z" fill="#7dd3fc" stroke="#0369a1" stroke-width="1.5"/>
          <path d="M68 -8 Q72 -2 68 1 Q64 -2 68 -8 Z" fill="#7dd3fc" stroke="#0369a1" stroke-width="1.5"/>
        </g>
      `;

    case 'palicoArmor':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-b-paw-wood" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f59e0b"/>
              <stop offset="55%" stop-color="#d97706"/>
              <stop offset="100%" stop-color="#92400e"/>
            </linearGradient>
            <linearGradient id="${p}-o2-b-paw-gold" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="55%" stop-color="#fbbf24"/>
              <stop offset="100%" stop-color="#b45309"/>
            </linearGradient>
          </defs>
          <!-- Giant Palico Paw-Hammer strapped diagonally across back -->
          <g transform="rotate(-54 0 32)">
            <!-- Sturdy oak hammer handle with red grip wrap -->
            <rect x="-7" y="-16" width="14" height="96" rx="5" fill="#b45309" stroke="#451a03" stroke-width="3"/>
            <path d="M-7 44 L7 50 M-7 53 L7 59 M-7 62 L7 68" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
            <!-- Acorn golden pommel & tiny jingle bell at bottom end -->
            <circle cx="0" cy="80" r="9" fill="url(#${p}-o2-b-paw-gold)" stroke="#78350f" stroke-width="2.6"/>
            <path d="M-8 75 Q0 70 8 75" fill="#78350f" stroke="#451a03" stroke-width="1.8"/>
            <circle cx="0" cy="83" r="2.2" fill="#451a03"/>
            <!-- Chunky cat-paw hammer head! -->
            <rect x="-28" y="-44" width="56" height="40" rx="17" fill="url(#${p}-o2-b-paw-wood)" stroke="#451a03" stroke-width="3.4"/>
            <!-- Golden iron hammer reinforcement straps & rivets -->
            <rect x="-21" y="-44" width="7" height="40" rx="2" fill="url(#${p}-o2-b-paw-gold)" stroke="#78350f" stroke-width="2"/>
            <rect x="14" y="-44" width="7" height="40" rx="2" fill="url(#${p}-o2-b-paw-gold)" stroke="#78350f" stroke-width="2"/>
            <circle cx="-17.5" cy="-36" r="1.8" fill="#78350f"/>
            <circle cx="-17.5" cy="-12" r="1.8" fill="#78350f"/>
            <circle cx="17.5" cy="-36" r="1.8" fill="#78350f"/>
            <circle cx="17.5" cy="-12" r="1.8" fill="#78350f"/>
            <!-- Super cute pink paw-pad cushions on the hammer face -->
            <ellipse cx="0" cy="-18" rx="10" ry="7.8" fill="#fb7185" stroke="#9f1239" stroke-width="2.2"/>
            <ellipse cx="-2" cy="-20" rx="3.8" ry="2" fill="#fecdd3" opacity="0.8"/>
            <circle cx="-10" cy="-31" r="4.4" fill="#fb7185" stroke="#9f1239" stroke-width="2"/>
            <circle cx="0" cy="-34" r="4.6" fill="#fb7185" stroke="#9f1239" stroke-width="2"/>
            <circle cx="10" cy="-31" r="4.4" fill="#fb7185" stroke="#9f1239" stroke-width="2"/>
          </g>
          ${sparkle4(-72, -20, 5.5, '#fde047')}
          ${sparkle4(64, 58, 5, '#fef08a')}
        </g>
      `;

    case 'giantBow':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-b-bow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fbcfe8"/>
              <stop offset="52%" stop-color="#f472b6"/>
              <stop offset="100%" stop-color="#c084fc"/>
            </linearGradient>
            <linearGradient id="${p}-o2-b-bowtail" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#f9a8d4"/>
              <stop offset="100%" stop-color="#d8b4fe"/>
            </linearGradient>
          </defs>
          <!-- Flowing oversized pastel ribbon tails -->
          <path d="M-24 22 Q-54 38 -68 76 L-48 68 L-34 80 Q-26 52 -16 32 Z"
            fill="url(#${p}-o2-b-bowtail)" stroke="#86198f" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M24 22 Q54 38 68 76 L48 68 L34 80 Q26 52 16 32 Z"
            fill="url(#${p}-o2-b-bowtail)" stroke="#86198f" stroke-width="3.2" stroke-linejoin="round"/>
          <!-- Gold stitch accent on tails -->
          <path d="M-36 38 Q-48 54 -56 68" stroke="#fef08a" stroke-width="2.2" stroke-dasharray="4 4" stroke-linecap="round" fill="none"/>
          <path d="M36 38 Q48 54 56 68" stroke="#fef08a" stroke-width="2.2" stroke-dasharray="4 4" stroke-linecap="round" fill="none"/>
          <!-- Huge fluffy left bow loop -->
          <path d="M-12 6 C-42 -28 -86 -26 -82 8 C-78 36 -46 42 -12 22 Z"
            fill="url(#${p}-o2-b-bow)" stroke="#86198f" stroke-width="3.4" stroke-linejoin="round"/>
          <path d="M-26 10 Q-52 4 -66 12" stroke="#a21caf" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0.55"/>
          <ellipse cx="-58" cy="-6" rx="12" ry="5.5" transform="rotate(-18 -58 -6)" fill="#ffffff" opacity="0.65"/>
          <!-- Huge fluffy right bow loop -->
          <path d="M12 6 C42 -28 86 -26 82 8 C78 36 46 42 12 22 Z"
            fill="url(#${p}-o2-b-bow)" stroke="#86198f" stroke-width="3.4" stroke-linejoin="round"/>
          <path d="M26 10 Q52 4 66 12" stroke="#a21caf" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0.55"/>
          <ellipse cx="58" cy="-6" rx="12" ry="5.5" transform="rotate(18 58 -6)" fill="#ffffff" opacity="0.65"/>
          <!-- Cute pastel polka dots & dreamy sparkles -->
          <circle cx="-68" cy="18" r="3.4" fill="#fef08a" opacity="0.9"/>
          <circle cx="-48" cy="24" r="3" fill="#ffffff" opacity="0.85"/>
          <circle cx="68" cy="18" r="3.4" fill="#fef08a" opacity="0.9"/>
          <circle cx="48" cy="24" r="3" fill="#ffffff" opacity="0.85"/>
          ${sparkle4(-76, -18, 6, '#fef08a')}
          ${sparkle4(76, -16, 6, '#fef08a')}
        </g>
      `;

    case 'wyvernArmor':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-b-wyv-blade" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f87171"/>
              <stop offset="48%" stop-color="#dc2626"/>
              <stop offset="100%" stop-color="#7f1d1d"/>
            </linearGradient>
            <linearGradient id="${p}-o2-b-wyv-edge" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="50%" stop-color="#f97316"/>
              <stop offset="100%" stop-color="#b91c1c"/>
            </linearGradient>
          </defs>
          <!-- Iconic Rathalos-inspired Wyvern Greatsword strapped diagonally across back -->
          <g transform="rotate(-54 0 26)">
            <!-- Massive jagged greatsword blade (upper half extends well above-left shoulder!) -->
            <path d="M-2 -66 L18 -46 L12 -34 L22 -22 L14 -10 L22 4 L16 32 L-16 32 L-20 -16 L-14 -46 Z"
              fill="url(#${p}-o2-b-wyv-blade)" stroke="#450a0a" stroke-width="3.4" stroke-linejoin="round"/>
            <!-- Blazing molten-gold cutting edge -->
            <path d="M-2 -62 L-12 -44 L-17 -16 L-13 28 L-6 28 L-10 -16 L-6 -44 Z"
              fill="url(#${p}-o2-b-wyv-edge)" opacity="0.92"/>
            <!-- Obsidian wyvern ridge plates & golden rivets along spine -->
            <path d="M2 -44 L14 -44 L8 -34 L16 -22 L8 -10 L15 4 L8 26 L0 26 Z"
              fill="#1e293b" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
            <circle cx="-1" cy="-30" r="2.8" fill="#fbbf24" stroke="#78350f" stroke-width="1.2"/>
            <circle cx="-1" cy="-10" r="2.8" fill="#fbbf24" stroke="#78350f" stroke-width="1.2"/>
            <circle cx="-1" cy="10" r="2.8" fill="#fbbf24" stroke="#78350f" stroke-width="1.2"/>
            <!-- Horned crimson & gold wyvern crossguard (peeks cleanly lower-right) -->
            <path d="M-28 28 Q-14 38 0 36 Q14 38 28 28 L22 44 Q0 48 -22 44 Z"
              fill="#fbbf24" stroke="#78350f" stroke-width="2.8" stroke-linejoin="round"/>
            <circle cx="0" cy="39" r="5" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.8"/>
            <!-- Wrapped obsidian greatsword hilt & flame ruby pommel -->
            <rect x="-7" y="44" width="14" height="28" rx="3" fill="#450a0a" stroke="#0f172a" stroke-width="2.6"/>
            <path d="M-6 50 L6 54 M-6 58 L6 62 M-6 66 L6 70" stroke="#f97316" stroke-width="2.4" stroke-linecap="round"/>
            <polygon points="0,84 -10,74 0,68 10,74" fill="#fbbf24" stroke="#78350f" stroke-width="2.4" stroke-linejoin="round"/>
          </g>
          <!-- Fiery ember sparks floating near the giant blade -->
          ${sparkle4(-70, -24, 6, '#fde047')}
          ${sparkle4(-78, 2, 4.5, '#fb923c')}
          ${sparkle4(68, 62, 5, '#fde047')}
        </g>
      `;

    case 'bobaBackpack':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-b-boba-tea" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fde68a"/>
              <stop offset="50%" stop-color="#f5cba7"/>
              <stop offset="100%" stop-color="#d99b66"/>
            </linearGradient>
            <linearGradient id="${p}-o2-b-boba-lid" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>
              <stop offset="100%" stop-color="#bae6fd" stop-opacity="0.82"/>
            </linearGradient>
          </defs>
          <!-- Giant chunky pastel-pink & white striped boba straw peeking over left shoulder -->
          <g transform="translate(-38, -13) rotate(-20)">
            <rect x="-8" y="-20" width="16" height="32" rx="4" fill="#f472b6" stroke="#831843" stroke-width="2.8"/>
            <path d="M-7 -11 L7 -15 M-7 -2 L7 -6 M-7 7 L7 3" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/>
            <ellipse cx="0" cy="-19" rx="8" ry="3.2" fill="#fbcfe8" stroke="#831843" stroke-width="2.2"/>
          </g>
          <!-- Domed clear boba cup lid -->
          <path d="M-54 -4 C-52 -24 52 -24 54 -4 Z"
            fill="url(#${p}-o2-b-boba-lid)" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>
          <!-- Rim of clear cup -->
          <rect x="-58" y="-8" width="116" height="10" rx="5" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.8"/>
          <!-- Tapered milk-tea cup body peeking generously around torso -->
          <path d="M-54 2 L54 2 L46 62 Q44 70 34 70 L-34 70 Q-44 70 -46 62 Z"
            fill="url(#${p}-o2-b-boba-tea)" stroke="#78350f" stroke-width="3.4" stroke-linejoin="round"/>
          <!-- Frothy cream top swirl -->
          <path d="M-52 3 Q-38 14 -24 6 Q0 16 24 6 Q38 14 52 3 Z" fill="#fffbeb" opacity="0.92"/>
          <!-- Cute glossy dark tapioca boba pearls peeking near visible bottom corners -->
          <circle cx="-39" cy="57" r="6" fill="#3b1d0c" stroke="#1c0d04" stroke-width="1.8"/>
          <circle cx="-41" cy="55" r="1.8" fill="#ffffff" opacity="0.85"/>
          <circle cx="-31" cy="46" r="5.5" fill="#3b1d0c" stroke="#1c0d04" stroke-width="1.8"/>
          <circle cx="-33" cy="44" r="1.6" fill="#ffffff" opacity="0.85"/>
          <circle cx="-24" cy="61" r="5.5" fill="#3b1d0c" stroke="#1c0d04" stroke-width="1.8"/>
          <circle cx="39" cy="57" r="6" fill="#3b1d0c" stroke="#1c0d04" stroke-width="1.8"/>
          <circle cx="37" cy="55" r="1.8" fill="#ffffff" opacity="0.85"/>
          <circle cx="31" cy="46" r="5.5" fill="#3b1d0c" stroke="#1c0d04" stroke-width="1.8"/>
          <circle cx="29" cy="44" r="1.6" fill="#ffffff" opacity="0.85"/>
          <circle cx="24" cy="61" r="5.5" fill="#3b1d0c" stroke="#1c0d04" stroke-width="1.8"/>
          <!-- Glossy glass cup shine highlights -->
          <path d="M-46 12 L-42 36" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.72"/>
          <path d="M46 12 L42 34" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.55"/>
          ${sparkle4(56, -16, 5.5, '#fde047')}
          ${sparkle4(-62, 16, 4.5, '#f9a8d4')}
        </g>
      `;

    case 'dinoBackpack':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-b-dino" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#a3e635"/>
              <stop offset="60%" stop-color="#65a30d"/>
              <stop offset="100%" stop-color="#3f6212"/>
            </linearGradient>
          </defs>
          <!-- Chunky sunny-orange plush dino spikes along top & sides -->
          <path d="M-38 -12 L-48 -28 L-26 -18 Z" fill="#fb923c" stroke="#9a3412" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M38 -12 L48 -28 L26 -18 Z" fill="#fb923c" stroke="#9a3412" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M-50 4 L-68 0 L-54 18 Z" fill="#fb923c" stroke="#9a3412" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M-52 26 L-70 28 L-54 42 Z" fill="#f97316" stroke="#9a3412" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M50 4 L68 0 L54 18 Z" fill="#fb923c" stroke="#9a3412" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M52 26 L70 28 L54 42 Z" fill="#f97316" stroke="#9a3412" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Stubby cute plush dino tail peeking at lower-right -->
          <path d="M38 48 Q64 46 74 60 Q60 72 34 62 Z"
            fill="url(#${p}-o2-b-dino)" stroke="#365314" stroke-width="3" stroke-linejoin="round"/>
          <path d="M54 48 L62 40 L63 51 Z" fill="#fb923c" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/>
          <!-- Rounded plush lime-green dino shell backpack body -->
          <rect x="-54" y="-14" width="108" height="78" rx="34"
            fill="url(#${p}-o2-b-dino)" stroke="#365314" stroke-width="3.4"/>
          <!-- Cute yellow-cream plush dino spots & soft quilted stitching -->
          <circle cx="-42" cy="18" r="6" fill="#fef08a" opacity="0.85"/>
          <circle cx="-38" cy="40" r="4.5" fill="#fef08a" opacity="0.85"/>
          <circle cx="42" cy="18" r="6" fill="#fef08a" opacity="0.85"/>
          <circle cx="38" cy="40" r="4.5" fill="#fef08a" opacity="0.85"/>
          <path d="M-46 6 Q-46 -6 -28 -6" stroke="#ecfccb" stroke-width="3.2" stroke-linecap="round" fill="none" opacity="0.72"/>
        </g>
      `;

    case 'boneArmor':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-b-bone" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffbeb"/>
              <stop offset="58%" stop-color="#fef3c7"/>
              <stop offset="100%" stop-color="#d6b88d"/>
            </linearGradient>
            <linearGradient id="${p}-o2-b-drum" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fbbf24"/>
              <stop offset="100%" stop-color="#b45309"/>
            </linearGradient>
          </defs>
          <!-- Monster Hunter Bone Hunting Horn strapped diagonally across back -->
          <g transform="rotate(-55 0 28)">
            <!-- Vibrant hunting-horn tassel feathers fluttering near the horn head -->
            <path d="M-20 -26 Q-36 -38 -42 -24 Q-32 -16 -18 -16 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.2" stroke-linejoin="round"/>
            <path d="M-18 -16 Q-36 -20 -42 -8 Q-28 -4 -16 -8 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.2" stroke-linejoin="round"/>
            <path d="M20 -26 Q34 -36 38 -22 Q28 -14 18 -16 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2.2" stroke-linejoin="round"/>
            <!-- Thick carved ivory bone shaft -->
            <path d="M-9 -12 L9 -12 L7 68 L-7 68 Z" fill="url(#${p}-o2-b-bone)" stroke="#573b1f" stroke-width="3" stroke-linejoin="round"/>
            <!-- Leather grip bindings -->
            <path d="M-8 42 L8 46 M-8 50 L8 54 M-8 58 L8 62" stroke="#7c2d12" stroke-width="3.8" stroke-linecap="round"/>
            <!-- Curved ivory bone pommel spike at lower-right -->
            <path d="M-11 66 L11 66 L0 84 Z" fill="url(#${p}-o2-b-bone)" stroke="#573b1f" stroke-width="2.6" stroke-linejoin="round"/>
            <!-- Big chunky curved ivory Hunting Horn head & tribal drum bell -->
            <path d="M-26 -12 C-32 -36 -20 -58 0 -58 C20 -58 32 -36 26 -12 C16 -4 -16 -4 -26 -12 Z"
              fill="url(#${p}-o2-b-bone)" stroke="#573b1f" stroke-width="3.4" stroke-linejoin="round"/>
            <!-- Carved dark tribal ridges along the bone horn -->
            <path d="M-20 -20 Q0 -14 20 -20" stroke="#78350f" stroke-width="3.2" fill="none" stroke-linecap="round"/>
            <!-- Stretched tribal hunting-horn drumhead -->
            <ellipse cx="0" cy="-37" rx="18" ry="14" fill="url(#${p}-o2-b-drum)" stroke="#78350f" stroke-width="2.8"/>
            <ellipse cx="0" cy="-37" rx="10" ry="7.5" fill="#fef3c7" stroke="#92400e" stroke-width="1.8"/>
            <!-- Little zigzag lace around drum -->
            <path d="M-13 -43 L-7 -49 M13 -43 L7 -49 M-13 -31 L-7 -25 M13 -31 L7 -25" stroke="#7c2d12" stroke-width="2" stroke-linecap="round"/>
          </g>
          <!-- Musical hunting-horn notes floating cheerfully! -->
          <path d="M-74 -16 L-74 -28 L-64 -31 L-64 -19" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <circle cx="-77" cy="-15" r="3.4" fill="#fbbf24" stroke="#92400e" stroke-width="1.2"/>
          <circle cx="-67" cy="-18" r="3.4" fill="#fbbf24" stroke="#92400e" stroke-width="1.2"/>
        </g>
      `;

    case 'pizzaCape':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-b-cheese" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fde047"/>
              <stop offset="60%" stop-color="#facc15"/>
              <stop offset="100%" stop-color="#eab308"/>
            </linearGradient>
            <linearGradient id="${p}-o2-b-crust" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fdba74"/>
              <stop offset="60%" stop-color="#d97706"/>
              <stop offset="100%" stop-color="#9a3412"/>
            </linearGradient>
          </defs>
          <!-- Giant cheesy golden pizza-slice cape with gooey wavy cheese drips -->
          <path d="M-54 -4 Q-78 30 -80 72 Q-66 80 -54 68 Q-40 82 -26 70 Q-8 82 10 70 Q28 82 44 68 Q60 80 80 72 Q78 30 54 -4 Z"
            fill="url(#${p}-o2-b-cheese)" stroke="#a16207" stroke-width="3.4" stroke-linejoin="round"/>
          <!-- Puffy golden-brown baked crust roll along the top shoulders -->
          <path d="M-58 -2 Q-62 -18 -40 -16 L40 -16 Q62 -18 58 -2 Q48 10 34 6 L-34 6 Q-48 10 -58 -2 Z"
            fill="url(#${p}-o2-b-crust)" stroke="#7c2d12" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M-46 -8 Q-36 -12 -26 -8 M26 -8 Q36 -12 46 -8" stroke="#ffedd5" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0.7"/>
          <!-- Tomato sauce peek along crust inner edge -->
          <path d="M-50 6 Q0 14 50 6" stroke="#dc2626" stroke-width="3.4" stroke-linecap="round" fill="none" opacity="0.8"/>
          <!-- Big cute cartoon pepperoni slices -->
          <circle cx="-54" cy="28" r="10.5" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.4"/>
          <circle cx="-57" cy="25" r="2.2" fill="#fca5a5"/>
          <circle cx="-51" cy="31" r="1.8" fill="#fca5a5"/>
          <circle cx="55" cy="26" r="10.5" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.4"/>
          <circle cx="52" cy="23" r="2.2" fill="#fca5a5"/>
          <circle cx="58" cy="29" r="1.8" fill="#fca5a5"/>
          <circle cx="-62" cy="56" r="9" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.4"/>
          <circle cx="-64" cy="54" r="1.8" fill="#fca5a5"/>
          <circle cx="62" cy="55" r="9" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.4"/>
          <circle cx="60" cy="53" r="1.8" fill="#fca5a5"/>
          <!-- Cute fresh green basil leaves -->
          <ellipse cx="-42" cy="48" rx="6" ry="3.2" transform="rotate(-30 -42 48)" fill="#22c55e" stroke="#14532d" stroke-width="1.6"/>
          <ellipse cx="44" cy="44" rx="6" ry="3.2" transform="rotate(28 44 44)" fill="#22c55e" stroke="#14532d" stroke-width="1.6"/>
          <ellipse cx="-66" cy="40" rx="5" ry="2.6" transform="rotate(20 -66 40)" fill="#22c55e" stroke="#14532d" stroke-width="1.5"/>
          <ellipse cx="66" cy="40" rx="5" ry="2.6" transform="rotate(-22 66 40)" fill="#22c55e" stroke="#14532d" stroke-width="1.5"/>
        </g>
      `;

    case 'thunderWolfArmor':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-b-volt-blade" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#67e8f9"/>
              <stop offset="45%" stop-color="#06b6d4"/>
              <stop offset="100%" stop-color="#0f766e"/>
            </linearGradient>
            <linearGradient id="${p}-o2-b-volt-gold" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="100%" stop-color="#d97706"/>
            </linearGradient>
          </defs>
          <!-- Zinogre-inspired Thunder Dual Blades crossed in an X behind back! -->
          <!-- Blade 1: upper-left to lower-right -->
          <g transform="rotate(-54 0 26)">
            <path d="M0 -66 L13 -42 L7 -32 L14 -18 L8 -6 L13 28 L-10 28 L-13 -28 L-9 -50 Z"
              fill="url(#${p}-o2-b-volt-blade)" stroke="#083344" stroke-width="3" stroke-linejoin="round"/>
            <!-- Electric cyan plasma inner streak -->
            <path d="M-2 -58 L-7 -28 L-4 22" stroke="#e0f2fe" stroke-width="3" stroke-linecap="round" fill="none"/>
            <!-- Spiky golden wolf-fang guard -->
            <path d="M-20 26 L0 34 L20 26 L14 39 L-14 39 Z" fill="url(#${p}-o2-b-volt-gold)" stroke="#78350f" stroke-width="2.4" stroke-linejoin="round"/>
            <!-- Teal grip & volt pommel -->
            <rect x="-5.5" y="39" width="11" height="24" rx="2.5" fill="#134e4a" stroke="#042f2e" stroke-width="2.2"/>
            <polygon points="0,73 -8,63 0,58 8,63" fill="#22d3ee" stroke="#0e7490" stroke-width="2" stroke-linejoin="round"/>
          </g>
          <!-- Blade 2: upper-right to lower-left -->
          <g transform="rotate(54 0 26)">
            <path d="M0 -66 L-13 -42 L-7 -32 L-14 -18 L-8 -6 L-13 28 L10 28 L13 -28 L9 -50 Z"
              fill="url(#${p}-o2-b-volt-blade)" stroke="#083344" stroke-width="3" stroke-linejoin="round"/>
            <path d="M2 -58 L7 -28 L4 22" stroke="#e0f2fe" stroke-width="3" stroke-linecap="round" fill="none"/>
            <path d="M-20 26 L0 34 L20 26 L14 39 L-14 39 Z" fill="url(#${p}-o2-b-volt-gold)" stroke="#78350f" stroke-width="2.4" stroke-linejoin="round"/>
            <rect x="-5.5" y="39" width="11" height="24" rx="2.5" fill="#134e4a" stroke="#042f2e" stroke-width="2.2"/>
            <polygon points="0,73 -8,63 0,58 8,63" fill="#22d3ee" stroke="#0e7490" stroke-width="2" stroke-linejoin="round"/>
          </g>
          <!-- Crackling electric cyan lightning arcs around the twin blades -->
          <polyline points="-76,-12 -68,-22 -72,-22 -64,-32" fill="none" stroke="#67e8f9" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="76,-12 68,-22 72,-22 64,-32" fill="none" stroke="#67e8f9" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
          ${sparkle4(-74, 46, 5.5, '#67e8f9')}
          ${sparkle4(74, 46, 5.5, '#67e8f9')}
        </g>
      `;

    case 'treasurePack':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-b-chest-wood" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#b45309"/>
              <stop offset="100%" stop-color="#78350f"/>
            </linearGradient>
            <linearGradient id="${p}-o2-b-chest-gold" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="55%" stop-color="#fbbf24"/>
              <stop offset="100%" stop-color="#b45309"/>
            </linearGradient>
          </defs>
          <!-- Open curved treasure-chest lid popped up behind top -->
          <path d="M-54 -4 C-52 -24 52 -24 54 -4 Z" fill="#92400e" stroke="#451a03" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M-42 -16 L-42 -4 M42 -16 L42 -4" stroke="#fbbf24" stroke-width="5"/>
          <!-- Overflowing pile of sparkling gold coins & colorful gems! -->
          <circle cx="-44" cy="-6" r="7.5" fill="url(#${p}-o2-b-chest-gold)" stroke="#92400e" stroke-width="2"/>
          <circle cx="-32" cy="-14" r="7.5" fill="url(#${p}-o2-b-chest-gold)" stroke="#92400e" stroke-width="2"/>
          <circle cx="32" cy="-14" r="7.5" fill="url(#${p}-o2-b-chest-gold)" stroke="#92400e" stroke-width="2"/>
          <circle cx="44" cy="-6" r="7.5" fill="url(#${p}-o2-b-chest-gold)" stroke="#92400e" stroke-width="2"/>
          <!-- Ruby, emerald & sapphire gems peeking from the loot -->
          <polygon points="-50,-16 -43,-24 -36,-16 -43,-10" fill="#f43f5e" stroke="#881337" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="50,-16 43,-24 36,-16 43,-10" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="-54,-2 -48,-8 -42,-2 -48,4" fill="#22c55e" stroke="#14532d" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Sturdy oak wooden chest body with brass straps -->
          <rect x="-56" y="-2" width="112" height="66" rx="10" fill="url(#${p}-o2-b-chest-wood)" stroke="#451a03" stroke-width="3.4"/>
          <line x1="-54" y1="20" x2="54" y2="20" stroke="#451a03" stroke-width="2.2" opacity="0.65"/>
          <line x1="-54" y1="42" x2="54" y2="42" stroke="#451a03" stroke-width="2.2" opacity="0.65"/>
          <!-- Heavy golden brass corner bands & rivets -->
          <rect x="-56" y="-2" width="14" height="66" rx="4" fill="url(#${p}-o2-b-chest-gold)" stroke="#78350f" stroke-width="2.6"/>
          <rect x="42" y="-2" width="14" height="66" rx="4" fill="url(#${p}-o2-b-chest-gold)" stroke="#78350f" stroke-width="2.6"/>
          <circle cx="-49" cy="10" r="2.2" fill="#78350f"/>
          <circle cx="-49" cy="32" r="2.2" fill="#78350f"/>
          <circle cx="-49" cy="54" r="2.2" fill="#78350f"/>
          <circle cx="49" cy="10" r="2.2" fill="#78350f"/>
          <circle cx="49" cy="32" r="2.2" fill="#78350f"/>
          <circle cx="49" cy="54" r="2.2" fill="#78350f"/>
          <!-- Dangling pearl strand spilling out on the right side -->
          <circle cx="58" cy="10" r="4" fill="#fffbeb" stroke="#94a3b8" stroke-width="1.5"/>
          <circle cx="62" cy="19" r="4" fill="#fffbeb" stroke="#94a3b8" stroke-width="1.5"/>
          <circle cx="59" cy="28" r="4" fill="#fffbeb" stroke="#94a3b8" stroke-width="1.5"/>
          ${sparkle4(-64, -18, 6.5, '#fde047')}
          ${sparkle4(64, -16, 6.5, '#fde047')}
          ${sparkle4(-64, 48, 4.5, '#fef08a')}
        </g>
      `;

    case 'samuraiArmor':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-b-katana" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#67e8f9"/>
              <stop offset="50%" stop-color="#22d3ee"/>
              <stop offset="100%" stop-color="#0284c7"/>
            </linearGradient>
          </defs>
          <!-- Twin crossed neon-cyan & gold Cyber Katanas behind back -->
          <!-- Katana 1: blade upper-left, wrapped hilt lower-right -->
          <g transform="rotate(-52 0 26)">
            <!-- Glowing neon-cyan curved katana blade -->
            <path d="M-5 -66 Q2 -30 -5 30 L5 30 Q10 -30 4 -62 Z"
              fill="url(#${p}-o2-b-katana)" stroke="#083344" stroke-width="2.6" stroke-linejoin="round"/>
            <path d="M-2 -58 L-2 26" stroke="#ecfeff" stroke-width="2.4" stroke-linecap="round"/>
            <!-- Ornate golden circular tsuba guard -->
            <ellipse cx="0" cy="32" rx="14" ry="5" fill="#fbbf24" stroke="#78350f" stroke-width="2.2"/>
            <!-- Crimson & gold diamond-wrapped katana hilt (tsuka) -->
            <rect x="-5" y="36" width="10" height="32" rx="2.5" fill="#dc2626" stroke="#450a0a" stroke-width="2.2"/>
            <path d="M-4 41 L4 45 M4 41 L-4 45 M-4 50 L4 54 M4 50 L-4 54 M-4 59 L4 63 M4 59 L-4 63" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>
            <rect x="-6" y="67" width="12" height="5" rx="2" fill="#fbbf24" stroke="#78350f" stroke-width="1.8"/>
          </g>
          <!-- Katana 2: mirror X -->
          <g transform="rotate(52 0 26)">
            <path d="M5 -66 Q-2 -30 5 30 L-5 30 Q-10 -30 -4 -62 Z"
              fill="url(#${p}-o2-b-katana)" stroke="#083344" stroke-width="2.6" stroke-linejoin="round"/>
            <path d="M2 -58 L2 26" stroke="#ecfeff" stroke-width="2.4" stroke-linecap="round"/>
            <ellipse cx="0" cy="32" rx="14" ry="5" fill="#fbbf24" stroke="#78350f" stroke-width="2.2"/>
            <rect x="-5" y="36" width="10" height="32" rx="2.5" fill="#dc2626" stroke="#450a0a" stroke-width="2.2"/>
            <path d="M-4 41 L4 45 M4 41 L-4 45 M-4 50 L4 54 M4 50 L-4 54 M-4 59 L4 63 M4 59 L-4 63" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>
            <rect x="-6" y="67" width="12" height="5" rx="2" fill="#fbbf24" stroke="#78350f" stroke-width="1.8"/>
          </g>
          <!-- Fluttering crimson cyber-samurai back banner ribbons -->
          <path d="M-36 32 Q-52 54 -58 76 L-44 70 L-36 78 Q-32 54 -28 36 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M36 32 Q52 54 58 76 L44 70 L36 78 Q32 54 28 36 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.4" stroke-linejoin="round"/>
          ${sparkle4(-72, -22, 5.5, '#67e8f9')}
          ${sparkle4(72, -22, 5.5, '#67e8f9')}
        </g>
      `;

    case 'leviathanArmor':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-b-lev-sea" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#38bdf8"/>
              <stop offset="50%" stop-color="#0284c7"/>
              <stop offset="100%" stop-color="#1e3a8a"/>
            </linearGradient>
            <linearGradient id="${p}-o2-b-lev-coral" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fda4af"/>
              <stop offset="55%" stop-color="#fb7185"/>
              <stop offset="100%" stop-color="#e11d48"/>
            </linearGradient>
          </defs>
          <!-- Lagiacrus-inspired Coral Insect Glaive / Trident strapped diagonally behind back -->
          <g transform="rotate(56 0 28)">
            <!-- Ocean sapphire spear pole -->
            <rect x="-5" y="-30" width="10" height="100" rx="4" fill="url(#${p}-o2-b-lev-sea)" stroke="#0c4a6e" stroke-width="2.8"/>
            <!-- Coral accent rings along shaft -->
            <rect x="-6.5" y="18" width="13" height="6" rx="2" fill="#fb7185" stroke="#881337" stroke-width="1.6"/>
            <rect x="-6.5" y="44" width="13" height="6" rx="2" fill="#fb7185" stroke="#881337" stroke-width="1.6"/>
            <!-- Lower-left aqua crystal glaive butt-fin -->
            <path d="M-12 64 L0 84 L12 64 L0 70 Z" fill="#2dd4bf" stroke="#0f766e" stroke-width="2.4" stroke-linejoin="round"/>
            <!-- Grand 3-pronged Coral Sea Glaive / Trident head (peeks boldly upper-right!) -->
            <path d="M0 -66 L9 -38 L0 -22 L-9 -38 Z" fill="#2dd4bf" stroke="#0f766e" stroke-width="2.8" stroke-linejoin="round"/>
            <!-- Left & right curved coral trident prongs -->
            <path d="M-6 -28 Q-22 -32 -20 -52 Q-12 -42 -10 -34 Z" fill="url(#${p}-o2-b-lev-coral)" stroke="#881337" stroke-width="2.6" stroke-linejoin="round"/>
            <path d="M6 -28 Q22 -32 20 -52 Q12 -42 10 -34 Z" fill="url(#${p}-o2-b-lev-coral)" stroke="#881337" stroke-width="2.6" stroke-linejoin="round"/>
            <!-- Glowing aqua sea-pearl core in the glaive head -->
            <circle cx="0" cy="-30" r="6.8" fill="#67e8f9" stroke="#0e7490" stroke-width="2.2"/>
            <circle cx="-2" cy="-32" r="2.2" fill="#ffffff"/>
          </g>
          <!-- Flowing translucent sea-fin back flaps peeking behind shoulders -->
          <path d="M-36 10 Q-66 4 -72 28 Q-58 40 -36 34 Z" fill="url(#${p}-o2-b-lev-sea)" stroke="#0c4a6e" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M-40 16 L-64 16 M-40 24 L-60 28" stroke="#67e8f9" stroke-width="2.2" stroke-linecap="round"/>
          <!-- Bubbling bioluminescent ocean sparkles -->
          <circle cx="72" cy="-16" r="4" fill="#a5f3fc" stroke="#0284c7" stroke-width="1.6"/>
          <circle cx="78" cy="-4" r="2.8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
          ${sparkle4(-64, 58, 5.5, '#67e8f9')}
          ${sparkle4(64, -26, 6, '#fef08a')}
        </g>
      `;

    case 'starlightPaladin':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-b-pal-cape" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fffbeb"/>
              <stop offset="55%" stop-color="#fef3c7"/>
              <stop offset="100%" stop-color="#fbbf24"/>
            </linearGradient>
            <linearGradient id="${p}-o2-b-pal-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="55%" stop-color="#f59e0b"/>
              <stop offset="100%" stop-color="#b45309"/>
            </linearGradient>
          </defs>
          <!-- Heroic radiant sunburst paladin cape -->
          <path d="M-48 -6 Q-76 28 -82 76 Q-40 64 0 80 Q40 64 82 76 Q76 28 48 -6 Z"
            fill="url(#${p}-o2-b-pal-cape)" stroke="#92400e" stroke-width="3.4" stroke-linejoin="round"/>
          <!-- Royal gold hem trim & sunburst rays -->
          <path d="M-78 70 Q-40 58 0 74 Q40 58 78 70" stroke="#d97706" stroke-width="4" fill="none" stroke-linecap="round"/>
          <path d="M-48 16 L-66 44 M-42 36 L-56 62 M48 16 L66 44 M42 36 L56 62" stroke="#f59e0b" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>
          <!-- Gleaming golden paladin lance/banner spearhead peeking upper-right -->
          <g transform="translate(56, -12) rotate(24)">
            <rect x="-3.5" y="-4" width="7" height="34" rx="2" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>
            <path d="M0 -24 L10 -4 L0 4 L-10 -4 Z" fill="url(#${p}-o2-b-pal-gold)" stroke="#78350f" stroke-width="2.4" stroke-linejoin="round"/>
            <circle cx="0" cy="-6" r="3" fill="#ffffff"/>
          </g>
          <!-- Gleaming golden knight sunburst shield strapped visibly at left side -->
          <g transform="translate(-56, 32) rotate(-14)">
            <path d="M-24 -28 L24 -28 L24 0 Q24 24 0 34 Q-24 24 -24 0 Z"
              fill="url(#${p}-o2-b-pal-gold)" stroke="#78350f" stroke-width="3.2" stroke-linejoin="round"/>
            <path d="M-17 -21 L17 -21 L17 -2 Q17 16 0 25 Q-17 16 -17 -2 Z"
              fill="#fffbeb" stroke="#b45309" stroke-width="2"/>
            <!-- Sunburst emblem inside shield -->
            <circle cx="0" cy="-2" r="8" fill="#fbbf24" stroke="#b45309" stroke-width="1.8"/>
            <path d="M0 -15 L0 -12 M0 8 L0 11 M-13 -2 L-10 -2 M10 -2 L13 -2 M-9 -11 L-7 -9 M7 5 L9 7 M9 -11 L7 -9 M-7 5 L-9 7"
              stroke="#d97706" stroke-width="2.2" stroke-linecap="round"/>
            <circle cx="-2" cy="-4" r="2.4" fill="#ffffff" opacity="0.85"/>
          </g>
          ${sparkle4(-76, -12, 6, '#fef08a')}
          ${sparkle4(72, 22, 6, '#fef08a')}
        </g>
      `;

    case 'mechaWings':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-b-mech-plasma" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ecfeff"/>
              <stop offset="40%" stop-color="#22d3ee"/>
              <stop offset="100%" stop-color="#0284c7"/>
            </linearGradient>
            <linearGradient id="${p}-o2-b-mech-arm" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="65%" stop-color="#e2e8f0"/>
              <stop offset="100%" stop-color="#94a3b8"/>
            </linearGradient>
          </defs>
          <!-- Blazing cyan-plasma energy feathers/thruster plumes (Left & Right) -->
          <path d="M-30 8 L-86 -20 L-72 6 L-84 22 L-62 32 L-74 52 L-46 50 L-52 72 L-26 48 Z"
            fill="url(#${p}-o2-b-mech-plasma)" stroke="#0e7490" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M30 8 L86 -20 L72 6 L84 22 L62 32 L74 52 L46 50 L52 72 L26 48 Z"
            fill="url(#${p}-o2-b-mech-plasma)" stroke="#0e7490" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Inner glowing white-cyan plasma cores -->
          <path d="M-36 12 L-74 -8 L-58 14 L-68 30 L-40 34 Z" fill="#ecfeff" opacity="0.72"/>
          <path d="M36 12 L74 -8 L58 14 L68 30 L40 34 Z" fill="#ecfeff" opacity="0.72"/>
          <!-- Sleek articulated mecha wing-binders (Left) -->
          <path d="M-20 4 L-54 -32 L-72 -24 L-44 18 L-22 20 Z"
            fill="url(#${p}-o2-b-mech-arm)" stroke="#1e293b" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M-48 -24 L-62 -18 L-42 10 L-34 8 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.8" stroke-linejoin="round"/>
          <rect x="-42" y="14" width="16" height="10" rx="3" transform="rotate(-18 -34 19)" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>
          <!-- Sleek articulated mecha wing-binders (Right) -->
          <path d="M20 4 L54 -32 L72 -24 L44 18 L22 20 Z"
            fill="url(#${p}-o2-b-mech-arm)" stroke="#1e293b" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M48 -24 L62 -18 L42 10 L34 8 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.8" stroke-linejoin="round"/>
          <rect x="26" y="14" width="16" height="10" rx="3" transform="rotate(18 34 19)" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>
          <!-- Cobalt thruster pods & bright cyan jet glows -->
          <path d="M-36 32 L-56 44 L-48 54 L-28 42 Z" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M36 32 L56 44 L48 54 L28 42 Z" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2.4" stroke-linejoin="round"/>
          ${sparkle4(-80, -28, 5.5, '#67e8f9')}
          ${sparkle4(80, -28, 5.5, '#67e8f9')}
        </g>
      `;

    case 'frostDragonArmor':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-b-frost-cape" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#1d4ed8"/>
              <stop offset="52%" stop-color="#38bdf8"/>
              <stop offset="100%" stop-color="#e0f2fe"/>
            </linearGradient>
            <linearGradient id="${p}-o2-b-frost-lance" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="45%" stop-color="#7dd3fc"/>
              <stop offset="100%" stop-color="#0284c7"/>
            </linearGradient>
          </defs>
          <!-- Velkhana-inspired Crystalline Ice Dragon Mantle -->
          <path d="M-46 -6 Q-74 26 -82 72 L-64 62 L-52 80 L-34 64 L-16 80 L0 68 L16 80 L34 64 L52 80 L64 62 L82 72 Q74 26 46 -6 Z"
            fill="url(#${p}-o2-b-frost-cape)" stroke="#1e3a8a" stroke-width="3.2" stroke-linejoin="round"/>
          <!-- Faceted frost crystal highlight planes on mantle -->
          <path d="M-48 10 L-70 54 L-52 68 L-40 34 Z" fill="#e0f2fe" opacity="0.45"/>
          <path d="M48 10 L70 54 L52 68 L40 34 Z" fill="#e0f2fe" opacity="0.45"/>
          <!-- Gleaming Ice Crystal Lance strapped diagonally across back! -->
          <g transform="rotate(-54 0 26)">
            <!-- Faceted spiral Ice Crystal Lance blade (soars boldly upper-left!) -->
            <path d="M0 -68 L14 -14 L10 26 L-10 26 L-14 -14 Z"
              fill="url(#${p}-o2-b-frost-lance)" stroke="#0c4a6e" stroke-width="3" stroke-linejoin="round"/>
            <!-- Crystal facet ridge & diagonal spiral frost lines -->
            <line x1="0" y1="-64" x2="0" y2="24" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M-9 -34 L10 -24 M-12 -14 L12 -4 M-11 6 L11 14" stroke="#0369a1" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
            <!-- Ornate silver snowflake lance guard -->
            <path d="M-24 24 L0 18 L24 24 L16 36 L0 40 L-16 36 Z"
              fill="#e2e8f0" stroke="#334155" stroke-width="2.6" stroke-linejoin="round"/>
            <polygon points="0,22 6,29 0,36 -6,29" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.6"/>
            <!-- Sapphire lance grip & diamond crystal pommel peeking lower-right -->
            <rect x="-5.5" y="38" width="11" height="24" rx="2.5" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.2"/>
            <polygon points="0,78 -10,66 0,58 10,66" fill="url(#${p}-o2-b-frost-lance)" stroke="#0c4a6e" stroke-width="2.4" stroke-linejoin="round"/>
          </g>
          <!-- Shimmering crystalline snow sparkles -->
          ${sparkle4(-76, -20, 6.5, '#ffffff')}
          ${sparkle4(72, -10, 6, '#e0f2fe')}
          ${sparkle4(-68, 48, 5, '#bae6fd')}
          ${sparkle4(68, 54, 5, '#ffffff')}
        </g>
      `;

    default:
      return '';
  }
}

// ==================== FRONT OUTFITS / NECKWEAR — PACK 2 (anchors.neck) ====================

export function renderOutfitFrontPack2SVG(id, uid = 'o2') {
  const p = uid || 'o2';
  switch (id) {
    case 'frogRaincoat':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-f-frog" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="100%" stop-color="#facc15"/>
            </linearGradient>
          </defs>
          <!-- Green waterproof raincoat shoulder edge -->
          <path d="M-36 -6 Q0 14 36 -6 L32 10 Q0 26 -32 10 Z"
            fill="#22c55e" stroke="#14532d" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Cheerful yellow rounded Peter-Pan rain-collar flaps -->
          <path d="M-32 -5 Q-20 14 -2 10 Q-10 0 -22 -5 Z"
            fill="url(#${p}-o2-f-frog)" stroke="#a16207" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M32 -5 Q20 14 2 10 Q10 0 22 -5 Z"
            fill="url(#${p}-o2-f-frog)" stroke="#a16207" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Cute buttoned raincoat placket down front -->
          <rect x="-7" y="8" width="14" height="22" rx="5" fill="#4ade80" stroke="#14532d" stroke-width="2.4"/>
          <circle cx="0" cy="14" r="3.4" fill="#fde047" stroke="#a16207" stroke-width="1.8"/>
          <circle cx="0" cy="24" r="3.4" fill="#fde047" stroke="#a16207" stroke-width="1.8"/>
          <!-- Tiny happy froggy clasp at top of collar -->
          <circle cx="0" cy="6" r="5.5" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
          <circle cx="-2.2" cy="4.2" r="1.5" fill="#ffffff"/>
          <circle cx="2.2" cy="4.2" r="1.5" fill="#ffffff"/>
          <path d="M-2.2 7.6 Q0 9.4 2.2 7.6" stroke="#14532d" stroke-width="1.4" stroke-linecap="round" fill="none"/>
        </g>
      `;

    case 'palicoArmor':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-f-bell" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="55%" stop-color="#fbbf24"/>
              <stop offset="100%" stop-color="#b45309"/>
            </linearGradient>
          </defs>
          <!-- Diagonal hammer sling strap -->
          <path d="M-26 -6 L24 24" stroke="#451a03" stroke-width="7.5" stroke-linecap="round"/>
          <path d="M-26 -6 L24 24" stroke="#d97706" stroke-width="3.6" stroke-linecap="round"/>
          <!-- Braided warm leather & acorn-trimmed Palico hunter collar -->
          <path d="M-36 -6 Q0 12 36 -6 L32 8 Q0 22 -32 8 Z"
            fill="#b45309" stroke="#451a03" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M-26 2 Q-14 8 -2 8 M2 8 Q14 8 26 2" stroke="#fcd34d" stroke-width="2.6" stroke-dasharray="5 4" stroke-linecap="round" fill="none"/>
          <!-- Cute little acorn-cap shoulder guards -->
          <ellipse cx="-32" cy="-1" rx="9" ry="5.5" fill="#d97706" stroke="#451a03" stroke-width="2.2"/>
          <ellipse cx="32" cy="-1" rx="9" ry="5.5" fill="#d97706" stroke="#451a03" stroke-width="2.2"/>
          <!-- Festive red ribbon knot behind the bell -->
          <polygon points="0,11 -11,6 -11,16" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.8" stroke-linejoin="round"/>
          <polygon points="0,11 11,6 11,16" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Gleaming big golden Palico jingle bell! -->
          <circle cx="0" cy="18" r="9.5" fill="url(#${p}-o2-f-bell)" stroke="#78350f" stroke-width="2.4"/>
          <path d="M-9 17 Q0 20 9 17" stroke="#92400e" stroke-width="2" fill="none"/>
          <circle cx="0" cy="22" r="2.2" fill="#451a03"/>
          <line x1="0" y1="22" x2="0" y2="27" stroke="#451a03" stroke-width="2"/>
          <circle cx="-3.5" cy="14" r="2.2" fill="#ffffff" opacity="0.85"/>
        </g>
      `;

    case 'giantBow':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-f-bow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fbcfe8"/>
              <stop offset="55%" stop-color="#f472b6"/>
              <stop offset="100%" stop-color="#c084fc"/>
            </linearGradient>
          </defs>
          <!-- Soft satin pastel ribbon band -->
          <path d="M-30 -4 Q0 8 30 -4" stroke="#f472b6" stroke-width="5.5" stroke-linecap="round" fill="none"/>
          <path d="M-30 -4 Q0 8 30 -4" stroke="#fbcfe8" stroke-width="2" stroke-linecap="round" fill="none"/>
          <!-- Cute puffy pastel front bow-tie -->
          <path d="M-3 3 C-16 -10 -30 -8 -28 4 C-26 14 -14 14 -3 7 Z"
            fill="url(#${p}-o2-f-bow)" stroke="#86198f" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M3 3 C16 -10 30 -8 28 4 C26 14 14 14 3 7 Z"
            fill="url(#${p}-o2-f-bow)" stroke="#86198f" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Pearl-heart gem right in the center -->
          <path d="M0 15 C0 15 -9 8 -9 2.5 C-9 -1 -5.8 -2.5 -2.8 -0.5 C-1.1 0.6 0 2 0 2 C0 2 1.1 0.6 2.8 -0.5 C5.8 -2.5 9 -1 9 2.5 C9 8 0 15 0 15 Z"
            fill="#fff1f2" stroke="#be185d" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="-3" cy="2" r="2" fill="#ffffff"/>
          <!-- Tiny side pearl beads -->
          <circle cx="-18" cy="4" r="2.2" fill="#fffbeb"/>
          <circle cx="18" cy="4" r="2.2" fill="#fffbeb"/>
        </g>
      `;

    case 'wyvernArmor':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-f-wyv" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ef4444"/>
              <stop offset="60%" stop-color="#b91c1c"/>
              <stop offset="100%" stop-color="#7f1d1d"/>
            </linearGradient>
          </defs>
          <!-- Fiery crimson & gold scalloped wyvern-scale collar -->
          <path d="M-36 -6 L-24 14 L-12 10 L0 20 L12 10 L24 14 L36 -6 Q0 4 -36 -6 Z"
            fill="url(#${p}-o2-f-wyv)" stroke="#450a0a" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M-30 2 L-22 12 L-12 8 L0 17 L12 8 L22 12 L30 2" stroke="#fbbf24" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <!-- Armored Rathalos wyvern shoulder pauldrons with obsidian horn spikes -->
          <path d="M-22 -7 Q-38 -12 -44 4 Q-36 14 -20 10 Z" fill="url(#${p}-o2-f-wyv)" stroke="#450a0a" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M-38 -6 L-48 -14 L-32 -10 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
          <path d="M22 -7 Q38 -12 44 4 Q36 14 20 10 Z" fill="url(#${p}-o2-f-wyv)" stroke="#450a0a" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M38 -6 L48 -14 L32 -10 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
          <!-- Gold pauldron edge trims -->
          <path d="M-40 4 Q-32 10 -22 7" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round" fill="none"/>
          <path d="M40 4 Q32 10 22 7" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round" fill="none"/>
          <!-- Blazing amber-gold wyvern emblem clasp -->
          <polygon points="0,0 10,10 0,21 -10,10" fill="#fbbf24" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/>
          <polygon points="0,4 5,10 0,16 -5,10" fill="#f97316"/>
          <circle cx="-1.5" cy="8.5" r="1.8" fill="#fef08a"/>
        </g>
      `;

    case 'bobaBackpack':
      return `
        <g>
          <!-- Cozy caramel & cream milk-tea backpack straps -->
          <path d="M-27 -5 Q-22 14 -24 34" fill="none" stroke="#78350f" stroke-width="8.5" stroke-linecap="round"/>
          <path d="M-27 -5 Q-22 14 -24 34" fill="none" stroke="#fde68a" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M27 -5 Q22 14 24 34" fill="none" stroke="#78350f" stroke-width="8.5" stroke-linecap="round"/>
          <path d="M27 -5 Q22 14 24 34" fill="none" stroke="#fde68a" stroke-width="4.2" stroke-linecap="round"/>
          <!-- Horizontal pastel-pink chest clip strap -->
          <path d="M-23 12 L23 12" stroke="#9d174d" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M-23 12 L23 12" stroke="#f9a8d4" stroke-width="2.8" stroke-linecap="round"/>
          <!-- Adorable mini cartoon Boba Cup charm hanging at center! -->
          <g transform="translate(0, 18)">
            <rect x="-1.5" y="-14" width="3.5" height="9" rx="1" fill="#ec4899" stroke="#831843" stroke-width="1.2"/>
            <path d="M-8 -5 L8 -5 L6 10 Q5 12 3 12 L-3 12 Q-5 12 -6 10 Z" fill="#f5cba7" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/>
            <line x1="-9" y1="-5" x2="9" y2="-5" stroke="#0369a1" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="-3" cy="8" r="1.8" fill="#3b1d0c"/>
            <circle cx="0.5" cy="9" r="1.8" fill="#3b1d0c"/>
            <circle cx="3.5" cy="7.5" r="1.8" fill="#3b1d0c"/>
          </g>
        </g>
      `;

    case 'dinoBackpack':
      return `
        <g>
          <!-- Chunky plush lime-green dino backpack straps -->
          <path d="M-28 -5 Q-22 14 -24 36" fill="none" stroke="#365314" stroke-width="9" stroke-linecap="round"/>
          <path d="M-28 -5 Q-22 14 -24 36" fill="none" stroke="#84cc16" stroke-width="4.8" stroke-linecap="round"/>
          <path d="M28 -5 Q22 14 24 36" fill="none" stroke="#365314" stroke-width="9" stroke-linecap="round"/>
          <path d="M28 -5 Q22 14 24 36" fill="none" stroke="#84cc16" stroke-width="4.8" stroke-linecap="round"/>
          <!-- Sunny-orange chest strap & plush dino-spike buckle -->
          <path d="M-23 14 L23 14" stroke="#9a3412" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M-23 14 L23 14" stroke="#fb923c" stroke-width="3.2" stroke-linecap="round"/>
          <rect x="-9" y="8" width="18" height="12" rx="4" fill="#fb923c" stroke="#9a3412" stroke-width="2.2"/>
          <!-- Cute mini orange dino spikes on shoulder straps -->
          <polygon points="-24,3 -31,0 -25,8" fill="#fb923c" stroke="#9a3412" stroke-width="1.5" stroke-linejoin="round"/>
          <polygon points="24,3 31,0 25,8" fill="#fb923c" stroke="#9a3412" stroke-width="1.5" stroke-linejoin="round"/>
          <circle cx="-3" cy="14" r="2" fill="#fef08a"/>
          <circle cx="3" cy="14" r="2" fill="#fef08a"/>
        </g>
      `;

    case 'boneArmor':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-f-fur" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fffbeb"/>
              <stop offset="100%" stop-color="#fde68a"/>
            </linearGradient>
          </defs>
          <!-- Fluffy scalloped cream mammoth-fur collar -->
          <path d="M-40 -4 Q-36 -12 -24 -6 Q-12 -10 0 -4 Q12 -10 24 -6 Q36 -12 40 -4 Q44 10 30 14 Q18 22 0 18 Q-18 22 -30 14 Q-44 10 -40 -4 Z"
            fill="url(#${p}-o2-f-fur)" stroke="#92400e" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Cozy fur tufts -->
          <path d="M-28 2 Q-24 8 -20 4 M20 4 Q24 8 28 2 M-8 8 Q0 13 8 8" stroke="#d6b88d" stroke-width="2" stroke-linecap="round" fill="none"/>
          <!-- Braided leather cord & chunky ivory bone-tooth necklace -->
          <path d="M-28 4 Q0 22 28 4" stroke="#7c2d12" stroke-width="3" fill="none" stroke-linecap="round"/>
          <!-- Terracotta tribal beads & curved ivory teeth -->
          <path d="M-19 10 L-22 22 L-13 14 Z" fill="#fffbeb" stroke="#573b1f" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M19 10 L22 22 L13 14 Z" fill="#fffbeb" stroke="#573b1f" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M-6 14 L0 31 L6 14 Z" fill="#fffbeb" stroke="#573b1f" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="-11" cy="14" r="3.4" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.4"/>
          <circle cx="11" cy="14" r="3.4" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.4"/>
          <circle cx="0" cy="15" r="3.6" fill="#38bdf8" stroke="#0369a1" stroke-width="1.4"/>
        </g>
      `;

    case 'pizzaCape':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-f-crust" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fdba74"/>
              <stop offset="100%" stop-color="#d97706"/>
            </linearGradient>
          </defs>
          <!-- Puffy golden-brown braided pizza-crust collar -->
          <path d="M-36 -6 Q-24 10 -12 8 Q0 16 12 8 Q24 10 36 -6 Q40 8 24 15 Q0 24 -24 15 Q-40 8 -36 -6 Z"
            fill="url(#${p}-o2-f-crust)" stroke="#7c2d12" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Melty cheddar cheese drip hanging beneath crust collar -->
          <path d="M-16 14 Q-10 26 -5 18 Q0 30 5 18 Q10 26 16 14 Z"
            fill="#fde047" stroke="#a16207" stroke-width="2" stroke-linejoin="round"/>
          <!-- Shiny cartoon pepperoni medallion clasp -->
          <circle cx="0" cy="12" r="7.5" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.2"/>
          <circle cx="-2.5" cy="9.5" r="1.8" fill="#fca5a5"/>
          <circle cx="2.5" cy="13.5" r="1.5" fill="#fca5a5"/>
          <!-- Tiny basil leaves flanking the pepperoni clasp -->
          <ellipse cx="-11" cy="11" rx="4.5" ry="2.4" transform="rotate(-25 -11 11)" fill="#22c55e" stroke="#14532d" stroke-width="1.3"/>
          <ellipse cx="11" cy="11" rx="4.5" ry="2.4" transform="rotate(25 11 11)" fill="#22c55e" stroke="#14532d" stroke-width="1.3"/>
        </g>
      `;

    case 'thunderWolfArmor':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-f-volt" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#2dd4bf"/>
              <stop offset="100%" stop-color="#0f766e"/>
            </linearGradient>
          </defs>
          <!-- Fluffy snow-white Zinogre wolf-fur collar ruff -->
          <path d="M-38 -5 L-30 14 L-18 8 L-8 18 L0 12 L8 18 L18 8 L30 14 L38 -5 Q0 4 -38 -5 Z"
            fill="#f8fafc" stroke="#334155" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Spiky teal & gold Zinogre hunter shoulder pauldrons -->
          <path d="M-20 -7 L-44 -10 L-42 8 L-22 10 Z" fill="url(#${p}-o2-f-volt)" stroke="#083344" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M-36 -9 L-46 -17 L-28 -10 Z" fill="#fbbf24" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/>
          <path d="M20 -7 L44 -10 L42 8 L22 10 Z" fill="url(#${p}-o2-f-volt)" stroke="#083344" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M36 -9 L46 -17 L28 -10 Z" fill="#fbbf24" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/>
          <!-- Glowing cyan energy trim on pauldrons -->
          <path d="M-38 2 L-24 4 M38 2 L24 4" stroke="#67e8f9" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Crackling electric lightning clasp right in front! -->
          <circle cx="0" cy="10" r="8.5" fill="#0f766e" stroke="#fbbf24" stroke-width="2.4"/>
          <polygon points="2,2 -5,11 0,11 -2,18 5,9 0,9" fill="#67e8f9" stroke="#ffffff" stroke-width="0.9" stroke-linejoin="round"/>
        </g>
      `;

    case 'treasurePack':
      return `
        <g>
          <!-- Sturdy dark-leather treasure chest straps with brass rivets -->
          <path d="M-27 -5 Q-22 14 -24 34" fill="none" stroke="#451a03" stroke-width="9" stroke-linecap="round"/>
          <path d="M-27 -5 Q-22 14 -24 34" fill="none" stroke="#92400e" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M27 -5 Q22 14 24 34" fill="none" stroke="#451a03" stroke-width="9" stroke-linecap="round"/>
          <path d="M27 -5 Q22 14 24 34" fill="none" stroke="#92400e" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Brass rivets on shoulder straps -->
          <circle cx="-25" cy="4" r="2.6" fill="#fde047" stroke="#78350f" stroke-width="1.2"/>
          <circle cx="25" cy="4" r="2.6" fill="#fde047" stroke="#78350f" stroke-width="1.2"/>
          <!-- Golden chest-buckle cross strap -->
          <path d="M-23 14 L23 14" stroke="#78350f" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M-23 14 L23 14" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
          <!-- Gleaming golden keyhole treasure padlock clasp -->
          <path d="M-6 10 C-6 3 6 3 6 10" fill="none" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
          <rect x="-10" y="9" width="20" height="16" rx="4" fill="#fbbf24" stroke="#78350f" stroke-width="2.4"/>
          <circle cx="0" cy="15.5" r="2.4" fill="#451a03"/>
          <path d="M-1.5 17 L1.5 17 L2.2 21.5 L-2.2 21.5 Z" fill="#451a03"/>
        </g>
      `;

    case 'samuraiArmor':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-f-sam" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ef4444"/>
              <stop offset="100%" stop-color="#991b1b"/>
            </linearGradient>
          </defs>
          <!-- Sleek dark-navy & gold armored samurai gorget collar -->
          <path d="M-34 -6 Q0 12 34 -6 L28 12 Q0 24 -28 12 Z"
            fill="#1e293b" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M-26 6 Q0 16 26 6" stroke="#fbbf24" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          <!-- Layered crimson & gold lamellar samurai shoulder plates (sode) -->
          <path d="M-22 -8 L-42 -6 L-44 4 L-22 2 Z" fill="url(#${p}-o2-f-sam)" stroke="#450a0a" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M-22 1 L-44 3 L-42 13 L-20 11 Z" fill="url(#${p}-o2-f-sam)" stroke="#450a0a" stroke-width="2.4" stroke-linejoin="round"/>
          <line x1="-41" y1="-1" x2="-23" y2="-3" stroke="#fde047" stroke-width="2"/>
          <line x1="-41" y1="8" x2="-21" y2="6" stroke="#fde047" stroke-width="2"/>
          <path d="M22 -8 L42 -6 L44 4 L22 2 Z" fill="url(#${p}-o2-f-sam)" stroke="#450a0a" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M22 1 L44 3 L42 13 L20 11 Z" fill="url(#${p}-o2-f-sam)" stroke="#450a0a" stroke-width="2.4" stroke-linejoin="round"/>
          <line x1="41" y1="-1" x2="23" y2="-3" stroke="#fde047" stroke-width="2"/>
          <line x1="41" y1="8" x2="21" y2="6" stroke="#fde047" stroke-width="2"/>
          <!-- Braided crimson-and-gold sash knot & neon-cyan cyber gem -->
          <path d="M-12 10 Q-18 18 -12 24 M12 10 Q18 18 12 24" stroke="#fbbf24" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <path d="M-12 10 Q-18 18 -12 24 M12 10 Q18 18 12 24" stroke="#dc2626" stroke-width="1.6" stroke-linecap="round" fill="none"/>
          <polygon points="0,4 8,12 0,20 -8,12" fill="#22d3ee" stroke="#083344" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="-1.5" cy="10.5" r="2" fill="#ecfeff"/>
        </g>
      `;

    case 'leviathanArmor':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-f-lev" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#38bdf8"/>
              <stop offset="100%" stop-color="#1d4ed8"/>
            </linearGradient>
          </defs>
          <!-- Sapphire scalloped ocean-scale collar -->
          <path d="M-36 -6 Q0 14 36 -6 L30 10 Q15 20 0 16 Q-15 20 -30 10 Z"
            fill="url(#${p}-o2-f-lev)" stroke="#0c4a6e" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Seafoam scale wave arcs -->
          <path d="M-24 6 Q-16 12 -8 6 Q0 12 8 6 Q16 12 24 6" stroke="#67e8f9" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <!-- Sapphire scale shoulder pauldrons with warm coral fin-spikes -->
          <path d="M-22 -7 Q-38 -11 -44 4 Q-34 14 -20 9 Z" fill="url(#${p}-o2-f-lev)" stroke="#0c4a6e" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M-36 -8 L-47 -15 L-39 0 Z" fill="#fb7185" stroke="#881337" stroke-width="2" stroke-linejoin="round"/>
          <path d="M22 -7 Q38 -11 44 4 Q34 14 20 9 Z" fill="url(#${p}-o2-f-lev)" stroke="#0c4a6e" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M36 -8 L47 -15 L39 0 Z" fill="#fb7185" stroke="#881337" stroke-width="2" stroke-linejoin="round"/>
          <!-- Glowing aqua ocean-pearl clasp framed in coral & gold -->
          <circle cx="0" cy="12" r="9.5" fill="#fb7185" stroke="#881337" stroke-width="2.2"/>
          <circle cx="0" cy="12" r="6" fill="#67e8f9" stroke="#0e7490" stroke-width="1.8"/>
          <circle cx="-2" cy="10" r="2.2" fill="#ffffff"/>
        </g>
      `;

    case 'starlightPaladin':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-f-pal" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="100%" stop-color="#e2e8f0"/>
            </linearGradient>
            <linearGradient id="${p}-o2-f-palgold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="55%" stop-color="#fbbf24"/>
              <stop offset="100%" stop-color="#b45309"/>
            </linearGradient>
          </defs>
          <!-- Radiant white & gold paladin breastplate collar -->
          <path d="M-36 -6 L-20 18 L0 26 L20 18 L36 -6 Q0 4 -36 -6 Z"
            fill="url(#${p}-o2-f-pal)" stroke="#475569" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M-33 -2 L-19 16 L0 23 L19 16 L33 -2" stroke="#f59e0b" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Winged gleaming golden shoulder pauldrons -->
          <path d="M-22 -7 Q-38 -14 -45 2 Q-35 12 -20 8 Z" fill="url(#${p}-o2-f-palgold)" stroke="#78350f" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M22 -7 Q38 -14 45 2 Q35 12 20 8 Z" fill="url(#${p}-o2-f-palgold)" stroke="#78350f" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Radiant golden sun emblem right on the chest! -->
          <circle cx="0" cy="11" r="7.5" fill="url(#${p}-o2-f-palgold)" stroke="#92400e" stroke-width="2"/>
          <path d="M0 0 L0 3 M0 19 L0 22 M-11 11 L-8 11 M8 11 L11 11 M-8 3 L-6 5 M6 17 L8 19 M8 3 L6 5 M-6 17 L-8 19"
            stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="-2" cy="9" r="2.2" fill="#ffffff" opacity="0.9"/>
        </g>
      `;

    case 'mechaWings':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-f-mech" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="100%" stop-color="#cbd5e1"/>
            </linearGradient>
          </defs>
          <!-- Heroic white, cobalt & crimson angular mecha chestplate collar -->
          <path d="M-36 -6 L-24 18 L-10 24 L10 24 L24 18 L36 -6 L18 0 L0 -2 L-18 0 Z"
            fill="url(#${p}-o2-f-mech)" stroke="#1e293b" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Cobalt & crimson inner armor plates -->
          <path d="M-26 0 L-16 14 L-9 14 L-12 2 Z" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M26 0 L16 14 L9 14 L12 2 Z" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Angular armored mecha shoulder blocks with gold thruster vents -->
          <path d="M-22 -8 L-44 -10 L-42 6 L-24 8 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.6" stroke-linejoin="round"/>
          <rect x="-39" y="-4" width="11" height="4.5" rx="1.5" fill="#fbbf24"/>
          <path d="M22 -8 L44 -10 L42 6 L24 8 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.6" stroke-linejoin="round"/>
          <rect x="28" y="-4" width="11" height="4.5" rx="1.5" fill="#fbbf24"/>
          <!-- Blazing cyan-plasma hexagonal reactor core -->
          <polygon points="0,2 9,7 9,16 0,21 -9,16 -9,7" fill="#fbbf24" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="0,5 6,8.5 6,14.5 0,18 -6,14.5 -6,8.5" fill="#22d3ee" stroke="#0e7490" stroke-width="1.5" stroke-linejoin="round"/>
          <circle cx="-1.5" cy="10" r="2" fill="#ecfeff"/>
        </g>
      `;

    case 'frostDragonArmor':
      return `
        <g>
          <defs>
            <linearGradient id="${p}-o2-f-frost" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#38bdf8"/>
              <stop offset="100%" stop-color="#1e40af"/>
            </linearGradient>
            <linearGradient id="${p}-o2-f-icegem" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="45%" stop-color="#7dd3fc"/>
              <stop offset="100%" stop-color="#0284c7"/>
            </linearGradient>
          </defs>
          <!-- Regal Velkhana frosty sapphire & silver pointed collar -->
          <path d="M-36 -6 L-24 14 L-10 10 L0 22 L10 10 L24 14 L36 -6 Q0 4 -36 -6 Z"
            fill="url(#${p}-o2-f-frost)" stroke="#1e3a8a" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M-30 2 L-22 11 L-10 8 L0 18 L10 8 L22 11 L30 2" stroke="#e2e8f0" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <!-- Faceted ice-crystal shoulder pauldrons -->
          <path d="M-22 -6 L-44 -12 L-40 6 L-22 10 Z" fill="url(#${p}-o2-f-icegem)" stroke="#0c4a6e" stroke-width="2.6" stroke-linejoin="round"/>
          <line x1="-42" y1="-10" x2="-24" y2="6" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
          <path d="M22 -6 L44 -12 L40 6 L22 10 Z" fill="url(#${p}-o2-f-icegem)" stroke="#0c4a6e" stroke-width="2.6" stroke-linejoin="round"/>
          <line x1="42" y1="-10" x2="24" y2="6" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
          <!-- Radiant diamond-cut sky-crystal clasp right at center -->
          <polygon points="0,0 9,11 0,24 -9,11" fill="url(#${p}-o2-f-icegem)" stroke="#0c4a6e" stroke-width="2.2" stroke-linejoin="round"/>
          <polygon points="0,4 4,11 0,18 -4,11" fill="#ffffff" opacity="0.72"/>
          ${sparkle4(-16, 4, 3.5, '#ffffff')}
          ${sparkle4(16, 4, 3.5, '#ffffff')}
        </g>
      `;

    default:
      return '';
  }
}

// Hand-crafted cartoon hats Pack 2 (Monster Hunter–inspired & kawaii favorites)
// Self-contained SVG renderer (15 entries), centered at (0, 0) for crown placement.

export const HAT_ITEMS_PACK2 = [
  { id: 'frogHat', slot: 'hat', name: 'Froggy Hat', cost: 12, desc: 'Ribbit-ready smile!' },
  { id: 'palicoHelm', slot: 'hat', name: 'Palico Acorn Helm', cost: 22, desc: 'Meowster hunter!' },
  { id: 'corgiBeanie', slot: 'hat', name: 'Corgi Ears Beanie', cost: 38, desc: 'Fluffy pup ears!' },
  { id: 'wyvernHelm', slot: 'hat', name: 'Flame Wyvern Helm', cost: 52, desc: 'King of the Skies!' },
  { id: 'mushroomCap', slot: 'hat', name: 'Toadstool Cap', cost: 72, desc: 'Spotted woodland hat!' },
  { id: 'axolotlHood', slot: 'hat', name: 'Axolotl Plush Hood', cost: 92, desc: 'Super cute frills!' },
  { id: 'boneSkullHelm', slot: 'hat', name: 'Fossil Hunter Helm', cost: 118, desc: 'Mighty bone crest!' },
  { id: 'sushiHeadband', slot: 'hat', name: 'Sushi Chef Band', cost: 148, desc: 'Master roll maker!' },
  { id: 'thunderWolfHelm', slot: 'hat', name: 'Thunder Wolf Helm', cost: 178, desc: 'Charged with lightning!' },
  { id: 'cactusHat', slot: 'hat', name: 'Blooming Cactus Hat', cost: 218, desc: 'Desert flower buddy!' },
  { id: 'samuraiKabuto', slot: 'hat', name: 'Cyber Kabuto Helm', cost: 268, desc: 'Crescent moon warrior!' },
  { id: 'leviathanHelm', slot: 'hat', name: 'Sea Leviathan Helm', cost: 338, desc: 'Ocean dragon crest!' },
  { id: 'pharaohCrown', slot: 'hat', name: 'Golden Pharaoh Crown', cost: 418, desc: 'Ancient desert royalty!' },
  { id: 'mechaHelm', slot: 'hat', name: 'Mecha Kaiju Helm', cost: 520, desc: 'Heroic V-fin crest!' },
  { id: 'frostDragonHelm', slot: 'hat', name: 'Frost Elder Helm', cost: 620, desc: 'Crystalline ice dragon!' },
];

function goldGrad(uid, suffix = 'gold') {
  return `
    <linearGradient id="${uid}-h2-${suffix}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="50%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#d97706"/>
    </linearGradient>
  `;
}

export function renderHatPack2SVG(id, uid = 'h2') {
  const safeUid = uid || 'h2';
  if (!id) return '';

  switch (id) {
    // 1. Froggy Hat (cost 12)
    case 'frogHat':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-h2-frog" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#86efac"/>
              <stop offset="55%" stop-color="#4ade80"/>
              <stop offset="100%" stop-color="#16a34a"/>
            </linearGradient>
          </defs>
          <!-- Big frog eye bumps on top -->
          <circle cx="-15" cy="-22" r="11" fill="url(#${safeUid}-h2-frog)" stroke="#14532d" stroke-width="2.8"/>
          <circle cx="15" cy="-22" r="11" fill="url(#${safeUid}-h2-frog)" stroke="#14532d" stroke-width="2.8"/>
          <!-- Main plush frog beanie dome -->
          <path d="M-31,4 C-31,-18 -16,-24 0,-24 C16,-24 31,-18 31,4 Q0,9 -31,4 Z" fill="url(#${safeUid}-h2-frog)" stroke="#14532d" stroke-width="3" stroke-linejoin="round"/>
          <!-- Soft top sheen -->
          <path d="M-8,-19 Q0,-22 8,-19" stroke="#dcfce7" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0.75"/>
          <!-- Googly frog eyes -->
          <circle cx="-15" cy="-22" r="7.2" fill="#ffffff" stroke="#14532d" stroke-width="2"/>
          <circle cx="15" cy="-22" r="7.2" fill="#ffffff" stroke="#14532d" stroke-width="2"/>
          <circle cx="-13.6" cy="-21.5" r="3.6" fill="#0f172a"/>
          <circle cx="13.6" cy="-21.5" r="3.6" fill="#0f172a"/>
          <circle cx="-15.2" cy="-23.2" r="1.5" fill="#ffffff"/>
          <circle cx="12" cy="-23.2" r="1.5" fill="#ffffff"/>
          <circle cx="-12.2" cy="-20.2" r="0.9" fill="#ffffff" opacity="0.85"/>
          <circle cx="15" cy="-20.2" r="0.9" fill="#ffffff" opacity="0.85"/>
          <!-- Rosy plush cheeks & tiny ribbit smile -->
          <ellipse cx="-18" cy="-5" rx="5.2" ry="3.2" fill="#fb7185" opacity="0.72"/>
          <ellipse cx="18" cy="-5" rx="5.2" ry="3.2" fill="#fb7185" opacity="0.72"/>
          <circle cx="-3.5" cy="-9" r="1.1" fill="#14532d"/>
          <circle cx="3.5" cy="-9" r="1.1" fill="#14532d"/>
          <path d="M-10,-5 Q0,2 10,-5" fill="none" stroke="#14532d" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Snug folded plush cuff -->
          <rect x="-33" y="0" width="66" height="9" rx="4.5" fill="#22c55e" stroke="#14532d" stroke-width="2.6"/>
          <path d="M-21,1.5 L-21,7.5 M-10,1.5 L-10,7.5 M0,1.5 L0,7.5 M10,1.5 L10,7.5 M21,1.5 L21,7.5" stroke="#14532d" stroke-width="1.6" stroke-linecap="round" opacity="0.45"/>
        </g>
      `;

    // 2. Palico Acorn Helm (cost 22)
    case 'palicoHelm':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-h2-acorn" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#b45309"/>
              <stop offset="55%" stop-color="#92400e"/>
              <stop offset="100%" stop-color="#6b2f0b"/>
            </linearGradient>
            <linearGradient id="${safeUid}-h2-nutrim" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fde68a"/>
              <stop offset="100%" stop-color="#d97706"/>
            </linearGradient>
          </defs>
          <!-- Sturdy acorn stem & vibrant green woodland leaves -->
          <path d="M-2,-26 Q-1,-34 3,-35 Q6,-34 4,-26 Z" fill="#78350f" stroke="#451a03" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M-1,-31 Q-13,-37 -16,-28 Q-9,-24 -1,-29 Z" fill="#4ade80" stroke="#14532d" stroke-width="2" stroke-linejoin="round"/>
          <path d="M3,-31 Q15,-37 18,-28 Q11,-24 3,-29 Z" fill="#22c55e" stroke="#14532d" stroke-width="2" stroke-linejoin="round"/>
          <path d="M-12,-30 Q-7,-30 -3,-29.5 M14,-30 Q9,-30 5,-29.5" stroke="#bbf7d0" stroke-width="1.3" stroke-linecap="round" fill="none"/>
          <!-- Cute Palico cat-ear cutouts rising on each side -->
          <path d="M-27,-6 L-31,-26 L-13,-18 Z" fill="#d97706" stroke="#451a03" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M-25,-10 L-27,-21 L-17,-16 Z" fill="#fda4af" stroke="#9f1239" stroke-width="1.4" stroke-linejoin="round"/>
          <path d="M27,-6 L31,-26 L13,-18 Z" fill="#d97706" stroke="#451a03" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M25,-10 L27,-21 L17,-16 Z" fill="#fda4af" stroke="#9f1239" stroke-width="1.4" stroke-linejoin="round"/>
          <!-- Main textured acorn cap dome -->
          <path d="M-30,2 C-30,-20 -14,-27 0,-27 C14,-27 30,-20 30,2 Z" fill="url(#${safeUid}-h2-acorn)" stroke="#451a03" stroke-width="3" stroke-linejoin="round"/>
          <!-- Criss-cross acorn cap texture -->
          <path d="M-22,-7 L-10,-22 M-12,-2 L4,-24 M2,-2 L16,-21 M14,-4 L24,-14" stroke="#451a03" stroke-width="1.6" stroke-linecap="round" opacity="0.45"/>
          <path d="M22,-7 L10,-22 M12,-2 L-4,-24 M-2,-2 L-16,-21 M-14,-4 L-24,-14" stroke="#451a03" stroke-width="1.6" stroke-linecap="round" opacity="0.45"/>
          <!-- Specular sheen on acorn cap -->
          <path d="M-16,-16 Q-8,-23 1,-22" stroke="#fdba74" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.65"/>
          <!-- Warm golden-tan armored helmet rim -->
          <path d="M-33,-1 Q0,6 33,-1 L31,7 Q0,13 -31,7 Z" fill="url(#${safeUid}-h2-nutrim)" stroke="#451a03" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Cute crimson Guild paw-badge button on front -->
          <circle cx="0" cy="4" r="5.5" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.8"/>
          <circle cx="0" cy="5" r="2.1" fill="#fef3c7"/>
          <circle cx="-2.4" cy="2.6" r="1.1" fill="#fef3c7"/>
          <circle cx="0" cy="1.8" r="1.1" fill="#fef3c7"/>
          <circle cx="2.4" cy="2.6" r="1.1" fill="#fef3c7"/>
          <!-- Side brass rivets -->
          <circle cx="-22" cy="3.5" r="2" fill="#fef08a" stroke="#78350f" stroke-width="1.2"/>
          <circle cx="22" cy="3.5" r="2" fill="#fef08a" stroke="#78350f" stroke-width="1.2"/>
        </g>
      `;

    // 3. Corgi Ears Beanie (cost 38)
    case 'corgiBeanie':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-h2-corgi" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fbbf24"/>
              <stop offset="55%" stop-color="#f59e0b"/>
              <stop offset="100%" stop-color="#d97706"/>
            </linearGradient>
          </defs>
          <!-- Big perky fluffy corgi ears -->
          <path d="M-27,-4 C-34,-20 -31,-35 -21,-34 C-13,-33 -8,-21 -9,-10 Z" fill="url(#${safeUid}-h2-corgi)" stroke="#78350f" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M-24,-9 C-28,-20 -26,-29 -20,-28 C-15,-27 -13,-19 -14,-11 Z" fill="#fecdd3"/>
          <path d="M-21,-13 Q-17,-15 -14,-11" stroke="#fffbeb" stroke-width="2.6" stroke-linecap="round" fill="none"/>
          <path d="M27,-4 C34,-20 31,-35 21,-34 C13,-33 8,-21 9,-10 Z" fill="url(#${safeUid}-h2-corgi)" stroke="#78350f" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M24,-9 C28,-20 26,-29 20,-28 C15,-27 13,-19 14,-11 Z" fill="#fecdd3"/>
          <path d="M21,-13 Q17,-15 14,-11" stroke="#fffbeb" stroke-width="2.6" stroke-linecap="round" fill="none"/>
          <!-- Cozy warm tan knit dome -->
          <path d="M-30,2 C-30,-20 -14,-25 0,-25 C14,-25 30,-20 30,2 Z" fill="url(#${safeUid}-h2-corgi)" stroke="#78350f" stroke-width="3" stroke-linejoin="round"/>
          <!-- Classic creamy-white corgi forehead blaze -->
          <path d="M-8,2 C-8,-10 -5,-22 0,-24 C5,-22 8,-10 8,2 Z" fill="#fffbeb"/>
          <!-- Re-outline dome cleanly -->
          <path d="M-30,2 C-30,-20 -14,-25 0,-25 C14,-25 30,-20 30,2" fill="none" stroke="#78350f" stroke-width="3" stroke-linejoin="round"/>
          <!-- Soft knit highlight -->
          <path d="M-21,-10 Q-16,-19 -10,-20" stroke="#fef3c7" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.7"/>
          <!-- Chunky cream ribbed cuff -->
          <rect x="-33" y="-2" width="66" height="11" rx="5.5" fill="#fffbeb" stroke="#78350f" stroke-width="2.8"/>
          <path d="M-22,-0.5 L-22,7.5 M-11,-0.5 L-11,7.5 M0,-0.5 L0,7.5 M11,-0.5 L11,7.5 M22,-0.5 L22,7.5" stroke="#d97706" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
          <!-- Cute little woven heart tag on cuff -->
          <rect x="13" y="0" width="11" height="7" rx="2" fill="#f97316" stroke="#78350f" stroke-width="1.4"/>
          <circle cx="18.5" cy="3.5" r="1.6" fill="#fffbeb"/>
        </g>
      `;

    // 4. Flame Wyvern Helm (cost 52) — Rathalos-inspired
    case 'wyvernHelm':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-h2-wyvred" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#f87171"/>
              <stop offset="45%" stop-color="#dc2626"/>
              <stop offset="100%" stop-color="#7f1d1d"/>
            </linearGradient>
            <linearGradient id="${safeUid}-h2-wyvhorn" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#fef3c7"/>
              <stop offset="65%" stop-color="#fdba74"/>
              <stop offset="100%" stop-color="#ea580c"/>
            </linearGradient>
            ${goldGrad(safeUid, 'wyvgold')}
          </defs>
          <!-- Sweeping curved wyvern horns -->
          <path d="M-24,-10 Q-43,-16 -42,-34 Q-32,-24 -22,-20 Z" fill="url(#${safeUid}-h2-wyvhorn)" stroke="#450a0a" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M-33,-21 L-29,-15 M-37,-27 L-34,-22" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
          <path d="M24,-10 Q43,-16 42,-34 Q32,-24 22,-20 Z" fill="url(#${safeUid}-h2-wyvhorn)" stroke="#450a0a" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M33,-21 L29,-15 M37,-27 L34,-22" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
          <!-- Side cheek dragon wing-flares -->
          <polygon points="-28,2 -41,-6 -31,-13" fill="#1e293b" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
          <polygon points="28,2 41,-6 31,-13" fill="#1e293b" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Crimson armored dragon dome -->
          <path d="M-30,4 C-31,-19 -15,-26 0,-26 C15,-26 31,-19 30,4 Z" fill="url(#${safeUid}-h2-wyvred)" stroke="#450a0a" stroke-width="3" stroke-linejoin="round"/>
          <!-- Obsidian scale ridges -->
          <path d="M-26,-5 L-13,-14 L-17,-2 Z M26,-5 L13,-14 L17,-2 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Epic central obsidian & gold dorsal crest -->
          <path d="M-7,-20 L0,-36 L7,-20 L4,-6 L-4,-6 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M0,-33 L3,-20 L0,-16 L-3,-20 Z" fill="url(#${safeUid}-h2-wyvgold)"/>
          <!-- Fierce V-shaped wyvern brow guard -->
          <path d="M-32,1 L-12,4 L0,9 L12,4 L32,1 L30,7 L0,13 L-30,7 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M-27,3 L0,10 L27,3" fill="none" stroke="#fbbf24" stroke-width="2" stroke-linecap="round"/>
          <!-- Fiery gold center gem -->
          <polygon points="0,-16 6,-8 0,0 -6,-8" fill="url(#${safeUid}-h2-wyvgold)" stroke="#7c2d12" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="-1.4,-12.5 1.8,-8.5 -0.8,-5 -2.8,-8.5" fill="#fffbeb" opacity="0.9"/>
          <!-- Glossy helm highlight -->
          <path d="M-19,-15 Q-14,-21 -9,-21" stroke="#fecaca" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.72"/>
        </g>
      `;

    // 5. Toadstool Cap (cost 72)
    case 'mushroomCap':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-h2-shroom" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fb7185"/>
              <stop offset="45%" stop-color="#ef4444"/>
              <stop offset="100%" stop-color="#b91c1c"/>
            </linearGradient>
          </defs>
          <!-- Cute woodland sprout leaf peeking from side -->
          <path d="M29,-18 Q42,-28 38,-14 Q32,-10 27,-14 Z" fill="#4ade80" stroke="#14532d" stroke-width="2" stroke-linejoin="round"/>
          <!-- Ruffled cream underside gills -->
          <ellipse cx="0" cy="4" rx="35" ry="9" fill="#fef3c7" stroke="#92400e" stroke-width="2.6"/>
          <path d="M-26,4 L-18,10 M-14,5 L-9,12 M0,6 L0,13 M14,5 L9,12 M26,4 L18,10" stroke="#d97706" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/>
          <!-- Big plump storybook crimson cap -->
          <path d="M-40,2 C-42,-23 -20,-33 0,-33 C20,-33 42,-23 40,2 Q0,10 -40,2 Z" fill="url(#${safeUid}-h2-shroom)" stroke="#7f1d1d" stroke-width="3" stroke-linejoin="round"/>
          <!-- Iconic cream polka spots -->
          <ellipse cx="0" cy="-21" rx="7.5" ry="5.5" fill="#fffbeb" stroke="#fde68a" stroke-width="1.2"/>
          <ellipse cx="-22" cy="-11" rx="6.5" ry="5.2" fill="#fffbeb" stroke="#fde68a" stroke-width="1.2" transform="rotate(-18 -22 -11)"/>
          <ellipse cx="22" cy="-12" rx="6.8" ry="5.2" fill="#fffbeb" stroke="#fde68a" stroke-width="1.2" transform="rotate(16 22 -12)"/>
          <circle cx="-10" cy="-3" r="4.6" fill="#fffbeb" stroke="#fde68a" stroke-width="1.1"/>
          <circle cx="13" cy="-2" r="4.2" fill="#fffbeb" stroke="#fde68a" stroke-width="1.1"/>
          <circle cx="-32" cy="-2" r="3.4" fill="#fffbeb"/>
          <circle cx="32" cy="-2" r="3.4" fill="#fffbeb"/>
          <!-- Glossy curved highlight -->
          <path d="M-26,-21 Q-16,-29 -6,-29" stroke="#ffe4e6" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.72"/>
          <!-- Re-stroke cap outline cleanly -->
          <path d="M-40,2 C-42,-23 -20,-33 0,-33 C20,-33 42,-23 40,2 Q0,10 -40,2 Z" fill="none" stroke="#7f1d1d" stroke-width="3" stroke-linejoin="round"/>
        </g>
      `;

    // 6. Axolotl Plush Hood (cost 92)
    case 'axolotlHood':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-h2-axo" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fce7f3"/>
              <stop offset="55%" stop-color="#fbcfe8"/>
              <stop offset="100%" stop-color="#f9a8d4"/>
            </linearGradient>
          </defs>
          <!-- 3 cute coral feathery frills on LEFT -->
          <path d="M-25,-15 Q-40,-28 -44,-20 Q-43,-12 -27,-10 Z" fill="#fb7185" stroke="#9f1239" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M-27,-8 Q-45,-14 -46,-5 Q-44,2 -28,-2 Z" fill="#f43f5e" stroke="#9f1239" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M-26,-1 Q-42,1 -41,9 Q-36,13 -25,4 Z" fill="#fb7185" stroke="#9f1239" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Feathery frill highlight lines LEFT -->
          <path d="M-39,-19 L-31,-14 M-41,-6 L-31,-5 M-37,6 L-29,2" stroke="#fecdd3" stroke-width="1.6" stroke-linecap="round"/>
          <!-- 3 cute coral feathery frills on RIGHT -->
          <path d="M25,-15 Q40,-28 44,-20 Q43,-12 27,-10 Z" fill="#fb7185" stroke="#9f1239" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M27,-8 Q45,-14 46,-5 Q44,2 28,-2 Z" fill="#f43f5e" stroke="#9f1239" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M26,-1 Q42,1 41,9 Q36,13 25,4 Z" fill="#fb7185" stroke="#9f1239" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Feathery frill highlight lines RIGHT -->
          <path d="M39,-19 L31,-14 M41,-6 L31,-5 M37,6 L29,2" stroke="#fecdd3" stroke-width="1.6" stroke-linecap="round"/>
          <!-- Soft pastel pink axolotl plush dome -->
          <path d="M-30,4 C-31,-20 -15,-27 0,-27 C15,-27 31,-20 30,4 Q0,10 -30,4 Z" fill="url(#${safeUid}-h2-axo)" stroke="#9d174d" stroke-width="3" stroke-linejoin="round"/>
          <!-- Velvety specular highlight -->
          <path d="M-16,-19 Q-6,-24 5,-22" stroke="#ffffff" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.82"/>
          <!-- Tiny kawaii axolotl face -->
          <circle cx="-11" cy="-9" r="3.4" fill="#1e293b"/>
          <circle cx="11" cy="-9" r="3.4" fill="#1e293b"/>
          <circle cx="-12.2" cy="-10.2" r="1.3" fill="#ffffff"/>
          <circle cx="9.8" cy="-10.2" r="1.3" fill="#ffffff"/>
          <ellipse cx="-17.5" cy="-4" rx="4.2" ry="2.4" fill="#f472b6" opacity="0.7"/>
          <ellipse cx="17.5" cy="-4" rx="4.2" ry="2.4" fill="#f472b6" opacity="0.7"/>
          <path d="M-5.5,-5.5 Q0,-0.5 5.5,-5.5" fill="none" stroke="#9d174d" stroke-width="2.2" stroke-linecap="round"/>
          <!-- Stitched plush trim along bottom -->
          <path d="M-27,4 Q0,9 27,4" fill="none" stroke="#f472b6" stroke-width="2.6" stroke-dasharray="5 4" stroke-linecap="round"/>
        </g>
      `;

    // 7. Fossil Hunter Helm (cost 118)
    case 'boneSkullHelm':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-h2-bone" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fffbeb"/>
              <stop offset="60%" stop-color="#f3e8d2"/>
              <stop offset="100%" stop-color="#d6c29f"/>
            </linearGradient>
          </defs>
          <!-- Vibrant crimson hunter feather tuft arching from crown -->
          <path d="M-3,-22 Q-8,-36 12,-35 Q24,-33 27,-21 Q15,-25 6,-18 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M2,-28 Q13,-31 21,-24" stroke="#fde047" stroke-width="2.4" stroke-linecap="round" fill="none"/>
          <path d="M-1,-24 Q-15,-33 -17,-22 Q-10,-21 -3,-19 Z" fill="#f97316" stroke="#7c2d12" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Mighty curved ivory hunter tusks -->
          <path d="M-25,0 Q-43,-2 -42,-20 Q-34,-12 -26,-9 Z" fill="#fffbeb" stroke="#57534e" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M25,0 Q43,-2 42,-20 Q34,-12 26,-9 Z" fill="#fffbeb" stroke="#57534e" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Chunky sculpted dino-bone helmet dome -->
          <path d="M-30,3 C-31,-20 -15,-26 0,-26 C15,-26 31,-20 30,3 Z" fill="url(#${safeUid}-h2-bone)" stroke="#44403c" stroke-width="3" stroke-linejoin="round"/>
          <!-- Prehistoric bone ridge & playful suture cracks -->
          <path d="M-14,-24 L-11,-17 L-15,-13 M15,-23 L12,-16" stroke="#78716c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <path d="M-18,-15 Q-12,-21 -5,-21" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" fill="none" opacity="0.8"/>
          <!-- Cute cartoon dino-skull brow markings -->
          <path d="M-16,-7 Q-11,-12 -6,-7 Q-11,-4 -16,-7 Z" fill="#44403c"/>
          <path d="M6,-7 Q11,-12 16,-7 Q11,-4 6,-7 Z" fill="#44403c"/>
          <!-- Center bone nose-plate crest -->
          <path d="M-4,-23 L4,-23 L6,-3 L0,2 L-6,-3 Z" fill="#fef3c7" stroke="#57534e" stroke-width="2" stroke-linejoin="round"/>
          <!-- Leather hunter brow band & brass tusk-straps -->
          <path d="M-32,1 Q0,7 32,1 L30,7 Q0,13 -30,7 Z" fill="#92400e" stroke="#451a03" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M-18,3 L-14,7 M-14,3 L-18,7 M14,3 L18,7 M18,3 L14,7" stroke="#fde68a" stroke-width="1.8" stroke-linecap="round"/>
          <rect x="-29" y="-9" width="5" height="9" rx="1.8" fill="#b45309" stroke="#451a03" stroke-width="1.6"/>
          <rect x="24" y="-9" width="5" height="9" rx="1.8" fill="#b45309" stroke="#451a03" stroke-width="1.6"/>
        </g>
      `;

    // 8. Sushi Chef Band (cost 148)
    case 'sushiHeadband':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-h2-salmon" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fdba74"/>
              <stop offset="45%" stop-color="#fb923c"/>
              <stop offset="100%" stop-color="#ea580c"/>
            </linearGradient>
          </defs>
          <!-- Jaunty tied hachimaki cloth tails on the right -->
          <path d="M27,-1 Q44,-13 48,-4 Q39,-1 30,2 Z" fill="#f8fafc" stroke="#334155" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M27,2 Q45,3 47,14 Q36,10 27,6 Z" fill="#e2e8f0" stroke="#334155" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Crisp white twisted hachimaki headband -->
          <path d="M-34,1 Q0,-7 34,1 L33,10 Q0,3 -33,10 Z" fill="#ffffff" stroke="#334155" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Bold vermilion inner stripe & diagonal twist folds -->
          <path d="M-32,5 Q0,-1 32,5" fill="none" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M-24,0 L-19,8 M-11,-2 L-6,6 M11,-2 L16,6 M22,0 L27,8" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round"/>
          <!-- Adorable mini salmon nigiri perched on front -->
          <g transform="translate(0, -10)">
            <!-- Fluffy white sushi rice bed -->
            <rect x="-15" y="-4" width="30" height="12" rx="6" fill="#ffffff" stroke="#475569" stroke-width="2.4"/>
            <circle cx="-9" cy="2" r="1.4" fill="#e2e8f0"/>
            <circle cx="9" cy="2" r="1.4" fill="#e2e8f0"/>
            <!-- Glossy coral-orange salmon fillet draped over rice -->
            <path d="M-19,-3 C-19,-18 19,-18 19,-3 Q16,2 10,0 Q0,-2 -10,0 Q-16,2 -19,-3 Z" fill="url(#${safeUid}-h2-salmon)" stroke="#9a3412" stroke-width="2.4" stroke-linejoin="round"/>
            <!-- Crisp salmon marbling stripes -->
            <path d="M-13,-12 Q-8,-7 -11,-2 M-5,-14 Q0,-8 -3,-2 M7,-14 Q12,-8 9,-2 M14,-10 Q17,-6 15,-2" stroke="#ffedd5" stroke-width="2.1" stroke-linecap="round" fill="none" opacity="0.9"/>
            <!-- Glossy salmon sheen -->
            <path d="M-11,-13 Q0,-16 11,-13" stroke="#ffffff" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.65"/>
            <!-- Neat dark green nori seaweed belt -->
            <rect x="-5" y="-15.5" width="10" height="24" rx="2.2" fill="#14532d" stroke="#052e16" stroke-width="2"/>
            <path d="M-2,-12 L-2,5" stroke="#22c55e" stroke-width="1.4" stroke-linecap="round" opacity="0.4"/>
          </g>
          <!-- Cheerful sparkle star -->
          <path d="M-24,-19 L-22.8,-16 L-20,-15 L-22.8,-14 L-24,-11 L-25.2,-14 L-28,-15 L-25.2,-16 Z" fill="#fde047"/>
        </g>
      `;

    // 9. Thunder Wolf Helm (cost 178) — Zinogre-inspired
    case 'thunderWolfHelm':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-h2-zino" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#2dd4bf"/>
              <stop offset="55%" stop-color="#0d9488"/>
              <stop offset="100%" stop-color="#115e59"/>
            </linearGradient>
            <linearGradient id="${safeUid}-h2-zhorn" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stop-color="#fbbf24"/>
              <stop offset="55%" stop-color="#fde047"/>
              <stop offset="100%" stop-color="#22d3ee"/>
            </linearGradient>
            ${goldGrad(safeUid, 'zgold')}
          </defs>
          <!-- Spiky golden Zinogre mane side-fins -->
          <polygon points="-25,1 -43,-8 -33,-16 -41,-24 -22,-18" fill="url(#${safeUid}-h2-zgold)" stroke="#134e4a" stroke-width="2.4" stroke-linejoin="round"/>
          <polygon points="25,1 43,-8 33,-16 41,-24 22,-18" fill="url(#${safeUid}-h2-zgold)" stroke="#134e4a" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Teal armored wolf dome -->
          <path d="M-29,4 C-30,-19 -14,-26 0,-26 C14,-26 30,-19 29,4 Z" fill="url(#${safeUid}-h2-zino)" stroke="#134e4a" stroke-width="3" stroke-linejoin="round"/>
          <!-- Electric swept-up wolf horns with cyan tips -->
          <path d="M-19,-14 Q-28,-25 -22,-35 Q-13,-27 -10,-18 Z" fill="url(#${safeUid}-h2-zhorn)" stroke="#134e4a" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M19,-14 Q28,-25 22,-35 Q13,-27 10,-18 Z" fill="url(#${safeUid}-h2-zhorn)" stroke="#134e4a" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Golden wolf-fang armor brow plates -->
          <path d="M-31,1 L-18,6 L-12,-2 L0,8 L12,-2 L18,6 L31,1 L29,8 L17,11 L0,12 L-17,11 L-29,8 Z" fill="url(#${safeUid}-h2-zgold)" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Sharp ivory wolf fangs on brow -->
          <polygon points="-21,6 -17,13 -13,6" fill="#fffbeb" stroke="#78350f" stroke-width="1.6" stroke-linejoin="round"/>
          <polygon points="21,6 17,13 13,6" fill="#fffbeb" stroke="#78350f" stroke-width="1.6" stroke-linejoin="round"/>
          <!-- Glowing thunder crystal diamond in center -->
          <polygon points="0,-21 6,-12 0,-3 -6,-12" fill="#22d3ee" stroke="#0e7490" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="-1.2,-17 1.6,-12 -0.8,-8 -2.6,-12" fill="#ecfeff"/>
          <!-- Crackling electric cyan lightning bolts -->
          <path d="M-31,-32 L-25,-28 L-28,-24 L-23,-21" fill="none" stroke="#67e8f9" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M31,-32 L25,-28 L28,-24 L23,-21" fill="none" stroke="#67e8f9" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M-4,-34 L1,-30 L-2,-27 L3,-24" fill="none" stroke="#a5f3fc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      `;

    // 10. Blooming Cactus Hat (cost 218)
    case 'cactusHat':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-h2-cact" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#16a34a"/>
              <stop offset="35%" stop-color="#4ade80"/>
              <stop offset="70%" stop-color="#22c55e"/>
              <stop offset="100%" stop-color="#15803d"/>
            </linearGradient>
          </defs>
          <!-- Cute mini stubby cactus arms -->
          <path d="M-23,-4 L-31,-4 Q-36,-4 -36,-10 L-36,-16 C-36,-20 -29,-20 -29,-16 L-29,-11 L-23,-11 Z" fill="#22c55e" stroke="#14532d" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M23,-6 L31,-6 Q36,-6 36,-12 L36,-18 C36,-22 29,-22 29,-18 L29,-13 L23,-13 Z" fill="#22c55e" stroke="#14532d" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Main plump ribbed cactus dome -->
          <path d="M-25,3 C-26,-19 -14,-25 0,-25 C14,-25 26,-19 25,3 Z" fill="url(#${safeUid}-h2-cact)" stroke="#14532d" stroke-width="3" stroke-linejoin="round"/>
          <!-- Vertical cactus ribs -->
          <path d="M-13,-21 Q-16,-10 -14,2 M0,-24 L0,3 M13,-21 Q16,-10 14,2" fill="none" stroke="#14532d" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
          <!-- Cute soft yellow needle tufts -->
          <path d="M-16,-14 L-19,-16 M-16,-14 L-13,-16 M-15,-5 L-18,-7 M-15,-5 L-12,-7 M0,-14 L-3,-16 M0,-14 L3,-16 M15,-12 L12,-14 M15,-12 L18,-14 M15,-4 L12,-6 M15,-4 L18,-6" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round"/>
          <!-- Specular sheen -->
          <path d="M-7,-20 Q-6,-10 -7,-3" stroke="#bbf7d0" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.6"/>
          <!-- Woven terracotta desert pot-band cuff -->
          <path d="M-31,0 Q0,6 31,0 L29,8 Q0,13 -29,8 Z" fill="#ea580c" stroke="#7c2d12" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M-22,4 L-17,7 L-12,4 L-7,7 L-2,4 L3,7 L8,4 L13,7 L18,4 L23,7" fill="none" stroke="#fde047" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Bright pink desert blossom on top -->
          <g transform="translate(0, -27)">
            <ellipse cx="-9" cy="1" rx="5.5" ry="4" fill="#ec4899" stroke="#831843" stroke-width="1.8" transform="rotate(-20 -9 1)"/>
            <ellipse cx="9" cy="1" rx="5.5" ry="4" fill="#ec4899" stroke="#831843" stroke-width="1.8" transform="rotate(20 9 1)"/>
            <ellipse cx="-5" cy="-4.5" rx="5.2" ry="4.2" fill="#f472b6" stroke="#831843" stroke-width="1.8" transform="rotate(-35 -5 -4.5)"/>
            <ellipse cx="5" cy="-4.5" rx="5.2" ry="4.2" fill="#f472b6" stroke="#831843" stroke-width="1.8" transform="rotate(35 5 -4.5)"/>
            <ellipse cx="0" cy="-6" rx="4.4" ry="4.8" fill="#f9a8d4" stroke="#831843" stroke-width="1.8"/>
            <circle cx="0" cy="0" r="4.2" fill="#fde047" stroke="#b45309" stroke-width="1.6"/>
            <circle cx="-1.2" cy="-1.2" r="1.2" fill="#fffbeb"/>
          </g>
        </g>
      `;

    // 11. Cyber Kabuto Helm (cost 268)
    case 'samuraiKabuto':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-h2-slate" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#475569"/>
              <stop offset="55%" stop-color="#1e293b"/>
              <stop offset="100%" stop-color="#0f172a"/>
            </linearGradient>
            ${goldGrad(safeUid, 'kbgold')}
          </defs>
          <!-- Layered samurai shikoro side armor flaps -->
          <path d="M-26,-3 L-39,0 L-42,10 L-26,8 Z" fill="#1e293b" stroke="#020617" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M-38,4 L-27,3 M-40,7.5 L-27,6.5" stroke="#ef4444" stroke-width="2" stroke-linecap="round"/>
          <path d="M26,-3 L39,0 L42,10 L26,8 Z" fill="#1e293b" stroke="#020617" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M38,4 L27,3 M40,7.5 L27,6.5" stroke="#ef4444" stroke-width="2" stroke-linecap="round"/>
          <!-- Segmented dark slate & crimson kabuto dome -->
          <path d="M-28,2 C-28,-20 -14,-26 0,-26 C14,-26 28,-20 28,2 Z" fill="url(#${safeUid}-h2-slate)" stroke="#020617" stroke-width="3" stroke-linejoin="round"/>
          <!-- Crimson samurai armor ribs & cyber cyan circuit accents -->
          <path d="M-14,-22 Q-17,-10 -16,2 M14,-22 Q17,-10 16,2" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <path d="M-21,-10 L-12,-10 M12,-10 L21,-10" stroke="#22d3ee" stroke-width="1.8" stroke-linecap="round"/>
          <!-- Glossy steel sheen -->
          <path d="M-20,-16 Q-13,-22 -6,-22" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.65"/>
          <!-- Crimson visor brow guard -->
          <path d="M-31,0 Q0,7 31,0 L29,7 Q0,13 -29,7 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.4" stroke-linejoin="round"/>
          <circle cx="-18" cy="4.5" r="1.8" fill="#fbbf24"/>
          <circle cx="18" cy="4.5" r="1.8" fill="#fbbf24"/>
          <!-- Gleaming golden crescent moon maedate crest -->
          <path d="M-30,-32 C-21,-10 21,-10 30,-32 C24,-3 0,0 0,0 C0,0 -24,-3 -30,-32 Z" fill="url(#${safeUid}-h2-kbgold)" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Crescent specular shine -->
          <path d="M-24,-24 Q-12,-11 0,-11 Q12,-11 24,-24" fill="none" stroke="#fef9c3" stroke-width="1.8" stroke-linecap="round" opacity="0.8"/>
          <!-- Glowing cyber-cyan forehead core -->
          <circle cx="0" cy="-10" r="5" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
          <circle cx="0" cy="-10" r="2.6" fill="#22d3ee"/>
          <circle cx="-0.9" cy="-10.9" r="0.9" fill="#ecfeff"/>
        </g>
      `;

    // 12. Sea Leviathan Helm (cost 338) — Lagiacrus-inspired
    case 'leviathanHelm':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-h2-sapph" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#38bdf8"/>
              <stop offset="48%" stop-color="#2563eb"/>
              <stop offset="100%" stop-color="#1e3a8a"/>
            </linearGradient>
            <radialGradient id="${safeUid}-h2-pearl" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#ecfeff"/>
              <stop offset="45%" stop-color="#67e8f9"/>
              <stop offset="100%" stop-color="#0891b2"/>
            </radialGradient>
            <radialGradient id="${safeUid}-h2-pearlaura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#67e8f9" stop-opacity="0.75"/>
              <stop offset="100%" stop-color="#06b6d4" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <!-- Sweeping coral sea-serpent ear fins -->
          <path d="M-25,-4 Q-45,-10 -44,-25 Q-35,-19 -29,-23 Q-31,-14 -24,-12 Z" fill="#fb7185" stroke="#881337" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M-27,-8 L-39,-19 M-28,-5 L-37,-11" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M25,-4 Q45,-10 44,-25 Q35,-19 29,-23 Q31,-14 24,-12 Z" fill="#fb7185" stroke="#881337" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M27,-8 L39,-19 M28,-5 L37,-11" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>
          <!-- Center coral-tipped dorsal sea-dragon fin -->
          <path d="M-7,-22 L0,-36 L7,-22 Z" fill="#f43f5e" stroke="#881337" stroke-width="2.2" stroke-linejoin="round"/>
          <line x1="0" y1="-33" x2="0" y2="-22" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>
          <!-- Sapphire sea-leviathan armored dome -->
          <path d="M-29,4 C-30,-19 -14,-26 0,-26 C14,-26 30,-19 29,4 Z" fill="url(#${safeUid}-h2-sapph)" stroke="#172554" stroke-width="3" stroke-linejoin="round"/>
          <!-- Lagiacrus ivory-gold shell horn ridges -->
          <path d="M-20,-18 Q-12,-28 -5,-22 L-9,-12 Z" fill="#fef3c7" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/>
          <path d="M20,-18 Q12,-28 5,-22 L9,-12 Z" fill="#fef3c7" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/>
          <!-- Wave-crest sapphire & coral brow guard -->
          <path d="M-32,1 Q-16,7 0,3 Q16,7 32,1 L30,7 Q16,12 0,8 Q-16,12 -30,7 Z" fill="#0ea5e9" stroke="#172554" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M-26,4 Q-14,8 0,5 Q14,8 26,4" fill="none" stroke="#fda4af" stroke-width="2" stroke-linecap="round"/>
          <!-- Glowing aqua sea-pearl in golden shell bezel -->
          <circle cx="0" cy="-9" r="11" fill="url(#${safeUid}-h2-pearlaura)"/>
          <circle cx="0" cy="-9" r="7.2" fill="#fbbf24" stroke="#78350f" stroke-width="2"/>
          <circle cx="0" cy="-9" r="5.2" fill="url(#${safeUid}-h2-pearl)" stroke="#0e7490" stroke-width="1.4"/>
          <circle cx="-1.8" cy="-10.8" r="1.7" fill="#ffffff" opacity="0.95"/>
        </g>
      `;

    // 13. Golden Pharaoh Crown (cost 418)
    case 'pharaohCrown':
      return `
        <g>
          <defs>
            ${goldGrad(safeUid, 'phgold')}
            <linearGradient id="${safeUid}-h2-lapis" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#2563eb"/>
              <stop offset="100%" stop-color="#1e3a8a"/>
            </linearGradient>
          </defs>
          <!-- Iconic flaring gold & lapis-blue nemes headdress -->
          <path d="M-43,10 L-35,-16 Q0,-29 35,-16 L43,10 L26,10 L25,-1 Q0,-7 -25,-1 L-26,10 Z" fill="url(#${safeUid}-h2-phgold)" stroke="#78350f" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Lapis-blue royal nemes stripes -->
          <path d="M-32,-12 Q0,-23 32,-12" fill="none" stroke="url(#${safeUid}-h2-lapis)" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M-35,-4 Q0,-14 35,-4" fill="none" stroke="url(#${safeUid}-h2-lapis)" stroke-width="4" stroke-linecap="round"/>
          <path d="M-39,3 L-27,3 M27,3 L39,3 M-41,7.5 L-27,7.5 M27,7.5 L41,7.5" stroke="#1d4ed8" stroke-width="2.8" stroke-linecap="round"/>
          <!-- Re-outline nemes cleanly over stripes -->
          <path d="M-43,10 L-35,-16 Q0,-29 35,-16 L43,10 L26,10 L25,-1 Q0,-7 -25,-1 L-26,10 Z" fill="none" stroke="#78350f" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Ornate jeweled golden forehead band -->
          <path d="M-29,-2 Q0,4 29,-2 L28,5 Q0,10 -28,5 Z" fill="url(#${safeUid}-h2-phgold)" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/>
          <rect x="-21" y="0.5" width="6" height="3.5" rx="1" fill="#06b6d4"/>
          <rect x="-11" y="2" width="6" height="3.5" rx="1" fill="#ef4444"/>
          <rect x="5" y="2" width="6" height="3.5" rx="1" fill="#ef4444"/>
          <rect x="15" y="0.5" width="6" height="3.5" rx="1" fill="#06b6d4"/>
          <!-- Cute golden royal cobra (Uraeus) emblem on front -->
          <path d="M0,-3 Q-8,-10 -7,-20 C-7,-26 7,-26 7,-20 C8,-10 0,-3 0,-3 Z" fill="url(#${safeUid}-h2-phgold)" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M-4,-17 Q0,-15 4,-17 M-3.5,-13 Q0,-11 3.5,-13" stroke="#0284c7" stroke-width="1.6" stroke-linecap="round" fill="none"/>
          <circle cx="0" cy="-23" r="4.5" fill="#fbbf24" stroke="#78350f" stroke-width="2"/>
          <circle cx="-1.6" cy="-23.5" r="1.1" fill="#0f172a"/>
          <circle cx="1.6" cy="-23.5" r="1.1" fill="#0f172a"/>
          <!-- Mini ruby sun-disc above cobra -->
          <circle cx="0" cy="-31" r="3.4" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.6"/>
          <circle cx="-1" cy="-32" r="1" fill="#fecaca"/>
        </g>
      `;

    // 14. Mecha Kaiju Helm (cost 520)
    case 'mechaHelm':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-h2-mechw" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="60%" stop-color="#e2e8f0"/>
              <stop offset="100%" stop-color="#94a3b8"/>
            </linearGradient>
            ${goldGrad(safeUid, 'vfin')}
          </defs>
          <!-- Cobalt-blue mecha ear-comm pods -->
          <rect x="-36" y="-11" width="9" height="17" rx="3" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.4"/>
          <rect x="27" y="-11" width="9" height="17" rx="3" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.4"/>
          <line x1="-33" y1="-6" x2="-30" y2="-6" stroke="#67e8f9" stroke-width="2" stroke-linecap="round"/>
          <line x1="30" y1="-6" x2="33" y2="-6" stroke="#67e8f9" stroke-width="2" stroke-linecap="round"/>
          <!-- Sleek angular white heroic mecha armor shell -->
          <path d="M-29,4 L-31,-10 L-21,-24 L0,-27 L21,-24 L31,-10 L29,4 Z" fill="url(#${safeUid}-h2-mechw)" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
          <!-- Crisp mechanical panel lines & forehead vents -->
          <path d="M-20,-22 L-16,-4 M20,-22 L16,-4" stroke="#64748b" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M-25,-12 L-19,-12 M19,-12 L25,-12" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
          <!-- Cobalt-blue armored brow visor -->
          <path d="M-30,1 L-14,5 L0,1 L14,5 L30,1 L28,7 L14,10 L0,6 L-14,10 L-28,7 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Bold crimson central crest block with glowing emerald sensor -->
          <path d="M-6,-28 L6,-28 L5,-10 L-5,-10 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.2" stroke-linejoin="round"/>
          <rect x="-3.4" y="-24.5" width="6.8" height="4.8" rx="1.2" fill="#22d3ee" stroke="#0e7490" stroke-width="1.2"/>
          <line x1="-1.8" y1="-22.8" x2="1.8" y2="-22.8" stroke="#ecfeff" stroke-width="1.2" stroke-linecap="round"/>
          <!-- Iconic sweeping golden heroic V-fin antenna -->
          <polygon points="0,-12 -39,-34 -33,-21 -5,-6 0,-8 5,-6 33,-21 39,-34" fill="url(#${safeUid}-h2-vfin)" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- V-fin bevel specular shine -->
          <path d="M-32,-28 L-4,-11 M32,-28 L4,-11" stroke="#fef9c3" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
          <!-- Center crimson diamond gem on V-fin joint -->
          <polygon points="0,-14 4.8,-9 0,-4 -4.8,-9" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.8" stroke-linejoin="round"/>
        </g>
      `;

    // 15. Frost Elder Helm (cost 620) — Velkhana-inspired
    case 'frostDragonHelm':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-h2-icecrown" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stop-color="#0284c7"/>
              <stop offset="50%" stop-color="#7dd3fc"/>
              <stop offset="100%" stop-color="#f0f9ff"/>
            </linearGradient>
            <linearGradient id="${safeUid}-h2-icedome" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#bae6fd"/>
              <stop offset="50%" stop-color="#38bdf8"/>
              <stop offset="100%" stop-color="#1d4ed8"/>
            </linearGradient>
            <radialGradient id="${safeUid}-h2-iceaura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.8"/>
              <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <!-- Magical icy frost aura behind crown -->
          <ellipse cx="0" cy="-16" rx="42" ry="20" fill="url(#${safeUid}-h2-iceaura)"/>
          <!-- Translucent glacier wing cheek-crests -->
          <polygon points="-27,2 -43,-8 -33,-16 -24,-10" fill="#bae6fd" stroke="#0369a1" stroke-width="2.2" stroke-linejoin="round"/>
          <polygon points="27,2 43,-8 33,-16 24,-10" fill="#bae6fd" stroke="#0369a1" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Majestic crystalline elder-dragon ice spikes -->
          <polygon points="-30,-4 -38,-24 -20,-14 -22,-32 -9,-18 0,-36 9,-18 22,-32 20,-14 38,-24 30,-4" fill="url(#${safeUid}-h2-icecrown)" stroke="#075985" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Faceted crystal highlight lines on spikes -->
          <path d="M0,-34 L0,-18 M-20,-29 L-16,-16 M20,-29 L16,-16" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
          <!-- Regal icy-sapphire dragon-scale dome -->
          <path d="M-29,4 C-30,-17 -14,-23 0,-23 C14,-23 30,-17 29,4 Z" fill="url(#${safeUid}-h2-icedome)" stroke="#1e3a8a" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Frosted silver filigree curves -->
          <path d="M-26,0 Q-14,-14 0,-12 Q14,-14 26,0" fill="none" stroke="#f0f9ff" stroke-width="2.6" stroke-linecap="round" opacity="0.9"/>
          <!-- Crystalline pointed brow band -->
          <path d="M-31,1 L-12,5 L0,10 L12,5 L31,1 L29,7 L0,14 L-29,7 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Faceted frost-heart diamond center crystal -->
          <polygon points="0,-18 7,-8 0,2 -7,-8" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="0,-15 4,-8 0,-1 -4,-8" fill="#e0f2fe"/>
          <polygon points="-1.5,-12 1.5,-8 -1,-5 -2.8,-8" fill="#ffffff"/>
          <!-- Twinkling frost-star sparkles -->
          <path d="M-31,-30 L-30,-27.5 L-27.5,-26.5 L-30,-25.5 L-31,-23 L-32,-25.5 L-34.5,-26.5 L-32,-27.5 Z" fill="#ffffff"/>
          <path d="M31,-30 L32,-27.5 L34.5,-26.5 L32,-25.5 L31,-23 L30,-25.5 L27.5,-26.5 L30,-27.5 Z" fill="#ffffff"/>
          <circle cx="-12" cy="-32" r="1.6" fill="#e0f2fe"/>
          <circle cx="12" cy="-32" r="1.6" fill="#e0f2fe"/>
        </g>
      `;

    default:
      return '';
  }
}

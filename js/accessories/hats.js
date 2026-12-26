// Hand-crafted cartoon hats catalog & self-contained SVG renderer (29 entries)

export const HAT_ITEMS = [
  { id: 'none', slot: 'hat', name: 'No Hat', cost: 0, desc: 'Natural look!' },
  { id: 'baseballCap', slot: 'hat', name: 'Sporty Cap', cost: 5, desc: 'Play ball, champ!' },
  { id: 'party', slot: 'hat', name: 'Party Hat', cost: 15, desc: 'Time to celebrate!' },
  { id: 'propeller', slot: 'hat', name: 'Propeller Cap', cost: 25, desc: 'Spinning fun!' },
  { id: 'crown', slot: 'hat', name: 'Royal Crown', cost: 45, desc: 'King of Snake Sounds!' },
  { id: 'pirate', slot: 'hat', name: 'Pirate Hat', cost: 60, desc: 'Ahoy, treasure!' },
  { id: 'beanie', slot: 'hat', name: 'Cozy Pom Beanie', cost: 65, desc: 'Warm and snuggly!' },
  { id: 'chef', slot: 'hat', name: 'Master Chef Hat', cost: 75, desc: 'Cooking crisp words!' },
  { id: 'bunnyEars', slot: 'hat', name: 'Bunny Ears', cost: 80, desc: 'Hoppity hop hooray!' },
  { id: 'astronaut', slot: 'hat', name: 'Space Helmet', cost: 95, desc: 'Out of this world!' },
  { id: 'cowboy', slot: 'hat', name: 'Cowboy Hat', cost: 100, desc: 'Yeehaw, partner!' },
  { id: 'flowerCrown', slot: 'hat', name: 'Flower Crown', cost: 115, desc: 'Fresh garden blooms!' },
  { id: 'wizard', slot: 'hat', name: 'Wizard Hat', cost: 120, desc: 'Magical S spells!' },
  { id: 'fireHelmet', slot: 'hat', name: 'Firefighter Helmet', cost: 135, desc: 'Brave rescue hero!' },
  { id: 'safariHat', slot: 'hat', name: 'Safari Explorer Hat', cost: 155, desc: 'Jungle scout ready!' },
  { id: 'knight', slot: 'hat', name: 'Dragon Knight Helm', cost: 165, desc: 'Brave sound hero!' },
  { id: 'unicornHorn', slot: 'hat', name: 'Unicorn Horn', cost: 180, desc: 'Sparkly rainbow magic!' },
  { id: 'vikingHelm', slot: 'hat', name: 'Viking Helmet', cost: 205, desc: 'Mighty sea voyager!' },
  { id: 'policeCap', slot: 'hat', name: 'Officer Cap', cost: 225, desc: 'Safety squad leader!' },
  { id: 'topHat', slot: 'hat', name: 'Magician Top Hat', cost: 245, desc: 'Abracadabra surprise!' },
  { id: 'sombrero', slot: 'hat', name: 'Fiesta Sombrero', cost: 265, desc: 'Colorful dance party!' },
  { id: 'gradCap', slot: 'hat', name: 'Smart Grad Cap', cost: 285, desc: 'Clever word master!' },
  { id: 'headphones', slot: 'hat', name: 'DJ Headphones', cost: 305, desc: 'Drop those crisp beats!' },
  { id: 'tiara', slot: 'hat', name: 'Starlight Tiara', cost: 325, desc: 'Shimmer and shine!' },
  { id: 'beeHeadband', slot: 'hat', name: 'Buzzy Bee Boppers', cost: 345, desc: 'Bzz-bzz sound power!' },
  { id: 'ninjaBand', slot: 'hat', name: 'Ninja Headband', cost: 370, desc: 'Swift stealth hero!' },
  { id: 'dinoHood', slot: 'hat', name: 'Dino Spike Cap', cost: 400, desc: 'Roarsome plush spikes!' },
  { id: 'alienAntenna', slot: 'hat', name: 'Martian Boopers', cost: 435, desc: 'Beep-boop space pals!' },
  { id: 'solarCrown', slot: 'hat', name: 'Solar Star Crown', cost: 475, desc: 'Brightest star of all!' },
];

function goldGrad(uid, suffix = 'gold') {
  return `
    <linearGradient id="${uid}-hat-${suffix}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="50%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#d97706"/>
    </linearGradient>
  `;
}

function getAstronautHelmetMarkup(helmetAnchor, uid) {
  const x = Number.isFinite(helmetAnchor?.x) ? helmetAnchor.x : 99;
  const y = Number.isFinite(helmetAnchor?.y) ? helmetAnchor.y : 72;
  const r = Number.isFinite(helmetAnchor?.r) ? helmetAnchor.r : 50;
  const s = r / 50;
  return `
    <g transform="translate(${x}, ${y}) scale(${s})">
      <!-- Glass bubble helmet -->
      <circle cx="0" cy="-2" r="50" fill="rgba(186,230,253,0.22)" stroke="#e2e8f0" stroke-width="5"/>
      <circle cx="0" cy="-2" r="47" fill="none" stroke="#94a3b8" stroke-width="1.6"/>
      <path d="M-36 -26 Q-24 -42 0 -44" stroke="#ffffff" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.72"/>
      <circle cx="-26" cy="-32" r="3" fill="#ffffff" opacity="0.8"/>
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

export function renderHatSVG(id, uid = 'h0', helmetAnchor = { x: 99, y: 72, r: 50 }) {
  const safeUid = uid || 'h0';
  if (!id || id === 'none') return '';
  if (id === 'astronaut') return getAstronautHelmetMarkup(helmetAnchor, safeUid);

  switch (id) {
    // 1. Sporty Cap (cost 5)
    case 'baseballCap':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-hat-capred" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f87171"/>
              <stop offset="55%" stop-color="#ef4444"/>
              <stop offset="100%" stop-color="#b91c1c"/>
            </linearGradient>
          </defs>
          <!-- Sweeping visor brim -->
          <path d="M-28,2 Q0,13 38,6 Q44,2 34,-3 Q12,1 -28,2 Z" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M4,5 Q20,7 33,3" stroke="#93c5fd" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.75"/>
          <!-- Main cap dome -->
          <path d="M-29,3 C-30,-21 -12,-28 0,-28 C12,-28 30,-21 29,3 Z" fill="url(#${safeUid}-hat-capred)" stroke="#7f1d1d" stroke-width="3" stroke-linejoin="round"/>
          <!-- Sporty white front panel -->
          <path d="M-12,2 C-12,-14 -7,-25 0,-27 C7,-25 12,-14 12,2 Z" fill="#fff7ed" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/>
          <!-- Panel highlight & stitching -->
          <path d="M-21,-8 Q-17,-20 -10,-23" stroke="#fecaca" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.75"/>
          <!-- Cute yellow star patch -->
          <polygon points="0,-16 2.4,-10.8 8,-10.2 3.8,-6.5 5,-1 0,-3.8 -5,-1 -3.8,-6.5 -8,-10.2 -2.4,-10.8" fill="#fbbf24" stroke="#b45309" stroke-width="1.4" stroke-linejoin="round"/>
          <!-- Top button -->
          <circle cx="0" cy="-29" r="3.6" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>
        </g>
      `;

    // 2. Party Hat (cost 15) — preserved original look
    case 'party':
      return `
        <g transform="translate(0, 2) rotate(-8)">
          <polygon points="0,-29 -22,6 22,6" fill="#f43f5e" stroke="#9f1239" stroke-width="3" stroke-linejoin="round"/>
          <path d="M-14,-6 L14,-6 M-8,-16 L8,-16" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="-10" cy="1" r="2.2" fill="#38bdf8"/>
          <circle cx="10" cy="1" r="2.2" fill="#a3e635"/>
          <circle cx="0" cy="-30.5" r="6" fill="#fbbf24" stroke="#b45309" stroke-width="2.4"/>
          <circle cx="-2" cy="-32.5" r="1.8" fill="#fef9c3" opacity="0.9"/>
        </g>
      `;

    // 3. Propeller Cap (cost 25) — preserved original look
    case 'propeller':
      return `
        <g>
          <!-- Cap brim -->
          <path d="M-30,4 Q0,12 30,4" fill="#2563eb" stroke="#1e3a8a" stroke-width="3" stroke-linecap="round"/>
          <!-- Rainbow dome panels -->
          <path d="M-28,4 A28,24 0 0 1 28,4 Z" fill="#ef4444" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/>
          <path d="M-10,4 A10,24 0 0 1 10,4 Z" fill="#fde047"/>
          <path d="M10,4 Q20,-12 28,4 Z" fill="#22c55e"/>
          <path d="M-28,4 A28,24 0 0 1 28,4" fill="none" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/>
          <!-- Propeller post & blades -->
          <rect x="-2.5" y="-26" width="5" height="9" rx="2" fill="#fbbf24" stroke="#b45309" stroke-width="1.8"/>
          <ellipse cx="-14" cy="-26" rx="13" ry="3.8" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
          <ellipse cx="14" cy="-26" rx="13" ry="3.8" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
          <circle cx="0" cy="-26" r="4" fill="#f43f5e" stroke="#9f1239" stroke-width="1.8"/>
        </g>
      `;

    // 4. Royal Crown (cost 45) — preserved original look
    case 'crown':
      return `
        <g>
          <defs>${goldGrad(safeUid)}</defs>
          <polygon points="-28,6 -32,-18 -14,-4 0,-26 14,-4 32,-18 28,6" fill="url(#${safeUid}-hat-gold)" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="-32" cy="-20" r="3" fill="#fef08a" stroke="#b45309" stroke-width="1.5"/>
          <circle cx="0" cy="-28" r="3.6" fill="#fef08a" stroke="#b45309" stroke-width="1.5"/>
          <circle cx="32" cy="-20" r="3" fill="#fef08a" stroke="#b45309" stroke-width="1.5"/>
          <circle cx="0" cy="-2" r="4" fill="#f43f5e"/>
          <circle cx="-15" cy="-1" r="3.2" fill="#0ea5e9"/>
          <circle cx="15" cy="-1" r="3.2" fill="#10b981"/>
        </g>
      `;

    // 5. Pirate Hat (cost 60) — preserved original look
    case 'pirate':
      return `
        <g>
          <!-- Jaunty red feather -->
          <path d="M27,-7 Q42,-25 34,-34 Q22,-22 21,-3 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M32,-29 Q28,-18 25,-9" stroke="#fca5a5" stroke-width="1.6" stroke-linecap="round" fill="none"/>
          <!-- Tricorne hat -->
          <path d="M-40,6 Q-12,-27 0,-20 Q12,-27 40,6 Q0,16 -40,6 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
          <path d="M-34,4 Q0,12 34,4" stroke="#fbbf24" stroke-width="3" fill="none"/>
          <circle cx="0" cy="-7" r="6" fill="#f8fafc"/>
          <path d="M-6,-2 L6,-12 M6,-2 L-6,-12" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/>
        </g>
      `;

    // 6. Cozy Pom Beanie (cost 65)
    case 'beanie':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-hat-beanie" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#2dd4bf"/>
              <stop offset="100%" stop-color="#0f766e"/>
            </linearGradient>
          </defs>
          <!-- Main cozy knit dome -->
          <path d="M-30,0 C-30,-22 -14,-28 0,-28 C14,-28 30,-22 30,0 Z" fill="url(#${safeUid}-hat-beanie)" stroke="#134e4a" stroke-width="3" stroke-linejoin="round"/>
          <!-- Cheerful coral & cream knit stripes -->
          <path d="M-27,-10 Q0,-15 27,-10" stroke="#fb7185" stroke-width="5.5" fill="none" stroke-linecap="round"/>
          <path d="M-22,-18 Q0,-23 22,-18" stroke="#fef3c7" stroke-width="4" fill="none" stroke-linecap="round"/>
          <!-- Re-stroke dome border cleanly over stripes -->
          <path d="M-30,0 C-30,-22 -14,-28 0,-28 C14,-28 30,-22 30,0" fill="none" stroke="#134e4a" stroke-width="3" stroke-linejoin="round"/>
          <!-- Cozy white snowflake dots -->
          <circle cx="-11" cy="-10" r="1.8" fill="#ffffff"/>
          <circle cx="0" cy="-12" r="1.8" fill="#ffffff"/>
          <circle cx="11" cy="-10" r="1.8" fill="#ffffff"/>
          <!-- Chunky folded ribbed cuff -->
          <rect x="-33" y="-4" width="66" height="12" rx="6" fill="#fef3c7" stroke="#134e4a" stroke-width="2.8"/>
          <path d="M-22,-3 L-22,7 M-11,-3 L-11,7 M0,-3 L0,7 M11,-3 L11,7 M22,-3 L22,7" stroke="#d97706" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
          <!-- Fluffy big pom-pom -->
          <circle cx="0" cy="-27.5" r="6" fill="#fff7ed" stroke="#134e4a" stroke-width="2.6"/>
          <circle cx="-2.2" cy="-29.5" r="2" fill="#fda4af" opacity="0.65"/>
        </g>
      `;

    // 7. Master Chef Hat (cost 75) — preserved original look
    case 'chef':
      return `
        <g>
          <!-- Puffy white chef toque -->
          <circle cx="-17" cy="-15" r="12.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
          <circle cx="0" cy="-20.5" r="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
          <circle cx="17" cy="-15" r="12.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
          <rect x="-24" y="-11" width="48" height="18" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.8"/>
          <!-- Clean pleated lines & cheerful red band -->
          <path d="M-10 -20 L-10 -10 M0 -23 L0 -10 M10 -20 L10 -10" stroke="#e2e8f0" stroke-width="2.5" stroke-linecap="round"/>
          <rect x="-24" y="-1" width="48" height="6" rx="2.5" fill="#ef4444" stroke="#b91c1c" stroke-width="1.6"/>
        </g>
      `;

    // 8. Bunny Ears (cost 80)
    case 'bunnyEars':
      return `
        <g>
          <!-- Soft headband base -->
          <path d="M-32,5 Q0,-5 32,5" fill="none" stroke="#f472b6" stroke-width="7" stroke-linecap="round"/>
          <path d="M-32,5 Q0,-5 32,5" fill="none" stroke="#9d174d" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/>
          <!-- Left perky bunny ear -->
          <path d="M-20,0 C-26,-16 -25,-34 -15,-34 C-5,-34 -6,-15 -10,-1 Z" fill="#ffffff" stroke="#475569" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M-17,-5 C-21,-16 -20,-27 -15,-27 C-10,-27 -10,-15 -12,-5 Z" fill="#fda4af"/>
          <!-- Right playful floppy bunny ear -->
          <path d="M10,-1 C9,-18 14,-33 23,-32 C29,-31 28,-22 25,-14 C31,-13 35,-6 30,-2 C24,2 19,-7 20,-13 L18,0 Z" fill="#ffffff" stroke="#475569" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M14,-5 C13,-16 17,-25 22,-25 C25,-24 24,-18 22,-13 C20,-10 18,-7 14,-5 Z" fill="#fda4af"/>
          <!-- Cute little mint bow between the ears -->
          <polygon points="0,-2 -10,-8 -10,4" fill="#34d399" stroke="#065f46" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="0,-2 10,-8 10,4" fill="#34d399" stroke="#065f46" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="0" cy="-2" r="3.4" fill="#fde047" stroke="#b45309" stroke-width="1.8"/>
        </g>
      `;

    // 9. Cowboy Hat (cost 100)
    case 'cowboy':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-hat-leather" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#c2410c"/>
              <stop offset="55%" stop-color="#9a3412"/>
              <stop offset="100%" stop-color="#7c2d12"/>
            </linearGradient>
            ${goldGrad(safeUid)}
          </defs>
          <!-- Sweeping curled-up cowboy brim -->
          <path d="M-44,-3 Q-38,10 0,10 Q38,10 44,-3 Q32,-2 24,2 Q0,-3 -24,2 Q-32,-2 -44,-3 Z" fill="#b45309" stroke="#451a03" stroke-width="3" stroke-linejoin="round"/>
          <!-- Pinched tall crown -->
          <path d="M-24,1 L-20,-21 Q-10,-28 0,-21 Q10,-28 20,-21 L24,1 Z" fill="url(#${safeUid}-hat-leather)" stroke="#451a03" stroke-width="3" stroke-linejoin="round"/>
          <!-- Soft highlight crease -->
          <path d="M-12,-17 Q-9,-22 -4,-19" stroke="#fdba74" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.65"/>
          <!-- Dark leather band -->
          <path d="M-23,-5 Q0,-1 23,-5 L24,2 Q0,6 -24,2 Z" fill="#451a03"/>
          <!-- Shiny golden star buckle -->
          <rect x="-7" y="-5" width="14" height="9" rx="2.5" fill="url(#${safeUid}-hat-gold)" stroke="#78350f" stroke-width="1.8"/>
          <polygon points="0,-3.5 1.3,-1.2 4,-0.8 2,1 2.5,3.5 0,2.2 -2.5,3.5 -2,1 -4,-0.8 -1.3,-1.2" fill="#fffbeb"/>
        </g>
      `;

    // 10. Flower Crown (cost 115)
    case 'flowerCrown':
      return `
        <g>
          <!-- Braided leafy green vine -->
          <path d="M-36,4 Q0,-10 36,4" fill="none" stroke="#15803d" stroke-width="6.5" stroke-linecap="round"/>
          <!-- Cute sprouting leaves -->
          <path d="M-33,2 Q-42,-6 -31,-9 Q-26,-4 -33,2 Z" fill="#4ade80" stroke="#14532d" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M33,2 Q42,-6 31,-9 Q26,-4 33,2 Z" fill="#4ade80" stroke="#14532d" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M-18,-5 Q-22,-16 -12,-16 Q-10,-9 -18,-5 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M18,-5 Q22,-16 12,-16 Q10,-9 18,-5 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.6" stroke-linejoin="round"/>
          <!-- Left sky-blue flower -->
          <g transform="translate(-26,-2)">
            <circle cx="0" cy="-6" r="4" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>
            <circle cx="6" cy="0" r="4" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>
            <circle cx="-6" cy="0" r="4" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>
            <circle cx="0" cy="6" r="4" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>
            <circle cx="0" cy="0" r="3.4" fill="#fde047" stroke="#b45309" stroke-width="1.4"/>
          </g>
          <!-- Right lilac flower -->
          <g transform="translate(26,-2)">
            <circle cx="0" cy="-6" r="4" fill="#c084fc" stroke="#6b21a8" stroke-width="1.5"/>
            <circle cx="6" cy="0" r="4" fill="#c084fc" stroke="#6b21a8" stroke-width="1.5"/>
            <circle cx="-6" cy="0" r="4" fill="#c084fc" stroke="#6b21a8" stroke-width="1.5"/>
            <circle cx="0" cy="6" r="4" fill="#c084fc" stroke="#6b21a8" stroke-width="1.5"/>
            <circle cx="0" cy="0" r="3.4" fill="#fde047" stroke="#b45309" stroke-width="1.4"/>
          </g>
          <!-- Left-center coral daisy -->
          <g transform="translate(-13,-8)">
            <circle cx="0" cy="-5.5" r="3.8" fill="#fb7185" stroke="#9f1239" stroke-width="1.5"/>
            <circle cx="5.2" cy="-1" r="3.8" fill="#fb7185" stroke="#9f1239" stroke-width="1.5"/>
            <circle cx="-5.2" cy="-1" r="3.8" fill="#fb7185" stroke="#9f1239" stroke-width="1.5"/>
            <circle cx="3.2" cy="4.6" r="3.8" fill="#fb7185" stroke="#9f1239" stroke-width="1.5"/>
            <circle cx="-3.2" cy="4.6" r="3.8" fill="#fb7185" stroke="#9f1239" stroke-width="1.5"/>
            <circle cx="0" cy="0" r="3.6" fill="#fef08a" stroke="#b45309" stroke-width="1.4"/>
          </g>
          <!-- Right-center white daisy -->
          <g transform="translate(13,-8)">
            <circle cx="0" cy="-5.5" r="3.8" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>
            <circle cx="5.2" cy="-1" r="3.8" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>
            <circle cx="-5.2" cy="-1" r="3.8" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>
            <circle cx="3.2" cy="4.6" r="3.8" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>
            <circle cx="-3.2" cy="4.6" r="3.8" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>
            <circle cx="0" cy="0" r="3.6" fill="#fb923c" stroke="#9a3412" stroke-width="1.4"/>
          </g>
          <!-- Big sunny center blossom -->
          <g transform="translate(0,-13)">
            <circle cx="0" cy="-7" r="4.6" fill="#fde047" stroke="#b45309" stroke-width="1.6"/>
            <circle cx="6.8" cy="-2.2" r="4.6" fill="#fde047" stroke="#b45309" stroke-width="1.6"/>
            <circle cx="-6.8" cy="-2.2" r="4.6" fill="#fde047" stroke="#b45309" stroke-width="1.6"/>
            <circle cx="4.2" cy="5.6" r="4.6" fill="#fde047" stroke="#b45309" stroke-width="1.6"/>
            <circle cx="-4.2" cy="5.6" r="4.6" fill="#fde047" stroke="#b45309" stroke-width="1.6"/>
            <circle cx="0" cy="0" r="4.5" fill="#fb7185" stroke="#9f1239" stroke-width="1.6"/>
            <circle cx="-1.3" cy="-1.3" r="1.4" fill="#ffe4e6"/>
          </g>
        </g>
      `;

    // 11. Wizard Hat (cost 120) — preserved original look (peak tucked cleanly inside viewBox)
    case 'wizard':
      return `
        <g>
          <ellipse cx="0" cy="4" rx="44" ry="10" fill="#5b21b6" stroke="#3b0764" stroke-width="3"/>
          <path d="M-26,4 Q-6,-22 8,-34 Q14,-22 26,4 Z" fill="#7c3aed" stroke="#3b0764" stroke-width="3" stroke-linejoin="round"/>
          <path d="M-2,-21 L0,-17 L4,-17 L1,-14 L2,-10 L-2,-12 L-5,-10 L-4,-14 L-7,-17 L-3,-17 Z" fill="#fde047"/>
          <circle cx="11" cy="-7" r="2.8" fill="#fde047"/>
          <circle cx="-11" cy="-5" r="2.2" fill="#38bdf8"/>
          <!-- Tiny crescent moon -->
          <path d="M-12,-12 A4.2,4.2 0 1 0 -7,-6 A3.2,3.2 0 1 1 -12,-12 Z" fill="#fef08a"/>
        </g>
      `;

    // 12. Firefighter Helmet (cost 135)
    case 'fireHelmet':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-hat-fire" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#f87171"/>
              <stop offset="50%" stop-color="#dc2626"/>
              <stop offset="100%" stop-color="#991b1b"/>
            </linearGradient>
            ${goldGrad(safeUid)}
          </defs>
          <!-- Wide flared brim -->
          <path d="M-40,3 Q-34,11 0,10 Q34,11 40,3 Q26,-3 0,-2 Q-26,-3 -40,3 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- High curved dome -->
          <path d="M-29,2 C-29,-22 -14,-28 0,-28 C14,-28 29,-22 29,2 Z" fill="url(#${safeUid}-hat-fire)" stroke="#7f1d1d" stroke-width="3" stroke-linejoin="round"/>
          <!-- Center helmet ridge -->
          <path d="M-4,-28 Q0,-33 4,-28 L5,-18 L-5,-18 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/>
          <!-- Glossy curve highlights -->
          <path d="M-20,-10 Q-17,-20 -10,-22" stroke="#fecaca" stroke-width="2.8" stroke-linecap="round" fill="none" opacity="0.72"/>
          <!-- Iconic yellow & gold front shield badge -->
          <path d="M0,-24 L11,-17 L9,-2 Q0,5 -9,-2 L-11,-17 Z" fill="url(#${safeUid}-hat-gold)" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M0,-20 L7.5,-15 L6,-4 Q0,1 -6,-4 L-7.5,-15 Z" fill="#fffbeb" stroke="#b45309" stroke-width="1.2" stroke-linejoin="round"/>
          <text x="0" y="-5" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="900" font-size="11" fill="#dc2626">1</text>
        </g>
      `;

    // 13. Safari Explorer Hat (cost 155)
    case 'safariHat':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-hat-khaki" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fef3c7"/>
              <stop offset="60%" stop-color="#e5c896"/>
              <stop offset="100%" stop-color="#c2a06c"/>
            </linearGradient>
          </defs>
          <!-- Cheerful sky-blue explorer feather tucked on side -->
          <path d="M23,-9 Q34,-25 32,-31 Q23,-23 20,-8 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2" stroke-linejoin="round"/>
          <path d="M29,-27 L22,-11" stroke="#e0f2fe" stroke-width="1.4" stroke-linecap="round"/>
          <!-- Wide sun-shading brim -->
          <ellipse cx="0" cy="4" rx="42" ry="9" fill="#d6b47c" stroke="#78350f" stroke-width="2.8"/>
          <!-- Pith dome -->
          <path d="M-26,2 C-27,-21 -12,-27 0,-27 C12,-27 27,-21 26,2 Z" fill="url(#${safeUid}-hat-khaki)" stroke="#78350f" stroke-width="3" stroke-linejoin="round"/>
          <!-- Highlight -->
          <path d="M-16,-14 Q-10,-22 -2,-22" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0.7"/>
          <!-- Olive woven band & brass buckle -->
          <path d="M-25,-3 Q0,1 25,-3 L26,3 Q0,7 -26,3 Z" fill="#65a30d" stroke="#365314" stroke-width="2"/>
          <rect x="-5.5" y="-2.5" width="11" height="7" rx="2" fill="#f59e0b" stroke="#78350f" stroke-width="1.6"/>
          <!-- Top pith button & cute air vents -->
          <circle cx="0" cy="-27.5" r="3.4" fill="#b45309" stroke="#78350f" stroke-width="1.6"/>
          <circle cx="-13" cy="-11" r="2" fill="#78350f" opacity="0.65"/>
          <circle cx="13" cy="-11" r="2" fill="#78350f" opacity="0.65"/>
        </g>
      `;

    // 14. Dragon Knight Helm (cost 165) — preserved original look (plume tucked cleanly inside viewBox)
    case 'knight':
      return `
        <g>
          <defs>${goldGrad(safeUid)}</defs>
          <!-- Sweeping red/orange dragon plume -->
          <path d="M0,-21 Q-13,-36 16,-35 Q28,-32 34,-18 Q18,-25 8,-15 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M6,-27 Q18,-31 27,-23" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" fill="none"/>
          <!-- Gleaming steel dragon-knight helm -->
          <path d="M-34,6 Q-34,-26 0,-26 Q34,-26 34,6 Z" fill="#cbd5e1" stroke="#334155" stroke-width="3.2" stroke-linejoin="round"/>
          <!-- Golden brow guard & nose crest -->
          <path d="M-36,4 Q0,11 36,4 L34,-2 Q0,4 -34,-2 Z" fill="url(#${safeUid}-hat-gold)" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
          <rect x="-4.5" y="-24" width="9" height="28" rx="3" fill="url(#${safeUid}-hat-gold)" stroke="#b45309" stroke-width="2"/>
          <!-- Cute side helm ear-wings -->
          <polygon points="-33,-4 -43,-12 -33,-16" fill="#94a3b8" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="33,-4 43,-12 33,-16" fill="#94a3b8" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="-18" cy="-8" r="2.2" fill="#475569"/>
          <circle cx="18" cy="-8" r="2.2" fill="#475569"/>
        </g>
      `;

    // 15. Unicorn Horn (cost 180)
    case 'unicornHorn':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-hat-horn" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#f472b6"/>
              <stop offset="35%" stop-color="#fde047"/>
              <stop offset="68%" stop-color="#67e8f9"/>
              <stop offset="100%" stop-color="#c084fc"/>
            </linearGradient>
          </defs>
          <!-- Soft headband -->
          <path d="M-32,5 Q0,-4 32,5" fill="none" stroke="#f5d0fe" stroke-width="6.5" stroke-linecap="round"/>
          <!-- Cute unicorn ears -->
          <path d="M-24,1 C-29,-12 -26,-23 -19,-21 C-14,-19 -12,-9 -13,0 Z" fill="#ffffff" stroke="#7e22ce" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M-21,-3 C-24,-10 -22,-17 -19,-16 C-16,-15 -15,-9 -16,-3 Z" fill="#f9a8d4"/>
          <path d="M24,1 C29,-12 26,-23 19,-21 C14,-19 12,-9 13,0 Z" fill="#ffffff" stroke="#7e22ce" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M21,-3 C24,-10 22,-17 19,-16 C16,-15 15,-9 16,-3 Z" fill="#f9a8d4"/>
          <!-- Spiraling rainbow unicorn horn -->
          <polygon points="0,-35 -8.5,-1 8.5,-1" fill="url(#${safeUid}-hat-horn)" stroke="#7e22ce" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M-6,-9 L7,-13 M-4.5,-17 L5.5,-20 M-2.8,-25 L3.2,-27" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.88"/>
          <!-- Little pastel flower fluff at horn base -->
          <circle cx="-11" cy="1" r="4.8" fill="#f9a8d4" stroke="#9d174d" stroke-width="1.6"/>
          <circle cx="11" cy="1" r="4.8" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>
          <circle cx="0" cy="0" r="5" fill="#fde047" stroke="#b45309" stroke-width="1.6"/>
          <!-- Twinkling sparkle stars -->
          <path d="M-19,-29 L-17.8,-26 L-15,-25 L-17.8,-24 L-19,-21 L-20.2,-24 L-23,-25 L-20.2,-26 Z" fill="#fde047"/>
          <path d="M18,-31 L19,-28.5 L21.5,-27.5 L19,-26.5 L18,-24 L17,-26.5 L14.5,-27.5 L17,-28.5 Z" fill="#67e8f9"/>
        </g>
      `;

    // 16. Viking Helmet (cost 205)
    case 'vikingHelm':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-hat-steel" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#e2e8f0"/>
              <stop offset="55%" stop-color="#94a3b8"/>
              <stop offset="100%" stop-color="#64748b"/>
            </linearGradient>
            ${goldGrad(safeUid)}
          </defs>
          <!-- Sweeping curved ivory Viking horns -->
          <path d="M-24,-6 Q-45,-12 -40,-30 Q-33,-20 -26,-16 Z" fill="#fef3c7" stroke="#475569" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M-29,-16 L-27,-8" stroke="#d97706" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M24,-6 Q45,-12 40,-30 Q33,-20 26,-16 Z" fill="#fef3c7" stroke="#475569" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M29,-16 L27,-8" stroke="#d97706" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Dome -->
          <path d="M-28,4 C-28,-22 -14,-27 0,-27 C14,-27 28,-22 28,4 Z" fill="url(#${safeUid}-hat-steel)" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
          <!-- Specular sheen -->
          <path d="M-16,-15 Q-10,-22 -2,-22" stroke="#f8fafc" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.72"/>
          <!-- Center golden ridge -->
          <rect x="-3.5" y="-26" width="7" height="28" rx="2.5" fill="url(#${safeUid}-hat-gold)" stroke="#92400e" stroke-width="1.8"/>
          <!-- Riveted bronze rim -->
          <path d="M-31,1 Q0,8 31,1 L31,7 Q0,13 -31,7 Z" fill="url(#${safeUid}-hat-gold)" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/>
          <circle cx="-21" cy="4.5" r="2" fill="#78350f"/>
          <circle cx="-10" cy="6.2" r="2" fill="#78350f"/>
          <circle cx="10" cy="6.2" r="2" fill="#78350f"/>
          <circle cx="21" cy="4.5" r="2" fill="#78350f"/>
          <!-- Top little stud -->
          <circle cx="0" cy="-27.5" r="3" fill="#fbbf24" stroke="#92400e" stroke-width="1.6"/>
        </g>
      `;

    // 17. Officer Cap (cost 225)
    case 'policeCap':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-hat-navy" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#2563eb"/>
              <stop offset="55%" stop-color="#1e40af"/>
              <stop offset="100%" stop-color="#172554"/>
            </linearGradient>
            ${goldGrad(safeUid)}
          </defs>
          <!-- Glossy curved black visor brim -->
          <path d="M-26,3 Q0,14 26,3 Q18,-2 0,-1 Q-18,-2 -26,3 Z" fill="#0f172a" stroke="#020617" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M-14,5 Q0,9 14,5" stroke="#64748b" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.7"/>
          <!-- Structured peaked officer crown -->
          <path d="M-26,-2 L-33,-16 Q0,-30 33,-16 L26,-2 Z" fill="url(#${safeUid}-hat-navy)" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Band & gleaming gold chin cord -->
          <rect x="-27" y="-5" width="54" height="8" rx="3" fill="#0f172a" stroke="#020617" stroke-width="2"/>
          <path d="M-23,0 Q0,4 23,0" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round" fill="none"/>
          <circle cx="-23" cy="-1" r="2.8" fill="url(#${safeUid}-hat-gold)" stroke="#92400e" stroke-width="1.2"/>
          <circle cx="23" cy="-1" r="2.8" fill="url(#${safeUid}-hat-gold)" stroke="#92400e" stroke-width="1.2"/>
          <!-- Shiny golden police shield badge -->
          <path d="M0,-23 L9,-18 L7.5,-8 Q0,-3 -7.5,-8 L-9,-18 Z" fill="url(#${safeUid}-hat-gold)" stroke="#78350f" stroke-width="1.9" stroke-linejoin="round"/>
          <polygon points="0,-18 1.6,-14.4 5.4,-14 2.5,-11.4 3.3,-7.6 0,-9.6 -3.3,-7.6 -2.5,-11.4 -5.4,-14 -1.6,-14.4" fill="#fffbeb"/>
          <!-- Subtle crown sheen -->
          <path d="M-24,-15 Q-14,-21 -6,-21" stroke="#93c5fd" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.6"/>
        </g>
      `;

    // 18. Magician Top Hat (cost 245)
    case 'topHat':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-hat-silk" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#334155"/>
              <stop offset="30%" stop-color="#1e293b"/>
              <stop offset="60%" stop-color="#475569"/>
              <stop offset="100%" stop-color="#0f172a"/>
            </linearGradient>
            ${goldGrad(safeUid)}
          </defs>
          <!-- Little magic wand sparkle peeking out -->
          <path d="M22,-15 L35,-28" stroke="#0f172a" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M32,-25 L35,-28" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M36,-33 L37,-30.5 L39.5,-29.5 L37,-28.5 L36,-26 L35,-28.5 L32.5,-29.5 L35,-30.5 Z" fill="#fde047"/>
          <!-- Jaunty curved brim -->
          <ellipse cx="0" cy="4" rx="37" ry="8" fill="#1e293b" stroke="#020617" stroke-width="2.8"/>
          <!-- Tall silk cylinder -->
          <path d="M-21,2 L-23,-30 Q0,-35 23,-30 L21,2 Z" fill="url(#${safeUid}-hat-silk)" stroke="#020617" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Vertical silk sheen highlight -->
          <path d="M-12,-28 L-11,-5" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round" opacity="0.45"/>
          <!-- Royal purple satin ribbon band -->
          <path d="M-21.5,-7 Q0,-4 21.5,-7 L21,2 Q0,6 -21,2 Z" fill="#9333ea" stroke="#4c1d95" stroke-width="1.8"/>
          <!-- Tiny shiny gold buckle -->
          <rect x="-5.5" y="-5.5" width="11" height="8" rx="2" fill="url(#${safeUid}-hat-gold)" stroke="#78350f" stroke-width="1.5"/>
          <rect x="-2.2" y="-3" width="4.4" height="3" rx="0.8" fill="#9333ea"/>
        </g>
      `;

    // 19. Fiesta Sombrero (cost 265)
    case 'sombrero':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-hat-straw" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fde047"/>
              <stop offset="60%" stop-color="#fbbf24"/>
              <stop offset="100%" stop-color="#d97706"/>
            </linearGradient>
          </defs>
          <!-- Huge festive upturned brim -->
          <path d="M-47,-2 Q-38,13 0,13 Q38,13 47,-2 Q26,0 0,0 Q-26,0 -47,-2 Z" fill="url(#${safeUid}-hat-straw)" stroke="#92400e" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Colorful zig-zag brim pattern -->
          <path d="M-38,3 L-30,7 L-22,3 L-14,7 L-6,3 L2,7 L10,3 L18,7 L26,3 L34,7 L39,3" fill="none" stroke="#14b8a6" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Tall rounded fiesta crown -->
          <path d="M-19,1 C-20,-22 -11,-32 0,-32 C11,-32 20,-22 19,1 Z" fill="url(#${safeUid}-hat-straw)" stroke="#92400e" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Festive crown bands -->
          <path d="M-17,-9 Q0,-12 17,-9" stroke="#ec4899" stroke-width="4.5" fill="none" stroke-linecap="round"/>
          <path d="M-14,-19 Q0,-22 14,-19" stroke="#10b981" stroke-width="4" fill="none" stroke-linecap="round"/>
          <!-- Zig-zag crown stitch -->
          <path d="M-12,-14 L-6,-11 L0,-14 L6,-11 L12,-14" fill="none" stroke="#ef4444" stroke-width="1.8" stroke-linecap="round"/>
          <!-- Re-outline crown cleanly -->
          <path d="M-19,1 C-20,-22 -11,-32 0,-32 C11,-32 20,-22 19,1" fill="none" stroke="#92400e" stroke-width="2.8"/>
          <!-- Cute bouncing pom-pom fringe along brim -->
          <circle cx="-41" cy="7" r="3" fill="#ef4444" stroke="#991b1b" stroke-width="1.2"/>
          <circle cx="-28" cy="11.5" r="3" fill="#ec4899" stroke="#9d174d" stroke-width="1.2"/>
          <circle cx="-14" cy="13.5" r="3" fill="#10b981" stroke="#065f46" stroke-width="1.2"/>
          <circle cx="0" cy="14" r="3.2" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.2"/>
          <circle cx="14" cy="13.5" r="3" fill="#ec4899" stroke="#9d174d" stroke-width="1.2"/>
          <circle cx="28" cy="11.5" r="3" fill="#10b981" stroke="#065f46" stroke-width="1.2"/>
          <circle cx="41" cy="7" r="3" fill="#ef4444" stroke="#991b1b" stroke-width="1.2"/>
        </g>
      `;

    // 20. Smart Grad Cap (cost 285)
    case 'gradCap':
      return `
        <g>
          <defs>${goldGrad(safeUid)}</defs>
          <!-- Snug skull cap base -->
          <path d="M-24,4 L-22,-10 Q0,-14 22,-10 L24,4 Q0,11 -24,4 Z" fill="#1e293b" stroke="#020617" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Flat angled diamond mortarboard -->
          <polygon points="0,-29 41,-15 0,-3 -41,-15" fill="#1e3a8a" stroke="#020617" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Subtle top highlight edge -->
          <path d="M-30,-15 L0,-25 L26,-16" stroke="#60a5fa" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.55"/>
          <!-- Swinging golden tassel -->
          <path d="M0,-16 L32,-12 L34,6" fill="none" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M31,5 L37,5 L39,14 L29,14 Z" fill="url(#${safeUid}-hat-gold)" stroke="#92400e" stroke-width="1.6" stroke-linejoin="round"/>
          <!-- Center golden button -->
          <circle cx="0" cy="-16" r="3.6" fill="url(#${safeUid}-hat-gold)" stroke="#92400e" stroke-width="1.6"/>
        </g>
      `;

    // 21. DJ Headphones (cost 305)
    case 'headphones':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-hat-djband" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#a855f7"/>
              <stop offset="50%" stop-color="#ec4899"/>
              <stop offset="100%" stop-color="#38bdf8"/>
            </linearGradient>
          </defs>
          <!-- Outer padded DJ headband arching neatly over the crown -->
          <path d="M-43,22 C-45,-12 -24,-22 0,-22 C24,-22 45,-12 43,22" fill="none" stroke="#1e293b" stroke-width="11" stroke-linecap="round"/>
          <path d="M-43,22 C-45,-12 -24,-22 0,-22 C24,-22 45,-12 43,22" fill="none" stroke="url(#${safeUid}-hat-djband)" stroke-width="6.5" stroke-linecap="round"/>
          <!-- Glossy headband shine -->
          <path d="M-24,-15 Q0,-22 24,-15" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
          <!-- Silver sliders -->
          <rect x="-46" y="4" width="6" height="14" rx="2.5" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
          <rect x="40" y="4" width="6" height="14" rx="2.5" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
          <!-- Left chunky ear cup -->
          <rect x="-50" y="14" width="12" height="24" rx="6" fill="#0f172a" stroke="#334155" stroke-width="2"/>
          <ellipse cx="-46" cy="26" rx="5.5" ry="11" fill="#22d3ee" stroke="#0e7490" stroke-width="2.2"/>
          <ellipse cx="-46" cy="26" rx="2.6" ry="5.6" fill="#a5f3fc"/>
          <!-- Right chunky ear cup -->
          <rect x="38" y="14" width="12" height="24" rx="6" fill="#0f172a" stroke="#334155" stroke-width="2"/>
          <ellipse cx="46" cy="26" rx="5.5" ry="11" fill="#f472b6" stroke="#9d174d" stroke-width="2.2"/>
          <ellipse cx="46" cy="26" rx="2.6" ry="5.6" fill="#fbcfe8"/>
          <!-- Floating cute music notes -->
          <path d="M-38,-18 L-38,-28 L-31,-30 L-31,-20" fill="none" stroke="#ec4899" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="-40" cy="-18" r="2.6" fill="#ec4899"/>
          <circle cx="-33" cy="-20" r="2.6" fill="#ec4899"/>
          <path d="M35,-20 L35,-29 L41,-27" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="33" cy="-20" r="2.6" fill="#38bdf8"/>
        </g>
      `;

    // 22. Starlight Tiara (cost 325)
    case 'tiara':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-hat-silver" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f8fafc"/>
              <stop offset="50%" stop-color="#e2e8f0"/>
              <stop offset="100%" stop-color="#94a3b8"/>
            </linearGradient>
          </defs>
          <!-- Delicate silver base arch -->
          <path d="M-32,5 Q0,-2 32,5" fill="none" stroke="url(#${safeUid}-hat-silver)" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M-32,5 Q0,-2 32,5" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/>
          <!-- Graceful filigree princess arches -->
          <path d="M-26,3 Q-22,-14 -12,-7 Q-8,-22 0,-26 Q8,-22 12,-7 Q22,-14 26,3" fill="none" stroke="#475569" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M-26,3 Q-22,-14 -12,-7 Q-8,-22 0,-26 Q8,-22 12,-7 Q22,-14 26,3" fill="none" stroke="#f8fafc" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Side pearl tips -->
          <circle cx="-19" cy="-11" r="3" fill="#fbcfe8" stroke="#9d174d" stroke-width="1.4"/>
          <circle cx="19" cy="-11" r="3" fill="#fbcfe8" stroke="#9d174d" stroke-width="1.4"/>
          <!-- Center glowing heart/diamond jewel -->
          <polygon points="0,-19 6,-11 0,-3 -6,-11" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8" stroke-linejoin="round"/>
          <polygon points="-1.5,-15 1.5,-11 -1,-8 -3,-11" fill="#e0f2fe" opacity="0.9"/>
          <!-- Side mini gems -->
          <circle cx="-10" cy="-2" r="2.6" fill="#f472b6" stroke="#9d174d" stroke-width="1.2"/>
          <circle cx="10" cy="-2" r="2.6" fill="#f472b6" stroke="#9d174d" stroke-width="1.2"/>
          <!-- Starlight crown top star -->
          <path d="M0,-34 L2,-28 L8,-26 L2,-24 L0,-18 L-2,-24 L-8,-26 L-2,-28 Z" fill="#fde047" stroke="#b45309" stroke-width="1.2" stroke-linejoin="round"/>
          <circle cx="-14" cy="-21" r="1.8" fill="#fef08a"/>
          <circle cx="14" cy="-21" r="1.8" fill="#fef08a"/>
        </g>
      `;

    // 23. Buzzy Bee Boppers (cost 345)
    case 'beeHeadband':
      return `
        <g>
          <!-- Sunny striped headband -->
          <path d="M-32,5 Q0,-5 32,5" fill="none" stroke="#1e293b" stroke-width="7.5" stroke-linecap="round"/>
          <path d="M-24,2 Q0,-4 24,2" fill="none" stroke="#fbbf24" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round"/>
          <!-- Left bouncy coiled spring -->
          <path d="M-16,-1 Q-22,-7 -15,-12 Q-23,-17 -19,-22" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
          <!-- Right bouncy coiled spring -->
          <path d="M16,-1 Q22,-7 15,-12 Q23,-17 19,-22" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
          <!-- Left cute bumblebee bopper -->
          <g transform="translate(-20,-26) rotate(-14)">
            <ellipse cx="-2" cy="-5" rx="4.5" ry="3" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.2" transform="rotate(-25 -2 -5)"/>
            <ellipse cx="4" cy="-5" rx="4.5" ry="3" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.2" transform="rotate(25 4 -5)"/>
            <ellipse cx="0" cy="1" rx="8.5" ry="6.2" fill="#fde047" stroke="#1e293b" stroke-width="2.2"/>
            <path d="M-2,-5 L-2,7 M3,-4.5 L3,6.5" stroke="#1e293b" stroke-width="2.5"/>
            <circle cx="-5.2" cy="-0.5" r="1.2" fill="#1e293b"/>
          </g>
          <!-- Right cute bumblebee bopper -->
          <g transform="translate(20,-26) rotate(14)">
            <ellipse cx="-4" cy="-5" rx="4.5" ry="3" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.2" transform="rotate(-25 -4 -5)"/>
            <ellipse cx="2" cy="-5" rx="4.5" ry="3" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.2" transform="rotate(25 2 -5)"/>
            <ellipse cx="0" cy="1" rx="8.5" ry="6.2" fill="#fde047" stroke="#1e293b" stroke-width="2.2"/>
            <path d="M-3,-4.5 L-3,6.5 M2,-5 L2,7" stroke="#1e293b" stroke-width="2.5"/>
            <circle cx="5.2" cy="-0.5" r="1.2" fill="#1e293b"/>
          </g>
          <!-- Little honey center gem -->
          <circle cx="0" cy="-1" r="4" fill="#fbbf24" stroke="#92400e" stroke-width="1.8"/>
        </g>
      `;

    // 24. Ninja Headband (cost 370)
    case 'ninjaBand':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-hat-plate" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f8fafc"/>
              <stop offset="50%" stop-color="#cbd5e1"/>
              <stop offset="100%" stop-color="#64748b"/>
            </linearGradient>
          </defs>
          <!-- Dynamic fluttering ribbon tails streaming off right -->
          <path d="M26,-1 Q44,-14 50,-4 Q40,-2 30,2 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M26,2 Q46,2 50,15 Q38,11 26,6 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Snug ninja cloth headband -->
          <path d="M-34,1 Q0,-7 34,1 L33,10 Q0,2 -33,10 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Subtle cloth sheen -->
          <path d="M-28,2 Q0,-3 28,2" stroke="#fca5a5" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.6"/>
          <!-- Shiny riveted metal forehead plate -->
          <rect x="-15" y="-6" width="30" height="14" rx="4" fill="url(#${safeUid}-hat-plate)" stroke="#334155" stroke-width="2.2"/>
          <!-- Corner rivets -->
          <circle cx="-11.5" cy="-2.5" r="1.4" fill="#334155"/>
          <circle cx="-11.5" cy="4.5" r="1.4" fill="#334155"/>
          <circle cx="11.5" cy="-2.5" r="1.4" fill="#334155"/>
          <circle cx="11.5" cy="4.5" r="1.4" fill="#334155"/>
          <!-- Cute spinning star emblem -->
          <path d="M0,-4 L1.5,-0.5 L5,1 L1.5,2.5 L0,6 L-1.5,2.5 L-5,1 L-1.5,-0.5 Z" fill="#1e293b"/>
          <circle cx="0" cy="1" r="1.2" fill="#f8fafc"/>
        </g>
      `;

    // 25. Dino Spike Cap (cost 400)
    case 'dinoHood':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-hat-dino" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#84cc16"/>
              <stop offset="60%" stop-color="#4ade80"/>
              <stop offset="100%" stop-color="#16a34a"/>
            </linearGradient>
          </defs>
          <!-- Row of chunky orange plush dino crest spikes -->
          <polygon points="-22,-18 -29,-30 -12,-23" fill="#f97316" stroke="#9a3412" stroke-width="2.2" stroke-linejoin="round"/>
          <polygon points="-7,-22 0,-35 7,-22" fill="#fb923c" stroke="#9a3412" stroke-width="2.2" stroke-linejoin="round"/>
          <polygon points="12,-23 29,-30 22,-18" fill="#f97316" stroke="#9a3412" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Cozy plush green dino hood cap -->
          <path d="M-32,5 C-32,-20 -15,-25 0,-25 C15,-25 32,-20 32,5 Q16,9 0,7 Q-16,9 -32,5 Z" fill="url(#${safeUid}-hat-dino)" stroke="#14532d" stroke-width="3" stroke-linejoin="round"/>
          <!-- Cute dino spots -->
          <circle cx="-19" cy="-3" r="3.4" fill="#15803d" opacity="0.55"/>
          <circle cx="19" cy="-3" r="3" fill="#15803d" opacity="0.55"/>
          <!-- Cute friendly stitched dino eyes on front brow -->
          <circle cx="-9" cy="-8" r="4.6" fill="#ffffff" stroke="#14532d" stroke-width="1.8"/>
          <circle cx="-8.5" cy="-7.8" r="2.3" fill="#0f172a"/>
          <circle cx="-7.6" cy="-8.8" r="0.9" fill="#ffffff"/>
          <circle cx="9" cy="-8" r="4.6" fill="#ffffff" stroke="#14532d" stroke-width="1.8"/>
          <circle cx="8.5" cy="-7.8" r="2.3" fill="#0f172a"/>
          <circle cx="9.4" cy="-8.8" r="0.9" fill="#ffffff"/>
          <!-- Cute little toothy scalloped edge -->
          <path d="M-16,6 L-12,2 L-8,6 M8,6 L12,2 L16,6" fill="#ffffff" stroke="#14532d" stroke-width="1.6" stroke-linejoin="round"/>
        </g>
      `;

    // 26. Martian Boopers (cost 435)
    case 'alienAntenna':
      return `
        <g>
          <defs>
            <radialGradient id="${safeUid}-hat-orb" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#ecfccb"/>
              <stop offset="45%" stop-color="#a3e635"/>
              <stop offset="100%" stop-color="#22c55e"/>
            </radialGradient>
          </defs>
          <!-- Space-green headband -->
          <path d="M-32,5 Q0,-5 32,5" fill="none" stroke="#166534" stroke-width="7" stroke-linecap="round"/>
          <path d="M-32,5 Q0,-5 32,5" fill="none" stroke="#4ade80" stroke-width="3.6" stroke-linecap="round"/>
          <!-- Bouncy curving Martian stalks -->
          <path d="M-14,-1 Q-26,-16 -22,-27" fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>
          <path d="M14,-1 Q26,-16 22,-27" fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>
          <!-- Center tiny bonus stalk -->
          <line x1="0" y1="-2" x2="0" y2="-18" stroke="#15803d" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Glowing halo rings -->
          <circle cx="-22" cy="-28" r="9" fill="#bef264" opacity="0.35"/>
          <circle cx="22" cy="-28" r="9" fill="#bef264" opacity="0.35"/>
          <circle cx="0" cy="-21" r="6.5" fill="#67e8f9" opacity="0.38"/>
          <!-- Glowing alien orbs -->
          <circle cx="-22" cy="-28" r="6.5" fill="url(#${safeUid}-hat-orb)" stroke="#14532d" stroke-width="2.2"/>
          <circle cx="-24" cy="-30" r="2" fill="#ffffff" opacity="0.92"/>
          <circle cx="22" cy="-28" r="6.5" fill="url(#${safeUid}-hat-orb)" stroke="#14532d" stroke-width="2.2"/>
          <circle cx="20" cy="-30" r="2" fill="#ffffff" opacity="0.92"/>
          <circle cx="0" cy="-21" r="4.6" fill="#22d3ee" stroke="#0e7490" stroke-width="2"/>
          <circle cx="-1.5" cy="-22.5" r="1.4" fill="#ffffff"/>
          <!-- Cute space sparkle dots -->
          <circle cx="-34" cy="-19" r="1.8" fill="#67e8f9"/>
          <circle cx="34" cy="-19" r="1.8" fill="#67e8f9"/>
          <circle cx="-10" cy="-31" r="1.6" fill="#fde047"/>
          <circle cx="10" cy="-31" r="1.6" fill="#fde047"/>
        </g>
      `;

    // 27. Solar Star Crown (cost 475) — grand finale!
    case 'solarCrown':
      return `
        <g>
          <defs>
            <linearGradient id="${safeUid}-hat-sun" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stop-color="#f97316"/>
              <stop offset="50%" stop-color="#fbbf24"/>
              <stop offset="100%" stop-color="#fef08a"/>
            </linearGradient>
            <radialGradient id="${safeUid}-hat-sunhalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#fef08a" stop-opacity="0.8"/>
              <stop offset="100%" stop-color="#f97316" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <!-- Warm golden solar aura behind crown -->
          <ellipse cx="0" cy="-14" rx="40" ry="20" fill="url(#${safeUid}-hat-sunhalo)"/>
          <!-- Alternating glowing flame-ray sunburst points -->
          <polygon points="-32,5 -41,-15 -22,-6 -24,-26 -10,-12 0,-31 10,-12 24,-26 22,-6 41,-15 32,5" fill="url(#${safeUid}-hat-sun)" stroke="#b45309" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Inner bright crown arches -->
          <path d="M-28,4 Q-15,-14 0,-18 Q15,-14 28,4 Z" fill="#fef08a" stroke="#d97706" stroke-width="1.8" stroke-linejoin="round" opacity="0.65"/>
          <!-- Sunbeam tip jewels -->
          <circle cx="-41" cy="-16" r="2.6" fill="#fef9c3" stroke="#b45309" stroke-width="1.4"/>
          <circle cx="-24" cy="-27" r="3" fill="#fb7185" stroke="#9f1239" stroke-width="1.4"/>
          <circle cx="0" cy="-31" r="3.2" fill="#fef9c3" stroke="#b45309" stroke-width="1.5"/>
          <circle cx="24" cy="-27" r="3" fill="#fb7185" stroke="#9f1239" stroke-width="1.4"/>
          <circle cx="41" cy="-16" r="2.6" fill="#fef9c3" stroke="#b45309" stroke-width="1.4"/>
          <!-- Heavy golden base band -->
          <path d="M-32,1 Q0,8 32,1 L30,8 Q0,14 -30,8 Z" fill="url(#${safeUid}-hat-sun)" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Central radiant sun medallion -->
          <circle cx="0" cy="-5" r="8" fill="#f97316" stroke="#7c2d12" stroke-width="2"/>
          <path d="M0,-11 L1.8,-6.8 L6.2,-6.2 L2.8,-3.2 L3.8,1.2 L0,-1 L-3.8,1.2 L-2.8,-3.2 L-6.2,-6.2 L-1.8,-6.8 Z" fill="#fef9c3"/>
          <!-- Side cyan star gems -->
          <circle cx="-17" cy="2" r="3.2" fill="#38bdf8" stroke="#0369a1" stroke-width="1.4"/>
          <circle cx="17" cy="2" r="3.2" fill="#38bdf8" stroke="#0369a1" stroke-width="1.4"/>
          <!-- Tiny outer twinkling stars -->
          <path d="M-34,-26 L-33,-23.5 L-30.5,-22.5 L-33,-21.5 L-34,-19 L-35,-21.5 L-37.5,-22.5 L-35,-23.5 Z" fill="#fef08a"/>
          <path d="M34,-26 L35,-23.5 L37.5,-22.5 L35,-21.5 L34,-19 L33,-21.5 L30.5,-22.5 L33,-23.5 Z" fill="#fef08a"/>
        </g>
      `;

    default:
      return '';
  }
}

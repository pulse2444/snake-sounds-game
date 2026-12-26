// Reusable expressive SVG Sammy the Snake & unlockable hat renderer

let _sammyUid = 0;

export function renderSammySVG({ hat = 'none', mood = 'happy', className = 'sammy-svg' } = {}) {
  const uid = `sm${++_sammyUid}`;
  const hatMarkup = getHatMarkup(hat);
  const mouthMarkup = getMouthMarkup(mood);
  const eyesMarkup = getEyesMarkup(mood);
  const bodyColors = hat === 'cape'
    ? { cape: '<path d="M46 112 Q28 158 18 192 Q66 178 96 196 Q116 174 106 112 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="3" stroke-linejoin="round"/><path d="M48 116 Q38 152 28 182" stroke="#fca5a5" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.55"/>' }
    : { cape: '' };

  return `
    <svg class="${className} sammy-mood-${mood}" viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sammy the Snake">
      <defs>
        <linearGradient id="${uid}-body" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#34d399"/>
          <stop offset="55%" stop-color="#10b981"/>
          <stop offset="100%" stop-color="#059669"/>
        </linearGradient>
        <linearGradient id="${uid}-belly" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="100%" stop-color="#fde047"/>
        </linearGradient>
      </defs>

      <!-- Soft ground shadow -->
      <ellipse cx="102" cy="202" rx="64" ry="12" fill="rgba(15, 23, 42, 0.12)"/>

      ${bodyColors.cape}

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

      <!-- Sammy's Head -->
      <g class="sammy-head">
        <ellipse cx="99" cy="74" rx="44" ry="37" fill="url(#${uid}-body)" stroke="#065f46" stroke-width="4"/>
        <!-- Soft top highlight -->
        <ellipse cx="86" cy="50" rx="18" ry="8" fill="#6ee7b7" opacity="0.55" transform="rotate(-12 86 50)"/>
        <!-- Rosy cheeks -->
        <ellipse cx="68" cy="82" rx="9" ry="5.5" fill="#fb7185" opacity="0.48"/>
        <ellipse cx="130" cy="82" rx="9" ry="5.5" fill="#fb7185" opacity="0.48"/>
        ${eyesMarkup}
        ${mouthMarkup}
        <!-- Tiny nostrils -->
        <circle cx="93" cy="77" r="2.2" fill="#065f46"/>
        <circle cx="105" cy="77" r="2.2" fill="#065f46"/>
        ${hatMarkup}
      </g>

      <!-- Cheer sparkles (visible during celebrate mood) -->
      <g class="sammy-sparkles">
        <path d="M36 48 L39 40 L42 48 L50 51 L42 54 L39 62 L36 54 L28 51 Z" fill="#fbbf24"/>
        <path d="M162 42 L164.5 35 L167 42 L174 44.5 L167 47 L164.5 54 L162 47 L155 44.5 Z" fill="#38bdf8"/>
        <path d="M160 88 L162 83 L164 88 L169 90 L164 92 L162 97 L160 92 L155 90 Z" fill="#f43f5e"/>
      </g>
    </svg>
  `;
}

function getEyesMarkup(mood) {
  if (mood === 'celebrate' || mood === 'cheer') {
    return `
      <g class="sammy-eyes">
        <path d="M74 68 Q83 56 92 68" stroke="#064e3b" stroke-width="5" stroke-linecap="round" fill="none"/>
        <path d="M106 68 Q115 56 124 68" stroke="#064e3b" stroke-width="5" stroke-linecap="round" fill="none"/>
      </g>
    `;
  }
  return `
    <g class="sammy-eyes">
      <circle cx="82" cy="64" r="11" fill="#ffffff" stroke="#065f46" stroke-width="3"/>
      <circle cx="116" cy="64" r="11" fill="#ffffff" stroke="#065f46" stroke-width="3"/>
      <circle cx="84" cy="64" r="5.5" fill="#0f172a"/>
      <circle cx="118" cy="64" r="5.5" fill="#0f172a"/>
      <circle cx="86" cy="61" r="2.2" fill="#ffffff"/>
      <circle cx="120" cy="61" r="2.2" fill="#ffffff"/>
    </g>
  `;
}

function getMouthMarkup(mood) {
  if (mood === 'listen' || mood === 'hiss') {
    return `
      <!-- Cute smiling teeth + forked tongue hiss hint -->
      <path d="M84 89 Q99 95 114 89" stroke="#065f46" stroke-width="3.5" fill="#ffffff" stroke-linecap="round"/>
      <path d="M99 93 L99 102 M99 100 L95 106 M99 100 L103 106" stroke="#f43f5e" stroke-width="2.8" stroke-linecap="round" fill="none" class="sammy-tongue-hiss"/>
    `;
  }
  if (mood === 'celebrate' || mood === 'cheer') {
    return `
      <path d="M80 86 Q99 107 118 86 Z" fill="#f43f5e" stroke="#065f46" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M86 87 Q99 93 112 87" fill="#ffffff"/>
    `;
  }
  if (mood === 'nudge') {
    return `
      <path d="M85 90 Q99 98 113 90" stroke="#065f46" stroke-width="3.8" stroke-linecap="round" fill="none"/>
    `;
  }
  return `
    <path d="M81 86 Q99 102 117 86" stroke="#065f46" stroke-width="4" stroke-linecap="round" fill="none"/>
  `;
}

function getHatMarkup(hat) {
  switch (hat) {
    case 'party':
      return `
        <g transform="translate(99, 39) rotate(-8)">
          <polygon points="0,-34 -22,6 22,6" fill="#f43f5e" stroke="#9f1239" stroke-width="3" stroke-linejoin="round"/>
          <path d="M-14,-8 L14,-8 M-8,-19 L8,-19" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="0" cy="-36" r="7" fill="#fbbf24" stroke="#b45309" stroke-width="2.5"/>
        </g>
      `;
    case 'sunglasses':
      return `
        <g>
          <rect x="65" y="54" width="30" height="20" rx="7" fill="#0f172a" stroke="#fbbf24" stroke-width="3"/>
          <rect x="103" y="54" width="30" height="20" rx="7" fill="#0f172a" stroke="#fbbf24" stroke-width="3"/>
          <path d="M95 62 L103 62" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M71 59 L79 59 L74 68" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
          <path d="M109 59 L117 59 L112 68" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
        </g>
      `;
    case 'crown':
      return `
        <g transform="translate(99, 38)">
          <polygon points="-28,6 -32,-18 -14,-4 0,-26 14,-4 32,-18 28,6" fill="#fbbf24" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="0" cy="-2" r="4" fill="#f43f5e"/>
          <circle cx="-15" cy="-1" r="3.2" fill="#0ea5e9"/>
          <circle cx="15" cy="-1" r="3.2" fill="#10b981"/>
        </g>
      `;
    case 'pirate':
      return `
        <g transform="translate(99, 37)">
          <path d="M-40,6 Q-12,-28 0,-20 Q12,-28 40,6 Q0,16 -40,6 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
          <path d="M-34,4 Q0,12 34,4" stroke="#fbbf24" stroke-width="3" fill="none"/>
          <circle cx="0" cy="-7" r="6" fill="#f8fafc"/>
          <path d="M-6,-2 L6,-12 M6,-2 L-6,-12" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/>
        </g>
      `;
    case 'astronaut':
      return `
        <g>
          <circle cx="99" cy="70" r="50" fill="rgba(186,230,253,0.22)" stroke="#e2e8f0" stroke-width="5"/>
          <circle cx="99" cy="70" r="47" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
          <path d="M62 46 Q74 30 98 28" stroke="#ffffff" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.7"/>
          <rect x="64" y="106" width="70" height="10" rx="5" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/>
        </g>
      `;
    case 'wizard':
      return `
        <g transform="translate(99, 41)">
          <ellipse cx="0" cy="4" rx="44" ry="10" fill="#5b21b6" stroke="#3b0764" stroke-width="3"/>
          <polygon points="0,-42 -26,4 26,4" fill="#7c3aed" stroke="#3b0764" stroke-width="3" stroke-linejoin="round"/>
          <path d="M-2,-24 L0,-20 L4,-20 L1,-17 L2,-13 L-2,-15 L-5,-13 L-4,-17 L-7,-20 L-3,-20 Z" fill="#fde047"/>
          <circle cx="10" cy="-7" r="2.8" fill="#fde047"/>
          <circle cx="-11" cy="-5" r="2.2" fill="#38bdf8"/>
        </g>
      `;
    case 'cape':
      return `
        <g transform="translate(99, 39)">
          <polygon points="-14,-4 -4,-14 6,-4 16,-14 14,-2 -14,-2" fill="#fbbf24" stroke="#b45309" stroke-width="2" stroke-linejoin="round"/>
        </g>
      `;
    default:
      return '';
  }
}

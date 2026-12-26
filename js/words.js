export const DECKS = [
  {
    id: 'initial',
    label: 'Start of Word',
    shortLabel: 'Start /s/',
    badge: 's__',
    description: 'Snake sound first!',
    exampleWord: 'sun',
    exampleImage: 'assets/cards/sun.png',
    color: '#10b981',
    bg: '#ecfdf5',
    border: '#6ee7b7',
    accentDark: '#047857',
  },
  {
    id: 'medial',
    label: 'Middle of Word',
    shortLabel: 'Middle /s/',
    badge: '_s_',
    description: 'Snake hides in the middle!',
    exampleWord: 'dinosaur',
    exampleImage: 'assets/cards/dinosaur.png',
    color: '#0ea5e9',
    bg: '#f0f9ff',
    border: '#7dd3fc',
    accentDark: '#0369a1',
  },
  {
    id: 'final',
    label: 'End of Word',
    shortLabel: 'End /s/',
    badge: '__s',
    description: 'Snake hiss at the end!',
    exampleWord: 'bus',
    exampleImage: 'assets/cards/bus.png',
    color: '#f97316',
    bg: '#fff7ed',
    border: '#fdba74',
    accentDark: '#c2410c',
  },
  {
    id: 'all',
    label: 'Mix All 27!',
    shortLabel: 'All 27',
    badge: '★ s ★',
    description: 'A fun surprise mix!',
    exampleWord: 'castle',
    exampleImage: 'assets/cards/castle.png',
    color: '#8b5cf6',
    bg: '#f5f3ff',
    border: '#c4b5fd',
    accentDark: '#6d28d9',
  },
];

export const WORDS = [
  // Initial /s/
  {
    id: 'sun',
    word: 'sun',
    deck: 'initial',
    image: 'assets/cards/sun.png',
    parts: [{ t: 's', s: true }, { t: 'un', s: false }],
    cue: 'Say it naturally with a crisp start: sun!',
  },
  {
    id: 'sink',
    word: 'sink',
    deck: 'initial',
    image: 'assets/cards/sink.png',
    parts: [{ t: 's', s: true }, { t: 'ink', s: false }],
    cue: 'Quick crisp snake right at the start!',
  },
  {
    id: 'sick',
    word: 'sick',
    deck: 'initial',
    image: 'assets/cards/sick.png',
    parts: [{ t: 's', s: true }, { t: 'ick', s: false }],
    cue: 'Tongue behind bottom teeth — crisp and clear!',
  },
  {
    id: 'same',
    word: 'same',
    deck: 'initial',
    image: 'assets/cards/same.png',
    parts: [{ t: 's', s: true }, { t: 'ame', s: false }],
    cue: 'Send dry air straight out the center!',
  },
  {
    id: 'sit',
    word: 'sit',
    deck: 'initial',
    image: 'assets/cards/sit.png',
    parts: [{ t: 's', s: true }, { t: 'it', s: false }],
    cue: 'Little smiling teeth and a clean S!',
  },
  {
    id: 'sing',
    word: 'sing',
    deck: 'initial',
    image: 'assets/cards/sing.png',
    parts: [{ t: 's', s: true }, { t: 'ing', s: false }],
    cue: 'Say it bright and crisp: sing!',
  },
  {
    id: 'sad',
    word: 'sad',
    deck: 'initial',
    image: 'assets/cards/sad.png',
    parts: [{ t: 's', s: true }, { t: 'ad', s: false }],
    cue: 'Start crisp right through the middle!',
  },
  {
    id: 'see',
    word: 'see',
    deck: 'initial',
    image: 'assets/cards/see.png',
    parts: [{ t: 's', s: true }, { t: 'ee', s: false }],
    cue: 'Smile gently for a clear center S!',
  },
  {
    id: 'sock',
    word: 'sock',
    deck: 'initial',
    image: 'assets/cards/sock.png',
    parts: [{ t: 's', s: true }, { t: 'ock', s: false }],
    cue: 'Center air right at the start: sock!',
  },

  // Medial /s/
  {
    id: 'icing',
    word: 'icing',
    deck: 'medial',
    image: 'assets/cards/icing.png',
    parts: [{ t: 'i', s: false }, { t: 'c', s: true }, { t: 'ing', s: false }],
    cue: 'The "c" makes a crisp snake sound in the middle!',
  },
  {
    id: 'whistle',
    word: 'whistle',
    deck: 'medial',
    image: 'assets/cards/whistle.png',
    parts: [{ t: 'whi', s: false }, { t: 's', s: true }, { t: 'tle', s: false }],
    cue: 'Slip in a clean center S right in the middle!',
  },
  {
    id: 'listen',
    word: 'listen',
    deck: 'medial',
    image: 'assets/cards/listen.png',
    parts: [{ t: 'li', s: false }, { t: 's', s: true }, { t: 'ten', s: false }],
    cue: 'Listen for that crisp middle snake sound!',
  },
  {
    id: 'castle',
    word: 'castle',
    deck: 'medial',
    image: 'assets/cards/castle.png',
    parts: [{ t: 'ca', s: false }, { t: 's', s: true }, { t: 'tle', s: false }],
    cue: 'Clean center S right in the middle of castle!',
  },
  {
    id: 'person',
    word: 'person',
    deck: 'medial',
    image: 'assets/cards/person.png',
    parts: [{ t: 'per', s: false }, { t: 's', s: true }, { t: 'on', s: false }],
    cue: 'Tuck your tongue tip down for the middle S!',
  },
  {
    id: 'pencil',
    word: 'pencil',
    deck: 'medial',
    image: 'assets/cards/pencil.png',
    parts: [{ t: 'pen', s: false }, { t: 'c', s: true }, { t: 'il', s: false }],
    cue: 'The "c" makes a crisp snake sound in pencil!',
  },
  {
    id: 'inside',
    word: 'inside',
    deck: 'medial',
    image: 'assets/cards/inside.png',
    parts: [{ t: 'in', s: false }, { t: 's', s: true }, { t: 'ide', s: false }],
    cue: 'Center air right in the middle of inside!',
  },
  {
    id: 'outside',
    word: 'outside',
    deck: 'medial',
    image: 'assets/cards/outside.png',
    parts: [{ t: 'out', s: false }, { t: 's', s: true }, { t: 'ide', s: false }],
    cue: 'Smile and pop a crisp S in outside!',
  },
  {
    id: 'dinosaur',
    word: 'dinosaur',
    deck: 'medial',
    image: 'assets/cards/dinosaur.png',
    parts: [{ t: 'dino', s: false }, { t: 's', s: true }, { t: 'aur', s: false }],
    cue: 'Keep the middle S crisp and clear in dinosaur!',
  },

  // Final /s/
  {
    id: 'ice',
    word: 'ice',
    deck: 'final',
    image: 'assets/cards/ice.png',
    parts: [{ t: 'i', s: false }, { t: 'c', s: true }, { t: 'e', s: false }],
    cue: 'Finish with a crisp frosty S!',
  },
  {
    id: 'yes',
    word: 'yes',
    deck: 'final',
    image: 'assets/cards/yes.png',
    parts: [{ t: 'ye', s: false }, { t: 's', s: true }],
    cue: 'Big thumbs up — crisp S at the end!',
  },
  {
    id: 'kiss',
    word: 'kiss',
    deck: 'final',
    image: 'assets/cards/kiss.png',
    parts: [{ t: 'ki', s: false }, { t: 'ss', s: true }],
    cue: 'Neat, dry center S right at the end!',
  },
  {
    id: 'nice',
    word: 'nice',
    deck: 'final',
    image: 'assets/cards/nice.png',
    parts: [{ t: 'ni', s: false }, { t: 'c', s: true }, { t: 'e', s: false }],
    cue: 'End nice and crisp right out the center!',
  },
  {
    id: 'dice',
    word: 'dice',
    deck: 'final',
    image: 'assets/cards/dice.png',
    parts: [{ t: 'di', s: false }, { t: 'c', s: true }, { t: 'e', s: false }],
    cue: 'Finish dice with a crisp little S!',
  },
  {
    id: 'house',
    word: 'house',
    deck: 'final',
    image: 'assets/cards/house.png',
    parts: [{ t: 'hou', s: false }, { t: 's', s: true }, { t: 'e', s: false }],
    cue: 'Sneak a crisp S out the front door!',
  },
  {
    id: 'mouse',
    word: 'mouse',
    deck: 'final',
    image: 'assets/cards/mouse.png',
    parts: [{ t: 'mou', s: false }, { t: 's', s: true }, { t: 'e', s: false }],
    cue: 'A tiny crisp S right at the end!',
  },
  {
    id: 'bus',
    word: 'bus',
    deck: 'final',
    image: 'assets/cards/bus.png',
    parts: [{ t: 'bu', s: false }, { t: 's', s: true }],
    cue: 'Finish strong and crisp: bus!',
  },
  {
    id: 'horse',
    word: 'horse',
    deck: 'final',
    image: 'assets/cards/horse.png',
    parts: [{ t: 'hor', s: false }, { t: 's', s: true }, { t: 'e', s: false }],
    cue: 'End horse with a clean center S!',
  },
];

export const PRAISE_PHRASES = [
  'Sssss-uper!',
  'Awesome snake sound!',
  'Great center air!',
  'Way to go!',
  'You nailed it!',
  'Sammy loves that S!',
  'Shiny crisp hiss!',
  'Brilliant job!',
  'Superstar snake!',
  'Spot-on tongue!',
];

export const WORD_COMPLETE_PHRASES = [
  'All coins earned! Amazing!',
  'You filled the card!',
  'Crisp and clear! Superstar!',
  'High five, snake star!',
];

export const GENTLE_HINTS = {
  soft: [
    'Almost! Hide your tongue behind your bottom teeth for a crisp S!',
    'Nice try! Gently smile and pop out a bright little snake sound!',
    'So close! Let Sammy hear that clear center S inside the word!',
  ],
  wet: [
    'A little splashy! Keep the air dry and skinny right through the CENTER!',
    'Ooh, sneaky side air! Push a crisp snake sound straight out the middle!',
    'Almost! Smile tight so the air stays right in the center — not the sides!',
  ],
  side: [
    'A little splashy! Keep the air dry and skinny right through the CENTER!',
    'Almost there! Point your finger to the middle for a crisp center S!',
    'Keep the sides cozy and let air sneak out the front center!',
  ],
};

export const COIN_COLORS = [
  { name: 'ruby', fill: '#f43f5e', light: '#fda4af', dark: '#be123c', rim: '#fbbf24' },
  { name: 'amber', fill: '#f59e0b', light: '#fde68a', dark: '#b45309', rim: '#fef08a' },
  { name: 'emerald', fill: '#10b981', light: '#6ee7b7', dark: '#047857', rim: '#fbbf24' },
  { name: 'sky', fill: '#0ea5e9', light: '#7dd3fc', dark: '#0369a1', rim: '#fde047' },
  { name: 'violet', fill: '#8b5cf6', light: '#c4b5fd', dark: '#6d28d9', rim: '#fbbf24' },
];

export const HATS = [
  { id: 'none', name: 'Classic Sammy', cost: 0, desc: 'Ready to hiss!' },
  { id: 'party', name: 'Party Hat', cost: 15, desc: 'Time to celebrate!' },
  { id: 'sunglasses', name: 'Cool Shades', cost: 30, desc: 'Sssss-super cool!' },
  { id: 'crown', name: 'Royal Crown', cost: 45, desc: 'King of Snake Sounds!' },
  { id: 'pirate', name: 'Pirate Hat', cost: 60, desc: 'Ahoy, treasure!' },
  { id: 'astronaut', name: 'Space Helmet', cost: 75, desc: 'Out of this world!' },
  { id: 'wizard', name: 'Wizard Hat', cost: 90, desc: 'Magical S spells!' },
  { id: 'cape', name: 'Super Cape', cost: 120, desc: 'Ultimate S Hero!' },
];

export function getWordsByDeck(deckId) {
  if (deckId === 'all') return [...WORDS];
  return WORDS.filter((w) => w.deck === deckId);
}

export function getWordById(id) {
  return WORDS.find((w) => w.id === id) || null;
}

export function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

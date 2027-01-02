import {
  DECKS,
  COIN_COLORS,
  PRAISE_PHRASES,
  WORD_COMPLETE_PHRASES,
  GENTLE_HINTS,
  getWordsByDeck,
  pickRandom,
  formatCharacterText,
} from './words.js';
import {
  CHARACTERS,
  ACCESSORY_SLOTS,
  ACCESSORIES,
  COSTUME_SETS,
  getCharacterById,
  getAccessoryById,
  getAllUnlockableItems,
  getNewlyUnlockedItems,
  getNextUnlock,
  getCostumeSetProgress,
  migrateEquippedFromLegacy,
  renderCharacterSVG,
} from './characters.js';
import {
  SnakeMicEngine,
  SoundFX,
  computeCustomCalibration,
  computeLearnedCalibration,
  extractCalibrationFingerprint,
  MIN_LEARNED_SAMPLES,
  MAX_LEARNED_SAMPLES,
} from './audio-engine.js';
import { renderMouthGuideSVG, WarmupBubbleGame } from './warmup.js';
import { MagneticWandGame } from './wand-game.js';

const STORAGE_KEY = 'sammy-snake-sounds-v1';

const DEFAULT_EQUIPPED = { hat: 'none', eyewear: 'none', outfit: 'none', flair: 'none' };

const DEFAULT_STATE = {
  totalCoins: 0,
  selectedCharacter: 'sammy',
  equipped: { ...DEFAULT_EQUIPPED },
  seenUnlockCount: 0,
  wordMastery: {}, // wordId -> times completed
  settings: {
    mode: 'practice',        // 'practice' | 'parentOnly'
    sensitivity: 'balanced', // 'easy' | 'balanced' | 'crisp'
    coinsPerWord: 5,
    wordsPerRound: 3,
    ttsEnabled: true,
    sfxEnabled: true,
    micDeviceId: '',
    autoLearnMic: true,
    tuneSpeaker: 'parent',   // 'parent' | 'child'
    liveProfile: { crisp: [], wet: [] },
    customCalibration: null, // { centroidCutoff, crispVsWetCutoff, upperVsWetCutoff, flutterMax, quality, message }
  },
};

function sanitizeLiveProfile(raw) {
  const cleanList = (arr) =>
    (Array.isArray(arr) ? arr : [])
      .filter((s) => s && typeof s.coreCentroidHz === 'number' && typeof s.coreCrispVsWetDb === 'number')
      .slice(-MAX_LEARNED_SAMPLES);
  return {
    crisp: cleanList(raw?.crisp),
    wet: cleanList(raw?.wet),
  };
}

function getUnlockedCount(totalCoins) {
  const coins = Number(totalCoins) || 0;
  return getAllUnlockableItems().filter((item) => item.cost <= coins).length;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    const totalCoins = Number(parsed.totalCoins) || 0;
    const migrated = migrateEquippedFromLegacy(parsed);
    const currentUnlocked = getUnlockedCount(totalCoins);
    return {
      totalCoins,
      selectedCharacter: migrated.selectedCharacter,
      equipped: { ...DEFAULT_EQUIPPED, ...migrated.equipped },
      seenUnlockCount:
        typeof parsed.seenUnlockCount === 'number' && Number.isFinite(parsed.seenUnlockCount)
          ? parsed.seenUnlockCount
          : currentUnlocked,
      wordMastery: parsed.wordMastery && typeof parsed.wordMastery === 'object' ? parsed.wordMastery : {},
      settings: {
        ...DEFAULT_STATE.settings,
        ...(parsed.settings || {}),
        tuneSpeaker: parsed.settings?.tuneSpeaker === 'child' ? 'child' : 'parent',
        liveProfile: sanitizeLiveProfile(parsed.settings?.liveProfile),
      },
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

const appState = loadState();
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(appState)); } catch {}
}

function getActiveCharacter() {
  return getCharacterById(appState.selectedCharacter);
}

const SLOT_IDS = ACCESSORY_SLOTS.map((s) => s.id);

function renderActiveSVG(mood = 'happy', overrides = {}) {
  const char = overrides.character ? getCharacterById(overrides.character) : getActiveCharacter();
  return renderCharacterSVG({
    character: char.id,
    hat: overrides.hat ?? appState.equipped.hat,
    eyewear: overrides.eyewear ?? appState.equipped.eyewear,
    outfit: overrides.outfit ?? appState.equipped.outfit,
    flair: overrides.flair ?? appState.equipped.flair,
    mood,
    className: overrides.className || 'sammy-svg',
  });
}

// Runtime session state
let currentView = 'home'; // 'home' | 'practice' | 'wand'
let activeDeckId = 'initial';
let activeStudioTab = 'hat'; // 'hat' | 'eyewear' | 'outfit' | 'flair'
let activeStudioFilter = 'all'; // 'all' | 'unlocked' | 'locked' | 'sets'
let roundWords = [];      // array of word objects
let roundCoins = [];      // array of earned counts matching roundWords
let wordIndex = 0;
let advancingTimer = null;
let sammyMood = 'happy';
let moodResetTimer = null;
let toastTimer = null;
let tuneState = { step: 'idle', crispSamples: [], wetSamples: [], targetCount: 3 };
let lastUtterance = null; // { result, timestamp, taggedKind: null | 'crisp' | 'wet' }
let lastMicAward = null;  // { timestamp, wordIndex }
let wakeLockSentinel = null;
let pendingWandCoins = 0;

const soundFX = new SoundFX();
soundFX.sfxEnabled = appState.settings.sfxEnabled;
soundFX.ttsEnabled = appState.settings.ttsEnabled;

let warmupGame = null;
let wandGame = null;

// DOM refs
const $ = (id) => document.getElementById(id);

const micEngine = new SnakeMicEngine({
  onFrame: handleMicFrame,
  onUtteranceResult: handleUtteranceResult,
  onGoodS: handleMicGoodS,
  onGentleNudge: handleMicNudge,
  onCalibration: handleMicCalibration,
  onMicTuneResult: handleMicTuneResult,
  onStateChange: handleMicStateChange,
  deviceId: appState.settings.micDeviceId || '',
});
micEngine.setSensitivity(appState.settings.sensitivity);
micEngine.setMode(appState.settings.mode);

function getActiveCalibration() {
  if (appState.settings.autoLearnMic) {
    const learned = computeLearnedCalibration(appState.settings.liveProfile);
    if (learned.ok) return learned;
  }
  return appState.settings.customCalibration || null;
}

function syncActiveCalibration() {
  micEngine.setCustomCalibration(getActiveCalibration());
  updateLearnUI();
  updateTuneUI();
}

micEngine.setCustomCalibration(getActiveCalibration());

// ==================== SCREEN WAKE LOCK & AUDIO RESUME ====================
function shouldHoldWakeLock() {
  const warmupOpen = $('modal-warmup') && !$('modal-warmup').classList.contains('hidden');
  return currentView === 'practice' || currentView === 'wand' || warmupOpen;
}

async function syncWakeLock() {
  if (!('wakeLock' in navigator) || document.visibilityState !== 'visible') return;
  try {
    if (shouldHoldWakeLock()) {
      if (!wakeLockSentinel) {
        wakeLockSentinel = await navigator.wakeLock.request('screen');
        wakeLockSentinel.addEventListener('release', () => {
          wakeLockSentinel = null;
        });
      }
    } else if (wakeLockSentinel) {
      const sentinel = wakeLockSentinel;
      wakeLockSentinel = null;
      await sentinel.release();
    }
  } catch {
    wakeLockSentinel = null;
  }
}

function resumeAudioContexts() {
  soundFX.resumeIfSuspended?.();
  micEngine.resumeIfSuspended?.();
}

// ==================== THEME & HELPERS ====================
function applyCharacterTheme(charObj = getActiveCharacter()) {
  const root = document.documentElement;
  root.style.setProperty('--buddy-color', charObj.color);
  root.style.setProperty('--buddy-bg', charObj.bg);
  root.style.setProperty('--buddy-border', charObj.border);
  root.style.setProperty('--buddy-dark', charObj.dark);
}

function formatEquippedSummary() {
  const names = [];
  for (const slot of SLOT_IDS) {
    const id = appState.equipped[slot];
    if (id && id !== 'none') {
      const item = getAccessoryById(slot, id);
      if (item && item.id !== 'none') names.push(item.name);
    }
  }
  return names.length > 0 ? `Wearing: ${names.join(' • ')}` : 'Ready to dress up!';
}

function formatUnlockNamesList(items) {
  const names = items.map((item) => item.name);
  if (names.length <= 1) return names[0] || '';
  if (names.length === 2) return `${names[0]} & ${names[1]}`;
  return `${names.slice(0, -1).join(', ')} & ${names[names.length - 1]}`;
}

function selectCharacter(charId) {
  const charObj = getCharacterById(charId);
  appState.selectedCharacter = charObj.id;
  saveState();
  applyCharacterTheme(charObj);
  if (warmupGame) {
    warmupGame.setCharacter(charObj);
  }
  soundFX.playButton();
  refreshAllCharacterSlots();
  updateHomeHeroCopy();
  renderBuddyPickerStrip();
  if (!$('modal-hats').classList.contains('hidden')) {
    renderDressUpStudio();
  }
  if (currentView === 'practice' && roundWords[wordIndex]) {
    setBubble(formatCharacterText('Say the word naturally — {name} listens for a crisp S!', charObj.name));
  }
}

// ==================== INITIALIZATION ====================
function init() {
  applyCharacterTheme();
  $('guide-svg-slot').innerHTML = renderMouthGuideSVG({ liveIdPrefix: 'mg' });
  syncSettingsUI();
  updateMicQualityUI(micEngine.getMicInfo());
  syncActiveCalibration();
  renderHome();
  bindEvents();
  refreshMicDeviceList();
  loadLanShareInfo();
}

function showView(name) {
  currentView = name;
  ['home', 'practice', 'wand'].forEach((v) => {
    $(`view-${v}`).classList.toggle('active', v === name);
  });
  if (name === 'practice') {
    micEngine.setMode(appState.settings.mode);
  }
  if (name !== 'wand' && wandGame) {
    wandGame.stop();
  }
  updateCoinCounters();
  syncWakeLock();
}

function updateCoinCounters() {
  $('home-total-coins').textContent = appState.totalCoins;
  $('practice-total-coins').textContent = appState.totalCoins;
  $('hats-coin-count').textContent = appState.totalCoins;
  updateUnlockIndicators();
}

function updateUnlockIndicators() {
  const unlockedCount = getUnlockedCount(appState.totalCoins);
  const hasNew = unlockedCount > appState.seenUnlockCount;
  const dot = $('new-unlock-dot');
  if (dot) dot.classList.toggle('hidden', !hasNew);

  const hint = $('hero-unlock-hint');
  if (hint) {
    if (hasNew) {
      hint.textContent = 'NEW!';
      hint.classList.remove('hidden');
    } else {
      const next = getNextUnlock(appState.totalCoins);
      const totalUnlockables = getAllUnlockableItems().length;
      if (next) {
        hint.textContent = `${next.remaining} to next`;
        hint.classList.remove('hidden');
      } else {
        hint.textContent = `All ${totalUnlockables}!`;
        hint.classList.remove('hidden');
      }
    }
  }
}

function showToast(msg, ms = 2400) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), ms);
}

function setSammyMood(mood, durationMs = 0) {
  sammyMood = mood;
  const slot = $('practice-sammy-slot');
  if (slot) slot.innerHTML = renderActiveSVG(mood);
  clearTimeout(moodResetTimer);
  if (durationMs > 0) {
    moodResetTimer = setTimeout(() => {
      sammyMood = 'happy';
      if (slot) slot.innerHTML = renderActiveSVG('happy');
    }, durationMs);
  }
}

function refreshAllCharacterSlots() {
  const homeSlot = $('home-sammy-slot');
  if (homeSlot) homeSlot.innerHTML = renderActiveSVG('happy');
  const practiceSlot = $('practice-sammy-slot');
  if (practiceSlot) practiceSlot.innerHTML = renderActiveSVG(sammyMood);
  const wandSlot = $('wand-sammy-slot');
  if (wandSlot) wandSlot.innerHTML = renderActiveSVG('celebrate');
  const hatsPreview = $('hats-preview');
  if (hatsPreview) hatsPreview.innerHTML = renderActiveSVG('happy');
}

function updateHomeHeroCopy() {
  const char = getActiveCharacter();
  const badge = $('hero-buddy-badge');
  if (badge) badge.textContent = char.title;
  const greeting = $('hero-greeting');
  if (greeting) {
    greeting.innerHTML = `Practice with <span class="s-glow">${char.name}!</span>`;
  }
  const summary = $('buddy-outfit-summary');
  if (summary) summary.textContent = formatEquippedSummary();
  const warmupTitle = $('warmup-title');
  if (warmupTitle) warmupTitle.textContent = `${char.name}'s Hiss Warm-Up`;
  const wandClosetBtn = $('btn-wand-hats');
  if (wandClosetBtn) wandClosetBtn.textContent = `${char.name}'s Closet`;
}

// ==================== HOME SCREEN ====================
function renderBuddyPickerStrip() {
  const strip = $('buddy-picker-strip');
  if (!strip) return;
  strip.innerHTML = CHARACTERS.map((char) => {
    const selected = char.id === appState.selectedCharacter;
    return `
      <button type="button" class="buddy-card ${selected ? 'selected' : ''}" data-buddy="${char.id}"
        aria-pressed="${selected}"
        style="--char-color:${char.color}; --char-bg:${char.bg}; --char-border:${char.border}; --char-dark:${char.dark};">
        ${selected ? '<span class="buddy-active-check" aria-hidden="true">✓</span>' : ''}
        ${renderCharacterSVG({
          character: char.id,
          hat: appState.equipped.hat,
          eyewear: appState.equipped.eyewear,
          outfit: appState.equipped.outfit,
          flair: appState.equipped.flair,
          mood: 'happy',
          className: 'sammy-svg',
        })}
        <span class="buddy-name">${char.name}</span>
        <span class="buddy-species">${char.species}</span>
      </button>
    `;
  }).join('');

  strip.querySelectorAll('.buddy-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectCharacter(btn.dataset.buddy);
    });
  });
}

function renderHome() {
  applyCharacterTheme();
  updateCoinCounters();
  updateHomeHeroCopy();
  refreshAllCharacterSlots();
  renderBuddyPickerStrip();

  const grid = $('deck-grid');
  grid.innerHTML = DECKS.map((deck) => {
    const words = getWordsByDeck(deck.id);
    const mastered = words.filter((w) => (appState.wordMastery[w.id] || 0) > 0).length;
    return `
      <button type="button" class="deck-card" data-deck="${deck.id}"
        style="--deck-bg:${deck.bg}; --deck-border:${deck.border}; --deck-dark:${deck.accentDark};">
        <span class="deck-badge">${deck.badge}</span>
        <img src="${deck.exampleImage}" alt="${deck.exampleWord}" class="deck-art" />
        <span class="deck-title">${deck.label}</span>
        <span class="deck-desc">${deck.description}</span>
        <span class="deck-stars">★ ${mastered}/${words.length} practiced</span>
      </button>
    `;
  }).join('');

  grid.querySelectorAll('.deck-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      soundFX.playButton();
      startDeckRound(btn.dataset.deck);
    });
  });
}

// ==================== PRACTICE ROUND ====================
function pickRoundWords(deckId, count) {
  const pool = [...getWordsByDeck(deckId)];
  pool.sort((a, b) => {
    const ma = appState.wordMastery[a.id] || 0;
    const mb = appState.wordMastery[b.id] || 0;
    return ma - mb + (Math.random() - 0.5) * 2.2;
  });
  return pool.slice(0, Math.min(count, pool.length));
}

function startDeckRound(deckId) {
  clearTimeout(advancingTimer);
  activeDeckId = deckId;
  roundWords = pickRoundWords(deckId, appState.settings.wordsPerRound);
  roundCoins = roundWords.map(() => 0);
  wordIndex = 0;

  const char = getActiveCharacter();
  showView('practice');
  renderRoundStrip();
  renderCurrentWord(true);
  setBubble(formatCharacterText('Say the word naturally — {name} listens for a crisp S!', char.name));
  setSammyMood('happy');
  resetClarityGauge();
}

function renderRoundStrip() {
  const strip = $('round-strip');
  const maxC = appState.settings.coinsPerWord;
  strip.innerHTML = roundWords.map((w, i) => {
    const c = roundCoins[i];
    const cls = i === wordIndex ? 'current' : c >= maxC ? 'done' : '';
    const dots = Array.from({ length: maxC }, (_, d) =>
      `<span class="round-dot ${d < c ? 'filled' : ''}"></span>`
    ).join('');
    return `
      <div class="round-chip ${cls}">
        <span>${w.word}</span>
        <span class="round-dots">${dots}</span>
      </div>
    `;
  }).join('');
}

function renderCurrentWord(autoSpeak = false) {
  const w = roundWords[wordIndex];
  if (!w) return;
  lastMicAward = null;
  const deck = DECKS.find((d) => d.id === w.deck) || DECKS[0];
  $('card-deck-badge').textContent = deck.shortLabel;
  $('card-img').src = w.image;
  $('card-img').alt = w.word;
  $('card-word').innerHTML = w.parts
    .map((p) => (p.s ? `<span class="s-letter">${p.t}</span>` : p.t))
    .join('');
  $('card-cue').textContent = w.cue;
  micEngine.setTargetPosition(w.deck);
  renderCoinSlots();
  renderRoundStrip();

  if (autoSpeak && appState.settings.ttsEnabled) {
    setTimeout(() => {
      if (currentView === 'practice') soundFX.speakWord(w.word, micEngine);
    }, 280);
  }
}

function renderCoinSlots() {
  const maxC = appState.settings.coinsPerWord;
  const earned = roundCoins[wordIndex] || 0;
  const wrap = $('coin-slots');
  wrap.innerHTML = Array.from({ length: maxC }, (_, i) => {
    const filled = i < earned;
    const col = COIN_COLORS[i % COIN_COLORS.length];
    return `
      <div class="coin-slot ${filled ? 'filled' : ''}"
        style="${filled ? `--coin-fill:${col.fill};--coin-light:${col.light};--coin-dark:${col.dark};--coin-rim:${col.rim};` : ''}">
        ${filled ? '★' : i + 1}
      </div>
    `;
  }).join('');
}

function setBubble(text, style = '') {
  const b = $('speech-bubble');
  b.textContent = text;
  b.className = `speech-bubble ${style}`.trim();
}

function awardCoin(source = 'manual') {
  if (currentView !== 'practice') return;
  const maxC = appState.settings.coinsPerWord;
  if (roundCoins[wordIndex] >= maxC) return;

  if (source === 'mic') {
    lastMicAward = { timestamp: performance.now(), wordIndex };
  } else {
    lastMicAward = null;
    recordParentVoiceTag('crisp');
  }

  const char = getActiveCharacter();
  const newCount = ++roundCoins[wordIndex];
  const card = $('word-card');
  card.classList.remove('celebrate');
  void card.offsetWidth;
  card.classList.add('celebrate');

  renderCoinSlots();
  renderRoundStrip();
  soundFX.playCoinDrop(newCount - 1);
  micEngine.muteFor(950);

  if (newCount >= maxC) {
    const w = roundWords[wordIndex];
    appState.wordMastery[w.id] = (appState.wordMastery[w.id] || 0) + 1;
    saveState();

    const praise = formatCharacterText(pickRandom(WORD_COMPLETE_PHRASES), char.name);
    setBubble(praise, 'cheer');
    setSammyMood('celebrate', 1600);
    soundFX.playWordComplete();
    if (appState.settings.ttsEnabled && source === 'mic') {
      soundFX.speakPraise(praise, micEngine);
    }

    clearTimeout(advancingTimer);
    advancingTimer = setTimeout(() => {
      if (currentView !== 'practice') return;
      if (wordIndex + 1 < roundWords.length) {
        wordIndex++;
        renderCurrentWord(true);
        setBubble(`Next word! Try "${roundWords[wordIndex].word}"!`);
      } else {
        launchWandReward();
      }
    }, 1050);
  } else {
    const praise = formatCharacterText(pickRandom(PRAISE_PHRASES), char.name);
    setBubble(`${praise} (${newCount}/${maxC})`, 'cheer');
    setSammyMood('cheer', 900);
  }
}

function undoLastCoin() {
  if (currentView !== 'practice') return;
  clearTimeout(advancingTimer);
  lastMicAward = null;
  if (roundCoins[wordIndex] > 0) {
    roundCoins[wordIndex]--;
    renderCoinSlots();
    renderRoundStrip();
    setBubble("No worries! Let's try that one again!");
    setSammyMood('happy');
    soundFX.playButton();
  }
}

function recordParentVoiceTag(kind) {
  if (!appState.settings.autoLearnMic) return { saved: false, activated: false };
  if (!lastUtterance || performance.now() - lastUtterance.timestamp > 6500) {
    return { saved: false, activated: false };
  }
  const fp = extractCalibrationFingerprint(lastUtterance.result);
  if (!fp) return { saved: false, activated: false };
  if (lastUtterance.taggedKind === kind) return { saved: false, activated: false };

  const prevLearned = computeLearnedCalibration(appState.settings.liveProfile);
  const profile = sanitizeLiveProfile(appState.settings.liveProfile);

  // If parent corrected a previous tag on the same utterance, remove it from the opposite bucket
  if (lastUtterance.taggedKind && lastUtterance.taggedKind !== kind) {
    const opp = lastUtterance.taggedKind;
    if (profile[opp].length > 0) profile[opp].pop();
  }

  profile[kind].push(fp);
  if (profile[kind].length > MAX_LEARNED_SAMPLES) {
    profile[kind] = profile[kind].slice(-MAX_LEARNED_SAMPLES);
  }
  lastUtterance.taggedKind = kind;
  appState.settings.liveProfile = profile;
  saveState();

  const nextLearned = computeLearnedCalibration(profile);
  syncActiveCalibration();

  const activated = !prevLearned.ok && nextLearned.ok;
  if (activated) {
    showToast(`Child voice learned! (${profile.crisp.length} crisp · ${profile.wet.length} wet)`, 3400);
  }
  return { saved: true, activated, counts: { crisp: profile.crisp.length, wet: profile.wet.length } };
}

function markWetAttempt() {
  if (currentView !== 'practice') return;

  // If the mic just auto-awarded a false-positive coin within 4 seconds, undo it in the same tap
  let undidFalseCoin = false;
  if (
    lastMicAward &&
    lastMicAward.wordIndex === wordIndex &&
    performance.now() - lastMicAward.timestamp <= 4000 &&
    roundCoins[wordIndex] > 0
  ) {
    clearTimeout(advancingTimer);
    roundCoins[wordIndex]--;
    lastMicAward = null;
    undidFalseCoin = true;
    renderCoinSlots();
    renderRoundStrip();
  }

  const tagInfo = recordParentVoiceTag('wet');
  const char = getActiveCharacter();
  const msg = formatCharacterText(pickRandom(GENTLE_HINTS.wet), char.name);
  setBubble(msg, 'nudge');
  setSammyMood('nudge', 1400);
  soundFX.playButton();

  if (tagInfo.saved && !tagInfo.activated) {
    const hintEl = $('mic-feedback-hint');
    if (hintEl) {
      hintEl.textContent = undidFalseCoin
        ? `Undid false coin & learned wet sample (${tagInfo.counts.crisp} crisp · ${tagInfo.counts.wet} wet).`
        : `Learned wet sample (${tagInfo.counts.crisp} crisp · ${tagInfo.counts.wet} wet) — keep shaping that center S!`;
    }
  }
}

function skipWord() {
  if (currentView !== 'practice') return;
  clearTimeout(advancingTimer);
  const usedIds = new Set(roundWords.map((rw) => rw.id));
  const pool = getWordsByDeck(activeDeckId).filter((cw) => !usedIds.has(cw.id));
  if (pool.length > 0) {
    const replacement = pickRandom(pool);
    roundWords[wordIndex] = replacement;
    roundCoins[wordIndex] = 0;
  } else if (wordIndex + 1 < roundWords.length) {
    wordIndex++;
  }
  renderCurrentWord(true);
  setBubble(`Let's try "${roundWords[wordIndex].word}"!`);
  soundFX.playButton();
}

// ==================== MAGNETIC WAND REWARD ====================
function launchWandReward() {
  const earnedThisRound = roundCoins.reduce((sum, c) => sum + c, 0);
  pendingWandCoins = Math.max(earnedThisRound, roundWords.length * appState.settings.coinsPerWord);

  $('wand-done-overlay').classList.add('hidden');
  $('btn-wand-drop-fallback').classList.add('hidden');
  showView('wand');

  if (!wandGame) {
    wandGame = new MagneticWandGame($('wand-canvas'), {
      soundFX,
      onAllCollected: () => {
        $('btn-wand-drop-fallback').classList.remove('hidden');
        if (appState.settings.ttsEnabled) {
          soundFX.speakPraise('Awesome! Bring your coins to the treasure chest!', micEngine);
        }
      },
      onChestComplete: () => {
        $('btn-wand-drop-fallback').classList.add('hidden');
        const beforeCoins = appState.totalCoins;
        const awarded = pendingWandCoins;
        pendingWandCoins = 0;
        appState.totalCoins += awarded;
        saveState();
        updateCoinCounters();

        const char = getActiveCharacter();
        const newlyUnlocked = getNewlyUnlockedItems(beforeCoins, appState.totalCoins);
        $('wand-done-title').textContent = `${char.name} Found Treasure!`;
        $('wand-done-detail').textContent = `You picked up ${awarded} shiny magnetic coins! Total treasure: ${appState.totalCoins} coins.`;

        const banner = $('wand-unlock-banner');
        if (newlyUnlocked.length > 0) {
          soundFX.playUnlock?.();
          const titleText = newlyUnlocked.length === 1
            ? `New Treasure Unlocked: ${newlyUnlocked[0].name}!`
            : `${newlyUnlocked.length} New Treasures Unlocked! ${formatUnlockNamesList(newlyUnlocked)}`;
          const chips = newlyUnlocked.map((item) => {
            const slotMeta = ACCESSORY_SLOTS.find((s) => s.id === item.slot);
            const slotLabel = slotMeta ? slotMeta.label : item.slot;
            return `<span class="unlock-chip">★ ${item.name} <small>(${slotLabel})</small></span>`;
          }).join('');
          banner.innerHTML = `
            <div class="unlock-banner-title">${titleText}</div>
            <div class="unlock-chip-list">${chips}</div>
          `;
          banner.classList.remove('hidden');
        } else {
          banner.innerHTML = '';
          banner.classList.add('hidden');
        }

        const closetBtn = $('btn-wand-hats');
        if (closetBtn) closetBtn.textContent = `${char.name}'s Closet`;
        $('wand-sammy-slot').innerHTML = renderActiveSVG('celebrate');
        $('wand-done-overlay').classList.remove('hidden');
      },
    });
  }

  wandGame.start({
    roundWords,
    coinsPerWord: appState.settings.coinsPerWord,
  });
}

// ==================== MICROPHONE HANDLERS ====================
function resetClarityGauge() {
  const card = $('clarity-card');
  const badge = $('clarity-badge');
  const marker = $('clarity-marker');
  const metrics = $('clarity-metrics');
  if (!card || !badge || !marker) return;
  card.className = 'clarity-card';
  badge.textContent = micEngine.running ? 'Listening' : 'Ready';
  marker.classList.add('hidden');
  if (metrics) {
    metrics.textContent = '';
    metrics.classList.add('hidden');
  }
  card.querySelectorAll('.clarity-labels span').forEach((s) => s.classList.remove('lit'));
}

function updateClarityGauge(res) {
  const card = $('clarity-card');
  const badge = $('clarity-badge');
  const marker = $('clarity-marker');
  const metrics = $('clarity-metrics');
  if (!card || !badge || !marker) return;

  card.className = `clarity-card verdict-${res.verdict}`;
  const labelMap = { crisp: 'Crisp S!', wet: 'Splashy', soft: 'Soft' };
  badge.textContent = labelMap[res.verdict] || 'Ready';
  marker.classList.remove('hidden');
  const posPct = Math.max(6, Math.min(94, res.clarityScore));
  marker.style.left = `${posPct}%`;
  card.querySelectorAll('.clarity-labels span').forEach((s) => {
    s.classList.toggle('lit', s.dataset.zone === res.verdict);
  });
  if (metrics && res.hasFricative) {
    const sign = res.coreCrispVsWetDb > 0 ? '+' : '';
    const flutterNote = res.flutterRejected ? ' · wet flutter' : '';
    metrics.textContent = `Last: ${sign}${res.coreCrispVsWetDb} dB · ${res.coreCentroidHz.toLocaleString()} Hz${flutterNote}`;
    metrics.classList.remove('hidden');
  }
}

function updateMicQualityUI(info) {
  const card = $('mic-quality-card');
  const label = $('mic-quality-label');
  const detail = $('mic-quality-detail');
  if (!card || !label || !detail || !info) return;
  card.className = `mic-quality-card quality-${info.quality}`;
  label.textContent = info.label;
  detail.textContent = info.detail;
}

async function refreshMicDeviceList() {
  const select = $('select-mic-device');
  if (!select || !micEngine.listMicrophones) return;
  const devices = await micEngine.listMicrophones();
  const current = appState.settings.micDeviceId || '';
  const options = ['<option value="">Default Microphone</option>'];
  devices.forEach((d) => {
    const selected = d.deviceId === current ? 'selected' : '';
    const safeLabel = d.label.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const safeId = d.deviceId.replace(/"/g, '&quot;');
    options.push(`<option value="${safeId}" ${selected}>${safeLabel}</option>`);
  });
  select.innerHTML = options.join('');
}

async function loadLanShareInfo() {
  const card = $('lan-share-card');
  const list = $('lan-url-list');
  if (!card || !list) return;
  const host = window.location.hostname;
  const isLocalHost =
    host === 'localhost' ||
    host === '127.0.0.1' ||
    /^192\.168\.|^10\.|^172\.(1[6-9]|2\d|3[01])\./.test(host);
  if (!isLocalHost) return;
  try {
    const res = await fetch('/api/lan-info', { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    const lanIps = Array.isArray(data?.lanIps) ? data.lanIps : [];
    const httpsUrls = Array.isArray(data?.httpsUrls) && data.httpsUrls.length > 0
      ? data.httpsUrls
      : lanIps.map((ip) => `https://${ip}:${data?.httpsPort || 8443}`);
    if (lanIps.length === 0 || httpsUrls.length === 0) return;

    list.innerHTML = httpsUrls.map((url) => {
      const safe = String(url).replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      return `
        <button type="button" class="lan-copy-btn" data-copy-url="${safe}">
          <span>${safe}</span>
          <span class="lan-copy-tag">Copy</span>
        </button>
      `;
    }).join('');

    list.querySelectorAll('.lan-copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const url = btn.dataset.copyUrl;
        const tag = btn.querySelector('.lan-copy-tag');
        try {
          if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(url);
          } else {
            const ta = document.createElement('textarea');
            ta.value = url;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
          }
          if (tag) tag.textContent = 'Copied!';
          showToast(`Copied ${url}`);
          setTimeout(() => { if (tag) tag.textContent = 'Copy'; }, 1800);
        } catch {
          showToast(url, 4000);
        }
      });
    });

    card.classList.remove('hidden');
  } catch {
    // Static-hosted or endpoint unavailable — stay gracefully hidden
  }
}

function updateLearnUI() {
  const card = $('learn-card');
  const status = $('learn-status');
  const crispPill = $('learn-crisp-pill');
  const wetPill = $('learn-wet-pill');
  const clearBtn = $('btn-learn-clear');
  const chk = $('chk-auto-learn');
  if (!card || !status || !crispPill || !wetPill || !clearBtn) return;

  const profile = sanitizeLiveProfile(appState.settings.liveProfile);
  const crispN = profile.crisp.length;
  const wetN = profile.wet.length;
  const learned = computeLearnedCalibration(profile);
  const enabled = Boolean(appState.settings.autoLearnMic);

  if (chk) chk.checked = enabled;
  clearBtn.classList.toggle('hidden', crispN === 0 && wetN === 0);
  crispPill.textContent = crispN >= MIN_LEARNED_SAMPLES ? `Crisp: ${crispN} ✓` : `Crisp: ${crispN}/${MIN_LEARNED_SAMPLES}`;
  wetPill.textContent = wetN >= MIN_LEARNED_SAMPLES ? `Wet: ${wetN} ✓` : `Wet: ${wetN}/${MIN_LEARNED_SAMPLES}`;

  card.classList.toggle('learn-active', enabled && learned.ok);

  if (!enabled) {
    status.innerHTML = 'Paused — turn on to automatically learn your child\'s exact crisp vs. wet /s/ during play.';
  } else if (learned.ok) {
    status.innerHTML = `<strong>Active:</strong> ${learned.message} <span style="opacity:.8">(${learned.crispVsWetCutoff} dB / ${learned.centroidCutoff} Hz)</span>`;
  } else if (learned.inverted) {
    status.innerHTML = `<strong>Keep tagging:</strong> ${learned.message}`;
  } else {
    status.innerHTML = `Tap <strong>✓ Great S!</strong> or <strong>💧 Wet</strong> right after your child speaks — after <strong>${MIN_LEARNED_SAMPLES} of each</strong>, the mic locks onto his exact voice automatically (no fake lisps needed!).`;
  }
}

function updateTuneUI() {
  const status = $('tune-status');
  const startBtn = $('btn-tune-start');
  const cancelBtn = $('btn-tune-cancel');
  const resetBtn = $('btn-tune-reset');
  const progEl = $('tune-progress');
  if (!status || !startBtn || !cancelBtn || !resetBtn) return;

  const cal = appState.settings.customCalibration;
  const speaker = appState.settings.tuneSpeaker === 'child' ? 'child' : 'parent';
  const learnedActive = appState.settings.autoLearnMic && computeLearnedCalibration(appState.settings.liveProfile).ok;
  resetBtn.classList.toggle('hidden', !cal);

  const renderDots = (filled, total, isWet = false) =>
    Array.from({ length: total }, (_, i) =>
      `<span class="tune-dot ${isWet ? 'wet' : ''} ${i < filled ? 'filled' : ''}"></span>`
    ).join('');

  if (tuneState.step === 'crisp') {
    const n = tuneState.crispSamples.length;
    const total = tuneState.targetCount;
    status.innerHTML = `<strong>Step 1 of 2 (${n + 1}/${total}):</strong> Say a crisp, clear <strong>"sun"</strong> naturally…`;
    startBtn.textContent = `Listening for "sun" (${n + 1}/${total})…`;
    startBtn.disabled = true;
    cancelBtn.classList.remove('hidden');
    if (progEl) {
      progEl.innerHTML = renderDots(n, total, false);
      progEl.classList.remove('hidden');
    }
  } else if (tuneState.step === 'wet') {
    const n = tuneState.wetSamples.length;
    const total = tuneState.targetCount;
    const wetPrompt =
      speaker === 'parent'
        ? `Say a slightly slushy/side-air <strong>"sun"</strong> (not a deep "shhh")`
        : `Have him say <strong>"shoe"</strong> or <strong>"sheep"</strong> naturally`;
    status.innerHTML = `<strong>Step 2 of 2 (${n + 1}/${total}):</strong> ${wetPrompt}…`;
    startBtn.textContent = speaker === 'parent'
      ? `Listening for wet "sun" (${n + 1}/${total})…`
      : `Listening for "shoe" (${n + 1}/${total})…`;
    startBtn.disabled = true;
    cancelBtn.classList.remove('hidden');
    if (progEl) {
      progEl.innerHTML = renderDots(n, total, true);
      progEl.classList.remove('hidden');
    }
  } else {
    startBtn.textContent = cal ? 'Re-Tune to Your Mic (3+3 Words)' : 'Tune to Your Mic (3+3 Words)';
    startBtn.disabled = false;
    cancelBtn.classList.add('hidden');
    if (progEl) {
      progEl.innerHTML = '';
      progEl.classList.add('hidden');
    }
    if (cal) {
      const prefix = learnedActive ? 'Saved backup' : 'Active';
      status.innerHTML = `<strong>${prefix}:</strong> ${cal.message} <span style="opacity:.8">(${cal.crispVsWetCutoff} dB / ${cal.centroidCutoff} Hz)</span>`;
    } else if (speaker === 'parent') {
      status.innerHTML = 'Say 3 crisp <strong>sun</strong> and 3 slushy/side-air <strong>sun</strong> — automatically adds +350 Hz for a 5-year-old\'s voice.';
    } else {
      status.innerHTML = 'Have him say 3 crisp <strong>sun</strong> and 3 natural <strong>shoe</strong> / <strong>sheep</strong> words (no fake lisps needed).';
    }
  }
}

function handleMicFrame(m) {
  const dot = $('clarity-live-dot');
  if (dot) {
    dot.classList.toggle('active', !!m.isSpeech && !m.muted);
    dot.classList.toggle('crisp', !!m.isCrispS && !m.muted);
  }

  const mgAir = $('mg-center-air');
  if (mgAir) {
    const scale = 1 + (m.sibilanceScore / 100) * 0.22;
    mgAir.style.opacity = String(0.42 + (m.sibilanceScore / 100) * 0.58);
    mgAir.style.transform = `scale(${scale.toFixed(2)})`;
  }

  if (warmupGame && !$('modal-warmup').classList.contains('hidden')) {
    warmupGame.setMicMetrics(m);
  }

  const toPct = (db) => Math.max(0, Math.min(100, Math.round((db / 32) * 100)));
  $('dbg-low').style.width = `${toPct(m.voiceOverFloorDb)}%`;
  $('dbg-mid').style.width = `${toPct(m.wetOverFloorDb)}%`;
  $('dbg-high').style.width = `${toPct(m.crispOverFloorDb)}%`;
  $('dbg-centroid').textContent = `${m.centroidHz} Hz`;
  if (micEngine.running) {
    $('dbg-status').textContent = m.muted
      ? 'Mic paused briefly during speaker playback.'
      : m.isCrispS
        ? `Crisp /s/ burst (${m.crispVsWetDb > 0 ? '+' : ''}${m.crispVsWetDb} dB)`
        : m.isSideAir
          ? `Wet / side air (${m.crispVsWetDb > 0 ? '+' : ''}${m.crispVsWetDb} dB)`
          : m.isSpeech
            ? 'Hearing word…'
            : 'Listening quietly…';
  }
}

function handleUtteranceResult(res) {
  lastUtterance = { result: res, timestamp: performance.now(), taggedKind: null };
  if (currentView === 'practice') {
    updateClarityGauge(res);
  }
  const vEl = $('dbg-last-verdict');
  if (vEl) {
    const sign = res.coreCrispVsWetDb > 0 ? '+' : '';
    const uSign = res.coreUpperVsWetDb > 0 ? '+' : '';
    const extra = res.hasFricative
      ? ` · hi ${uSign}${res.coreUpperVsWetDb} dB · flt ${res.wetFlutter}`
      : '';
    const vText =
      res.verdict === 'crisp'
        ? `Crisp S! (${sign}${res.coreCrispVsWetDb} dB @ ${res.coreCentroidHz} Hz, ${res.durationMs} ms${extra})`
        : res.verdict === 'wet'
          ? `Wet / Splashy (${sign}${res.coreCrispVsWetDb} dB @ ${res.coreCentroidHz} Hz, ${res.durationMs} ms${extra})`
          : `Soft / Weak (${res.hasFricative ? `${sign}${res.coreCrispVsWetDb} dB${extra}` : 'no /s/ burst'})`;
    vEl.textContent = `Last word: ${vText}`;
  }
}

function handleMicGoodS() {
  if (currentView !== 'practice' || appState.settings.mode !== 'practice') return;
  awardCoin('mic');
}

function handleMicNudge(reason) {
  if (currentView !== 'practice' || appState.settings.mode !== 'practice') return;
  const char = getActiveCharacter();
  const msg = formatCharacterText(pickRandom(GENTLE_HINTS[reason] || GENTLE_HINTS.soft), char.name);
  setBubble(msg, 'nudge');
  setSammyMood('nudge', 1400);
}

function handleMicTuneResult(kind, result) {
  if (!result.hasFricative) {
    showToast("Didn't catch the S/Sh clearly — try saying it a little louder.");
    micEngine.captureCalibrationSample(kind);
    return;
  }
  const target = tuneState.targetCount || 3;
  if (kind === 'crisp') {
    tuneState.crispSamples.push(result);
    soundFX.playCoinDrop(tuneState.crispSamples.length - 1);
    if (tuneState.crispSamples.length < target) {
      updateTuneUI();
      setTimeout(() => {
        if (tuneState.step === 'crisp') micEngine.captureCalibrationSample('crisp');
      }, 250);
    } else {
      tuneState.step = 'wet';
      updateTuneUI();
      setTimeout(() => {
        if (tuneState.step === 'wet') micEngine.captureCalibrationSample('wet');
      }, 320);
    }
  } else if (kind === 'wet') {
    tuneState.wetSamples.push(result);
    soundFX.playCoinDrop(tuneState.wetSamples.length - 1);
    if (tuneState.wetSamples.length < target) {
      updateTuneUI();
      setTimeout(() => {
        if (tuneState.step === 'wet') micEngine.captureCalibrationSample('wet');
      }, 250);
    } else {
      const cal = computeCustomCalibration(tuneState.crispSamples, tuneState.wetSamples, {
        speaker: appState.settings.tuneSpeaker,
      });
      tuneState.step = 'idle';
      if (cal.ok) {
        appState.settings.customCalibration = cal;
        saveState();
        syncActiveCalibration();
        soundFX.playWordComplete();
        showToast(cal.message, 3600);
      } else {
        updateTuneUI();
      }
    }
  }
}

function handleMicCalibration({ calibrating }) {
  const char = getActiveCharacter();
  if (calibrating) {
    $('mic-feedback-hint').textContent = 'Shhh… learning the quiet room for a moment!';
    $('dbg-status').textContent = 'Calibrating room noise floor…';
  } else {
    $('mic-feedback-hint').textContent =
      appState.settings.mode === 'parentOnly'
        ? 'Live clarity meter ready! Parent awards coins with Space or Great S!.'
        : formatCharacterText('Speak words normally — {name} listens for a crisp center S!', char.name);
    $('dbg-status').textContent = 'Calibrated and listening!';
    if ($('clarity-badge') && $('clarity-badge').textContent === 'Ready') {
      $('clarity-badge').textContent = 'Listening';
    }
  }
}

function handleMicStateChange({ running, error, micInfo }) {
  const btns = [
    { el: $('btn-mic-toggle'), label: $('mic-btn-label'), on: 'Listening… (Tap to Stop)', off: 'Tap to Start Mic' },
    { el: $('btn-warmup-mic'), label: $('warmup-mic-label'), on: 'Listening…', off: 'Turn On Mic' },
  ];
  btns.forEach(({ el, label, on, off }) => {
    el.classList.toggle('listening', running);
    label.textContent = running ? on : off;
  });
  updateMicQualityUI(micInfo || micEngine.getMicInfo());
  if (running) {
    refreshMicDeviceList();
  }
  if (!running && tuneState.step !== 'idle') {
    tuneState.step = 'idle';
    updateTuneUI();
  }
  if (error) {
    $('mic-feedback-hint').textContent = error;
    $('dbg-status').textContent = error;
    showToast(error, 3800);
  } else if (!running) {
    $('mic-feedback-hint').textContent = '';
    $('dbg-status').textContent = 'Mic off — click Tap to Start Mic to inspect live levels.';
  }
}

async function toggleMic() {
  soundFX.playButton();
  if (micEngine.running) {
    micEngine.stop();
  } else {
    await micEngine.start();
  }
}

// ==================== MODALS: WARM-UP, DRESS-UP STUDIO, SETTINGS ====================
function openModal(id) {
  $(id).classList.remove('hidden');
  if (id === 'modal-warmup') startWarmup();
  if (id === 'modal-hats') {
    const unlockedCount = getUnlockedCount(appState.totalCoins);
    if (unlockedCount > appState.seenUnlockCount) {
      appState.seenUnlockCount = unlockedCount;
      saveState();
      updateUnlockIndicators();
    }
    renderDressUpStudio();
  }
  if (id === 'drawer-settings') {
    refreshMicDeviceList();
  }
  syncWakeLock();
}

function closeModal(id) {
  $(id).classList.add('hidden');
  if (id === 'modal-warmup' && warmupGame) {
    warmupGame.stop();
    micEngine.setMode(appState.settings.mode);
  }
  syncWakeLock();
}

function renderWarmupStars(count) {
  $('warmup-stars').innerHTML = Array.from({ length: 5 }, (_, i) =>
    `<span class="w-star ${i < count ? 'earned' : ''}">★</span>`
  ).join('');
}

function startWarmup() {
  const char = getActiveCharacter();
  const warmupTitle = $('warmup-title');
  if (warmupTitle) warmupTitle.textContent = `${char.name}'s Hiss Warm-Up`;
  renderWarmupStars(0);
  micEngine.setMode('warmup');
  if (!warmupGame) {
    warmupGame = new WarmupBubbleGame($('warmup-canvas'), {
      soundFX,
      onStarEarned: (count) => {
        renderWarmupStars(count);
      },
      onComplete: () => {
        showToast('Sssss-uper warm-up! You blew 5 golden stars!');
      },
    });
  }
  warmupGame.setCharacter(char);
  warmupGame.start();
}

function renderDressUpStudio() {
  const char = getActiveCharacter();
  updateCoinCounters();

  // Studio buddy selector pills
  const pillsEl = $('studio-buddy-pills');
  pillsEl.innerHTML = CHARACTERS.map((c) => {
    const active = c.id === char.id;
    return `
      <button type="button" class="studio-buddy-pill ${active ? 'active' : ''}" data-studio-buddy="${c.id}"
        role="tab" aria-selected="${active}"
        style="--char-color:${c.color}; --char-bg:${c.bg}; --char-border:${c.border}; --char-dark:${c.dark};">
        <span class="pill-color-dot" aria-hidden="true"></span>
        <span>${c.name}</span>
      </button>
    `;
  }).join('');
  pillsEl.querySelectorAll('.studio-buddy-pill').forEach((btn) => {
    btn.addEventListener('click', () => selectCharacter(btn.dataset.studioBuddy));
  });

  // Preview stage
  $('hats-preview').innerHTML = renderActiveSVG('happy');
  $('studio-buddy-name').textContent = char.name;
  $('studio-buddy-title').textContent = char.title;
  $('studio-buddy-tagline').textContent = char.tagline;

  // Next Unlock Progress Bar & Overall Progress Pill
  const next = getNextUnlock(appState.totalCoins);
  const progressLabel = $('unlock-progress-label');
  const progressMeta = $('unlock-progress-meta');
  const progressFill = $('unlock-progress-fill');
  const totalUnlockables = getAllUnlockableItems().length;
  const totalUnlockedCount = getUnlockedCount(appState.totalCoins);
  const progressPill = $('studio-progress-pill');
  if (progressPill) {
    progressPill.textContent = `${totalUnlockedCount} / ${totalUnlockables} Treasures`;
  }
  if (!next) {
    progressLabel.textContent = `All ${totalUnlockables} treasures unlocked!`;
    progressMeta.textContent = `${totalUnlockables}/${totalUnlockables}`;
    progressFill.style.width = '100%';
  } else {
    progressLabel.textContent = `Next: ${next.item.name}`;
    progressMeta.textContent = `${next.remaining} coins to go (${next.item.cost} total)`;
    progressFill.style.width = `${next.progressPct}%`;
  }

  // 4 Category Tabs with X/Y unlocked counters (excluding 'none')
  const tabsEl = $('studio-tabs');
  tabsEl.innerHTML = ACCESSORY_SLOTS.map((slot) => {
    const list = (ACCESSORIES[slot.id] || []).filter((item) => item.id !== 'none');
    const unlockedInSlot = list.filter((item) => appState.totalCoins >= item.cost).length;
    const active = slot.id === activeStudioTab && activeStudioFilter !== 'sets';
    return `
      <button type="button" class="studio-tab ${active ? 'active' : ''}" data-slot-tab="${slot.id}"
        role="tab" aria-selected="${active}">
        <span>${slot.label}</span>
        <span class="tab-count">${unlockedInSlot}/${list.length}</span>
      </button>
    `;
  }).join('');
  tabsEl.querySelectorAll('.studio-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStudioTab = btn.dataset.slotTab;
      if (activeStudioFilter === 'sets') {
        activeStudioFilter = 'all';
      }
      soundFX.playButton();
      renderDressUpStudio();
    });
  });

  // Filter Row (All / Unlocked / Locked / Sets)
  const filtersEl = $('studio-filters');
  if (filtersEl) {
    filtersEl.querySelectorAll('.studio-filter-btn').forEach((btn) => {
      const isAct = btn.dataset.filter === activeStudioFilter;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
      if (btn.dataset.filter === 'sets') {
        btn.textContent = `Sets (${COSTUME_SETS.length})`;
      }
    });
  }

  const filterCountEl = $('studio-filter-count');
  const gridEl = $('hats-grid');
  gridEl.classList.toggle('sets-grid', activeStudioFilter === 'sets');

  // Matching Armor & Costume Sets View
  if (activeStudioFilter === 'sets') {
    const setEntries = COSTUME_SETS.map((set) => ({
      set,
      progress: getCostumeSetProgress(set, appState.totalCoins),
    }));
    const completedSets = setEntries.filter((entry) => entry.progress.complete).length;
    if (filterCountEl) {
      filterCountEl.textContent = `${completedSets}/${COSTUME_SETS.length} full sets`;
    }

    gridEl.innerHTML = setEntries.map(({ set, progress }) => {
      const locked = progress.unlockedCount === 0;
      const unlockedIds = new Set(progress.unlockedItems.map((item) => item.id));
      const isEquipped = !locked && SLOT_IDS.every((slot) => {
        const expected = unlockedIds.has(set.items[slot]) ? set.items[slot] : 'none';
        return appState.equipped[slot] === expected;
      });
      const isLegendary = set.badge.toLowerCase().includes('legendary');
      const statusText = progress.complete
        ? (isEquipped ? 'Full Set Equipped!' : 'Full Set Ready!')
        : locked
          ? `First piece at ${progress.nextLockedItem?.cost ?? 0} coins`
          : `Next piece: ${progress.nextLockedItem?.cost ?? 0} coins`;
      const actionHint = progress.complete
        ? (isEquipped ? 'Wearing 4/4' : 'Tap to equip 4/4')
        : locked
          ? 'Keep earning coins!'
          : (isEquipped ? `Wearing ${progress.unlockedCount}/4` : `Tap to equip ${progress.unlockedCount}/4`);

      return `
        <button type="button"
          class="set-card set-theme-${set.theme} ${isLegendary ? 'set-legendary' : ''} ${locked ? 'locked' : ''} ${isEquipped ? 'equipped' : ''}"
          data-set-id="${set.id}" ${locked ? 'disabled' : ''}>
          ${locked && progress.nextLockedItem ? `<span class="lock-pill">🔒 ${progress.nextLockedItem.cost}</span>` : ''}
          <div class="set-preview">
            ${renderActiveSVG('happy', {
              hat: set.items.hat,
              eyewear: set.items.eyewear,
              outfit: set.items.outfit,
              flair: set.items.flair,
            })}
          </div>
          <div class="set-body">
            <div class="set-head-row">
              <span class="set-badge set-badge-${isLegendary ? 'legendary' : set.theme}">${set.badge}</span>
              <span class="set-progress-pill ${progress.complete ? 'complete' : ''}">${progress.unlockedCount}/${progress.totalCount} pieces unlocked</span>
            </div>
            <span class="set-name">${set.name}</span>
            <span class="set-desc">${set.desc}</span>
            <div class="set-foot-row">
              <span class="set-status ${progress.complete ? 'ready' : ''}">${statusText}</span>
              <span class="set-action-hint">${actionHint}</span>
            </div>
          </div>
        </button>
      `;
    }).join('');

    gridEl.querySelectorAll('.set-card:not(.locked)').forEach((btn) => {
      btn.addEventListener('click', () => {
        const set = COSTUME_SETS.find((s) => s.id === btn.dataset.setId);
        if (!set) return;
        const progress = getCostumeSetProgress(set, appState.totalCoins);
        if (progress.unlockedCount === 0) return;

        const unlockedIds = new Set(progress.unlockedItems.map((item) => item.id));
        const nextEquipped = { ...DEFAULT_EQUIPPED };
        for (const slot of SLOT_IDS) {
          const pieceId = set.items[slot];
          nextEquipped[slot] = unlockedIds.has(pieceId) ? pieceId : 'none';
        }
        appState.equipped = nextEquipped;
        saveState();

        if (progress.complete && soundFX.playUnlock) {
          soundFX.playUnlock();
        } else {
          soundFX.playButton();
        }

        refreshAllCharacterSlots();
        updateHomeHeroCopy();
        renderBuddyPickerStrip();
        renderDressUpStudio();

        if (progress.complete) {
          showToast(`Equipped ${set.name} (4/4)!`);
        } else {
          showToast(`Equipped ${progress.unlockedCount}/4 ${set.name} pieces — unlock the rest with coins!`);
        }
      });
    });
    return;
  }

  // Tile grid: preview each item directly on the active buddy with the other 3 slots preserved
  const allItems = ACCESSORIES[activeStudioTab] || [];
  const noneItem = allItems.find((item) => item.id === 'none');
  const realItems = allItems.filter((item) => item.id !== 'none');
  const unlockedReal = realItems.filter((item) => appState.totalCoins >= item.cost);
  const lockedReal = realItems.filter((item) => appState.totalCoins < item.cost);

  let itemsToRender = [];
  if (activeStudioFilter === 'unlocked') {
    itemsToRender = unlockedReal.length > 0 && noneItem ? [noneItem, ...unlockedReal] : unlockedReal;
  } else if (activeStudioFilter === 'locked') {
    itemsToRender = lockedReal;
  } else {
    itemsToRender = allItems;
  }

  if (filterCountEl) {
    if (activeStudioFilter === 'unlocked') {
      filterCountEl.textContent = `${unlockedReal.length} unlocked`;
    } else if (activeStudioFilter === 'locked') {
      filterCountEl.textContent = `${lockedReal.length} locked`;
    } else {
      filterCountEl.textContent = `${realItems.length} treasures`;
    }
  }

  if (itemsToRender.length === 0) {
    const emptyMsg = activeStudioFilter === 'unlocked'
      ? 'No unlocked treasures here yet — practice words to earn shiny coins!'
      : 'Every treasure in this category is unlocked! Great job!';
    gridEl.innerHTML = `<div class="studio-empty-state">${emptyMsg}</div>`;
    return;
  }

  gridEl.innerHTML = itemsToRender.map((item) => {
    const unlocked = appState.totalCoins >= item.cost;
    const equipped = appState.equipped[activeStudioTab] === item.id;
    const previewOverrides = { [activeStudioTab]: item.id };
    return `
      <button type="button" class="hat-tile ${unlocked ? '' : 'locked'} ${equipped ? 'equipped' : ''}"
        data-slot="${activeStudioTab}" data-item="${item.id}" ${unlocked ? '' : 'disabled'}>
        ${unlocked ? '' : `<span class="lock-pill">🔒 ${item.cost}</span>`}
        ${renderActiveSVG('happy', previewOverrides)}
        <span class="hat-name">${item.name}</span>
        <span class="hat-desc">${item.desc}</span>
        <span class="hat-cost ${unlocked ? 'owned' : ''}">
          ${equipped ? 'Wearing!' : unlocked ? 'Tap to wear' : `Need ${item.cost} coins`}
        </span>
      </button>
    `;
  }).join('');

  gridEl.querySelectorAll('.hat-tile:not(.locked)').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slot = btn.dataset.slot;
      const itemId = btn.dataset.item;
      appState.equipped[slot] = itemId;
      saveState();
      soundFX.playButton();
      refreshAllCharacterSlots();
      updateHomeHeroCopy();
      renderBuddyPickerStrip();
      renderDressUpStudio();
    });
  });
}

function surpriseMixOutfit() {
  const next = { ...DEFAULT_EQUIPPED };
  for (const slot of SLOT_IDS) {
    const unlockedReal = (ACCESSORIES[slot] || []).filter(
      (item) => item.id !== 'none' && appState.totalCoins >= item.cost
    );
    if (unlockedReal.length > 0) {
      next[slot] = pickRandom(unlockedReal).id;
    } else {
      next[slot] = 'none';
    }
  }
  appState.equipped = next;
  saveState();
  soundFX.playCoinDrop(2);
  refreshAllCharacterSlots();
  updateHomeHeroCopy();
  renderBuddyPickerStrip();
  renderDressUpStudio();
  const hasAny = SLOT_IDS.some((slot) => next[slot] !== 'none');
  const firstCost = getAllUnlockableItems()[0]?.cost ?? 5;
  showToast(hasAny ? 'Ta-da! Surprise outfit!' : `Earn ${firstCost} coins to unlock your first treasure!`);
}

function takeOffAllOutfit() {
  appState.equipped = { ...DEFAULT_EQUIPPED };
  saveState();
  soundFX.playButton();
  refreshAllCharacterSlots();
  updateHomeHeroCopy();
  renderBuddyPickerStrip();
  renderDressUpStudio();
}

function syncSettingsUI() {
  const setSeg = (id, value) => {
    $(id).querySelectorAll('button').forEach((btn) => {
      btn.classList.toggle('active', String(btn.dataset.value) === String(value));
    });
  };
  setSeg('seg-mode', appState.settings.mode);
  setSeg('seg-sensitivity', appState.settings.sensitivity);
  setSeg('seg-coins', appState.settings.coinsPerWord);
  setSeg('seg-words', appState.settings.wordsPerRound);
  setSeg('seg-tune-speaker', appState.settings.tuneSpeaker);
  $('chk-tts').checked = appState.settings.ttsEnabled;
  $('chk-sfx').checked = appState.settings.sfxEnabled;
  if ($('chk-auto-learn')) $('chk-auto-learn').checked = Boolean(appState.settings.autoLearnMic);
}

function bindSegmented(id, key, isNumber = false) {
  $(id).querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = isNumber ? Number(btn.dataset.value) : btn.dataset.value;
      appState.settings[key] = val;
      saveState();
      syncSettingsUI();
      soundFX.playButton();

      if (key === 'mode') micEngine.setMode(val);
      if (key === 'sensitivity') micEngine.setSensitivity(val);
      if (key === 'tuneSpeaker') updateTuneUI();
      if (key === 'coinsPerWord' && currentView === 'practice') {
        renderCoinSlots();
        renderRoundStrip();
      }
    });
  });
}

// ==================== EVENTS ====================
function bindEvents() {
  // Resume audio contexts cleanly on user pointer interaction / visibility return
  document.addEventListener('pointerdown', resumeAudioContexts, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      resumeAudioContexts();
      syncWakeLock();
    }
  });

  $('btn-open-guide').addEventListener('click', () => { soundFX.playButton(); openModal('modal-guide'); });
  $('btn-snake-tip').addEventListener('click', () => { soundFX.playButton(); openModal('modal-guide'); });
  $('btn-open-warmup').addEventListener('click', () => { soundFX.playButton(); openModal('modal-warmup'); });
  $('btn-open-hats').addEventListener('click', () => { soundFX.playButton(); openModal('modal-hats'); });
  $('btn-hero-dressup').addEventListener('click', () => { soundFX.playButton(); openModal('modal-hats'); });
  $('home-sammy-slot').addEventListener('click', () => { soundFX.playButton(); openModal('modal-hats'); });
  $('home-sammy-slot').addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      soundFX.playButton();
      openModal('modal-hats');
    }
  });
  $('btn-surprise-mix').addEventListener('click', surpriseMixOutfit);
  $('btn-take-off-all').addEventListener('click', takeOffAllOutfit);
  $('studio-filters')?.querySelectorAll('.studio-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStudioFilter = btn.dataset.filter || 'all';
      soundFX.playButton();
      renderDressUpStudio();
    });
  });

  $('btn-wand-hats').addEventListener('click', () => {
    soundFX.playButton();
    $('wand-done-overlay').classList.add('hidden');
    showView('home');
    renderHome();
    openModal('modal-hats');
  });

  $('btn-guide-to-warmup').addEventListener('click', () => {
    soundFX.playButton();
    closeModal('modal-guide');
    openModal('modal-warmup');
  });

  document.querySelectorAll('[data-open-settings]').forEach((btn) => {
    btn.addEventListener('click', () => { soundFX.playButton(); openModal('drawer-settings'); });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => { soundFX.playButton(); closeModal(btn.dataset.closeModal); });
  });

  ['modal-guide', 'modal-warmup', 'modal-hats', 'drawer-settings'].forEach((id) => {
    $(id).addEventListener('click', (ev) => {
      if (ev.target === $(id)) closeModal(id);
    });
  });

  // Home & navigation
  $('btn-practice-home').addEventListener('click', () => {
    soundFX.playButton();
    clearTimeout(advancingTimer);
    renderHome();
    showView('home');
  });
  $('btn-wand-home').addEventListener('click', () => {
    soundFX.playButton();
    renderHome();
    showView('home');
  });
  $('btn-play-more').addEventListener('click', () => {
    soundFX.playButton();
    $('wand-done-overlay').classList.add('hidden');
    startDeckRound(activeDeckId);
  });
  $('btn-wand-drop-fallback').addEventListener('click', () => {
    wandGame?.triggerChestDrop();
  });

  // Practice actions
  $('btn-hear-word').addEventListener('click', () => {
    const w = roundWords[wordIndex];
    if (w) soundFX.speakWord(w.word, micEngine);
  });
  $('btn-mic-toggle').addEventListener('click', toggleMic);
  $('btn-warmup-mic').addEventListener('click', toggleMic);
  $('btn-warmup-blow').addEventListener('click', () => warmupGame?.triggerManualBlow());

  $('btn-award-coin').addEventListener('click', () => awardCoin('manual'));
  $('btn-mark-wet')?.addEventListener('click', markWetAttempt);
  $('btn-undo-coin').addEventListener('click', undoLastCoin);
  $('btn-skip-word').addEventListener('click', skipWord);

  // Settings
  $('select-mic-device').addEventListener('change', async (e) => {
    const val = e.target.value || '';
    appState.settings.micDeviceId = val;
    saveState();
    await micEngine.setDeviceId(val);
    showToast('Microphone updated.');
  });
  bindSegmented('seg-mode', 'mode');
  bindSegmented('seg-sensitivity', 'sensitivity');
  bindSegmented('seg-coins', 'coinsPerWord', true);
  bindSegmented('seg-words', 'wordsPerRound', true);
  bindSegmented('seg-tune-speaker', 'tuneSpeaker');

  $('chk-auto-learn')?.addEventListener('change', (e) => {
    appState.settings.autoLearnMic = e.target.checked;
    saveState();
    syncActiveCalibration();
    showToast(e.target.checked ? 'Child voice auto-learning enabled.' : 'Child voice auto-learning paused.');
  });
  $('btn-learn-clear')?.addEventListener('click', () => {
    appState.settings.liveProfile = { crisp: [], wet: [] };
    saveState();
    syncActiveCalibration();
    showToast('Learned voice samples cleared.');
  });

  $('chk-tts').addEventListener('change', (e) => {
    appState.settings.ttsEnabled = e.target.checked;
    soundFX.ttsEnabled = e.target.checked;
    saveState();
  });
  $('chk-sfx').addEventListener('change', (e) => {
    appState.settings.sfxEnabled = e.target.checked;
    soundFX.sfxEnabled = e.target.checked;
    saveState();
  });
  $('btn-recalibrate').addEventListener('click', () => {
    if (!micEngine.running) {
      showToast('Turn on the microphone first to recalibrate!');
      return;
    }
    micEngine.recalibrate();
    showToast('Recalibrating quiet room…');
  });
  $('btn-tune-start').addEventListener('click', async () => {
    if (!micEngine.running) {
      const res = await micEngine.start();
      if (!res.ok) return;
      await new Promise((r) => setTimeout(r, 850));
    }
    tuneState = { step: 'crisp', crispSamples: [], wetSamples: [], targetCount: 3 };
    updateTuneUI();
    micEngine.captureCalibrationSample('crisp');
  });
  $('btn-tune-cancel').addEventListener('click', () => {
    tuneState = { step: 'idle', crispSamples: [], wetSamples: [], targetCount: 3 };
    micEngine.captureCalibrationSample(null);
    updateTuneUI();
  });
  $('btn-tune-reset').addEventListener('click', () => {
    appState.settings.customCalibration = null;
    saveState();
    syncActiveCalibration();
    showToast('Custom mic tuning cleared.');
  });
  $('btn-reset-progress').addEventListener('click', () => {
    if (!confirm('Reset all saved coins, word stars, and unlocked outfits?')) return;
    appState.totalCoins = 0;
    appState.equipped = { ...DEFAULT_EQUIPPED };
    appState.seenUnlockCount = 0;
    appState.wordMastery = {};
    activeStudioFilter = 'all';
    saveState();
    renderHome();
    if (!$('modal-hats').classList.contains('hidden')) {
      renderDressUpStudio();
    }
    showToast('Progress reset.');
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (ev) => {
    if (ev.target.tagName === 'INPUT' || ev.target.tagName === 'SELECT') return;
    const warmupOpen = !$('modal-warmup').classList.contains('hidden');
    if (ev.code === 'Space') {
      if (warmupOpen) {
        ev.preventDefault();
        warmupGame?.triggerManualBlow();
      } else if (currentView === 'practice') {
        ev.preventDefault();
        awardCoin('manual');
      } else if (currentView === 'wand') {
        ev.preventDefault();
        wandGame?.triggerChestDrop();
      }
    } else if (ev.code === 'KeyW' && currentView === 'practice') {
      ev.preventDefault();
      markWetAttempt();
    } else if (ev.code === 'Backspace' && currentView === 'practice') {
      ev.preventDefault();
      undoLastCoin();
    } else if (ev.code === 'Escape') {
      ['modal-guide', 'modal-warmup', 'modal-hats', 'drawer-settings'].forEach((id) => {
        if (!$(id).classList.contains('hidden')) closeModal(id);
      });
    }
  });
}

init();

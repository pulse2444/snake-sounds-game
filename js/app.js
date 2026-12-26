import {
  DECKS,
  WORDS,
  HATS,
  COIN_COLORS,
  PRAISE_PHRASES,
  WORD_COMPLETE_PHRASES,
  GENTLE_HINTS,
  getWordsByDeck,
  pickRandom,
} from './words.js';
import { SnakeMicEngine, SoundFX, computeCustomCalibration } from './audio-engine.js';
import { renderSammySVG } from './sammy.js';
import { renderMouthGuideSVG, WarmupBubbleGame } from './warmup.js';
import { MagneticWandGame } from './wand-game.js';

const STORAGE_KEY = 'sammy-snake-sounds-v1';

const DEFAULT_STATE = {
  totalCoins: 0,
  equippedHat: 'none',
  wordMastery: {}, // wordId -> times completed
  settings: {
    mode: 'practice',        // 'practice' | 'parentOnly'
    sensitivity: 'balanced', // 'easy' | 'balanced' | 'crisp'
    coinsPerWord: 5,
    wordsPerRound: 3,
    ttsEnabled: true,
    sfxEnabled: true,
    customCalibration: null, // { centroidCutoff, crispVsWetCutoff, quality, message }
  },
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      totalCoins: Number(parsed.totalCoins) || 0,
      equippedHat: typeof parsed.equippedHat === 'string' ? parsed.equippedHat : 'none',
      wordMastery: parsed.wordMastery && typeof parsed.wordMastery === 'object' ? parsed.wordMastery : {},
      settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

const appState = loadState();
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(appState)); } catch {}
}

// Runtime session state
let currentView = 'home'; // 'home' | 'practice' | 'wand'
let activeDeckId = 'initial';
let roundWords = [];      // array of word objects
let roundCoins = [];      // array of earned counts matching roundWords
let wordIndex = 0;
let advancingTimer = null;
let sammyMood = 'happy';
let moodResetTimer = null;
let lastWarmupStars = 0;
let toastTimer = null;
let tuneState = { step: 'idle', crispSample: null, wetSample: null };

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
});
micEngine.setSensitivity(appState.settings.sensitivity);
micEngine.setMode(appState.settings.mode);
micEngine.setCustomCalibration(appState.settings.customCalibration);

// ==================== INITIALIZATION ====================
function init() {
  $('guide-svg-slot').innerHTML = renderMouthGuideSVG({ liveIdPrefix: 'mg' });
  syncSettingsUI();
  updateMicQualityUI(micEngine.getMicInfo());
  updateTuneUI();
  renderHome();
  bindEvents();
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
}

function updateCoinCounters() {
  $('home-total-coins').textContent = appState.totalCoins;
  $('practice-total-coins').textContent = appState.totalCoins;
  $('hats-coin-count').textContent = appState.totalCoins;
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
  if (slot) slot.innerHTML = renderSammySVG({ hat: appState.equippedHat, mood });
  clearTimeout(moodResetTimer);
  if (durationMs > 0) {
    moodResetTimer = setTimeout(() => {
      sammyMood = 'happy';
      if (slot) slot.innerHTML = renderSammySVG({ hat: appState.equippedHat, mood: 'happy' });
    }, durationMs);
  }
}

function refreshAllSammySlots() {
  $('home-sammy-slot').innerHTML = renderSammySVG({ hat: appState.equippedHat, mood: 'happy' });
  $('practice-sammy-slot').innerHTML = renderSammySVG({ hat: appState.equippedHat, mood: sammyMood });
  $('wand-sammy-slot').innerHTML = renderSammySVG({ hat: appState.equippedHat, mood: 'celebrate' });
  $('hats-preview').innerHTML = renderSammySVG({ hat: appState.equippedHat, mood: 'happy' });
}

// ==================== HOME SCREEN ====================
function renderHome() {
  updateCoinCounters();
  refreshAllSammySlots();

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
  // Slightly prefer less-practiced words while keeping fun variety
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

  showView('practice');
  renderRoundStrip();
  renderCurrentWord(true);
  setBubble('Say the word naturally — Sammy listens for a crisp S!');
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
    // Word finished!
    const w = roundWords[wordIndex];
    appState.wordMastery[w.id] = (appState.wordMastery[w.id] || 0) + 1;
    saveState();

    const praise = pickRandom(WORD_COMPLETE_PHRASES);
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
    const praise = pickRandom(PRAISE_PHRASES);
    setBubble(`${praise} (${newCount}/${maxC})`, 'cheer');
    setSammyMood('cheer', 900);
    // Keep practice snappy for natural words: chime + cheer on coins 1–4, TTS praise on card completion
  }
}

function undoLastCoin() {
  if (currentView !== 'practice') return;
  clearTimeout(advancingTimer);
  if (roundCoins[wordIndex] > 0) {
    roundCoins[wordIndex]--;
    renderCoinSlots();
    renderRoundStrip();
    setBubble('No worries! Let\'s try that one again!');
    setSammyMood('happy');
    soundFX.playButton();
  }
}

function skipWord() {
  if (currentView !== 'practice') return;
  clearTimeout(advancingTimer);
  const w = roundWords[wordIndex];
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
  const prevCoins = appState.totalCoins;
  const earnedThisRound = roundCoins.reduce((sum, c) => sum + c, 0);
  const coinsToAward = Math.max(earnedThisRound, roundWords.length * appState.settings.coinsPerWord);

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
        appState.totalCoins += coinsToAward;
        saveState();
        updateCoinCounters();

        const newlyUnlocked = HATS.filter((h) => h.cost > prevCoins && h.cost <= appState.totalCoins);
        $('wand-done-title').textContent = 'Treasure Collected!';
        $('wand-done-detail').textContent = `You picked up ${coinsToAward} shiny magnetic coins! Total treasure: ${appState.totalCoins} coins.`;

        const banner = $('wand-unlock-banner');
        if (newlyUnlocked.length > 0) {
          banner.textContent = `New Hat Unlocked for Sammy: ${newlyUnlocked[newlyUnlocked.length - 1].name}!`;
          banner.classList.remove('hidden');
        } else {
          banner.classList.add('hidden');
        }

        $('wand-sammy-slot').innerHTML = renderSammySVG({ hat: appState.equippedHat, mood: 'celebrate' });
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
  if (!card || !badge || !marker) return;
  card.className = 'clarity-card';
  badge.textContent = micEngine.running ? 'Listening' : 'Ready';
  marker.classList.add('hidden');
  card.querySelectorAll('.clarity-labels span').forEach((s) => s.classList.remove('lit'));
}

function updateClarityGauge(res) {
  const card = $('clarity-card');
  const badge = $('clarity-badge');
  const marker = $('clarity-marker');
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

function updateTuneUI() {
  const status = $('tune-status');
  const startBtn = $('btn-tune-start');
  const cancelBtn = $('btn-tune-cancel');
  const resetBtn = $('btn-tune-reset');
  if (!status || !startBtn || !cancelBtn || !resetBtn) return;

  const cal = appState.settings.customCalibration;
  resetBtn.classList.toggle('hidden', !cal);

  if (tuneState.step === 'crisp') {
    status.innerHTML = '<strong>Step 1 of 2:</strong> Say a crisp, clear <strong>"sun"</strong> naturally…';
    startBtn.textContent = 'Listening for "sun"…';
    startBtn.disabled = true;
    cancelBtn.classList.remove('hidden');
  } else if (tuneState.step === 'wet') {
    status.innerHTML = `Got "sun"! <strong>Step 2 of 2:</strong> Now say a wet/sloppy <strong>"shun"</strong> (side air)…`;
    startBtn.textContent = 'Listening for "shun"…';
    startBtn.disabled = true;
    cancelBtn.classList.remove('hidden');
  } else {
    startBtn.textContent = cal ? 'Re-Tune to Your Mic (2 Words)' : 'Tune to Your Mic (2 Words)';
    startBtn.disabled = false;
    cancelBtn.classList.add('hidden');
    if (cal) {
      status.innerHTML = `<strong>Active:</strong> ${cal.message} <span style="opacity:.8">(${cal.crispVsWetCutoff} dB / ${cal.centroidCutoff} Hz)</span>`;
    } else {
      status.innerHTML = 'Say 1 crisp <strong>sun</strong> and 1 wet/sloppy <strong>shun</strong> so the game adapts to your exact mic.';
    }
  }
}

function handleMicFrame(m) {
  // Subtle live dot pulsing on Clarity Gauge while speaking naturally
  const dot = $('clarity-live-dot');
  if (dot) {
    dot.classList.toggle('active', !!m.isSpeech && !m.muted);
    dot.classList.toggle('crisp', !!m.isCrispS && !m.muted);
  }

  // Brighten center air ribbon inside Mouth Guide modal if open
  const mgAir = $('mg-center-air');
  if (mgAir) {
    const scale = 1 + (m.sibilanceScore / 100) * 0.22;
    mgAir.style.opacity = String(0.42 + (m.sibilanceScore / 100) * 0.58);
    mgAir.style.transform = `scale(${scale.toFixed(2)})`;
  }

  // Feed Warm-Up bubble meadow
  if (warmupGame && !$('modal-warmup').classList.contains('hidden')) {
    warmupGame.setMicMetrics(m);
  }

  // Update Parent Debug Meter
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
  if (currentView === 'practice') {
    updateClarityGauge(res);
  }
  const vEl = $('dbg-last-verdict');
  if (vEl) {
    const sign = res.coreCrispVsWetDb > 0 ? '+' : '';
    const vText =
      res.verdict === 'crisp'
        ? `Crisp S! (${sign}${res.coreCrispVsWetDb} dB @ ${res.coreCentroidHz} Hz, ${res.durationMs} ms)`
        : res.verdict === 'wet'
          ? `Wet / Splashy (${sign}${res.coreCrispVsWetDb} dB @ ${res.coreCentroidHz} Hz, ${res.durationMs} ms)`
          : `Soft / Weak (${res.hasFricative ? `${sign}${res.coreCrispVsWetDb} dB` : 'no /s/ burst'})`;
    vEl.textContent = `Last word: ${vText}`;
  }
}

function handleMicGoodS() {
  if (currentView !== 'practice' || appState.settings.mode !== 'practice') return;
  awardCoin('mic');
}

function handleMicNudge(reason) {
  if (currentView !== 'practice' || appState.settings.mode !== 'practice') return;
  const msg = pickRandom(GENTLE_HINTS[reason] || GENTLE_HINTS.soft);
  setBubble(msg, 'nudge');
  setSammyMood('nudge', 1400);
}

function handleMicTuneResult(kind, result) {
  if (!result.hasFricative) {
    showToast('Didn\'t catch the S/Sh clearly — try saying it a little louder.');
    micEngine.captureCalibrationSample(kind);
    return;
  }
  if (kind === 'crisp') {
    tuneState.crispSample = result;
    tuneState.step = 'wet';
    soundFX.playCoinDrop(0);
    updateTuneUI();
    micEngine.captureCalibrationSample('wet');
  } else if (kind === 'wet') {
    tuneState.wetSample = result;
    const cal = computeCustomCalibration(tuneState.crispSample, tuneState.wetSample);
    tuneState.step = 'idle';
    if (cal.ok) {
      appState.settings.customCalibration = cal;
      saveState();
      micEngine.setCustomCalibration(cal);
      soundFX.playWordComplete();
      showToast(cal.message, 3400);
    }
    updateTuneUI();
  }
}

function handleMicCalibration({ calibrating }) {
  if (calibrating) {
    $('mic-feedback-hint').textContent = 'Shhh… learning the quiet room for a moment!';
    $('dbg-status').textContent = 'Calibrating room noise floor…';
  } else {
    $('mic-feedback-hint').textContent =
      appState.settings.mode === 'parentOnly'
        ? 'Live clarity meter ready! Parent awards coins with Space or Great S!.'
        : 'Speak words normally — Sammy listens for a crisp center S!';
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

// ==================== MODALS: WARM-UP, HATS, SETTINGS ====================
function openModal(id) {
  $(id).classList.remove('hidden');
  if (id === 'modal-warmup') startWarmup();
  if (id === 'modal-hats') renderHatsCloset();
}

function closeModal(id) {
  $(id).classList.add('hidden');
  if (id === 'modal-warmup' && warmupGame) {
    warmupGame.stop();
    micEngine.setMode(appState.settings.mode);
  }
}

function renderWarmupStars(count) {
  $('warmup-stars').innerHTML = Array.from({ length: 5 }, (_, i) =>
    `<span class="w-star ${i < count ? 'earned' : ''}">★</span>`
  ).join('');
}

function startWarmup() {
  lastWarmupStars = 0;
  renderWarmupStars(0);
  micEngine.setMode('warmup');
  if (!warmupGame) {
    warmupGame = new WarmupBubbleGame($('warmup-canvas'), {
      soundFX,
      onStarEarned: (count) => {
        lastWarmupStars = count;
        renderWarmupStars(count);
      },
      onComplete: () => {
        showToast('Sssss-uper warm-up! You blew 5 golden stars!');
      },
    });
  }
  warmupGame.start();
}

function renderHatsCloset() {
  updateCoinCounters();
  $('hats-preview').innerHTML = renderSammySVG({ hat: appState.equippedHat, mood: 'happy' });
  $('hats-grid').innerHTML = HATS.map((h) => {
    const unlocked = appState.totalCoins >= h.cost;
    const equipped = appState.equippedHat === h.id;
    return `
      <button type="button" class="hat-tile ${unlocked ? '' : 'locked'} ${equipped ? 'equipped' : ''}" data-hat="${h.id}" ${unlocked ? '' : 'disabled'}>
        ${renderSammySVG({ hat: h.id, mood: 'happy' })}
        <span class="hat-name">${h.name}</span>
        <span class="hat-cost ${unlocked ? 'owned' : ''}">
          ${equipped ? 'Wearing!' : unlocked ? 'Unlocked' : `Need ${h.cost} coins`}
        </span>
      </button>
    `;
  }).join('');

  $('hats-grid').querySelectorAll('.hat-tile:not(.locked)').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.equippedHat = btn.dataset.hat;
      saveState();
      soundFX.playButton();
      refreshAllSammySlots();
      renderHatsCloset();
    });
  });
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
  $('chk-tts').checked = appState.settings.ttsEnabled;
  $('chk-sfx').checked = appState.settings.sfxEnabled;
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
      if (key === 'coinsPerWord' && currentView === 'practice') {
        renderCoinSlots();
        renderRoundStrip();
      }
    });
  });
}

// ==================== EVENTS ====================
function bindEvents() {
  $('btn-open-guide').addEventListener('click', () => { soundFX.playButton(); openModal('modal-guide'); });
  $('btn-snake-tip').addEventListener('click', () => { soundFX.playButton(); openModal('modal-guide'); });
  $('btn-open-warmup').addEventListener('click', () => { soundFX.playButton(); openModal('modal-warmup'); });
  $('btn-open-hats').addEventListener('click', () => { soundFX.playButton(); openModal('modal-hats'); });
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

  // Close drawer/modals on backdrop click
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
  $('btn-undo-coin').addEventListener('click', undoLastCoin);
  $('btn-skip-word').addEventListener('click', skipWord);

  // Settings
  bindSegmented('seg-mode', 'mode');
  bindSegmented('seg-sensitivity', 'sensitivity');
  bindSegmented('seg-coins', 'coinsPerWord', true);
  bindSegmented('seg-words', 'wordsPerRound', true);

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
      // Wait briefly for quiet room floor calibration before starting Step 1
      await new Promise((r) => setTimeout(r, 850));
    }
    tuneState = { step: 'crisp', crispSample: null, wetSample: null };
    updateTuneUI();
    micEngine.captureCalibrationSample('crisp');
  });
  $('btn-tune-cancel').addEventListener('click', () => {
    tuneState = { step: 'idle', crispSample: null, wetSample: null };
    micEngine.captureCalibrationSample(null);
    updateTuneUI();
  });
  $('btn-tune-reset').addEventListener('click', () => {
    appState.settings.customCalibration = null;
    saveState();
    micEngine.setCustomCalibration(null);
    updateTuneUI();
    showToast('Custom mic tuning cleared.');
  });
  $('btn-reset-progress').addEventListener('click', () => {
    if (!confirm('Reset all saved coins, word stars, and unlocked hats?')) return;
    appState.totalCoins = 0;
    appState.equippedHat = 'none';
    appState.wordMastery = {};
    saveState();
    renderHome();
    showToast('Progress reset.');
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (ev) => {
    if (ev.target.tagName === 'INPUT') return;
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

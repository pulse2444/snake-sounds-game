// Pure Web Audio API DSP, Short-Window Whole-Word Classifier, Mic Calibration, Sound FX & TTS

export const SENSITIVITY_PRESETS = {
  easy: {
    label: 'Easy',
    minFricFrames: 3,       // ~30 ms at 10 ms frame step
    centroidMin: 3900,
    crispVsWetMin: -0.5,
    upperVsWetMin: -2.0,
    maxWetFlutter: 0.62,
    crispDbMin: 9.0,
    fricCandidateDb: 8.0,
    centroidOffset: -250,
    ratioOffset: -1.0,
    sibilancePass: 42,
  },
  balanced: {
    label: 'Balanced',
    minFricFrames: 4,       // ~40 ms at 10 ms frame step
    centroidMin: 4350,
    crispVsWetMin: 1.5,
    upperVsWetMin: 0.0,
    maxWetFlutter: 0.50,
    crispDbMin: 11.0,
    fricCandidateDb: 9.0,
    centroidOffset: 0,
    ratioOffset: 0,
    sibilancePass: 54,
  },
  crisp: {
    label: 'Crisp S',
    minFricFrames: 4,       // ~40 ms at 10 ms frame step
    centroidMin: 4900,
    crispVsWetMin: 3.5,
    upperVsWetMin: 2.0,
    maxWetFlutter: 0.40,
    crispDbMin: 13.0,
    fricCandidateDb: 10.0,
    centroidOffset: 250,
    ratioOffset: 1.0,
    sibilancePass: 66,
  },
};

export const MIN_LEARNED_SAMPLES = 3;
export const MAX_LEARNED_SAMPLES = 15;
export const PARENT_TO_CHILD_SHIFT = {
  centroidHz: 350,
  ratioDb: 0.6,
};

const DB_EPS = 1e-12;

function dbToPower(db) {
  if (!Number.isFinite(db)) return 0;
  return Math.pow(10, db / 10);
}

function powerToDb(p) {
  return 10 * Math.log10(Math.max(p, DB_EPS));
}

function clamp(v, lo = 0, hi = 1) {
  return v < lo ? lo : v > hi ? hi : v;
}

function median(arr) {
  if (!arr.length) return 0;
  const s = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 === 1 ? s[mid] : (s[mid - 1] + s[mid]) * 0.5;
}

function percentile(arr, p) {
  if (!arr.length) return 0;
  const s = [...arr].sort((a, b) => a - b);
  const idx = clamp((s.length - 1) * p, 0, s.length - 1);
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  if (lo === hi) return s[lo];
  return s[lo] + (s[hi] - s[lo]) * (idx - lo);
}

/**
 * Pure, unit-testable spectral analyzer for a single short-window FFT frame.
 * Separates crisp alveolar /s/ (4.5–10.5 kHz) from wet/sloppy lateral air or "sh"
 * (1.8–4.1 kHz) and low voiced vowels (150–1,400 Hz).
 */
export function analyzeSpectrumFrame(
  freqDb,
  sampleRate = 48000,
  fftSize = 1024,
  noiseFloor = { eVoice: 1e-8, eWet: 1e-8, eCrisp: 1e-8 },
  sensitivity = 'balanced'
) {
  const preset = SENSITIVITY_PRESETS[sensitivity] || SENSITIVITY_PRESETS.balanced;
  const binCount = freqDb.length;
  const binHz = sampleRate / fftSize;

  let eVoice = 0, nVoice = 0;
  let eWet = 0, nWet = 0;
  let eCrisp = 0, nCrisp = 0;
  let eUpper = 0, nUpper = 0;
  let centNum = 0;
  let centDen = 0;
  let peakPower = 0;
  let peakHz = 0;

  for (let i = 0; i < binCount; i++) {
    const hz = i * binHz;
    if (hz < 150 || hz > 11000) continue;
    const p = dbToPower(freqDb[i]);

    if (hz >= 150 && hz <= 1400) {
      eVoice += p;
      nVoice++;
    } else if (hz >= 1800 && hz <= 4100) {
      eWet += p;
      nWet++;
    } else if (hz >= 4500 && hz <= 10500) {
      eCrisp += p;
      nCrisp++;
    }

    if (hz >= 5500 && hz <= 10500) {
      eUpper += p;
      nUpper++;
    }

    if (hz >= 1500 && hz <= 11000) {
      centNum += hz * p;
      centDen += p;
    }

    if (hz >= 1800 && hz <= 10500 && p > peakPower) {
      peakPower = p;
      peakHz = hz;
    }
  }

  eVoice = nVoice > 0 ? eVoice / nVoice : 0;
  eWet = nWet > 0 ? eWet / nWet : 0;
  eCrisp = nCrisp > 0 ? eCrisp / nCrisp : 0;
  eUpper = nUpper > 0 ? eUpper / nUpper : 0;

  const centroidHz = centDen > DB_EPS ? centNum / centDen : 0;

  // Support both new floor keys (eVoice/eWet/eCrisp) and legacy keys (eLow/eMid/eHigh)
  const floorVoice = Math.max(noiseFloor?.eVoice ?? noiseFloor?.eLow ?? 1e-8, 1e-9);
  const floorWet = Math.max(noiseFloor?.eWet ?? noiseFloor?.eMid ?? 1e-8, 1e-9);
  const floorCrisp = Math.max(noiseFloor?.eCrisp ?? noiseFloor?.eHigh ?? 1e-8, 1e-9);

  const voiceOverFloorDb = powerToDb(eVoice / floorVoice);
  const wetOverFloorDb = powerToDb(eWet / floorWet);
  const crispOverFloorDb = powerToDb(eCrisp / floorCrisp);
  const fricOverFloorDb = Math.max(crispOverFloorDb, wetOverFloorDb);

  // Positive (+2 to +14 dB) = crisp central /s/; negative/low (-12 to +0.5 dB) = wet/sloppy side air
  const crispVsWetDb = powerToDb(eCrisp / Math.max(eWet, DB_EPS));
  const upperVsWetDb = nUpper > 0 ? powerToDb(eUpper / Math.max(eWet, DB_EPS)) : crispVsWetDb;
  const turbToVoice = (eCrisp + eWet) / (eVoice * 0.12 + DB_EPS);

  const isFricativeCandidate =
    fricOverFloorDb >= preset.fricCandidateDb &&
    (turbToVoice >= 0.45 || crispOverFloorDb >= 12.5);

  const isSpeech = voiceOverFloorDb >= 9.5 || fricOverFloorDb >= 9.5;

  // Continuous 0..100 live sparkle score (kept for Warm-Up bubble meadow & live visual feedback)
  const floorFactor = clamp((crispOverFloorDb - (preset.crispDbMin - 4.5)) / 18);
  const ratioFactor = clamp((crispVsWetDb + 4) / 14);
  const centFactor = clamp((centroidHz - 2200) / Math.max(preset.centroidMin - 1400, 1200));
  const sibilanceScore = Math.round(clamp(floorFactor * (0.38 + 0.38 * ratioFactor + 0.24 * centFactor) * 1.18) * 100);

  const isCrispS =
    isFricativeCandidate &&
    crispOverFloorDb >= preset.crispDbMin &&
    crispVsWetDb >= preset.crispVsWetMin &&
    centroidHz >= preset.centroidMin &&
    sibilanceScore >= preset.sibilancePass;

  const isSideAir =
    isFricativeCandidate &&
    !isCrispS &&
    wetOverFloorDb >= 9.5 &&
    (crispVsWetDb < preset.crispVsWetMin || centroidHz < preset.centroidMin);

  return {
    sibilanceScore,
    isCrispS,
    isSideAir,
    isFricativeCandidate,
    isSpeech,
    centroidHz: Math.round(centroidHz),
    peakHz: Math.round(peakHz),
    crispVsWetDb: Number(crispVsWetDb.toFixed(1)),
    upperVsWetDb: Number(upperVsWetDb.toFixed(1)),
    voiceOverFloorDb: Number(voiceOverFloorDb.toFixed(1)),
    wetOverFloorDb: Number(wetOverFloorDb.toFixed(1)),
    crispOverFloorDb: Number(crispOverFloorDb.toFixed(1)),
    fricOverFloorDb: Number(fricOverFloorDb.toFixed(1)),
    // Backwards-compatible aliases
    lowOverFloorDb: Number(voiceOverFloorDb.toFixed(1)),
    midOverFloorDb: Number(wetOverFloorDb.toFixed(1)),
    highOverFloorDb: Number(crispOverFloorDb.toFixed(1)),
    eVoice,
    eWet,
    eCrisp,
    eUpper,
  };
}

/**
 * Pure, unit-testable whole-word utterance analyzer.
 * Isolates brief /s/ bursts (as short as 30–40 ms) inside a naturally spoken word
 * and classifies them as 'crisp', 'wet', 'soft', or 'noise'.
 */
export function analyzeUtterance(
  frames,
  {
    sensitivity = 'balanced',
    targetPosition = 'any',
    customCalibration = null,
    frameMs = 10,
  } = {}
) {
  const preset = SENSITIVITY_PRESETS[sensitivity] || SENSITIVITY_PRESETS.balanced;
  const centroidMin = customCalibration
    ? Math.max(2600, Math.round(customCalibration.centroidCutoff + preset.centroidOffset))
    : preset.centroidMin;
  const crispVsWetMin = customCalibration
    ? Number((customCalibration.crispVsWetCutoff + preset.ratioOffset).toFixed(1))
    : preset.crispVsWetMin;
  const upperVsWetMin =
    customCalibration && typeof customCalibration.upperVsWetCutoff === 'number'
      ? Number((customCalibration.upperVsWetCutoff + preset.ratioOffset).toFixed(1))
      : preset.upperVsWetMin;
  const flutterMax =
    customCalibration && typeof customCalibration.flutterMax === 'number'
      ? customCalibration.flutterMax
      : preset.maxWetFlutter;
  const crispDbMin = preset.crispDbMin;
  const minFricFrames = preset.minFricFrames;

  const empty = {
    verdict: 'noise',
    clarityScore: 0,
    durationMs: 0,
    coreCentroidHz: 0,
    corePeakHz: 0,
    coreCrispVsWetDb: -12,
    coreUpperVsWetDb: -12,
    coreCrispDb: 0,
    coreWetDb: 0,
    wetFlutter: 0,
    flutterRejected: false,
    hasFricative: false,
  };

  if (!Array.isArray(frames) || frames.length === 0) return empty;

  const speechIndices = [];
  for (let i = 0; i < frames.length; i++) {
    if (frames[i].isSpeech) speechIndices.push(i);
  }
  const speechCount = speechIndices.length;

  // Build fricative islands, bridging 1-frame (10 ms) micro-dips
  const rawFlags = frames.map((f) => !!f.isFricativeCandidate);
  const bridged = rawFlags.slice();
  for (let i = 1; i < bridged.length - 1; i++) {
    if (!bridged[i] && rawFlags[i - 1] && rawFlags[i + 1]) {
      bridged[i] = true;
    }
  }

  const islands = [];
  let start = -1;
  for (let i = 0; i < bridged.length; i++) {
    if (bridged[i] && start === -1) {
      start = i;
    } else if (!bridged[i] && start !== -1) {
      islands.push({ start, end: i - 1, len: i - start });
      start = -1;
    }
  }
  if (start !== -1) {
    islands.push({ start, end: bridged.length - 1, len: bridged.length - start });
  }

  // Keep islands long enough to be real fricatives (rejects 10–25 ms t/k/p bursts)
  const validIslands = islands.filter((isl) => isl.len >= minFricFrames);

  if (!validIslands.length) {
    if (speechCount < 10) return empty;
    return {
      ...empty,
      verdict: 'soft',
      clarityScore: Math.round(clamp(Math.max(...frames.map((f) => f.crispOverFloorDb)) / 24) * 28),
    };
  }

  // Score candidate islands by fricative energy & duration, with gentle tie-breaker for target position
  const firstSpeech = speechIndices[0] ?? 0;
  const lastSpeech = speechIndices[speechIndices.length - 1] ?? frames.length - 1;
  const speechSpan = Math.max(1, lastSpeech - firstSpeech);

  let bestIsland = validIslands[0];
  let bestScore = -Infinity;

  for (const isl of validIslands) {
    const slice = frames.slice(isl.start, isl.end + 1);
    const peakDb = Math.max(...slice.map((f) => f.fricOverFloorDb));
    const centerPos = (((isl.start + isl.end) * 0.5) - firstSpeech) / speechSpan;

    let posBonus = 0;
    if (targetPosition === 'initial' && centerPos < 0.52) posBonus = 2.0;
    else if (targetPosition === 'medial' && centerPos >= 0.2 && centerPos <= 0.8) posBonus = 2.0;
    else if (targetPosition === 'final' && centerPos > 0.48) posBonus = 2.0;

    const score = peakDb + Math.min(isl.len, 18) * 0.35 + posBonus;
    if (score > bestScore) {
      bestScore = score;
      bestIsland = isl;
    }
  }

  // Trim 1 transition frame off each edge for >= 5 frame islands to avoid vowel bleed
  const trim = bestIsland.len >= 5 ? 1 : 0;
  const core = frames.slice(bestIsland.start + trim, bestIsland.end + 1 - trim);
  const coreCentroidHz = Math.round(median(core.map((f) => f.centroidHz)));
  const corePeakHz = Math.round(median(core.map((f) => f.peakHz || f.centroidHz)));
  const coreCrispVsWetDb = Number(median(core.map((f) => f.crispVsWetDb)).toFixed(1));
  const coreUpperVsWetDb = Number(
    median(core.map((f) => (typeof f.upperVsWetDb === 'number' ? f.upperVsWetDb : f.crispVsWetDb))).toFixed(1)
  );
  const coreCrispDb = Number(percentile(core.map((f) => f.crispOverFloorDb), 0.75).toFixed(1));
  const coreWetDb = Number(percentile(core.map((f) => f.wetOverFloorDb), 0.75).toFixed(1));

  // Wet/saliva lateral lisps show more frame-to-frame flutter in the 1.8–4.1 kHz band
  let wetFlutter = 0;
  if (core.length >= 2) {
    const wetVals = core.map((f) => Math.max(f.eWet, 0));
    const meanWet = wetVals.reduce((a, b) => a + b, 0) / wetVals.length;
    if (meanWet > 1e-10) {
      let diffSum = 0;
      for (let i = 1; i < wetVals.length; i++) {
        diffSum += Math.abs(wetVals[i] - wetVals[i - 1]);
      }
      wetFlutter = Number(clamp((diffSum / (wetVals.length - 1)) / meanWet, 0, 2).toFixed(2));
    }
  }

  // Continuous 0..100 clarity score for the 3-zone gauge (Soft / Splashy / Crisp S!)
  const ratioNorm = clamp((coreCrispVsWetDb - (crispVsWetMin - 7.5)) / 13.5);
  const upperNorm = clamp((coreUpperVsWetDb - (upperVsWetMin - 7.5)) / 13.5);
  const centNorm = clamp((coreCentroidHz - (centroidMin - 1800)) / 3200);
  const levelNorm = clamp((coreCrispDb - 4) / 18);
  let rawClarity = (0.36 * ratioNorm + 0.18 * upperNorm + 0.28 * centNorm + 0.18 * levelNorm) * 100;
  if (wetFlutter > 0.32 && coreCrispVsWetDb < crispVsWetMin + 3.5) {
    rawClarity -= Math.min(22, (wetFlutter - 0.32) * 34);
  }
  const clarityScore = Math.round(clamp(rawClarity, 0, 100));

  // Heavy mid-band slush/saliva flutter rejects borderline wet /s/ attempts,
  // while leaving unmistakably strong crisp /s/ bursts (+3.5 dB above threshold) untouched.
  const flutterRejected =
    wetFlutter > flutterMax && coreCrispVsWetDb < crispVsWetMin + 3.5;

  // Require 5.5-10.5 kHz upper sibilance support (with slight forgiveness when crisp-vs-wet is very strong)
  const passesUpperBand =
    coreUpperVsWetDb >= upperVsWetMin || coreCrispVsWetDb >= crispVsWetMin + 3.0;

  const passesCrisp =
    coreCrispDb >= crispDbMin &&
    coreCrispVsWetDb >= crispVsWetMin &&
    coreCentroidHz >= centroidMin &&
    passesUpperBand &&
    !flutterRejected;

  let verdict = 'soft';
  if (passesCrisp) {
    verdict = 'crisp';
  } else if (coreWetDb >= 13.5 || coreCrispDb >= 12.0) {
    verdict = 'wet';
  }

  if (speechCount < 10 && verdict !== 'crisp') {
    return empty;
  }

  return {
    verdict,
    clarityScore: verdict === 'crisp' ? Math.max(clarityScore, 68) : verdict === 'wet' ? clamp(clarityScore, 34, 65) : Math.min(clarityScore, 32),
    durationMs: bestIsland.len * frameMs,
    coreCentroidHz,
    corePeakHz,
    coreCrispVsWetDb,
    coreUpperVsWetDb,
    coreCrispDb,
    coreWetDb,
    wetFlutter,
    flutterRejected,
    hasFricative: true,
  };
}

/**
 * Extracts a compact, JSON-serializable acoustic fingerprint from an utterance result
 * for calibration or Parent-Guided Live Learning.
 */
export function extractCalibrationFingerprint(res) {
  if (!res || !res.hasFricative) return null;
  const coreCentroidHz = Math.round(Number(res.coreCentroidHz) || 0);
  const coreCrispVsWetDb = Number(res.coreCrispVsWetDb);
  const coreUpperVsWetDb = Number(
    typeof res.coreUpperVsWetDb === 'number' ? res.coreUpperVsWetDb : res.coreCrispVsWetDb
  );
  const coreCrispDb = Number(res.coreCrispDb) || 0;
  const wetFlutter = Number(res.wetFlutter) || 0;
  if (!coreCentroidHz || !Number.isFinite(coreCrispVsWetDb)) return null;
  return {
    coreCentroidHz,
    coreCrispVsWetDb: Number(coreCrispVsWetDb.toFixed(1)),
    coreUpperVsWetDb: Number(coreUpperVsWetDb.toFixed(1)),
    coreCrispDb: Number(coreCrispDb.toFixed(1)),
    wetFlutter: Number(wetFlutter.toFixed(2)),
  };
}

function summarizeSampleGroup(input) {
  const list = Array.isArray(input) ? input : input ? [input] : [];
  const valid = list.filter((s) => s && typeof s.coreCentroidHz === 'number' && typeof s.coreCrispVsWetDb === 'number');
  if (!valid.length) return null;
  const hasUpper = valid.some((s) => typeof s.coreUpperVsWetDb === 'number');
  const hasFlutter = valid.some((s) => typeof s.wetFlutter === 'number');
  return {
    count: valid.length,
    coreCentroidHz: Math.round(median(valid.map((s) => s.coreCentroidHz))),
    coreCrispVsWetDb: Number(median(valid.map((s) => s.coreCrispVsWetDb)).toFixed(1)),
    coreUpperVsWetDb: hasUpper
      ? Number(median(valid.map((s) => (typeof s.coreUpperVsWetDb === 'number' ? s.coreUpperVsWetDb : s.coreCrispVsWetDb))).toFixed(1))
      : null,
    wetFlutter: hasFlutter
      ? Number(median(valid.map((s) => Number(s.wetFlutter) || 0)).toFixed(2))
      : null,
  };
}

/**
 * Pure helper computing custom per-mic boundaries from crisp and wet samples
 * (supports either single samples or multi-sample arrays, and optional adult->child vocal-tract shift).
 */
export function computeCustomCalibration(crispInput, wetInput, { speaker = 'child' } = {}) {
  const crisp = summarizeSampleGroup(crispInput);
  const wet = summarizeSampleGroup(wetInput);
  if (!crisp || !wet) {
    return { ok: false, reason: 'Need both crisp and wet samples.' };
  }

  const isParent = speaker === 'parent';
  const shiftHz = isParent ? PARENT_TO_CHILD_SHIFT.centroidHz : 0;
  const shiftDb = isParent ? PARENT_TO_CHILD_SHIFT.ratioDb : 0;

  const centGap = crisp.coreCentroidHz - wet.coreCentroidHz;
  const ratioGap = crisp.coreCrispVsWetDb - wet.coreCrispVsWetDb;

  const rawCentroidCutoff = Math.round((crisp.coreCentroidHz + wet.coreCentroidHz) * 0.5);
  const centroidCutoff = Math.min(6800, Math.max(2600, rawCentroidCutoff + shiftHz));
  const crispVsWetCutoff = Number((((crisp.coreCrispVsWetDb + wet.coreCrispVsWetDb) * 0.5) + shiftDb).toFixed(1));

  const upperVsWetCutoff =
    typeof crisp.coreUpperVsWetDb === 'number' && typeof wet.coreUpperVsWetDb === 'number'
      ? Number((((crisp.coreUpperVsWetDb + wet.coreUpperVsWetDb) * 0.5) + shiftDb).toFixed(1))
      : null;

  let flutterMax = null;
  if (
    typeof crisp.wetFlutter === 'number' &&
    typeof wet.wetFlutter === 'number' &&
    wet.wetFlutter - crisp.wetFlutter >= 0.12
  ) {
    flutterMax = Number(clamp((crisp.wetFlutter + wet.wetFlutter) * 0.5, 0.36, 0.68).toFixed(2));
  }

  const quality =
    centGap >= 900 && ratioGap >= 3.5
      ? 'great'
      : centGap >= 450 || ratioGap >= 2.0
        ? 'good'
        : 'low';

  const shiftNote = isParent ? ' (parent +child shift)' : '';
  const message =
    quality === 'great'
      ? `Great separation! (+${ratioGap.toFixed(1)} dB, +${Math.round(centGap)} Hz)${shiftNote}`
      : quality === 'good'
        ? `Tuned to your mic (+${ratioGap.toFixed(1)} dB, +${Math.round(centGap)} Hz)${shiftNote}`
        : 'Small difference heard — try moving a bit closer to the mic and recalibrating.';

  return {
    ok: true,
    source: 'manual',
    speaker: isParent ? 'parent' : 'child',
    sampleCounts: { crisp: crisp.count, wet: wet.count },
    centroidCutoff,
    crispVsWetCutoff,
    ...(upperVsWetCutoff !== null ? { upperVsWetCutoff } : {}),
    ...(flutterMax !== null ? { flutterMax } : {}),
    centGap: Math.round(centGap),
    ratioGap: Number(ratioGap.toFixed(1)),
    quality,
    message,
  };
}

/**
 * Computes a personalized child-voice calibration from parent-tagged real practice attempts
 * (rolling history of crisp & wet fingerprints). Activates once >= MIN_LEARNED_SAMPLES of each exist.
 */
export function computeLearnedCalibration(liveProfile, { minSamples = MIN_LEARNED_SAMPLES } = {}) {
  const crispList = Array.isArray(liveProfile?.crisp) ? liveProfile.crisp : [];
  const wetList = Array.isArray(liveProfile?.wet) ? liveProfile.wet : [];
  const crispCount = crispList.length;
  const wetCount = wetList.length;

  if (crispCount < minSamples || wetCount < minSamples) {
    return {
      ok: false,
      ready: false,
      sampleCounts: { crisp: crispCount, wet: wetCount },
      minSamples,
      reason: `Need at least ${minSamples} crisp and ${minSamples} wet real examples.`,
    };
  }

  const crisp = summarizeSampleGroup(crispList);
  const wet = summarizeSampleGroup(wetList);
  if (!crisp || !wet) {
    return {
      ok: false,
      ready: false,
      sampleCounts: { crisp: crispCount, wet: wetCount },
      minSamples,
      reason: 'Insufficient valid voice samples.',
    };
  }

  const centGap = crisp.coreCentroidHz - wet.coreCentroidHz;
  const ratioGap = crisp.coreCrispVsWetDb - wet.coreCrispVsWetDb;

  // Guard against inverted or noisy tags (don't apply a broken boundary)
  if (centGap < 150 && ratioGap < 0.8) {
    return {
      ok: false,
      ready: true,
      inverted: true,
      sampleCounts: { crisp: crisp.count, wet: wet.count },
      centGap: Math.round(centGap),
      ratioGap: Number(ratioGap.toFixed(1)),
      message: 'Tagged crisp and wet examples are too close together yet — keep tagging clear contrast examples or clear samples.',
    };
  }

  // Slight 52/48 lean toward crisp when gap is healthy so genuine effortful shaping is rewarded cleanly
  const centroidCutoff = Math.min(6800, Math.max(2600, Math.round(wet.coreCentroidHz + centGap * 0.52)));
  const crispVsWetCutoff = Number((wet.coreCrispVsWetDb + ratioGap * 0.52).toFixed(1));
  const upperVsWetCutoff =
    typeof crisp.coreUpperVsWetDb === 'number' && typeof wet.coreUpperVsWetDb === 'number'
      ? Number((wet.coreUpperVsWetDb + (crisp.coreUpperVsWetDb - wet.coreUpperVsWetDb) * 0.52).toFixed(1))
      : null;

  let flutterMax = null;
  if (
    typeof crisp.wetFlutter === 'number' &&
    typeof wet.wetFlutter === 'number' &&
    wet.wetFlutter - crisp.wetFlutter >= 0.1
  ) {
    flutterMax = Number(clamp((crisp.wetFlutter + wet.wetFlutter) * 0.5, 0.36, 0.68).toFixed(2));
  }

  const quality =
    centGap >= 750 && ratioGap >= 2.8
      ? 'great'
      : centGap >= 350 || ratioGap >= 1.5
        ? 'good'
        : 'low';

  return {
    ok: true,
    ready: true,
    source: 'learned',
    speaker: 'child',
    sampleCounts: { crisp: crisp.count, wet: wet.count },
    centroidCutoff,
    crispVsWetCutoff,
    ...(upperVsWetCutoff !== null ? { upperVsWetCutoff } : {}),
    ...(flutterMax !== null ? { flutterMax } : {}),
    centGap: Math.round(centGap),
    ratioGap: Number(ratioGap.toFixed(1)),
    quality,
    message: `Learned from your child's voice (${crisp.count} crisp · ${wet.count} wet)`,
  };
}

export class SnakeMicEngine {
  constructor({
    onFrame = () => {},
    onUtteranceResult = () => {},
    onGoodS = () => {},
    onGentleNudge = () => {},
    onCalibration = () => {},
    onMicTuneResult = () => {},
    onStateChange = () => {},
    deviceId = '',
  } = {}) {
    this.onFrame = onFrame;
    this.onUtteranceResult = onUtteranceResult;
    this.onGoodS = onGoodS;
    this.onGentleNudge = onGentleNudge;
    this.onCalibration = onCalibration;
    this.onMicTuneResult = onMicTuneResult;
    this.onStateChange = onStateChange;

    this.deviceId = deviceId || '';
    this.audioCtx = null;
    this.stream = null;
    this.source = null;
    this.analyser = null;
    this.freqBuf = null;
    this.pollId = null;
    this.lastUiTs = 0;

    this.running = false;
    this.mutedUntil = 0;
    this.mode = 'practice'; // 'practice' | 'warmup' | 'parentOnly'
    this.sensitivity = 'balanced';
    this.targetPosition = 'any';
    this.customCalibration = null;
    this.tuneCaptureKind = null; // 'crisp' | 'wet' | null

    this.noiseFloor = { eVoice: 1e-8, eWet: 1e-8, eCrisp: 1e-8 };
    this.calibrating = false;
    this.calibSamples = [];
    this.calibEnd = 0;

    // Whole-word utterance buffer state machine (10 ms frames)
    this.inUtterance = false;
    this.utteranceFrames = [];
    this.silenceFrames = 0;
    this.cooldownUntil = 0;
    this.lastNudgeAt = 0;
    this.lastResult = null;
  }

  setMode(mode) {
    this.mode = mode;
    this._resetUtterance();
  }

  setSensitivity(sensitivity) {
    if (SENSITIVITY_PRESETS[sensitivity]) {
      this.sensitivity = sensitivity;
    }
  }

  setTargetPosition(pos) {
    this.targetPosition = ['initial', 'medial', 'final'].includes(pos) ? pos : 'any';
  }

  setCustomCalibration(cal) {
    this.customCalibration = cal && typeof cal.centroidCutoff === 'number' ? cal : null;
  }

  captureCalibrationSample(kind) {
    this.tuneCaptureKind = kind === 'crisp' || kind === 'wet' ? kind : null;
    this._resetUtterance();
  }

  async listMicrophones() {
    if (!navigator?.mediaDevices?.enumerateDevices) return [];
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const inputs = devices.filter((d) => d.kind === 'audioinput');
      return inputs.map((d, idx) => ({
        deviceId: d.deviceId,
        label: d.label || `Microphone ${idx + 1}`,
      }));
    } catch {
      return [];
    }
  }

  async setDeviceId(deviceId) {
    const next = deviceId || '';
    const changed = this.deviceId !== next;
    this.deviceId = next;
    if (this.running && changed) {
      this.stop();
      return this.start();
    }
    return { ok: true };
  }

  resumeIfSuspended() {
    if (this.audioCtx && (this.audioCtx.state === 'suspended' || this.audioCtx.state === 'interrupted')) {
      return this.audioCtx.resume().catch(() => {});
    }
    return Promise.resolve();
  }

  getMicInfo() {
    const isSecureContext = typeof window !== 'undefined' ? Boolean(window.isSecureContext) : true;
    if (!this.running || !this.audioCtx) {
      return {
        sampleRate: 0,
        nyquistHz: 0,
        quality: 'off',
        label: 'Mic Off',
        detail: isSecureContext
          ? 'Turn on the mic to check quality and sample rate.'
          : 'Microphone needs HTTPS on tablets/phones (or localhost on PC).',
        isSecureContext,
        deviceId: this.deviceId || '',
        deviceLabel: '',
      };
    }
    const sampleRate = this.audioCtx.sampleRate || 48000;
    const nyquistHz = Math.round(sampleRate / 2);
    const track = this.stream?.getAudioTracks?.()[0] || null;
    const trackLabel = track?.label || 'Default microphone';
    const deviceId = track?.getSettings?.()?.deviceId || this.deviceId || '';
    if (sampleRate >= 44100) {
      return {
        sampleRate,
        nyquistHz,
        quality: 'great',
        label: `${Math.round(sampleRate / 1000)} kHz High-Detail`,
        detail: `${trackLabel} — great for separating crisp vs. wet /s/!`,
        isSecureContext,
        deviceId,
        deviceLabel: trackLabel,
      };
    }
    if (sampleRate >= 24000) {
      return {
        sampleRate,
        nyquistHz,
        quality: 'okay',
        label: `${Math.round(sampleRate / 1000)} kHz Standard`,
        detail: `${trackLabel} — usable, moving closer helps crispness detection.`,
        isSecureContext,
        deviceId,
        deviceLabel: trackLabel,
      };
    }
    return {
      sampleRate,
      nyquistHz,
      quality: 'low',
      label: `${Math.round(sampleRate / 1000)} kHz Low-Bandwidth`,
      detail: `${trackLabel} — likely Bluetooth Hands-Free. Switch to laptop/USB mic for crisp /s/!`,
      isSecureContext,
      deviceId,
      deviceLabel: trackLabel,
    };
  }

  muteFor(ms) {
    const target = performance.now() + ms;
    if (target > this.mutedUntil) this.mutedUntil = target;
    this._resetUtterance();
  }

  _resetUtterance() {
    this.inUtterance = false;
    this.utteranceFrames = [];
    this.silenceFrames = 0;
  }

  async start() {
    if (this.running) return { ok: true };
    if (typeof window !== 'undefined' && !window.isSecureContext) {
      const msg = 'Microphone needs HTTPS on tablets/phones. Open the https://...:8443 link shown in Parent Controls (or localhost on PC).';
      this.onStateChange({ running: false, error: msg, micInfo: this.getMicInfo() });
      return { ok: false, error: msg };
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      const msg = 'Microphone is not supported in this browser.';
      this.onStateChange({ running: false, error: msg, micInfo: this.getMicInfo() });
      return { ok: false, error: msg };
    }
    try {
      const audioConstraints = {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: true,
        channelCount: 1,
        sampleRate: { ideal: 48000 },
        ...(this.deviceId ? { deviceId: { exact: this.deviceId } } : {}),
      };
      try {
        this.stream = await navigator.mediaDevices.getUserMedia({ audio: audioConstraints });
      } catch (constraintErr) {
        if (constraintErr?.name === 'OverconstrainedError' || constraintErr?.name === 'NotFoundError') {
          this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        } else {
          throw constraintErr;
        }
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioCtx();
      if (this.audioCtx.state === 'suspended' || this.audioCtx.state === 'interrupted') {
        await this.audioCtx.resume();
      }

      this.source = this.audioCtx.createMediaStreamSource(this.stream);
      this.analyser = this.audioCtx.createAnalyser();
      // Short 1024-sample window (~21.3 ms at 48 kHz) with zero smoothing so brief natural /s/ bursts stay sharp!
      this.analyser.fftSize = 1024;
      this.analyser.smoothingTimeConstant = 0.0;
      this.source.connect(this.analyser);

      this.freqBuf = new Float32Array(this.analyser.frequencyBinCount);
      this.running = true;
      this.onStateChange({ running: true, error: null, micInfo: this.getMicInfo() });
      this.recalibrate();
      this.pollId = setInterval(() => this._tick(), 10);
      return { ok: true };
    } catch (err) {
      const msg = err?.name === 'NotAllowedError'
        ? 'Microphone permission was denied. You can still play using the green Great S! button or Spacebar.'
        : 'Could not start the microphone. You can still play using Spacebar or the Great S! button.';
      this.onStateChange({ running: false, error: msg, micInfo: this.getMicInfo() });
      return { ok: false, error: msg };
    }
  }

  stop() {
    this.running = false;
    this.tuneCaptureKind = null;
    if (this.pollId) {
      clearInterval(this.pollId);
      this.pollId = null;
    }
    if (this.source) {
      try { this.source.disconnect(); } catch {}
      this.source = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    if (this.audioCtx) {
      try { this.audioCtx.close(); } catch {}
      this.audioCtx = null;
    }
    this.analyser = null;
    this.onStateChange({ running: false, error: null, micInfo: this.getMicInfo() });
  }

  recalibrate(durationMs = 700) {
    if (!this.running) return;
    this.calibrating = true;
    this.calibSamples = [];
    this.calibEnd = performance.now() + durationMs;
    this._resetUtterance();
    this.onCalibration({ calibrating: true, progress: 0 });
  }

  _tick() {
    if (!this.running || !this.analyser || !this.freqBuf) return;

    const now = performance.now();
    this.analyser.getFloatFrequencyData(this.freqBuf);

    if (this.calibrating) {
      const raw = analyzeSpectrumFrame(
        this.freqBuf,
        this.audioCtx.sampleRate,
        this.analyser.fftSize,
        this.noiseFloor,
        this.sensitivity
      );
      this.calibSamples.push(raw);
      const progress = clamp(1 - (this.calibEnd - now) / 700);
      if (now - this.lastUiTs > 60) {
        this.lastUiTs = now;
        this.onCalibration({ calibrating: true, progress });
      }
      if (now >= this.calibEnd && this.calibSamples.length > 0) {
        const pickFloor = (arr) => {
          const s = [...arr].sort((a, b) => a - b);
          return s[Math.floor(s.length * 0.65)] || 1e-8;
        };
        this.noiseFloor = {
          eVoice: Math.max(pickFloor(this.calibSamples.map((x) => x.eVoice)), 1e-8),
          eWet: Math.max(pickFloor(this.calibSamples.map((x) => x.eWet)), 1e-8),
          eCrisp: Math.max(pickFloor(this.calibSamples.map((x) => x.eCrisp)), 1e-8),
        };
        this.calibrating = false;
        this.onCalibration({ calibrating: false, progress: 1, floor: this.noiseFloor });
      }
      return;
    }

    const muted = now < this.mutedUntil;
    const metrics = analyzeSpectrumFrame(
      this.freqBuf,
      this.audioCtx.sampleRate,
      this.analyser.fftSize,
      this.noiseFloor,
      this.sensitivity
    );

    // Throttle live visual callbacks to ~30 Hz while keeping 10 ms frame capture sharp
    if (now - this.lastUiTs >= 32) {
      this.lastUiTs = now;
      if (muted) {
        this.onFrame({ ...metrics, sibilanceScore: 0, isCrispS: false, isSpeech: false, muted: true });
      } else {
        this.onFrame({ ...metrics, muted: false });
      }
    }

    if (muted) return;
    if (this.mode === 'warmup') return;
    if (!this.tuneCaptureKind && now < this.cooldownUntil) return;

    // Whole-word utterance capture: starts on any speech, ends after ~260 ms silence (or 1.9 s max)
    if (!this.inUtterance) {
      if (metrics.isSpeech) {
        this.inUtterance = true;
        this.utteranceFrames = [metrics];
        this.silenceFrames = 0;
      }
      return;
    }

    this.utteranceFrames.push(metrics);
    if (metrics.isSpeech) {
      this.silenceFrames = 0;
    } else {
      this.silenceFrames++;
    }

    const ended = this.silenceFrames >= 26 || this.utteranceFrames.length >= 190;
    if (!ended) return;

    const captured = this.utteranceFrames;
    this._resetUtterance();

    const result = analyzeUtterance(captured, {
      sensitivity: this.sensitivity,
      targetPosition: this.tuneCaptureKind ? 'any' : this.targetPosition,
      customCalibration: this.tuneCaptureKind ? null : this.customCalibration,
      frameMs: 10,
    });

    if (result.verdict === 'noise') return;

    // If running the 2-word "Tune to Your Mic" wizard, route result directly there
    if (this.tuneCaptureKind) {
      const kind = this.tuneCaptureKind;
      this.tuneCaptureKind = null;
      this.onMicTuneResult(kind, result);
      return;
    }

    this.lastResult = result;
    this.onUtteranceResult(result);

    if (this.mode !== 'practice') return;

    if (result.verdict === 'crisp') {
      this.cooldownUntil = now + 850;
      this.onGoodS(result);
    } else if (now - this.lastNudgeAt > 1800) {
      this.lastNudgeAt = now;
      this.onGentleNudge(result.verdict, result);
    }
  }
}

export class SoundFX {
  constructor() {
    this.ctx = null;
    this.sfxEnabled = true;
    this.ttsEnabled = true;
  }

  _ensureCtx() {
    if (!this.sfxEnabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  resumeIfSuspended() {
    if (this.ctx && (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted')) {
      return this.ctx.resume().catch(() => {});
    }
    return Promise.resolve();
  }

  _tone(freq, start, dur, type = 'sine', gain = 0.14, slideTo = null) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + dur);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(gain, start + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  }

  playButton() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    this._tone(520, t, 0.06, 'triangle', 0.09, 640);
  }

  playCoinDrop(coinIndex = 0) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
    const freq = notes[Math.min(coinIndex, notes.length - 1)];
    const t = ctx.currentTime;
    this._tone(freq * 2, t, 0.12, 'sine', 0.07);
    this._tone(freq, t, 0.28, 'triangle', 0.16);
    if (coinIndex >= 4) {
      this._tone(523.25, t + 0.06, 0.35, 'triangle', 0.11);
      this._tone(659.25, t + 0.11, 0.35, 'triangle', 0.11);
      this._tone(783.99, t + 0.16, 0.4, 'triangle', 0.11);
      this._tone(1046.5, t + 0.22, 0.55, 'sine', 0.14);
    }
  }

  playWordComplete() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    const arp = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    arp.forEach((f, i) => {
      this._tone(f, t + i * 0.085, 0.38, 'triangle', 0.12);
    });
  }

  playWandPickup(combo = 1) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    const base = 440 + Math.min(combo, 18) * 32;
    this._tone(base * 0.7, t, 0.07, 'sine', 0.12, base * 1.45);
    this._tone(base * 2.2, t + 0.035, 0.09, 'triangle', 0.07);
  }

  playChestDrop() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    for (let i = 0; i < 8; i++) {
      const f = 900 + (i % 4) * 260 + Math.random() * 140;
      this._tone(f, t + i * 0.055, 0.16, 'sine', 0.07);
    }
    const fan = [523.25, 659.25, 783.99, 1046.5];
    fan.forEach((f, i) => {
      this._tone(f, t + 0.32 + i * 0.06, 0.7, 'triangle', 0.11);
    });
  }

  playBubblePop() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    this._tone(380, t, 0.08, 'sine', 0.11, 920);
  }

  playUnlock() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    notes.forEach((f, i) => {
      this._tone(f, t + i * 0.055, 0.34, i % 2 === 0 ? 'triangle' : 'sine', 0.11);
    });
    this._tone(1046.5, t + 0.34, 0.55, 'sine', 0.12);
    this._tone(1567.98, t + 0.36, 0.55, 'triangle', 0.09);
    this._tone(2093.0, t + 0.4, 0.45, 'sine', 0.06);
  }

  speak(text, { micEngine = null, rate = 0.92, pitch = 1.08 } = {}) {
    if (!this.ttsEnabled || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = rate;
      utter.pitch = pitch;
      utter.volume = 1;
      const estMs = Math.max(950, text.length * 90 + 600);
      if (micEngine) micEngine.muteFor(estMs);
      utter.onend = () => {
        if (micEngine) micEngine.muteFor(350);
      };
      utter.onerror = () => {
        if (micEngine) micEngine.muteFor(200);
      };
      window.speechSynthesis.speak(utter);
    } catch {}
  }

  speakWord(word, micEngine = null) {
    this.speak(word, { micEngine, rate: 0.85, pitch: 1.05 });
  }

  speakPraise(phrase, micEngine = null) {
    this.speak(phrase, { micEngine, rate: 1.0, pitch: 1.15 });
  }
}

import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import https from 'node:https';
import tls from 'node:tls';
import crypto from 'node:crypto';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import {
  CHARACTERS,
  ACCESSORY_SLOTS,
  ACCESSORIES,
  HATS,
  HIDES_DRAGON_WINGS,
  COSTUME_SETS,
  getCostumeSetProgress,
  getCharacterById,
  getAccessoryById,
  getAllUnlockableItems,
  getNewlyUnlockedItems,
  getNextUnlock,
  migrateEquippedFromLegacy,
  renderCharacterSVG,
} from '../js/characters.js';
import { renderSammySVG } from '../js/sammy.js';
import { HAT_ITEMS } from '../js/accessories/hats.js';
import { EYEWEAR_ITEMS } from '../js/accessories/eyewear.js';
import { OUTFIT_ITEMS } from '../js/accessories/outfits.js';
import { FLAIR_ITEMS } from '../js/accessories/flair.js';
import {
  DECKS,
  WORDS,
  PRAISE_PHRASES,
  GENTLE_HINTS,
  formatCharacterText,
} from '../js/words.js';
import {
  analyzeSpectrumFrame,
  analyzeUtterance,
  computeCustomCalibration,
  computeLearnedCalibration,
  extractCalibrationFingerprint,
  PARENT_TO_CHILD_SHIFT,
} from '../js/audio-engine.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

function makeSyntheticSpectrum({ voiceDb = -80, wetDb = -80, crispDb = -80, upperDb = -80, noiseDb = -95 } = {}, sampleRate = 48000, fftSize = 1024) {
  const bins = fftSize / 2;
  const binHz = sampleRate / fftSize;
  const arr = new Float32Array(bins);
  arr.fill(noiseDb);
  for (let i = 0; i < bins; i++) {
    const hz = i * binHz;
    if (hz >= 150 && hz <= 1400) arr[i] = voiceDb;
    else if (hz >= 1800 && hz <= 4100) arr[i] = wetDb;
    else if (hz >= 4500 && hz < 5500) arr[i] = crispDb;
    else if (hz >= 5500 && hz <= 10500) arr[i] = upperDb;
  }
  return arr;
}

function httpGet(url) {
  return new Promise((resolve, reject) => {
    const req = http.get(url, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve({
        status: res.statusCode,
        headers: res.headers,
        body: Buffer.concat(chunks),
      }));
    });
    req.on('error', reject);
  });
}

function waitForServerReady(proc, timeoutMs = 8000) {
  return new Promise((resolve, reject) => {
    let stdout = '';
    let stderr = '';
    const timer = setTimeout(() => {
      cleanup();
      reject(new Error(`Server did not start within ${timeoutMs}ms.\nstdout: ${stdout}\nstderr: ${stderr}`));
    }, timeoutMs);

    const onData = (chunk) => {
      stdout += chunk.toString('utf8');
      if (stdout.includes('http://localhost:') || stdout.includes('127.0.0.1:')) {
        cleanup();
        resolve({ stdout, stderr });
      }
    };
    const onErr = (chunk) => {
      stderr += chunk.toString('utf8');
    };
    const onExit = (code) => {
      cleanup();
      reject(new Error(`Server exited early with code ${code}.\nstdout: ${stdout}\nstderr: ${stderr}`));
    };
    const cleanup = () => {
      clearTimeout(timer);
      proc.stdout.off('data', onData);
      proc.stderr.off('data', onErr);
      proc.off('exit', onExit);
    };

    proc.stdout.on('data', onData);
    proc.stderr.on('data', onErr);
    proc.on('exit', onExit);
  });
}

test('character catalog & accessory matrix invariants', () => {
  assert.equal(CHARACTERS.length, 6);
  const expectedIds = ['sammy', 'sunny', 'sparky', 'socks', 'splash', 'scoot'];
  assert.deepEqual(CHARACTERS.map((c) => c.id), expectedIds);
  for (const c of CHARACTERS) {
    assert.equal(c.cost, 0);
    assert.ok(c.palette && c.anchors?.hat && c.anchors?.eyes && c.anchors?.neck && c.anchors?.body && c.anchors?.helmet);
  }
  assert.equal(getCharacterById('nonexistent').id, 'sammy');

  assert.equal(ACCESSORY_SLOTS.length, 4);
  assert.deepEqual(ACCESSORY_SLOTS.map((s) => s.id), ['hat', 'eyewear', 'outfit', 'flair']);
  assert.equal(ACCESSORIES.hat.length, 44);
  assert.equal(ACCESSORIES.eyewear.length, 36);
  assert.equal(ACCESSORIES.outfit.length, 44);
  assert.equal(ACCESSORIES.flair.length, 40);
  assert.equal(ACCESSORIES.hat.filter((i) => i.id !== 'none').length, 43);
  assert.equal(ACCESSORIES.eyewear.filter((i) => i.id !== 'none').length, 35);
  assert.equal(ACCESSORIES.outfit.filter((i) => i.id !== 'none').length, 43);
  assert.equal(ACCESSORIES.flair.filter((i) => i.id !== 'none').length, 39);
  assert.strictEqual(HATS, ACCESSORIES.hat);
  assert.equal(getAccessoryById('hat', 'missing').id, 'none');
  assert.equal(getAccessoryById('eyewear', 'missing').id, 'none');
  assert.equal(getAccessoryById('outfit', 'missing').id, 'none');
  assert.equal(getAccessoryById('flair', 'missing').id, 'none');

  const unlockables = getAllUnlockableItems();
  assert.equal(unlockables.length, 160);
  assert.equal(new Set(unlockables.map((i) => `${i.slot}:${i.id}`)).size, 160);

  // Strictly unique, strictly ascending positive coin costs (min 5, max 800, 0 duplicates)
  const costs = unlockables.map((item) => item.cost);
  assert.equal(costs[0], 5, 'minimum unlock cost must be 5');
  assert.equal(costs[costs.length - 1], 800, 'maximum unlock cost must be 800');
  assert.equal(new Set(costs).size, 160, 'all 160 unlockable costs must be strictly unique');
  for (let i = 0; i < costs.length; i++) {
    assert.ok(Number.isInteger(costs[i]) && costs[i] > 0, `Cost must be positive integer at index ${i}: ${costs[i]}`);
    if (i > 0) {
      assert.ok(costs[i] > costs[i - 1], `Costs must be strictly ascending: ${costs[i - 1]} -> ${costs[i]}`);
    }
  }

  // All 100 original Pack 1 item IDs are still present at their original costs (5..500 by 5)
  const originalPack1 = [
    ...HAT_ITEMS,
    ...EYEWEAR_ITEMS,
    ...OUTFIT_ITEMS,
    ...FLAIR_ITEMS,
  ].filter((item) => item.id !== 'none');
  assert.equal(originalPack1.length, 100);
  const bySlotAndId = new Map(unlockables.map((item) => [`${item.slot}:${item.id}`, item]));
  for (const orig of originalPack1) {
    const found = bySlotAndId.get(`${orig.slot}:${orig.id}`);
    assert.ok(found, `Original Pack 1 item missing: ${orig.slot}:${orig.id}`);
    assert.equal(found.cost, orig.cost, `Original Pack 1 cost changed for ${orig.slot}:${orig.id}`);
  }
});

test('all 6 characters × 5 moods × all 160 unlockables (+ none defaults) render valid unique SVG', () => {
  const moods = ['happy', 'listen', 'cheer', 'celebrate', 'nudge'];
  const unlockables = getAllUnlockableItems();
  const seenGradIds = new Set();

  const configs = [
    { hat: 'none', eyewear: 'none', outfit: 'none', flair: 'none' },
    ...unlockables.map((item) => ({
      hat: item.slot === 'hat' ? item.id : 'none',
      eyewear: item.slot === 'eyewear' ? item.id : 'none',
      outfit: item.slot === 'outfit' ? item.id : 'none',
      flair: item.slot === 'flair' ? item.id : 'none',
    })),
  ];

  let renderCount = 0;
  for (const char of CHARACTERS) {
    for (const mood of moods) {
      for (const cfg of configs) {
        const svg = renderCharacterSVG({ character: char.id, mood, ...cfg }).trim();
        renderCount++;
        assert.match(svg, /^<svg\b[^>]*viewBox="0 0 200 220"/, `Missing viewBox for ${char.id}/${mood}/${JSON.stringify(cfg)}`);
        assert.ok(svg.includes('</svg>'), 'Missing closing </svg>');
        assert.ok(svg.includes('sammy-head'), `Missing .sammy-head for ${char.id}`);
        assert.ok(svg.includes('sammy-sparkles'), `Missing .sammy-sparkles for ${char.id}`);
        assert.ok(svg.includes(`sammy-mood-${mood}`), `Missing mood class for ${mood}`);
        assert.ok(svg.includes(`char-${char.id}`), `Missing char class for ${char.id}`);
        assert.ok(!svg.includes('undefined'), `SVG contains "undefined" for ${char.id}/${mood}/${JSON.stringify(cfg)}`);
        assert.ok(!svg.includes('NaN'), `SVG contains "NaN" for ${char.id}/${mood}/${JSON.stringify(cfg)}`);

        // Every gradient/clip id defined in consecutive renders must be globally unique
        const ids = [...svg.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
        const localIds = new Set(ids);
        assert.ok(ids.length > 0, `Expected at least one unique gradient/element ID for ${char.id}`);
        assert.equal(ids.length, localIds.size, `Duplicate SVG id within single render for ${char.id}/${mood}/${JSON.stringify(cfg)}`);
        for (const id of ids) {
          assert.ok(!seenGradIds.has(id), `Duplicate SVG id "${id}" across renders`);
          seenGradIds.add(id);
        }

        // Every url(#...) reference must resolve to an id defined in the same SVG
        for (const m of svg.matchAll(/url\(#([^)]+)\)/g)) {
          assert.ok(localIds.has(m[1]), `Unresolved url(#${m[1]}) for ${char.id}/${mood}/${JSON.stringify(cfg)}`);
        }
      }
    }
  }
  assert.equal(renderCount, 4830);

  // Verify legacy wrapper routes sunglasses and cape cleanly
  const wrapped = renderSammySVG({ hat: 'sunglasses', mood: 'cheer' });
  assert.ok(wrapped.includes('viewBox="0 0 200 220"') && !wrapped.includes('NaN') && !wrapped.includes('undefined'));
  const wrappedCape = renderSammySVG({ hat: 'cape', mood: 'happy' });
  assert.ok(wrappedCape.includes('viewBox="0 0 200 220"') && !wrappedCape.includes('NaN') && !wrappedCape.includes('undefined'));
});

test('COSTUME_SETS has 10 valid sets rendering cleanly on all 6 buddies + getCostumeSetProgress', () => {
  assert.equal(COSTUME_SETS.length, 10);
  assert.equal(new Set(COSTUME_SETS.map((s) => s.id)).size, 10);

  const seenIds = new Set();
  for (const set of COSTUME_SETS) {
    assert.ok(set.id && set.name && set.theme && set.badge && set.desc, `Missing metadata on set ${set.id}`);
    for (const slot of ['hat', 'eyewear', 'outfit', 'flair']) {
      const pieceId = set.items?.[slot];
      assert.ok(pieceId && pieceId !== 'none', `Set ${set.id} missing valid ${slot}`);
      const item = ACCESSORIES[slot].find((a) => a.id === pieceId);
      assert.ok(item, `Set ${set.id} references unknown ${slot}: ${pieceId}`);
    }

    // Progress at 0 coins: 0/4 unlocked, not complete, nextLockedItem is cheapest piece
    const p0 = getCostumeSetProgress(set, 0);
    assert.equal(p0.unlockedCount, 0);
    assert.equal(p0.totalCount, 4);
    assert.equal(p0.unlockedItems.length, 0);
    assert.equal(p0.complete, false);
    assert.ok(p0.nextLockedItem && p0.nextLockedItem.cost > 0);

    // Partial progress: exact cost of cheapest piece unlocks 1/4 (or more if same, but costs are unique -> exact 1)
    const pPartial = getCostumeSetProgress(set, p0.nextLockedItem.cost);
    assert.equal(pPartial.unlockedCount, 1);
    assert.equal(pPartial.totalCount, 4);
    assert.equal(pPartial.unlockedItems.length, 1);
    assert.equal(pPartial.unlockedItems[0].id, p0.nextLockedItem.id);
    assert.equal(pPartial.complete, false);
    assert.ok(pPartial.nextLockedItem && pPartial.nextLockedItem.cost > p0.nextLockedItem.cost);

    // Progress at 800 coins: 4/4 unlocked, complete, no nextLockedItem
    const pFull = getCostumeSetProgress(set, 800);
    assert.equal(pFull.unlockedCount, 4);
    assert.equal(pFull.totalCount, 4);
    assert.equal(pFull.unlockedItems.length, 4);
    assert.equal(pFull.complete, true);
    assert.equal(pFull.nextLockedItem, null);

    // Render full 4-piece set on every character
    for (const char of CHARACTERS) {
      const svg = renderCharacterSVG({
        character: char.id,
        mood: 'happy',
        ...set.items,
      }).trim();
      assert.match(svg, /^<svg\b[^>]*viewBox="0 0 200 220"/, `Set ${set.id} invalid SVG on ${char.id}`);
      assert.ok(svg.includes('</svg>') && svg.includes('sammy-head') && svg.includes('sammy-sparkles'));
      assert.ok(!svg.includes('undefined') && !svg.includes('NaN'), `Set ${set.id} emitted undefined/NaN on ${char.id}`);

      const ids = [...svg.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
      const localIds = new Set(ids);
      assert.equal(ids.length, localIds.size, `Duplicate SVG id in set ${set.id} on ${char.id}`);
      for (const id of ids) {
        assert.ok(!seenIds.has(id), `Cross-render SVG id collision "${id}" in set ${set.id} on ${char.id}`);
        seenIds.add(id);
      }
      for (const m of svg.matchAll(/url\(#([^)]+)\)/g)) {
        assert.ok(localIds.has(m[1]), `Unresolved url(#${m[1]}) in set ${set.id} on ${char.id}`);
      }
    }
  }
});

test('HIDES_DRAGON_WINGS hides Sparky default tiny wings across all 6 wing outfits (incl. mechaWings)', () => {
  const expectedWings = ['wings', 'butterflyWings', 'dragonWings', 'angelWings', 'beeWings', 'mechaWings'];
  assert.equal(HIDES_DRAGON_WINGS.size, 6);
  assert.ok(HIDES_DRAGON_WINGS.has('mechaWings'));
  assert.deepEqual([...HIDES_DRAGON_WINGS].sort(), [...expectedWings].sort());

  // Sparky's tiny default wings use this distinctive wing silhouette path
  const defaultWingMarker = 'Q42 104 34 128';
  const defaultSparky = renderCharacterSVG({ character: 'sparky', outfit: 'none' });
  assert.ok(defaultSparky.includes(defaultWingMarker), 'Sparky should show default tiny wings when outfit is none');

  for (const nonWing of ['bowtie', 'cape', 'royalRobe', 'wyvernArmor']) {
    const svg = renderCharacterSVG({ character: 'sparky', outfit: nonWing });
    assert.ok(svg.includes(defaultWingMarker), `Sparky should keep default tiny wings with ${nonWing}`);
  }

  for (const wingId of expectedWings) {
    const svg = renderCharacterSVG({ character: 'sparky', outfit: wingId });
    assert.ok(!svg.includes(defaultWingMarker), `Sparky default tiny wings must be hidden when wearing ${wingId}`);
    assert.ok(!svg.includes('undefined') && !svg.includes('NaN'));
  }
});

test('migrateEquippedFromLegacy handles v1 legacy, v2 3-slot, and v3 4-slot saves plus unknown IDs', () => {
  assert.deepEqual(
    migrateEquippedFromLegacy({ equippedHat: 'none' }),
    { selectedCharacter: 'sammy', equipped: { hat: 'none', eyewear: 'none', outfit: 'none', flair: 'none' } },
  );
  assert.deepEqual(
    migrateEquippedFromLegacy({ equippedHat: 'crown' }),
    { selectedCharacter: 'sammy', equipped: { hat: 'crown', eyewear: 'none', outfit: 'none', flair: 'none' } },
  );
  assert.deepEqual(
    migrateEquippedFromLegacy({ equippedHat: 'sunglasses' }),
    { selectedCharacter: 'sammy', equipped: { hat: 'none', eyewear: 'sunglasses', outfit: 'none', flair: 'none' } },
  );
  assert.deepEqual(
    migrateEquippedFromLegacy({ equippedHat: 'cape' }),
    { selectedCharacter: 'sammy', equipped: { hat: 'none', eyewear: 'none', outfit: 'cape', flair: 'none' } },
  );
  assert.deepEqual(
    migrateEquippedFromLegacy({ equippedHat: 'not-a-real-item' }),
    { selectedCharacter: 'sammy', equipped: { hat: 'none', eyewear: 'none', outfit: 'none', flair: 'none' } },
  );
  // v2 3-slot save
  assert.deepEqual(
    migrateEquippedFromLegacy({
      selectedCharacter: 'sparky',
      equipped: { hat: 'wizard', eyewear: 'starShades', outfit: 'jetpack' },
    }),
    { selectedCharacter: 'sparky', equipped: { hat: 'wizard', eyewear: 'starShades', outfit: 'jetpack', flair: 'none' } },
  );
  // v3 4-slot save (Pack 1 + Pack 2 IDs)
  assert.deepEqual(
    migrateEquippedFromLegacy({
      selectedCharacter: 'socks',
      equipped: { hat: 'solarCrown', eyewear: 'diamondShades', outfit: 'galaxyCape', flair: 'discoLights' },
    }),
    { selectedCharacter: 'socks', equipped: { hat: 'solarCrown', eyewear: 'diamondShades', outfit: 'galaxyCape', flair: 'discoLights' } },
  );
  assert.deepEqual(
    migrateEquippedFromLegacy({
      selectedCharacter: 'sunny',
      equipped: { hat: 'wyvernHelm', eyewear: 'wyvernVisor', outfit: 'wyvernArmor', flair: 'kinsectFire' },
    }),
    { selectedCharacter: 'sunny', equipped: { hat: 'wyvernHelm', eyewear: 'wyvernVisor', outfit: 'wyvernArmor', flair: 'kinsectFire' } },
  );
  // unknown buddy & unknown item IDs
  assert.deepEqual(
    migrateEquippedFromLegacy({
      selectedCharacter: 'unknown-buddy',
      equipped: { hat: 'bad', eyewear: 'heroMask', outfit: 'bad', flair: 'unknownFlair' },
    }),
    { selectedCharacter: 'sammy', equipped: { hat: 'none', eyewear: 'heroMask', outfit: 'none', flair: 'none' } },
  );
});

test('unlock progression helpers and formatCharacterText', () => {
  assert.equal(DECKS.length, 4);
  assert.equal(WORDS.length, 27);

  const first = getNextUnlock(0);
  assert.ok(first && first.item.id === 'baseballCap' && first.item.cost === 5 && first.remaining === 5 && first.progressPct === 0);

  const mid = getNextUnlock(11);
  assert.ok(mid && mid.item.id === 'frogHat' && mid.item.cost === 12 && mid.remaining === 1 && mid.progressPct >= 0 && mid.progressPct <= 100);

  const nearEnd = getNextUnlock(790);
  assert.ok(nearEnd && nearEnd.item.id === 'iceSprite' && nearEnd.item.cost === 800 && nearEnd.remaining === 10);

  assert.equal(getNextUnlock(800), null);
  assert.equal(getNextUnlock(999), null);

  const unlocked = getNewlyUnlockedItems(0, 30);
  assert.deepEqual(unlocked.map((i) => i.id), [
    'baseballCap', 'bowtie', 'frogHat', 'poogiePig', 'party', 'kittyGlasses',
    'scarf', 'palicoHelm', 'propeller', 'palicoBell', 'sunglasses',
  ]);
  assert.deepEqual(getNewlyUnlockedItems(30, 30), []);

  assert.ok(PRAISE_PHRASES.some((p) => p.includes('{name}')));
  assert.ok(Object.values(GENTLE_HINTS).flat().some((p) => p.includes('{name}')));
  assert.equal(formatCharacterText('Yay! {name} loves that!', 'Sparky'), 'Yay! Sparky loves that!');
  assert.equal(formatCharacterText('Go {name} go {name}!'), 'Go Sammy go Sammy!');
});

test('audio DSP: analyzeSpectrumFrame, analyzeUtterance, and computeCustomCalibration', () => {
  const floor = { eVoice: 1e-8, eWet: 1e-8, eCrisp: 1e-8 };

  const crispSpec = makeSyntheticSpectrum({ voiceDb: -78, wetDb: -74, crispDb: -56, upperDb: -55 });
  const wetSpec = makeSyntheticSpectrum({ voiceDb: -78, wetDb: -55, crispDb: -72, upperDb: -75 });
  const noiseSpec = makeSyntheticSpectrum({ voiceDb: -86, wetDb: -86, crispDb: -86, upperDb: -86 });

  const crispFrame = analyzeSpectrumFrame(crispSpec, 48000, 1024, floor, 'balanced');
  const wetFrame = analyzeSpectrumFrame(wetSpec, 48000, 1024, floor, 'balanced');
  const noiseFrame = analyzeSpectrumFrame(noiseSpec, 48000, 1024, floor, 'balanced');

  assert.equal(crispFrame.isCrispS, true);
  assert.ok(crispFrame.centroidHz >= 5000);
  assert.ok(crispFrame.crispVsWetDb > 5);

  assert.equal(wetFrame.isCrispS, false);
  assert.equal(wetFrame.isSideAir, true);
  assert.ok(wetFrame.crispVsWetDb < 0);

  assert.equal(noiseFrame.isFricativeCandidate, false);
  assert.equal(noiseFrame.isSpeech, false);

  const vowelFrame = analyzeSpectrumFrame(
    makeSyntheticSpectrum({ voiceDb: -55, wetDb: -80, crispDb: -82, upperDb: -84 }),
    48000,
    1024,
    floor,
    'balanced',
  );

  // Build utterance sequences: 8 crisp frames + 8 vowel frames
  const crispRes = analyzeUtterance([
    ...Array(8).fill(crispFrame),
    ...Array(8).fill(vowelFrame),
  ], { sensitivity: 'balanced', targetPosition: 'initial' });
  assert.equal(crispRes.verdict, 'crisp');
  assert.ok(crispRes.clarityScore >= 68);

  const wetRes = analyzeUtterance([
    ...Array(8).fill(wetFrame),
    ...Array(8).fill(vowelFrame),
  ], { sensitivity: 'balanced', targetPosition: 'initial' });
  assert.equal(wetRes.verdict, 'wet');

  const softRes = analyzeUtterance(Array(14).fill(vowelFrame), { sensitivity: 'balanced' });
  assert.equal(softRes.verdict, 'soft');

  const noiseRes = analyzeUtterance(Array(12).fill(noiseFrame), { sensitivity: 'balanced' });
  assert.equal(noiseRes.verdict, 'noise');

  const cal = computeCustomCalibration(crispRes, wetRes);
  assert.equal(cal.ok, true);
  assert.equal(cal.quality, 'great');
  assert.ok(cal.centroidCutoff > wetRes.coreCentroidHz && cal.centroidCutoff < crispRes.coreCentroidHz);
  assert.equal(typeof cal.upperVsWetCutoff, 'number');
  assert.equal(computeCustomCalibration(null, wetRes).ok, false);
});

test('audio DSP: wet-flutter rejection, upper-band check, 3+3 parent shift, and Parent-Guided Live Learning', () => {
  const floor = { eVoice: 1e-8, eWet: 1e-8, eCrisp: 1e-8 };
  const vowelFrame = analyzeSpectrumFrame(
    makeSyntheticSpectrum({ voiceDb: -55, wetDb: -80, crispDb: -82, upperDb: -84 }),
    48000,
    1024,
    floor,
    'balanced',
  );

  // Borderline /s/ (+2 dB median crispVsWet) with heavy saliva/mid-band flutter alternating wet energy each frame
  const flutterHi = analyzeSpectrumFrame(
    makeSyntheticSpectrum({ voiceDb: -76, wetDb: -58, crispDb: -58, upperDb: -59 }),
    48000,
    1024,
    floor,
    'balanced',
  );
  const flutterLo = analyzeSpectrumFrame(
    makeSyntheticSpectrum({ voiceDb: -76, wetDb: -63, crispDb: -59, upperDb: -59 }),
    48000,
    1024,
    floor,
    'balanced',
  );
  const flutterSeq = [
    flutterHi, flutterLo, flutterHi, flutterLo, flutterHi, flutterLo, flutterHi, flutterLo,
    ...Array(8).fill(vowelFrame),
  ];
  const flutterRes = analyzeUtterance(flutterSeq, { sensitivity: 'balanced' });
  assert.ok(flutterRes.wetFlutter > 0.5, `Expected heavy wetFlutter, got ${flutterRes.wetFlutter}`);
  assert.equal(flutterRes.flutterRejected, true);
  assert.equal(flutterRes.verdict, 'wet');

  // Unmistakably strong crisp /s/ (+15 dB) is NOT falsely rejected even if eWet fluctuates
  const strongA = analyzeSpectrumFrame(
    makeSyntheticSpectrum({ voiceDb: -78, wetDb: -70, crispDb: -53, upperDb: -52 }),
    48000,
    1024,
    floor,
    'balanced',
  );
  const strongB = analyzeSpectrumFrame(
    makeSyntheticSpectrum({ voiceDb: -78, wetDb: -78, crispDb: -53, upperDb: -52 }),
    48000,
    1024,
    floor,
    'balanced',
  );
  const strongRes = analyzeUtterance(
    [strongA, strongB, strongA, strongB, strongA, strongB, strongA, strongB, ...Array(8).fill(vowelFrame)],
    { sensitivity: 'balanced' },
  );
  assert.equal(strongRes.flutterRejected, false);
  assert.equal(strongRes.verdict, 'crisp');

  // Missing 5.5-10.5 kHz upper-band energy on a borderline attempt fails upper-band support
  const weakUpperFrame = analyzeSpectrumFrame(
    makeSyntheticSpectrum({ voiceDb: -78, wetDb: -62, crispDb: -56, upperDb: -72 }),
    48000,
    1024,
    floor,
    'balanced',
  );
  const weakUpperRes = analyzeUtterance(
    [...Array(8).fill(weakUpperFrame), ...Array(8).fill(vowelFrame)],
    { sensitivity: 'balanced' },
  );
  assert.ok(weakUpperRes.coreUpperVsWetDb < 0);
  assert.equal(weakUpperRes.verdict, 'wet');

  // Multi-sample 3+3 averaging + parent-to-child shift
  const crispArr = [
    { coreCentroidHz: 5600, coreCrispVsWetDb: 5.0, coreUpperVsWetDb: 4.6, wetFlutter: 0.14 },
    { coreCentroidHz: 6000, coreCrispVsWetDb: 6.2, coreUpperVsWetDb: 5.8, wetFlutter: 0.18 },
    { coreCentroidHz: 7900, coreCrispVsWetDb: 9.5, coreUpperVsWetDb: 9.0, wetFlutter: 0.12 }, // outlier ignored by median
  ];
  const wetArr = [
    { coreCentroidHz: 3100, coreCrispVsWetDb: -3.2, coreUpperVsWetDb: -5.0, wetFlutter: 0.56 },
    { coreCentroidHz: 3400, coreCrispVsWetDb: -2.0, coreUpperVsWetDb: -4.2, wetFlutter: 0.62 },
    { coreCentroidHz: 2200, coreCrispVsWetDb: -8.0, coreUpperVsWetDb: -9.5, wetFlutter: 0.50 },
  ];
  const childCal = computeCustomCalibration(crispArr, wetArr, { speaker: 'child' });
  const parentCal = computeCustomCalibration(crispArr, wetArr, { speaker: 'parent' });
  assert.equal(childCal.ok, true);
  assert.deepEqual(childCal.sampleCounts, { crisp: 3, wet: 3 });
  assert.equal(childCal.centroidCutoff, 4550); // median 6000 & 3100 -> 4550
  assert.equal(parentCal.centroidCutoff, childCal.centroidCutoff + PARENT_TO_CHILD_SHIFT.centroidHz);
  assert.equal(parentCal.crispVsWetCutoff, Number((childCal.crispVsWetCutoff + PARENT_TO_CHILD_SHIFT.ratioDb).toFixed(1)));
  assert.ok(typeof parentCal.flutterMax === 'number' && parentCal.flutterMax > 0.35 && parentCal.flutterMax < 0.65);

  // Parent-Guided Live Learning: needs >= 3 crisp + >= 3 wet, rejects inverted tags, activates cleanly at 3+3
  const fp = extractCalibrationFingerprint(strongRes);
  assert.ok(fp && typeof fp.coreCentroidHz === 'number' && typeof fp.coreUpperVsWetDb === 'number');
  assert.equal(extractCalibrationFingerprint({ hasFricative: false }), null);

  const notEnough = computeLearnedCalibration({ crisp: crispArr.slice(0, 2), wet: wetArr });
  assert.equal(notEnough.ok, false);
  assert.equal(notEnough.ready, false);

  const inverted = computeLearnedCalibration({ crisp: wetArr, wet: crispArr });
  assert.equal(inverted.ok, false);
  assert.equal(inverted.inverted, true);

  const learned = computeLearnedCalibration({ crisp: crispArr, wet: wetArr });
  assert.equal(learned.ok, true);
  assert.equal(learned.source, 'learned');
  assert.equal(learned.quality, 'great');
  assert.ok(learned.centroidCutoff > 4400 && learned.centroidCutoff < 4800);
  assert.ok(typeof learned.upperVsWetCutoff === 'number');
  assert.ok(typeof learned.flutterMax === 'number');
});

test('live server.mjs serves HTTP assets, /api/lan-info, and valid HTTPS X.509 cert', async () => {
  const HTTP_PORT = 18765;
  const HTTPS_PORT = 18443;
  const proc = spawn(process.execPath, ['server.mjs'], {
    cwd: ROOT_DIR,
    env: {
      ...process.env,
      HOST: '127.0.0.1',
      PORT: String(HTTP_PORT),
      HTTPS_PORT: String(HTTPS_PORT),
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  try {
    await waitForServerReady(proc);

    for (const reqPath of [
      '/index.html',
      '/manifest.json',
      '/js/characters.js',
      '/js/app.js',
      '/js/accessories/hats.js',
      '/js/accessories/hats-pack2.js',
      '/js/accessories/eyewear.js',
      '/js/accessories/eyewear-pack2.js',
      '/js/accessories/outfits.js',
      '/js/accessories/outfits-pack2.js',
      '/js/accessories/flair.js',
      '/js/accessories/flair-pack2.js',
      '/assets/cards/sun.png',
    ]) {
      const res = await httpGet(`http://127.0.0.1:${HTTP_PORT}${reqPath}`);
      assert.equal(res.status, 200, `Expected HTTP 200 for ${reqPath}, got ${res.status}`);
      assert.ok(res.body.length > 0, `Empty body for ${reqPath}`);
    }

    const lanRes = await httpGet(`http://127.0.0.1:${HTTP_PORT}/api/lan-info`);
    assert.equal(lanRes.status, 200);
    const lanInfo = JSON.parse(lanRes.body.toString('utf8'));
    assert.equal(lanInfo.port, HTTP_PORT);
    assert.equal(lanInfo.httpsPort, HTTPS_PORT);
    assert.ok(Array.isArray(lanInfo.lanIps));
    assert.ok(Array.isArray(lanInfo.httpUrls));
    assert.ok(Array.isArray(lanInfo.httpsUrls));

    // Verify HTTPS TLS handshake and inspect X.509 certificate SANs
    const peerCertRaw = await new Promise((resolve, reject) => {
      const req = https.get(
        {
          hostname: '127.0.0.1',
          port: HTTPS_PORT,
          path: '/api/lan-info',
          rejectUnauthorized: false,
        },
        (res) => {
          const chunks = [];
          const cert = res.socket.getPeerCertificate(true);
          res.on('data', (c) => chunks.push(c));
          res.on('end', () => {
            assert.equal(res.statusCode, 200);
            resolve({ cert, body: Buffer.concat(chunks).toString('utf8') });
          });
        },
      );
      req.on('error', reject);
    });

    assert.ok(peerCertRaw.cert && peerCertRaw.cert.raw, 'Expected peer certificate raw DER bytes');
    const x509 = new crypto.X509Certificate(peerCertRaw.cert.raw);
    const san = x509.subjectAltName || '';
    assert.ok(san.includes('DNS:localhost'), `SAN missing DNS:localhost — got: ${san}`);
    assert.ok(san.includes('IP Address:127.0.0.1'), `SAN missing IP Address:127.0.0.1 — got: ${san}`);

    // Verify TLS socket connects directly too
    await new Promise((resolve, reject) => {
      const sock = tls.connect(
        { host: 'localhost', port: HTTPS_PORT, servername: 'localhost', rejectUnauthorized: false },
        () => {
          const ok = sock.authorized || sock.getPeerX509Certificate() instanceof crypto.X509Certificate;
          sock.end();
          assert.ok(ok);
          resolve();
        },
      );
      sock.on('error', reject);
    });
  } finally {
    proc.kill('SIGTERM');
    await new Promise((resolve) => {
      const timer = setTimeout(() => {
        try { proc.kill('SIGKILL'); } catch {}
        resolve();
      }, 2000);
      proc.once('exit', () => {
        clearTimeout(timer);
        resolve();
      });
    });
  }
});

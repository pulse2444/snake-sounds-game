// Backwards-compatible wrapper for Sammy the Snake SVG renderer
import { renderCharacterSVG } from './characters.js';

export function renderSammySVG({
  hat = 'none',
  eyewear,
  outfit,
  mood = 'happy',
  className = 'sammy-svg',
} = {}) {
  let resolvedHat = hat;
  let resolvedEyewear = eyewear;
  let resolvedOutfit = outfit;

  if (hat === 'sunglasses') {
    resolvedHat = 'none';
    if (!resolvedEyewear || resolvedEyewear === 'none') {
      resolvedEyewear = 'sunglasses';
    }
  } else if (hat === 'cape') {
    resolvedHat = 'none';
    if (!resolvedOutfit || resolvedOutfit === 'none') {
      resolvedOutfit = 'cape';
    }
  }

  return renderCharacterSVG({
    character: 'sammy',
    hat: resolvedHat,
    eyewear: resolvedEyewear ?? 'none',
    outfit: resolvedOutfit ?? 'none',
    mood,
    className,
  });
}

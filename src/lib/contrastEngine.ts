import type { Color, WCAGResult } from '../types/color.types';

// ============================================================
// WCAG 2.1 RELATIVE LUMINANCE
// Formula: L = 0.2126R + 0.7152G + 0.0722B
// ============================================================

const toLinear = (channel: number): number => {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
};

export const getRelativeLuminance = (color: Color): number => {
  const { r, g, b } = color.rgb;
  return (
    0.2126 * toLinear(r) +
    0.7152 * toLinear(g) +
    0.0722 * toLinear(b)
  );
};

// ============================================================
// CONTRAST RATIO
// Formula: (L1 + 0.05) / (L2 + 0.05) where L1 > L2
// ============================================================

export const getContrastRatio = (color1: Color, color2: Color): number => {
  const l1 = getRelativeLuminance(color1);
  const l2 = getRelativeLuminance(color2);

  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);

  return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
};

// ============================================================
// WCAG EVALUATION
// ============================================================

export const evaluateWCAG = (
  foreground: Color,
  background: Color
): WCAGResult => {
  const ratio = getContrastRatio(foreground, background);

  const AA_normal = ratio >= 4.5 ? 'pass' : 'fail';
  const AA_large = ratio >= 3 ? 'pass' : 'fail';
  const AAA_normal = ratio >= 7 ? 'pass' : 'fail';
  const AAA_large = ratio >= 4.5 ? 'pass' : 'fail';

  let score: WCAGResult['score'];
  if (ratio >= 7) score = 'excellent';
  else if (ratio >= 4.5) score = 'good';
  else if (ratio >= 3) score = 'poor';
  else score = 'fail';

  return {
    ratio,
    AA_normal,
    AA_large,
    AAA_normal,
    AAA_large,
    score,
  };
};

// ============================================================
// AUTO-SUGGEST ACCESSIBLE COLOR
// Finds nearest accessible foreground for a given background
// ============================================================

export const suggestAccessibleColor = (
  foreground: Color,
  background: Color,
  targetLevel: 'AA' | 'AAA' = 'AA'
): string => {
  const targetRatio = targetLevel === 'AAA' ? 7 : 4.5;
  const currentRatio = getContrastRatio(foreground, background);

  if (currentRatio >= targetRatio) return foreground.hex;

  const bgLuminance = getRelativeLuminance(background);

  // Try white first, then black
  const whiteContrast = (1 + 0.05) / (bgLuminance + 0.05);
  const blackContrast = (bgLuminance + 0.05) / (0 + 0.05);

  return whiteContrast >= targetRatio
    ? '#FFFFFF'
    : blackContrast >= targetRatio
    ? '#000000'
    : '#000000';
};

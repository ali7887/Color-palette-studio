// src/lib/contrastEngine.ts
// ============================================================
// WCAG 2.1 - Engine محاسبات کنتراست و luminance
// ============================================================

import type { Color, WCAGResult } from '../types/color.types';
import type { RGB, WCAGLevel, WCAGCompliance } from '../types/color.types';

// ============================================================
// RELATIVE LUMINANCE
// فرمول: L = 0.2126·R + 0.7152·G + 0.0722·B  (IEC 61966-2-1)
// آستانه linearization: c <= 0.04045
// ============================================================

/**
 * کانال رنگی [0,255] را به مقدار خطی (linear light) تبدیل می‌کند
 */
const toLinear = (channel: number): number => {
  const c = channel / 255;
  return c <= 0.04045
    ? c / 12.92
    : Math.pow((c + 0.055) / 1.055, 2.4);
};

/**
 * روشنایی نسبی یک رنگ را محاسبه می‌کند
 * خروجی: عدد در بازه [0, 1]
 * - 0 = کاملاً سیاه
 * - 1 = کاملاً سفید
 */
export const getRelativeLuminance = (color: Color): number => {
  const { r, g, b } = color.rgb;
  return (
    0.2126 * toLinear(r) +
    0.7152 * toLinear(g) +
    0.0722 * toLinear(b)
  );
};

/**
 * روشنایی نسبی را مستقیماً از مقادیر RGB محاسبه می‌کند
 * (برای استفاده داخلی توسط colorMath.ts)
 */
export const getRelativeLuminanceFromRGB = (rgb: RGB): number => {
  return (
    0.2126 * toLinear(rgb.r) +
    0.7152 * toLinear(rgb.g) +
    0.0722 * toLinear(rgb.b)
  );
};

// ============================================================
// CONTRAST RATIO
// فرمول: (L1 + 0.05) / (L2 + 0.05)  که L1 ≥ L2
// بازه خروجی: [1, 21]
// ============================================================

/**
 * نسبت کنتراست بین دو رنگ را محاسبه می‌کند
 * خروجی به دو رقم اعشار گرد می‌شود
 */
export const getContrastRatio = (color1: Color, color2: Color): number => {
  const l1 = getRelativeLuminance(color1);
  const l2 = getRelativeLuminance(color2);

  const lighter = Math.max(l1, l2);
  const darker  = Math.min(l1, l2);

  return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
};

// ============================================================
// WCAG LEVEL EVALUATION
// ============================================================

/**
 * سطح WCAG را بر اساس نسبت کنتراست برمی‌گرداند
 *
 * | ratio  | سطح  | کاربرد                            |
 * |--------|------|-----------------------------------|
 * | ≥ 7    | AAA  | متن عادی - بالاترین سطح دسترس‌پذیری |
 * | ≥ 4.5  | AA   | متن عادی - حداقل قابل قبول         |
 * | ≥ 3    | AA*  | متن بزرگ (≥18pt یا 14pt bold)      |
 * | < 3    | Fail | غیرقابل قبول                       |
 */
export const evaluateWCAG = (
  foreground: Color,
  background: Color
): WCAGResult => {
  const ratio = getContrastRatio(foreground, background);

  return {
    ratio,
    AA_normal:  ratio >= 4.5 ? 'pass' : 'fail',
    AA_large:   ratio >= 3   ? 'pass' : 'fail',
    AAA_normal: ratio >= 7   ? 'pass' : 'fail',
    AAA_large:  ratio >= 4.5 ? 'pass' : 'fail',
    score: ratio >= 7   ? 'excellent'
         : ratio >= 4.5 ? 'good'
         : ratio >= 3   ? 'poor'
         : 'fail',
  };
};

// ============================================================
// AUTO-SUGGEST ACCESSIBLE COLOR
// پیشنهاد رنگ پیش‌زمینه با کنتراست کافی برای یک پس‌زمینه
// ============================================================

/**
 * اگر رنگ فعلی کنتراست کافی ندارد، نزدیک‌ترین رنگ accessible را
 * پیشنهاد می‌دهد (سفید یا سیاه، بر اساس luminance پس‌زمینه)
 */
export const suggestAccessibleColor = (
  foreground: Color,
  background: Color,
  targetLevel: 'AA' | 'AAA' = 'AA'
): string => {
  const targetRatio = targetLevel === 'AAA' ? 7 : 4.5;
  const currentRatio = getContrastRatio(foreground, background);

  if (currentRatio >= targetRatio) return foreground.hex;

  const bgLum = getRelativeLuminance(background);

  // کنتراست با سفید: (1 + 0.05) / (bgLum + 0.05)
  const whiteContrast = 1.05 / (bgLum + 0.05);
  // کنتراست با سیاه: (bgLum + 0.05) / 0.05
  const blackContrast = (bgLum + 0.05) / 0.05;

  // رنگی را انتخاب کن که کنتراست بیشتری دارد
  return whiteContrast >= blackContrast ? '#FFFFFF' : '#000000';
};

/**
 * محاسبه Contrast Ratio بین دو رنگ RGB
 */
export function calculateContrastRatio(fg: RGB, bg: RGB): number {
  const l1 = getRelativeLuminanceFromRGB(fg);
  const l2 = getRelativeLuminanceFromRGB(bg);
  
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * بررسی Compliance با استانداردهای WCAG
 */
export function checkWCAGCompliance(
  ratio: number,
  level: WCAGLevel
): WCAGCompliance {
  const normalTextMin = level === 'AA' ? 4.5 : 7;
  const largeTextMin = level === 'AA' ? 3 : 4.5;
  const uiComponentsMin = 3;

  return {
    normalText: ratio >= normalTextMin,
    largeText: ratio >= largeTextMin,
    uiComponents: ratio >= uiComponentsMin,
  };
}

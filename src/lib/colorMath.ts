// src/lib/colorMath.ts
// ============================================================
// توابع ریاضی رنگ: تبدیل فضاهای رنگی، تولید پالت، کنتراست
// ============================================================

import type { Color } from '../types/color.types';
import {
  getRelativeLuminanceFromRGB,
  getContrastRatio as engineGetContrastRatio,
} from './contrastEngine';

// ============================================================
// SECTION 1: HEX ↔ RGB
// ============================================================

/**
 * رشته hex را به اجزای RGB تبدیل می‌کند
 * پشتیبانی از فرمت‌های #RGB و #RRGGBB
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  // نرمال‌سازی: حذف # و گسترش فرمت کوتاه
  const clean = hex.replace(/^#/, '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;

  if (!/^[0-9A-Fa-f]{6}$/.test(full)) {
    throw new Error(`Invalid hex color: "${hex}"`);
  }

  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

/**
 * مقادیر RGB را به رشته hex تبدیل می‌کند
 * خروجی: #RRGGBB با حروف بزرگ
 */
export function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number): string =>
    Math.round(Math.max(0, Math.min(255, n)))
      .toString(16)
      .padStart(2, '0')
      .toUpperCase();

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

// ============================================================
// SECTION 2: RGB ↔ HSL
// H: [0,360)   S: [0,100]   L: [0,100]
// ============================================================

/**
 * تبدیل RGB به HSL
 *
 * فرمول‌ها:
 * - $M = \max(R,G,B)$،  $m = \min(R,G,B)$،  $\delta = M - m$
 * - $L = \frac{M + m}{2}$
 * - $S = \frac{\delta}{1 - |2L - 1|}$  (اگر $\delta \neq 0$)
 */
export function rgbToHsl(
  r: number,
  g: number,
  b: number
): { h: number; s: number; l: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  // Lightness
  const l = (max + min) / 2;

  // Saturation
  let s = 0;
  if (delta !== 0) {
    s = delta / (1 - Math.abs(2 * l - 1));
  }

  // Hue
  let h = 0;
  if (delta !== 0) {
    if (max === rn)      h = ((gn - bn) / delta + 6) % 6;
    else if (max === gn) h = (bn - rn) / delta + 2;
    else                 h = (rn - gn) / delta + 4;
    h *= 60;
  }

  return {
    h: Math.round(h),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

/**
 * تبدیل HSL به RGB
 *
 * فرمول: از الگوریتم استاندارد CSS Color Level 4 استفاده می‌شود
 * - $C = (1 - |2L - 1|) \cdot S$
 * - $X = C \cdot (1 - |H/60 \bmod 2 - 1|)$
 */
export function hslToRgb(
  h: number,
  s: number,
  l: number
): { r: number; g: number; b: number } {
  // نرمال‌سازی به بازه [0,1]
  const sn = s / 100;
  const ln = l / 100;

  const c = (1 - Math.abs(2 * ln - 1)) * sn; // Chroma
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = ln - c / 2;

  let r1 = 0, g1 = 0, b1 = 0;

  if      (h < 60)  { r1 = c; g1 = x; b1 = 0; }
  else if (h < 120) { r1 = x; g1 = c; b1 = 0; }
  else if (h < 180) { r1 = 0; g1 = c; b1 = x; }
  else if (h < 240) { r1 = 0; g1 = x; b1 = c; }
  else if (h < 300) { r1 = x; g1 = 0; b1 = c; }
  else              { r1 = c; g1 = 0; b1 = x; }

  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255),
  };
}

// ============================================================
// SECTION 3: RGB ↔ HSV
// H: [0,360)   S: [0,100]   V: [0,100]
// ============================================================

/**
 * تبدیل RGB به HSV (HSB)
 * - $V = \max(R,G,B)$
 * - $S = \delta / V$  (اگر $V \neq 0$)
 */
export function rgbToHsv(
  r: number,
  g: number,
  b: number
): { h: number; s: number; v: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  const v = max;
  const s = max === 0 ? 0 : delta / max;

  let h = 0;
  if (delta !== 0) {
    if      (max === rn) h = ((gn - bn) / delta + 6) % 6;
    else if (max === gn) h = (bn - rn) / delta + 2;
    else                 h = (rn - gn) / delta + 4;
    h *= 60;
  }

  return {
    h: Math.round(h),
    s: Math.round(s * 100),
    v: Math.round(v * 100),
  };
}

// ============================================================
// SECTION 4: RGB → CIE Lab
// فضای رنگی perceptually uniform
// ============================================================

/** تبدیل RGB به XYZ (D65 illuminant) */
function rgbToXyz(
  r: number,
  g: number,
  b: number
): { x: number; y: number; z: number } {
  // گاما‌زدایی (linearization)
  const toLinear = (c: number): number => {
    const n = c / 255;
    return n <= 0.04045 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
  };

  const rl = toLinear(r);
  const gl = toLinear(g);
  const bl = toLinear(b);

  // ماتریس تبدیل sRGB → XYZ (D65)
  return {
    x: rl * 0.4124564 + gl * 0.3575761 + bl * 0.1804375,
    y: rl * 0.2126729 + gl * 0.7151522 + bl * 0.0721750,
    z: rl * 0.0193339 + gl * 0.1191920 + bl * 0.9503041,
  };
}

/** تابع کمکی XYZ → Lab */
function labF(t: number): number {
  const delta = 6 / 29;
  return t > delta ** 3
    ? Math.cbrt(t)
    : t / (3 * delta ** 2) + 4 / 29;
}

/**
 * تبدیل RGB به CIE L*a*b*
 *
 * نقطه سفید مرجع D65:
 * $X_n = 0.95047$،  $Y_n = 1.00000$،  $Z_n = 1.08883$
 */
export function rgbToLab(
  r: number,
  g: number,
  b: number
): { l: number; a: number; b: number } {
  const { x, y, z } = rgbToXyz(r, g, b);

  // نرمال‌سازی با نقطه سفید D65
  const fx = labF(x / 0.95047);
  const fy = labF(y / 1.00000);
  const fz = labF(z / 1.08883);

  return {
    l: Math.round((116 * fy - 16) * 100) / 100,
    a: Math.round((500 * (fx - fy)) * 100) / 100,
    b: Math.round((200 * (fy - fz)) * 100) / 100,
  };
}

// ============================================================
// SECTION 5: UTILITY
// ============================================================

/** شناسه تصادفی 9 کاراکتری تولید می‌کند */
export function generateId(): string {
  return Math.random().toString(36).slice(2, 11);
}

// ============================================================
// SECTION 6: COLOR OBJECT
// ============================================================

/**
 * یک شیء Color کامل از روی hex string می‌سازد
 */
export function createColor(hex: string, name: string = ''): Color {
  const normalizedHex = hex.startsWith('#') ? hex : `#${hex}`;
  const rgb = hexToRgb(normalizedHex);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
  const lab = rgbToLab(rgb.r, rgb.g, rgb.b);

  return {
    id:     generateId(),
    hex:    normalizedHex.toUpperCase(),
    rgb,
    hsl,
    hsv,
    lab,
    name,
    locked: false,
  };
}

// ============================================================
// SECTION 7: COLOR MANIPULATIONS
// ============================================================

/**
 * Hue رنگ را به اندازه degrees می‌چرخاند
 * @param degrees - مقدار چرخش در بازه (-360, 360)
 */
export function rotateHue(color: Color, degrees: number): Color {
  const newHue = ((color.hsl.h + degrees) % 360 + 360) % 360;
  const rgb    = hslToRgb(newHue, color.hsl.s, color.hsl.l);
  const hex    = rgbToHex(rgb.r, rgb.g, rgb.b);

  return createColor(hex);
}

/**
 * مقیاس سایه‌های یک رنگ را با 9 سطح روشنایی تولید می‌کند
 * سطوح lightness: 95، 85، 75، 65، 50، 35، 25، 15، 10
 */
export function generateShadeScale(baseColor: Color): Color[] {
  const lightnesses = [95, 85, 75, 65, 50, 35, 25, 15, 10] as const;

  return lightnesses.map((l) => {
    const rgb = hslToRgb(baseColor.hsl.h, baseColor.hsl.s, l);
    const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
    return createColor(hex);
  });
}

// ============================================================
// SECTION 8: CONTRAST (wrapper روی contrastEngine)
// ============================================================

/**
 * نسبت کنتراست بین دو رنگ hex را محاسبه می‌کند
 * از contrastEngine به عنوان منبع واحد حقیقت استفاده می‌کند
 */
export function getContrastRatio(hex1: string, hex2: string): number {
  const color1 = createColor(hex1);
  const color2 = createColor(hex2);
  return engineGetContrastRatio(color1, color2);
}

/**
 * سطح WCAG را بر اساس نسبت کنتراست برمی‌گرداند
 *
 * | نسبت   | سطح  | رنگ نمایشی                   |
 * |--------|------|------------------------------|
 * | ≥ 7    | AAA  | سبز تیره                     |
 * | ≥ 4.5  | AA   | آبی                          |
 * | ≥ 3    | AA*  | نارنجی (فقط متن بزرگ)        |
 * | < 3    | Fail | قرمز                         |
 */
export function getWcagLevel(ratio: number): {
  label: 'AAA' | 'AA' | 'AA*' | 'Fail';
  pass:  boolean;
  color: string;
} {
  if (ratio >= 7)   return { label: 'AAA',  pass: true,  color: 'hsl(142, 72%, 29%)' };
  if (ratio >= 4.5) return { label: 'AA',   pass: true,  color: 'hsl(217, 91%, 40%)' };
  if (ratio >= 3)   return { label: 'AA*',  pass: true,  color: 'hsl(38, 95%, 40%)'  };
  return              { label: 'Fail', pass: false, color: 'hsl(0, 72%, 45%)'   };
}

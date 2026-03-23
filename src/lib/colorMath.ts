import type { RGB, HSL, HSB, CMYK, LAB, Color } from '../types/color.types';

// ============================================================
// ID GENERATOR
// ============================================================

export const generateId = (): string =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

// ============================================================
// HEX ↔ RGB
// ============================================================

export const hexToRgb = (hex: string): RGB => {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;

  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
};

export const rgbToHex = ({ r, g, b }: RGB): string => {
  const toHex = (n: number): string => {
    const clamped = Math.max(0, Math.min(255, Math.round(n)));
    return clamped.toString(16).padStart(2, '0');
  };
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};

// ============================================================
// RGB ↔ HSL
// ============================================================

export const rgbToHsl = ({ r, g, b }: RGB): HSL => {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (delta !== 0) {
    s = delta / (1 - Math.abs(2 * l - 1));

    switch (max) {
      case rn:
        h = ((gn - bn) / delta + (gn < bn ? 6 : 0)) / 6;
        break;
      case gn:
        h = ((bn - rn) / delta + 2) / 6;
        break;
      case bn:
        h = ((rn - gn) / delta + 4) / 6;
        break;
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
};

export const hslToRgb = ({ h, s, l }: HSL): RGB => {
  const sn = s / 100;
  const ln = l / 100;
  const hn = h / 360;

  if (sn === 0) {
    const val = Math.round(ln * 255);
    return { r: val, g: val, b: val };
  }

  const hue2rgb = (p: number, q: number, t: number): number => {
    let tn = t;
    if (tn < 0) tn += 1;
    if (tn > 1) tn -= 1;
    if (tn < 1 / 6) return p + (q - p) * 6 * tn;
    if (tn < 1 / 2) return q;
    if (tn < 2 / 3) return p + (q - p) * (2 / 3 - tn) * 6;
    return p;
  };

  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;

  return {
    r: Math.round(hue2rgb(p, q, hn + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, hn) * 255),
    b: Math.round(hue2rgb(p, q, hn - 1 / 3) * 255),
  };
};

// ============================================================
// RGB ↔ HSB
// ============================================================

export const rgbToHsb = ({ r, g, b }: RGB): HSB => {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  let h = 0;
  const s = max === 0 ? 0 : delta / max;
  const bv = max;

  if (delta !== 0) {
    switch (max) {
      case rn:
        h = ((gn - bn) / delta + (gn < bn ? 6 : 0)) / 6;
        break;
      case gn:
        h = ((bn - rn) / delta + 2) / 6;
        break;
      case bn:
        h = ((rn - gn) / delta + 4) / 6;
        break;
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    b: Math.round(bv * 100),
  };
};

// ============================================================
// RGB ↔ CMYK
// ============================================================

export const rgbToCmyk = ({ r, g, b }: RGB): CMYK => {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;

  const k = 1 - Math.max(rn, gn, bn);

  if (k === 1) return { c: 0, m: 0, y: 0, k: 100 };

  return {
    c: Math.round(((1 - rn - k) / (1 - k)) * 100),
    m: Math.round(((1 - gn - k) / (1 - k)) * 100),
    y: Math.round(((1 - bn - k) / (1 - k)) * 100),
    k: Math.round(k * 100),
  };
};

// ============================================================
// RGB ↔ LAB (via XYZ)
// ============================================================

const linearize = (c: number): number => {
  const cn = c / 255;
  return cn <= 0.04045 ? cn / 12.92 : Math.pow((cn + 0.055) / 1.055, 2.4);
};

export const rgbToLab = ({ r, g, b }: RGB): LAB => {
  const rl = linearize(r);
  const gl = linearize(g);
  const bl = linearize(b);

  // sRGB to XYZ (D65)
  const x = (rl * 0.4124564 + gl * 0.3575761 + bl * 0.1804375) / 0.95047;
  const y = (rl * 0.2126729 + gl * 0.7151522 + bl * 0.072175) / 1.0;
  const z = (rl * 0.0193339 + gl * 0.119192 + bl * 0.9503041) / 1.08883;

  const f = (t: number): number =>
    t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;

  const fx = f(x);
  const fy = f(y);
  const fz = f(z);

  return {
    l: Math.round((116 * fy - 16) * 10) / 10,
    a: Math.round((500 * (fx - fy)) * 10) / 10,
    b: Math.round((200 * (fy - fz)) * 10) / 10,
  };
};

// ============================================================
// COLOR FACTORY — creates a full Color object from hex
// ============================================================

export const createColor = (hex: string, name?: string): Color => {
  const cleanHex = hex.startsWith('#') ? hex : `#${hex}`;
  const rgb = hexToRgb(cleanHex);
  const hsl = rgbToHsl(rgb);

  return {
    id: generateId(),
    hex: cleanHex.toUpperCase(),
    rgb,
    hsl,
    name,
  };
};

// ============================================================
// COLOR MANIPULATION
// ============================================================

export const lighten = (color: Color, amount: number): Color => {
  const newL = Math.min(100, color.hsl.l + amount);
  const newHsl: HSL = { ...color.hsl, l: newL };
  const newRgb = hslToRgb(newHsl);
  const newHex = rgbToHex(newRgb);
  return createColor(newHex);
};

export const darken = (color: Color, amount: number): Color => {
  const newL = Math.max(0, color.hsl.l - amount);
  const newHsl: HSL = { ...color.hsl, l: newL };
  const newRgb = hslToRgb(newHsl);
  const newHex = rgbToHex(newRgb);
  return createColor(newHex);
};

export const saturate = (color: Color, amount: number): Color => {
  const newS = Math.min(100, color.hsl.s + amount);
  const newHsl: HSL = { ...color.hsl, s: newS };
  const newRgb = hslToRgb(newHsl);
  return createColor(rgbToHex(newRgb));
};

export const desaturate = (color: Color, amount: number): Color => {
  const newS = Math.max(0, color.hsl.s - amount);
  const newHsl: HSL = { ...color.hsl, s: newS };
  const newRgb = hslToRgb(newHsl);
  return createColor(rgbToHex(newRgb));
};

export const rotateHue = (color: Color, degrees: number): Color => {
  const newH = (color.hsl.h + degrees + 360) % 360;
  const newHsl: HSL = { ...color.hsl, h: newH };
  const newRgb = hslToRgb(newHsl);
  return createColor(rgbToHex(newRgb));
};

export const mixColors = (color1: Color, color2: Color, weight = 0.5): Color => {
  const r = Math.round(color1.rgb.r * (1 - weight) + color2.rgb.r * weight);
  const g = Math.round(color1.rgb.g * (1 - weight) + color2.rgb.g * weight);
  const b = Math.round(color1.rgb.b * (1 - weight) + color2.rgb.b * weight);
  return createColor(rgbToHex({ r, g, b }));
};

// ============================================================
// SHADE SCALE GENERATOR (Tailwind-like: 50–950)
// ============================================================

export const generateShadeScale = (
  baseColor: Color
): Record<string, Color> => {
  const lightnesses: Record<string, number> = {
    '50': 97,
    '100': 93,
    '200': 85,
    '300': 74,
    '400': 62,
    '500': 50,
    '600': 40,
    '700': 31,
    '800': 23,
    '900': 15,
    '950': 9,
  };

  const result: Record<string, Color> = {};

  for (const [key, lightness] of Object.entries(lightnesses)) {
    const newHsl: HSL = {
      h: baseColor.hsl.h,
      s: Math.max(10, baseColor.hsl.s - Math.abs(lightness - 50) * 0.1),
      l: lightness,
    };
    const rgb = hslToRgb(newHsl);
    result[key] = createColor(rgbToHex(rgb));
  }

  return result;
};

// ============================================================
// PERCEIVED BRIGHTNESS
// ============================================================

export const getPerceivedBrightness = (color: Color): number => {
  const { r, g, b } = color.rgb;
  return (r * 299 + g * 587 + b * 114) / 1000;
};

export const getTextColorForBackground = (bgColor: Color): '#FFFFFF' | '#000000' => {
  return getPerceivedBrightness(bgColor) > 128 ? '#000000' : '#FFFFFF';
};

// ============================================================
// COLOR VALIDATION
// ============================================================

export const isValidHex = (hex: string): boolean => {
  return /^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(hex);
};

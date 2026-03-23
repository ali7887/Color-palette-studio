import type { Color, HarmonyType } from '../types/color.types';
import { createColor, hslToRgb, rgbToHex } from './colorMath';

// ============================================================
// HARMONY GENERATOR
// ============================================================

const colorFromHue = (baseColor: Color, hueShift: number): Color => {
  const newH = (baseColor.hsl.h + hueShift + 360) % 360;
  const rgb = hslToRgb({
    h: newH,
    s: baseColor.hsl.s,
    l: baseColor.hsl.l,
  });
  return createColor(rgbToHex(rgb));
};

export const generateHarmony = (
  baseColor: Color,
  harmonyType: HarmonyType
): Color[] => {
  switch (harmonyType) {
    case 'complementary':
      return [baseColor, colorFromHue(baseColor, 180)];

    case 'split-complementary':
      return [
        baseColor,
        colorFromHue(baseColor, 150),
        colorFromHue(baseColor, 210),
      ];

    case 'triadic':
      return [
        baseColor,
        colorFromHue(baseColor, 120),
        colorFromHue(baseColor, 240),
      ];

    case 'tetradic':
      return [
        baseColor,
        colorFromHue(baseColor, 90),
        colorFromHue(baseColor, 180),
        colorFromHue(baseColor, 270),
      ];

    case 'analogous':
      return [
        colorFromHue(baseColor, -30),
        colorFromHue(baseColor, -15),
        baseColor,
        colorFromHue(baseColor, 15),
        colorFromHue(baseColor, 30),
      ];

    case 'monochromatic': {
      const steps = [20, 10, 0, -10, -20];
      return steps.map((shift) => {
        const newL = Math.max(5, Math.min(95, baseColor.hsl.l + shift * 2));
        const rgb = hslToRgb({ ...baseColor.hsl, l: newL });
        return createColor(rgbToHex(rgb));
      });
    }

    default:
      return [baseColor];
  }
};

// ============================================================
// COLOR WHEEL POINT CALCULATOR
// ============================================================

export interface WheelPoint {
  x: number;
  y: number;
  color: Color;
  label: string;
}

export const getWheelPoints = (
  baseColor: Color,
  harmonyType: HarmonyType,
  centerX: number,
  centerY: number,
  radius: number
): WheelPoint[] => {
  const colors = generateHarmony(baseColor, harmonyType);

  return colors.map((color, index) => {
    const angleRad = ((color.hsl.h - 90) * Math.PI) / 180;
    const dist = radius * (color.hsl.s / 100);
    return {
      x: centerX + Math.cos(angleRad) * dist,
      y: centerY + Math.sin(angleRad) * dist,
      color,
      label: index === 0 ? 'Base' : `Color ${index + 1}`,
    };
  });
};

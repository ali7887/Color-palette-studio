// src/lib/harmonyEngine.ts
import type { Color, HarmonyType } from '../types/color.types';
import { createColor, rotateHue } from './colorMath';

export const generateHarmony = (baseColor: Color, type: HarmonyType): Color[] => {
  switch (type) {
    case 'monochromatic':
      return [baseColor];

    case 'complementary':
      return [baseColor, rotateHue(baseColor, 180)];

    case 'analogous':
      return [rotateHue(baseColor, -30), baseColor, rotateHue(baseColor, 30)];

    case 'triadic':
      return [baseColor, rotateHue(baseColor, 120), rotateHue(baseColor, 240)];

    case 'tetradic':
      return [baseColor, rotateHue(baseColor, 90), rotateHue(baseColor, 180), rotateHue(baseColor, 270)];

    case 'split-complementary':
      return [baseColor, rotateHue(baseColor, 150), rotateHue(baseColor, 210)];

    default:
      return [baseColor];
  }
};

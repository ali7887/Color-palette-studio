// src/lib/gradientEngine.ts
import type { Gradient, Color } from '../types/color.types';
import { generateId } from './colorMath';

export const createGradient = (
  type: 'linear' | 'radial' | 'conic',
  stops: Array<{ color: Color; position: number }>,
  angle: number = 90
): Gradient => {
  const cssValue = generateGradientCSS(type, stops, angle);
  return {
    id: generateId(),
    name: `${type} gradient`,
    type,
    angle,
    stops,
    cssValue,
  };
};

export const generateGradientCSS = (
  type: 'linear' | 'radial' | 'conic',
  stops: Array<{ color: Color; position: number }>,
  angle: number
): string => {
  const stopStrings = stops
    .sort((a, b) => a.position - b.position)
    .map((stop) => `${stop.color.hex} ${stop.position}%`)
    .join(', ');

  switch (type) {
    case 'linear':
      return `linear-gradient(${angle}deg, ${stopStrings})`;
    case 'radial':
      return `radial-gradient(circle, ${stopStrings})`;
    case 'conic':
      return `conic-gradient(from ${angle}deg, ${stopStrings})`;
  }
};

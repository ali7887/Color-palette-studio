import { useCallback } from 'react';
import { useAppStore } from '../store/appStore';
import { createColor, generateShadeScale, generateId } from '../lib/colorMath';
import { generateHarmony } from '../lib/harmonyEngine';
import type { HarmonyType, Palette, SavedPalette } from '../types/color.types';

export const usePalette = () => {
  const { state, dispatch } = useAppStore();

  const generatePalette = useCallback(
    (hex: string, harmonyType: HarmonyType, name = 'My Palette') => {
      const baseColor = createColor(hex);
      const colors = generateHarmony(baseColor, harmonyType);
      const shades = generateShadeScale(baseColor);

      const palette: Palette = {
        id: generateId(),
        name,
        baseColor,
        harmonyType,
        colors,
        shades,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };

      dispatch({ type: 'SET_ACTIVE_PALETTE', payload: palette });
      return palette;
    },
    [dispatch]
  );

  const savePalette = useCallback(
    (palette: Palette) => {
      const saved: SavedPalette = {
        ...palette,
        tags: [],
        isFavorite: false,
      };
      dispatch({ type: 'SAVE_PALETTE', payload: saved });
    },
    [dispatch]
  );

  const deletePalette = useCallback(
    (id: string) => {
      dispatch({ type: 'DELETE_PALETTE', payload: id });
    },
    [dispatch]
  );

  const loadPalette = useCallback(
    (palette: Palette) => {
      dispatch({ type: 'SET_ACTIVE_PALETTE', payload: palette });
    },
    [dispatch]
  );

  return {
    activePalette: state.activePalette,
    savedPalettes: state.savedPalettes,
    generatePalette,
    savePalette,
    deletePalette,
    loadPalette,
  };
};

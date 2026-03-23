import { useCallback } from 'react';
import { useAppStore } from '../store/appStore';
import { createColor, generateId } from '../lib/colorMath';
import type { Gradient, GradientStop, GradientType } from '../types/color.types';

// ============================================================
// CSS STRING BUILDER
// ============================================================

export const buildGradientCSS = (gradient: Gradient): string => {
  const sortedStops = [...gradient.stops].sort(
    (a, b) => a.position - b.position
  );

  const stopsStr = sortedStops
    .map((stop) => `${stop.color.hex} ${stop.position}%`)
    .join(', ');

  switch (gradient.type) {
    case 'linear':
      return `linear-gradient(${gradient.angle}deg, ${stopsStr})`;
    case 'radial':
      return `radial-gradient(circle, ${stopsStr})`;
    case 'conic':
      return `conic-gradient(from ${gradient.angle}deg, ${stopsStr})`;
    default:
      return `linear-gradient(${gradient.angle}deg, ${stopsStr})`;
  }
};

// ============================================================
// HOOK
// ============================================================

export const useGradient = () => {
  const { state, dispatch } = useAppStore();

  const updateGradient = useCallback(
    (updates: Partial<Gradient>) => {
      if (!state.activeGradient) return;

      const updated: Gradient = {
        ...state.activeGradient,
        ...updates,
      };
      updated.cssString = buildGradientCSS(updated);

      dispatch({ type: 'SET_ACTIVE_GRADIENT', payload: updated });
    },
    [state.activeGradient, dispatch]
  );

  const addStop = useCallback(
    (position: number, hex: string) => {
      if (!state.activeGradient) return;

      const newStop: GradientStop = {
        id: generateId(),
        color: createColor(hex),
        position,
      };

      const updated: Gradient = {
        ...state.activeGradient,
        stops: [...state.activeGradient.stops, newStop],
      };
      updated.cssString = buildGradientCSS(updated);

      dispatch({ type: 'SET_ACTIVE_GRADIENT', payload: updated });
    },
    [state.activeGradient, dispatch]
  );

  const updateStop = useCallback(
    (stopId: string, updates: Partial<GradientStop>) => {
      if (!state.activeGradient) return;

      const updatedStops = state.activeGradient.stops.map((stop) => {
        if (stop.id !== stopId) return stop;
        const newStop = { ...stop, ...updates };
        if (updates.color === undefined && updates.position !== undefined) {
          return newStop;
        }
        return newStop;
      });

      const updated: Gradient = {
        ...state.activeGradient,
        stops: updatedStops,
      };
      updated.cssString = buildGradientCSS(updated);

      dispatch({ type: 'SET_ACTIVE_GRADIENT', payload: updated });
    },
    [state.activeGradient, dispatch]
  );

  const removeStop = useCallback(
    (stopId: string) => {
      if (!state.activeGradient) return;
      if (state.activeGradient.stops.length <= 2) return;

      const updated: Gradient = {
        ...state.activeGradient,
        stops: state.activeGradient.stops.filter((s) => s.id !== stopId),
      };
      updated.cssString = buildGradientCSS(updated);

      dispatch({ type: 'SET_ACTIVE_GRADIENT', payload: updated });
    },
    [state.activeGradient, dispatch]
  );

  const setGradientType = useCallback(
    (type: GradientType) => {
      updateGradient({ type });
    },
    [updateGradient]
  );

  const setAngle = useCallback(
    (angle: number) => {
      updateGradient({ angle });
    },
    [updateGradient]
  );

  const saveGradient = useCallback(() => {
    if (!state.activeGradient) return;
    dispatch({ type: 'SAVE_GRADIENT', payload: state.activeGradient });
  }, [state.activeGradient, dispatch]);

  return {
    gradient: state.activeGradient,
    savedGradients: state.savedGradients,
    updateGradient,
    addStop,
    updateStop,
    removeStop,
    setGradientType,
    setAngle,
    saveGradient,
  };
};

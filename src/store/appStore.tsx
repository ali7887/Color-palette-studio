import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  type ReactNode,
} from 'react';
import type { AppState, AppAction, Palette, Gradient, SavedPalette } from '../types/color.types';
import { createColor, generateShadeScale } from '../lib/colorMath';
import { generateHarmony } from '../lib/harmonyEngine';
import { generateId } from '../lib/colorMath';

// ============================================================
// INITIAL STATE
// ============================================================

const makeDefaultPalette = (): Palette => {
  const base = createColor('#6366F1', 'Indigo');
  const colors = generateHarmony(base, 'complementary');
  const shades = generateShadeScale(base);
  return {
    id: generateId(),
    name: 'My Palette',
    baseColor: base,
    harmonyType: 'complementary',
    colors,
    shades,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
};

const makeDefaultGradient = (): Gradient => {
  const base = createColor('#6366F1');
  const comp = createColor('#EC4899');
  return {
    id: generateId(),
    name: 'Violet Dream',
    type: 'linear',
    stops: [
      { id: generateId(), color: base, position: 0 },
      { id: generateId(), color: comp, position: 100 },
    ],
    angle: 135,
    cssString: 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)',
  };
};

const initialState: AppState = {
  currentView: 'palette',
  activePalette: makeDefaultPalette(),
  activeGradient: makeDefaultGradient(),
  savedPalettes: [],
  savedGradients: [],
  activePreviewScene: 'dashboard',
  isDarkMode: true,
};

// ============================================================
// REDUCER
// ============================================================

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };

    case 'SET_ACTIVE_PALETTE':
      return { ...state, activePalette: action.payload };

    case 'SET_ACTIVE_GRADIENT':
      return { ...state, activeGradient: action.payload };

    case 'SAVE_PALETTE': {
      const exists = state.savedPalettes.find((p) => p.id === action.payload.id);
      if (exists) {
        return {
          ...state,
          savedPalettes: state.savedPalettes.map((p) =>
            p.id === action.payload.id ? action.payload : p
          ),
        };
      }
      return {
        ...state,
        savedPalettes: [...state.savedPalettes, action.payload],
      };
    }

    case 'DELETE_PALETTE':
      return {
        ...state,
        savedPalettes: state.savedPalettes.filter((p) => p.id !== action.payload),
      };

    case 'UPDATE_PALETTE':
      return {
        ...state,
        savedPalettes: state.savedPalettes.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
      };

    case 'SAVE_GRADIENT': {
      const exists = state.savedGradients.find((g) => g.id === action.payload.id);
      if (exists) {
        return {
          ...state,
          savedGradients: state.savedGradients.map((g) =>
            g.id === action.payload.id ? action.payload : g
          ),
        };
      }
      return {
        ...state,
        savedGradients: [...state.savedGradients, action.payload],
      };
    }

    case 'DELETE_GRADIENT':
      return {
        ...state,
        savedGradients: state.savedGradients.filter((g) => g.id !== action.payload),
      };

    case 'SET_PREVIEW_SCENE':
      return { ...state, activePreviewScene: action.payload };

    case 'TOGGLE_DARK_MODE':
      return { ...state, isDarkMode: !state.isDarkMode };

    case 'LOAD_SAVED_DATA':
      return {
        ...state,
        savedPalettes: action.payload.savedPalettes,
        savedGradients: action.payload.savedGradients,
      };

    default:
      return state;
  }
};

// ============================================================
// CONTEXT
// ============================================================

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextValue | null>(null);

// ============================================================
// PROVIDER
// ============================================================

const STORAGE_KEY = 'palette-studio-data';

interface StoredData {
  savedPalettes: SavedPalette[];
  savedGradients: Gradient[];
}

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data: StoredData = JSON.parse(raw);
        dispatch({
          type: 'LOAD_SAVED_DATA',
          payload: {
            savedPalettes: data.savedPalettes ?? [],
            savedGradients: data.savedGradients ?? [],
          },
        });
      }
    } catch {
      console.warn('Failed to load saved data from localStorage');
    }
  }, []);

  // Save to localStorage whenever saved items change
  useEffect(() => {
    try {
      const data: StoredData = {
        savedPalettes: state.savedPalettes,
        savedGradients: state.savedGradients,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      console.warn('Failed to save data to localStorage');
    }
  }, [state.savedPalettes, state.savedGradients]);

  // Sync dark mode to document
  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      state.isDarkMode ? 'dark' : 'light'
    );
  }, [state.isDarkMode]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// ============================================================
// HOOK
// ============================================================

export const useAppStore = (): AppContextValue => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppStore must be used within AppProvider');
  }
  return context;
};

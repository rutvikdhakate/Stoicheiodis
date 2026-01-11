import { create } from 'zustand';

interface SceneState {
  // Loading state
  isLoaded: boolean;
  loadingProgress: number;
  setLoaded: (loaded: boolean) => void;
  setLoadingProgress: (progress: number) => void;

  // Scroll progress (0-1)
  scrollProgress: number;
  setScrollProgress: (progress: number) => void;

  // Current section
  currentSection: 'hero' | 'manufacturing' | 'transition' | 'healthcare' | 'cta';
  setCurrentSection: (section: SceneState['currentSection']) => void;

  // Scene mode for particles
  sceneMode: 'chaos' | 'manufacturing' | 'transition' | 'healthcare';
  setSceneMode: (mode: SceneState['sceneMode']) => void;

  // Mouse position (normalized -1 to 1)
  mousePosition: { x: number; y: number };
  setMousePosition: (pos: { x: number; y: number }) => void;

  // Device capabilities
  isLowPerformance: boolean;
  setLowPerformance: (low: boolean) => void;

  // Mobile detection
  isMobile: boolean;
  setMobile: (mobile: boolean) => void;
}

export const useSceneStore = create<SceneState>((set) => ({
  // Loading
  isLoaded: false,
  loadingProgress: 0,
  setLoaded: (loaded) => set({ isLoaded: loaded }),
  setLoadingProgress: (progress) => set({ loadingProgress: progress }),

  // Scroll
  scrollProgress: 0,
  setScrollProgress: (progress) => set({ scrollProgress: progress }),

  // Section
  currentSection: 'hero',
  setCurrentSection: (section) => set({ currentSection: section }),

  // Scene mode
  sceneMode: 'chaos',
  setSceneMode: (mode) => set({ sceneMode: mode }),

  // Mouse
  mousePosition: { x: 0, y: 0 },
  setMousePosition: (pos) => set({ mousePosition: pos }),

  // Performance
  isLowPerformance: false,
  setLowPerformance: (low) => set({ isLowPerformance: low }),

  // Mobile
  isMobile: false,
  setMobile: (mobile) => set({ isMobile: mobile }),
}));

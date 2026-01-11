'use client';

import { useEffect, useRef, ReactNode } from 'react';
import Lenis from 'lenis';
import { useSceneStore } from '@/lib/store';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const setScrollProgress = useSceneStore((state) => state.setScrollProgress);
  const setCurrentSection = useSceneStore((state) => state.setCurrentSection);
  const setSceneMode = useSceneStore((state) => state.setSceneMode);

  useEffect(() => {
    // Initialize Lenis smooth scrolling
    lenisRef.current = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    // Connect Lenis to GSAP ScrollTrigger
    lenisRef.current.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenisRef.current?.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Track scroll progress
    lenisRef.current.on('scroll', ({ progress }: { progress: number }) => {
      setScrollProgress(progress);
    });

    // Setup section triggers
    const sections = [
      { id: 'hero', mode: 'chaos' as const },
      { id: 'manufacturing', mode: 'manufacturing' as const },
      { id: 'transition', mode: 'transition' as const },
      { id: 'healthcare', mode: 'healthcare' as const },
      { id: 'cta', mode: 'healthcare' as const },
    ];

    sections.forEach(({ id, mode }) => {
      const element = document.getElementById(id);
      if (!element) return;

      ScrollTrigger.create({
        trigger: element,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
          setCurrentSection(id as any);
          setSceneMode(mode);
        },
        onEnterBack: () => {
          setCurrentSection(id as any);
          setSceneMode(mode);
        },
      });
    });

    return () => {
      lenisRef.current?.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [setScrollProgress, setCurrentSection, setSceneMode]);

  return <>{children}</>;
}

'use client';

import { useEffect, ReactNode } from 'react';
import { useSceneStore } from '@/lib/store';
import { detectLowPerformance } from '@/lib/three-utils';

interface SceneProviderProps {
  children: ReactNode;
}

export function SceneProvider({ children }: SceneProviderProps) {
  const setMousePosition = useSceneStore((state) => state.setMousePosition);
  const setLowPerformance = useSceneStore((state) => state.setLowPerformance);
  const setMobile = useSceneStore((state) => state.setMobile);
  const setLoaded = useSceneStore((state) => state.setLoaded);

  useEffect(() => {
    // Detect device capabilities
    const isLowPerf = detectLowPerformance();
    setLowPerformance(isLowPerf);

    // Detect mobile
    const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
    setMobile(isMobileDevice);

    // Mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePosition({ x, y });
    };

    // Touch tracking for mobile
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const x = (touch.clientX / window.innerWidth) * 2 - 1;
        const y = -(touch.clientY / window.innerHeight) * 2 + 1;
        setMousePosition({ x, y });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    // Simulate loading (in real app, you'd track asset loading)
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 2000);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      clearTimeout(timer);
    };
  }, [setMousePosition, setLowPerformance, setMobile, setLoaded]);

  return <>{children}</>;
}

'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useSceneStore } from '@/lib/store';

export function LoadingScreen() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const isLoaded = useSceneStore((state) => state.isLoaded);
  const loadingProgress = useSceneStore((state) => state.loadingProgress);

  useEffect(() => {
    if (!containerRef.current || !progressRef.current || !textRef.current) return;

    // Animate progress bar
    gsap.to(progressRef.current, {
      width: `${Math.max(loadingProgress, 10)}%`,
      duration: 0.3,
      ease: 'power2.out',
    });
  }, [loadingProgress]);

  useEffect(() => {
    if (!isLoaded || !containerRef.current) return;

    // Exit animation
    const tl = gsap.timeline();

    tl.to(textRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.5,
      ease: 'power2.in',
    }).to(
      containerRef.current,
      {
        yPercent: -100,
        duration: 1,
        ease: 'power4.inOut',
        onComplete: () => {
          if (containerRef.current) {
            containerRef.current.style.display = 'none';
          }
        },
      },
      '-=0.2'
    );
  }, [isLoaded]);

  return (
    <div
      ref={containerRef}
      className="loading-screen fixed inset-0 z-[9999] bg-steel-950 flex flex-col items-center justify-center"
    >
      {/* Background pattern - Simplified */}
      <div className="absolute inset-0 opacity-3">
        <div className="absolute inset-0 bg-gradient-to-br from-steel-900/20 to-transparent" />
      </div>

      <div ref={textRef} className="text-center relative z-10">
        {/* Logo */}
        <div className="mb-8">
          <div className="w-24 h-24 mx-auto rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center p-3 shadow-2xl">
            <img
              src="/images/logo.png"
              alt="Stoicheiodis Scientia"
              width={72}
              height={72}
              className="object-contain w-full h-full"
            />
          </div>
        </div>

        {/* Company name */}
        <h1 className="text-3xl font-display font-bold text-white mb-1 tracking-tight">
          Stoicheiodis
        </h1>
        <h2 className="text-lg font-display font-medium text-teal-400 mb-4 tracking-wide">
          SCIENTIA
        </h2>

        {/* Tagline */}
        <p className="text-steel-400 text-sm mb-8">
          Advanced Chemical Engineering Solutions
        </p>

        {/* Progress bar */}
        <div className="w-56 h-1 bg-steel-800/50 rounded-full overflow-hidden mx-auto backdrop-blur-sm">
          <div
            ref={progressRef}
            className="h-full bg-gradient-to-r from-teal-500 via-cyan-400 to-teal-500 rounded-full"
            style={{ width: '10%' }}
          />
        </div>

        {/* Loading text */}
        <p className="text-steel-500 text-xs mt-4 flex items-center justify-center gap-2">
          <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-pulse" />
          Initializing experience
        </p>
      </div>
    </div>
  );
}

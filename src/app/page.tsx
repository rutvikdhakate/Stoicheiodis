'use client';

import { useRef, lazy, Suspense } from 'react';
import { useSceneStore } from '@/lib/store';
import { Navigation } from '@/components/ui/Navigation';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { HeroSection } from '@/components/sections/HeroSection';
import { ManufacturingSection } from '@/components/sections/ManufacturingSection';
import { TransitionSection } from '@/components/sections/TransitionSection';
import { HealthcareSection } from '@/components/sections/HealthcareSection';
import { CTASection } from '@/components/sections/CTASection';
import { Footer } from '@/components/ui/Footer';

// Lazy load the heavy 3D scene
const Scene = lazy(() => import('@/components/canvas/Scene').then(mod => ({ default: mod.Scene })));

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isLoaded = useSceneStore((state) => state.isLoaded);

  return (
    <>
      <LoadingScreen />
      
      {/* Fixed WebGL Canvas - Lazy Loaded */}
      <div className="canvas-container">
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </div>

      {/* Navigation */}
      <Navigation />

      {/* Scrollable Content */}
      <main ref={containerRef} className="relative">
        {/* Hero - Molecular Canvas */}
        <HeroSection />

        {/* Manufacturing Division */}
        <ManufacturingSection />

        {/* Transition - The Bridge */}
        <TransitionSection />

        {/* Healthcare Division */}
        <HealthcareSection />

        {/* Call to Action */}
        <CTASection />

        {/* Footer */}
        <Footer />
      </main>
    </>
  );
}

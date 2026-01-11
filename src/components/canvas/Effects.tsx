'use client';

import { useRef } from 'react';
import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
  Vignette,
} from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { useSceneStore } from '@/lib/store';
import { Vector2 } from 'three';

export function Effects() {
  const isLowPerformance = useSceneStore((state) => state.isLowPerformance);
  const sceneMode = useSceneStore((state) => state.sceneMode);

  // Skip effects on low-end devices
  if (isLowPerformance) return null;

  // Adjust bloom based on scene mode
  const bloomIntensity = sceneMode === 'healthcare' ? 1.2 : 0.8;

  return (
    <EffectComposer multisampling={0}>
      {/* Bloom for glow effect */}
      <Bloom
        intensity={bloomIntensity}
        luminanceThreshold={0.2}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
      
      {/* Subtle chromatic aberration for cinematic feel */}
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={new Vector2(0.0005, 0.0005)}
        radialModulation={false}
        modulationOffset={0}
      />
      
      {/* Vignette for focus */}
      <Vignette
        offset={0.3}
        darkness={0.6}
        blendFunction={BlendFunction.NORMAL}
      />
    </EffectComposer>
  );
}

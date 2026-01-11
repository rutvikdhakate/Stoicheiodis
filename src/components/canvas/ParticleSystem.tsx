'use client';

import { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useSceneStore } from '@/lib/store';

// Import shaders as strings
const vertexShader = `
uniform float uTime;
uniform float uProgress;
uniform float uMode;
uniform vec2 uMouse;
uniform float uPixelRatio;

attribute float aSize;
attribute float aRandom;
attribute vec3 aTargetManufacturing;
attribute vec3 aTargetHealthcare;
attribute vec3 aColor;

varying vec3 vColor;
varying float vAlpha;
varying float vRandom;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}

void main() {
  vec3 pos = position;
  
  float noiseScale = 0.5;
  float noiseTime = uTime * 0.3;
  vec3 noise = vec3(
    snoise(vec3(pos.x * noiseScale, pos.y * noiseScale, noiseTime)),
    snoise(vec3(pos.y * noiseScale, pos.z * noiseScale, noiseTime + 100.0)),
    snoise(vec3(pos.z * noiseScale, pos.x * noiseScale, noiseTime + 200.0))
  );
  
  vec3 chaosPos = pos + noise * 2.0;
  vec3 manufacturingPos = aTargetManufacturing;
  vec3 healthcarePos = aTargetHealthcare;
  
  vec3 finalPos;
  
  if (uMode < 1.0) {
    finalPos = mix(chaosPos, manufacturingPos, uMode);
  } else if (uMode < 2.0) {
    float t = uMode - 1.0;
    vec3 transitionPos = pos * (1.0 + sin(uTime + aRandom * 6.28) * 0.3);
    finalPos = mix(manufacturingPos, transitionPos, t);
  } else {
    float t = uMode - 2.0;
    vec3 transitionPos = pos * (1.0 + sin(uTime + aRandom * 6.28) * 0.3);
    finalPos = mix(transitionPos, healthcarePos, t);
  }
  
  vec3 mouseInfluence = vec3(uMouse * 0.5, 0.0);
  finalPos += mouseInfluence * (1.0 - aRandom * 0.5);
  
  finalPos.y += sin(uTime * 0.5 + aRandom * 6.28) * 0.2;
  
  vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
  
  float sizeMultiplier = 1.0;
  if (uMode > 1.5) {
    sizeMultiplier = 1.5;
  }
  
  gl_PointSize = aSize * sizeMultiplier * uPixelRatio * (300.0 / -mvPosition.z);
  gl_Position = projectionMatrix * mvPosition;
  
  vec3 chaosColor = vec3(0.4, 0.45, 0.55);
  vec3 manufacturingColor = vec3(0.4, 0.5, 0.7);
  vec3 transitionColor = vec3(0.3, 0.6, 0.6);
  vec3 healthcareColor = aColor;
  
  if (uMode < 1.0) {
    vColor = mix(chaosColor, manufacturingColor, uMode);
  } else if (uMode < 2.0) {
    vColor = mix(manufacturingColor, transitionColor, uMode - 1.0);
  } else {
    vColor = mix(transitionColor, healthcareColor, uMode - 2.0);
  }
  
  vAlpha = 0.6 + aRandom * 0.4;
  vRandom = aRandom;
}
`;

const fragmentShader = `
uniform float uTime;
uniform float uMode;

varying vec3 vColor;
varying float vAlpha;
varying float vRandom;

void main() {
  vec2 center = gl_PointCoord - vec2(0.5);
  float dist = length(center);
  
  float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
  
  float glow = exp(-dist * 3.0) * 0.5;
  
  float pulse = 1.0;
  if (uMode > 2.0) {
    pulse = 0.8 + sin(uTime * 2.0 + vRandom * 6.28) * 0.2;
  } else if (uMode > 1.0) {
    pulse = 0.9 + sin(uTime * 1.5 + vRandom * 6.28) * 0.1;
  }
  
  vec3 finalColor = vColor + glow * vColor;
  float finalAlpha = (alpha + glow) * vAlpha * pulse;
  
  if (finalAlpha < 0.01) discard;
  
  gl_FragColor = vec4(finalColor, finalAlpha);
}
`;

interface ParticleSystemProps {
  count?: number;
}

export function ParticleSystem({ count = 5000 }: ParticleSystemProps) {
  const meshRef = useRef<THREE.Points>(null);
  const { viewport, gl } = useThree();
  
  const mousePosition = useSceneStore((state) => state.mousePosition);
  const sceneMode = useSceneStore((state) => state.sceneMode);
  const isLowPerformance = useSceneStore((state) => state.isLowPerformance);

  // Reduce particle count for low performance devices
  const particleCount = isLowPerformance ? Math.floor(count / 2) : count;

  // Generate particle attributes
  const { positions, sizes, randoms, targetManufacturing, targetHealthcare, colors } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const randoms = new Float32Array(particleCount);
    const targetManufacturing = new Float32Array(particleCount * 3);
    const targetHealthcare = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    // Healthcare colors palette
    const healthcareColors = [
      new THREE.Color('#14b8a6'), // Teal
      new THREE.Color('#2dd4bf'), // Light teal
      new THREE.Color('#ff8787'), // Coral
      new THREE.Color('#5eead4'), // Cyan
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      // Initial chaotic positions
      positions[i3] = (Math.random() - 0.5) * 20;
      positions[i3 + 1] = (Math.random() - 0.5) * 20;
      positions[i3 + 2] = (Math.random() - 0.5) * 10;

      // Sizes
      sizes[i] = Math.random() * 3 + 1;

      // Random values for variation
      randoms[i] = Math.random();

      // Manufacturing target - grid/organized formation
      const gridSize = Math.ceil(Math.pow(particleCount, 1/3));
      const ix = i % gridSize;
      const iy = Math.floor(i / gridSize) % gridSize;
      const iz = Math.floor(i / (gridSize * gridSize));
      
      targetManufacturing[i3] = (ix / gridSize - 0.5) * 10;
      targetManufacturing[i3 + 1] = (iy / gridSize - 0.5) * 10;
      targetManufacturing[i3 + 2] = (iz / gridSize - 0.5) * 5;

      // Healthcare target - human silhouette / brain shape
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = 3 + Math.random() * 2;
      
      // Create a brain-like shape
      targetHealthcare[i3] = Math.sin(phi) * Math.cos(theta) * r * 0.8;
      targetHealthcare[i3 + 1] = Math.cos(phi) * r + 2; // Offset up for brain position
      targetHealthcare[i3 + 2] = Math.sin(phi) * Math.sin(theta) * r * 0.6;

      // Healthcare colors
      const color = healthcareColors[Math.floor(Math.random() * healthcareColors.length)];
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    return { positions, sizes, randoms, targetManufacturing, targetHealthcare, colors };
  }, [particleCount]);

  // Shader uniforms
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uMode: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
    }),
    [gl]
  );

  // Update uniforms on each frame
  useFrame((state) => {
    if (!meshRef.current) return;

    const material = meshRef.current.material as THREE.ShaderMaterial;
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uMouse.value.set(mousePosition.x, mousePosition.y);

    // Map scene mode to numeric value
    const modeMap = {
      chaos: 0,
      manufacturing: 1,
      transition: 2,
      healthcare: 3,
    };
    
    const targetMode = modeMap[sceneMode];
    // Smooth transition between modes
    material.uniforms.uMode.value = THREE.MathUtils.lerp(
      material.uniforms.uMode.value,
      targetMode,
      0.02
    );

    // Gentle rotation
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.02;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aSize"
          count={particleCount}
          array={sizes}
          itemSize={1}
        />
        <bufferAttribute
          attach="attributes-aRandom"
          count={particleCount}
          array={randoms}
          itemSize={1}
        />
        <bufferAttribute
          attach="attributes-aTargetManufacturing"
          count={particleCount}
          array={targetManufacturing}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aTargetHealthcare"
          count={particleCount}
          array={targetHealthcare}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aColor"
          count={particleCount}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

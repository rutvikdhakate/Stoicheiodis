'use client';

import React, { useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { 
  Preload, 
  useGLTF, 
  Environment, 
  Float,
  useProgress,
  Html
} from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import { useSceneStore } from '@/lib/store';

// Loading component
function Loader() {
  const { progress } = useProgress();
  const setLoadingProgress = useSceneStore((state) => state.setLoadingProgress);
  
  useEffect(() => {
    setLoadingProgress(progress);
  }, [progress, setLoadingProgress]);

  return (
    <Html center>
      <div className="text-teal-400 text-sm font-medium">
        <div className="w-32 h-1 bg-steel-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-teal-500 to-cyan-400 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </Html>
  );
}

// Molecular Logo - 3D recreation of the Stoicheiodis Scientia logo
function MolecularLogo() {
  const groupRef = useRef<THREE.Group>(null);
  const sceneMode = useSceneStore((state) => state.sceneMode);
  const mousePosition = useSceneStore((state) => state.mousePosition);
  const nodesRef = useRef<THREE.Mesh[]>([]);
  const connectionsRef = useRef<THREE.Mesh[]>([]);

  // Define nodes (atoms) positions based on the logo structure
  const nodes = [
    // Top cluster
    { pos: [0, 2.5, 0], size: 0.25 },
    { pos: [-0.8, 2, 0.3], size: 0.15 },
    { pos: [0.8, 2.2, -0.2], size: 0.18 },
    { pos: [1.5, 2.8, 0], size: 0.12 },
    
    // Middle large cluster
    { pos: [-1.2, 1, 0], size: 0.35 },
    { pos: [0, 0.8, 0.2], size: 0.3 },
    { pos: [1, 1.2, -0.1], size: 0.28 },
    { pos: [-0.5, 0.3, 0.3], size: 0.2 },
    { pos: [0.6, 0.2, 0], size: 0.22 },
    
    // Lower cluster
    { pos: [-1.5, -0.5, 0.1], size: 0.25 },
    { pos: [-0.3, -0.8, 0], size: 0.18 },
    { pos: [0.8, -0.6, 0.2], size: 0.2 },
    { pos: [-1, -1.5, 0], size: 0.15 },
    { pos: [0.2, -1.3, 0.1], size: 0.12 },
    
    // Outer nodes
    { pos: [2, 0.5, 0], size: 0.1 },
    { pos: [2.5, 1, 0.1], size: 0.08 },
    { pos: [-2, 0, 0], size: 0.12 },
  ];

  // Define connections between nodes
  const connections = [
    [0, 1], [0, 2], [1, 4], [2, 3], [2, 6],
    [4, 5], [5, 6], [4, 7], [5, 7], [5, 8], [6, 8],
    [7, 9], [7, 10], [8, 11], [9, 10], [10, 11],
    [9, 12], [10, 13], [6, 14], [14, 15], [4, 16],
    [1, 5], [3, 6], [12, 13]
  ];

  useFrame((state) => {
    if (!groupRef.current) return;
    
    const time = state.clock.elapsedTime;
    
    // Gentle rotation and mouse interaction
    groupRef.current.rotation.y = Math.sin(time * 0.2) * 0.15 + mousePosition.x * 0.3;
    groupRef.current.rotation.x = Math.cos(time * 0.15) * 0.08 + mousePosition.y * 0.15;
    
    // Scale and position based on scene mode
    const isHero = sceneMode === 'chaos';
    const targetScale = isHero ? 1.2 : 0.5;
    const targetY = isHero ? 0 : 3;
    
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.03);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.03);
    
    // Animate nodes with pulse
    nodesRef.current.forEach((node, i) => {
      if (node) {
        const pulse = 1 + Math.sin(time * 2 + i * 0.5) * 0.1;
        node.scale.setScalar(pulse);
      }
    });
  });

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
      <group ref={groupRef} position={[0, 0, 0]}>
        {/* Nodes (atoms) */}
        {nodes.map((node, i) => (
          <mesh 
            key={`node-${i}`} 
            position={node.pos as [number, number, number]}
            ref={(el) => { if (el) nodesRef.current[i] = el; }}
          >
            <sphereGeometry args={[node.size, 32, 32]} />
            <meshStandardMaterial
              color="#14b8a6"
              emissive="#0d9488"
              emissiveIntensity={0.6}
              metalness={0.9}
              roughness={0.1}
            />
          </mesh>
        ))}
        
        {/* Connections (bonds) */}
        {connections.map(([start, end], i) => {
          const startPos = new THREE.Vector3(...(nodes[start].pos as [number, number, number]));
          const endPos = new THREE.Vector3(...(nodes[end].pos as [number, number, number]));
          const midPoint = startPos.clone().add(endPos).multiplyScalar(0.5);
          const direction = endPos.clone().sub(startPos);
          const length = direction.length();
          
          return (
            <mesh
              key={`connection-${i}`}
              position={midPoint}
              quaternion={new THREE.Quaternion().setFromUnitVectors(
                new THREE.Vector3(0, 1, 0),
                direction.normalize()
              )}
              ref={(el) => { if (el) connectionsRef.current[i] = el; }}
            >
              <cylinderGeometry args={[0.025, 0.025, length, 8]} />
              <meshStandardMaterial
                color="#5eead4"
                emissive="#14b8a6"
                emissiveIntensity={0.4}
                metalness={0.7}
                roughness={0.3}
                transparent
                opacity={0.8}
              />
            </mesh>
          );
        })}
        
        {/* Glow sphere around the logo */}
        <mesh scale={3}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial
            color="#14b8a6"
            transparent
            opacity={0.03}
            side={THREE.BackSide}
          />
        </mesh>
      </group>
    </Float>
  );
}

// Brain Model Component - PHASE 2: Actually visible and scroll-driven
function BrainModel() {
  const { scene } = useGLTF('/models/brain/scene.gltf');
  const groupRef = useRef<THREE.Group>(null);
  const sceneMode = useSceneStore((state) => state.sceneMode);
  const scrollProgress = useSceneStore((state) => state.scrollProgress);

  useEffect(() => {
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material = new THREE.MeshStandardMaterial({
          color: '#0ea5e9',
          emissive: '#14b8a6',
          emissiveIntensity: 0.5,
          metalness: 0.4,
          roughness: 0.5,
          transparent: true,
          opacity: 1,
        });
      }
    });
  }, [scene]);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    const time = state.clock.elapsedTime;
    const isHealthcare = sceneMode === 'healthcare';
    
    // Scroll-based entrance: appears as user scrolls to healthcare section
    // scrollProgress 0.6-0.8 = healthcare section roughly
    const healthcareProgress = Math.max(0, Math.min(1, (scrollProgress - 0.55) / 0.25));
    
    // Position animation
    const startX = -8;
    const endX = -1.5;
    const targetX = THREE.MathUtils.lerp(startX, endX, healthcareProgress);
    
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.05);
    
    // Rotation
    groupRef.current.rotation.y = time * 0.2 + healthcareProgress * Math.PI * 0.5;
    groupRef.current.rotation.x = Math.sin(time * 0.3) * 0.1;
    
    // Scale with entrance animation
    const targetScale = 2.5 * (0.3 + healthcareProgress * 0.7);
    const currentScale = groupRef.current.scale.x;
    groupRef.current.scale.setScalar(THREE.MathUtils.lerp(currentScale, targetScale, 0.05));
    
    // Floating effect
    groupRef.current.position.y = 0.5 + Math.sin(time * 0.8) * 0.2;
  });

  return (
    <group ref={groupRef} position={[-8, 0.5, -2]} scale={0.3}>
      <primitive object={scene} />
      {/* Glow effect */}
      <pointLight position={[0, 0, 0]} intensity={3} color="#14b8a6" distance={8} decay={2} />
    </group>
  );
}

// Skeleton Model Component - PHASE 2: Visible and animated
function SkeletonModel() {
  const { scene } = useGLTF('/models/skeleton/scene.gltf');
  const groupRef = useRef<THREE.Group>(null);
  const sceneMode = useSceneStore((state) => state.sceneMode);
  const scrollProgress = useSceneStore((state) => state.scrollProgress);

  useEffect(() => {
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material = new THREE.MeshStandardMaterial({
          color: '#cbd5e1',
          emissive: '#0ea5e9',
          emissiveIntensity: 0.2,
          metalness: 0.3,
          roughness: 0.6,
        });
      }
    });
  }, [scene]);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    const time = state.clock.elapsedTime;
    
    // Scroll-based entrance from right side
    const healthcareProgress = Math.max(0, Math.min(1, (scrollProgress - 0.55) / 0.25));
    
    const startX = 10;
    const endX = 2;
    const targetX = THREE.MathUtils.lerp(startX, endX, healthcareProgress);
    
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.04);
    
    // Gentle rotation
    groupRef.current.rotation.y = -0.4 + Math.sin(time * 0.3) * 0.1;
    
    // Scale entrance
    const targetScale = 3 * (0.2 + healthcareProgress * 0.8);
    groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.04));
    
    // Subtle float
    groupRef.current.position.y = -1.5 + Math.sin(time * 0.5 + Math.PI) * 0.15;
  });

  return (
    <group ref={groupRef} position={[10, -1.5, -3]} scale={0.2} rotation={[0, -0.4, 0]}>
      <primitive object={scene} />
      <pointLight position={[0, 2, 0]} intensity={2} color="#0ea5e9" distance={6} decay={2} />
    </group>
  );
}

// Floating Particles with better visuals
function FloatingParticles({ count = 300 }: { count?: number }) {
  const meshRef = useRef<THREE.Points>(null);
  const sceneMode = useSceneStore((state) => state.sceneMode);

  const [positions, velocities, colors, sizes] = useRef<[Float32Array, Float32Array, Float32Array, Float32Array]>([
    new Float32Array(count * 3),
    new Float32Array(count * 3),
    new Float32Array(count * 3),
    new Float32Array(count),
  ]).current;

  useEffect(() => {
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Distribute in a larger area
      positions[i3] = (Math.random() - 0.5) * 30;
      positions[i3 + 1] = (Math.random() - 0.5) * 20;
      positions[i3 + 2] = (Math.random() - 0.5) * 15 - 5;
      
      velocities[i3] = (Math.random() - 0.5) * 0.01;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.01;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.005;
      
      // Teal/cyan color palette
      const color = new THREE.Color().setHSL(0.48 + Math.random() * 0.1, 0.7, 0.5 + Math.random() * 0.2);
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
      
      sizes[i] = Math.random() * 0.08 + 0.02;
    }
  }, [count, positions, velocities, colors, sizes]);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    const posArray = meshRef.current.geometry.attributes.position.array as Float32Array;
    const time = state.clock.elapsedTime;
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      // Add sine wave motion
      posArray[i3] += velocities[i3] + Math.sin(time * 0.5 + i) * 0.001;
      posArray[i3 + 1] += velocities[i3 + 1] + Math.cos(time * 0.3 + i) * 0.001;
      posArray[i3 + 2] += velocities[i3 + 2];
      
      // Wrap around boundaries
      if (posArray[i3] > 15) posArray[i3] = -15;
      if (posArray[i3] < -15) posArray[i3] = 15;
      if (posArray[i3 + 1] > 10) posArray[i3 + 1] = -10;
      if (posArray[i3 + 1] < -10) posArray[i3 + 1] = 10;
    }
    
    meshRef.current.geometry.attributes.position.needsUpdate = true;
    meshRef.current.rotation.y = time * 0.02;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// Camera Controller - PHASE 2: Better framing for models
function CameraController() {
  const { camera } = useThree();
  const sceneMode = useSceneStore((state) => state.sceneMode);
  const scrollProgress = useSceneStore((state) => state.scrollProgress);
  const targetPos = useRef(new THREE.Vector3(0, 0, 10));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(() => {
    // Scroll-based camera movement for smooth transitions
    let cameraX = 0;
    let cameraY = 0.5;
    let cameraZ = 10;
    
    // Healthcare section: pull camera back slightly to see both models
    if (scrollProgress > 0.55 && scrollProgress < 0.85) {
      const healthcareProgress = (scrollProgress - 0.55) / 0.3;
      cameraZ = THREE.MathUtils.lerp(10, 12, healthcareProgress);
      cameraY = THREE.MathUtils.lerp(0.5, 0.2, healthcareProgress);
    }
    
    targetPos.current.set(cameraX, cameraY, cameraZ);
    targetLookAt.current.set(0, 0, 0);
    
    camera.position.lerp(targetPos.current, 0.05);
    camera.lookAt(targetLookAt.current);
  });

  return null;
}

// Simplified post-processing effects for better performance
function Effects() {
  const sceneMode = useSceneStore((state) => state.sceneMode);
  
  const bloomIntensity = sceneMode === 'healthcare' ? 1.2 : sceneMode === 'chaos' ? 1.0 : 0.8;
  
  return (
    <EffectComposer multisampling={2}>
      <Bloom
        intensity={bloomIntensity}
        luminanceThreshold={0.2}
        luminanceSmoothing={0.8}
        mipmapBlur
      />
      <Vignette offset={0.3} darkness={0.5} />
    </EffectComposer>
  );
}

// Main Scene - PHASE 2: Models load quicker
export function Scene() {
  const setLoaded = useSceneStore((state) => state.setLoaded);
  const sceneMode = useSceneStore((state) => state.sceneMode);
  const [showModels, setShowModels] = React.useState(false);

  // Load models shortly after initial paint
  React.useEffect(() => {
    const timer = setTimeout(() => setShowModels(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0.5, 10], fov: 50 }}
      gl={{
        antialias: false, // Disable for better performance
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.3,
      }}
      dpr={[1, 1.5]} // Reduce pixel ratio for better performance
      shadows={false} // Disable shadows for better performance
      onCreated={() => {
        setTimeout(() => setLoaded(true), 500);
      }}
    >
      <color attach="background" args={['#0a0f14']} />
      
      <Suspense fallback={<Loader />}>
        <CameraController />
        
        {/* Simplified lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1.0} color="#ffffff" />
        <pointLight position={[-5, 5, 5]} intensity={0.6} color="#14b8a6" />
        
        {/* Core Elements - Always visible */}
        <MolecularLogo />
        <FloatingParticles count={150} />
        
        {/* Heavy Models - Load after initial paint */}
        {showModels && (
          <>
            <BrainModel />
            <SkeletonModel />
          </>
        )}
        
        {/* Simplified Effects */}
        <Effects />
      </Suspense>
    </Canvas>
  );
}

// Don't preload models - let them load on demand
// useGLTF.preload('/models/brain/scene.gltf');
// useGLTF.preload('/models/skeleton/scene.gltf');

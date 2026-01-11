'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useSceneStore } from '@/lib/store';

export function CameraController() {
  const { camera } = useThree();
  const targetPosition = useRef(new THREE.Vector3(0, 0, 15));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));
  
  const sceneMode = useSceneStore((state) => state.sceneMode);
  const mousePosition = useSceneStore((state) => state.mousePosition);

  useFrame((state, delta) => {
    // Define camera positions for each scene mode
    const cameraPositions = {
      chaos: new THREE.Vector3(0, 0, 15),
      manufacturing: new THREE.Vector3(2, 1, 12),
      transition: new THREE.Vector3(0, 2, 14),
      healthcare: new THREE.Vector3(-2, 1, 12),
    };

    const lookAtPositions = {
      chaos: new THREE.Vector3(0, 0, 0),
      manufacturing: new THREE.Vector3(0, 0, 0),
      transition: new THREE.Vector3(0, 1, 0),
      healthcare: new THREE.Vector3(0, 1, 0),
    };

    // Update target positions
    targetPosition.current.lerp(cameraPositions[sceneMode], 0.02);
    targetLookAt.current.lerp(lookAtPositions[sceneMode], 0.02);

    // Add mouse influence for subtle parallax
    const mouseInfluence = 0.5;
    const mouseOffset = new THREE.Vector3(
      mousePosition.x * mouseInfluence,
      mousePosition.y * mouseInfluence * 0.5,
      0
    );

    // Apply to camera
    camera.position.lerp(
      targetPosition.current.clone().add(mouseOffset),
      0.05
    );
    
    // Create a temporary vector for lookAt
    const currentLookAt = new THREE.Vector3();
    currentLookAt.lerpVectors(
      camera.getWorldDirection(new THREE.Vector3()).add(camera.position),
      targetLookAt.current,
      0.05
    );
    
    camera.lookAt(targetLookAt.current);
  });

  return null;
}

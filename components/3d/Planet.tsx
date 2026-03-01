'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PlanetProps {
  onDoubleClick?: () => void;
}

export function Planet({ onDoubleClick }: PlanetProps) {
  const planetRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<THREE.Mesh>(null);
  const clickTimeRef = useRef(0);

  useFrame(() => {
    if (planetRef.current) {
      planetRef.current.rotation.y += 0.001;
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.x = 0.3;
    }
  });

  const handleClick = () => {
    const now = Date.now();
    const timeSinceLastClick = now - clickTimeRef.current;

    if (timeSinceLastClick < 300) {
      // Double click detected
      onDoubleClick?.();
    }

    clickTimeRef.current = now;
  };

  return (
    <group onClick={handleClick}>
      {/* Planet */}
      <mesh ref={planetRef} position={[0, 0, 0]} castShadow>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial
          color="#f8d7a1"
          roughness={0.7}
          metalness={0.3}
        />
      </mesh>

      {/* Rings */}
      <mesh ref={ringsRef} position={[0, 0, 0]}>
        <torusGeometry args={[3, 0.8, 32, 100]} />
        <meshStandardMaterial
          color="#a89968"
          roughness={0.8}
          metalness={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

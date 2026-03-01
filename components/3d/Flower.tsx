'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getFlowerColor } from '@/utils/flower-types';

interface FlowerProps {
  type: string;
  position: [number, number, number];
  scale: number;
}

export function Flower({ type, position, scale }: FlowerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const petalRefs = useRef<THREE.Mesh[]>([]);
  const elapsedRef = useRef(0);

  const color = useMemo(() => getFlowerColor(type), [type]);

  // Create flower geometry - simple petals using spheres
  useFrame(() => {
    if (groupRef.current) {
      elapsedRef.current += 0.01;
      
      // Sway animation
      const sway = Math.sin(elapsedRef.current) * 0.3;
      groupRef.current.rotation.z = sway;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Stem */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.08, 0.1, 1, 8]} />
        <meshStandardMaterial color="#22c55e" />
      </mesh>

      {/* Flower center */}
      <mesh position={[0, 1.2, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#fbbf24" />
      </mesh>

      {/* Petals - arranged in a circle */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i / 5) * Math.PI * 2;
        const x = Math.cos(angle) * 0.25;
        const z = Math.sin(angle) * 0.25;

        return (
          <mesh
            key={i}
            position={[x, 1.25, z]}
            ref={(mesh) => {
              if (mesh) petalRefs.current[i] = mesh;
            }}
          >
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color={color} />
          </mesh>
        );
      })}

      {/* Leaves */}
      <mesh position={[-0.2, 0.7, 0]} rotation={[0, 0, -0.3]}>
        <boxGeometry args={[0.1, 0.3, 0.05]} />
        <meshStandardMaterial color="#16a34a" />
      </mesh>

      <mesh position={[0.2, 0.5, 0]} rotation={[0, 0, 0.3]}>
        <boxGeometry args={[0.1, 0.25, 0.05]} />
        <meshStandardMaterial color="#15803d" />
      </mesh>
    </group>
  );
}

'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Flower } from './Flower';
import { Suspense } from 'react';
import { Flower as FlowerType } from '@/lib/firestore-utils';

interface GardenSceneProps {
  flowers: FlowerType[];
}

function SceneContent({ flowers }: GardenSceneProps) {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 15, 10]} intensity={1.2} castShadow />
      
      {/* Ground plane */}
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#7c3aed" roughness={0.8} />
      </mesh>
      
      {/* Flowers */}
      {flowers.map((flower, index) => (
        <Flower
          key={`${flower.type}-${flower.plantedAt}-${index}`}
          type={flower.type}
          position={flower.position}
          scale={flower.scale}
        />
      ))}
      
      {/* Controls - rotation only */}
      <OrbitControls
        enableZoom={true}
        enablePan={true}
        autoRotate={false}
        minDistance={5}
        maxDistance={50}
      />
    </>
  );
}

export function GardenScene({ flowers }: GardenSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 5, 10], fov: 75 }}
      style={{ width: '100%', height: '100vh' }}
      shadows
    >
      <Suspense fallback={null}>
        <SceneContent flowers={flowers} />
      </Suspense>
    </Canvas>
  );
}

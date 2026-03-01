'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { Planet } from './Planet';
import { Suspense } from 'react';

interface WorldSceneProps {
  onPlanetDoubleClick?: () => void;
}

function SceneContent({ onPlanetDoubleClick }: WorldSceneProps) {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 10]} intensity={1} />
      
      {/* Stars background */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0.7} fade />
      
      {/* Planet */}
      <Planet onDoubleClick={onPlanetDoubleClick} />
      
      {/* Controls */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={true}
        autoRotateSpeed={0.5}
      />
    </>
  );
}

export function WorldScene({ onPlanetDoubleClick }: WorldSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 75 }}
      style={{ width: '100%', height: '100vh' }}
    >
      <Suspense fallback={null}>
        <SceneContent onPlanetDoubleClick={onPlanetDoubleClick} />
      </Suspense>
    </Canvas>
  );
}

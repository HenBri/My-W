'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';

const WorldScene = dynamic(() => import('@/components/3d/WorldScene').then(mod => ({ default: mod.WorldScene })), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center w-full h-full bg-slate-900">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-slate-400">Cargando mundo...</p>
      </div>
    </div>
  ),
});

export default function HomePage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handlePlanetDoubleClick = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      router.push('/garden');
    }, 500);
  };

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-slate-400">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <WorldScene onPlanetDoubleClick={handlePlanetDoubleClick} />

      {/* Title overlay */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg text-balance">
            Este es tu mundo
          </h1>
          <p className="text-lg text-slate-300 drop-shadow-lg">
            Haz doble clic en el planeta para entrar a tu jardín
          </p>
        </motion.div>
      </div>

      {/* Transition overlay */}
      {isTransitioning && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-slate-900 z-50"
        />
      )}
    </div>
  );
}

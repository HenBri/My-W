'use client';

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { GardenUI } from '@/components/GardenUI';
import { SaveButton } from '@/components/SaveButton';
import { useAuth } from '@/context/AuthContext';
import { useGarden } from '@/hooks/useGarden';
import { getUserGardens } from '@/lib/firestore-utils';
import { motion } from 'framer-motion';

const GardenScene = dynamic(() => import('@/components/3d/GardenScene').then(mod => ({ default: mod.GardenScene })), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center w-full h-full bg-slate-900">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-slate-400">Cargando jardín...</p>
      </div>
    </div>
  ),
});

export default function GardenPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const { flowers, plantFlower, setGardenState } = useGarden();
  const [transitioningOut, setTransitioningOut] = useState(false);

  // Load the latest garden on mount
  useEffect(() => {
    const loadGarden = async () => {
      if (!user) return;

      try {
        const gardens = await getUserGardens(user.uid);
        if (gardens.length > 0) {
          const latestGarden = gardens[gardens.length - 1];
          setGardenState(latestGarden.flowers);
        }
      } catch (error) {
        console.error('Failed to load garden:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (!loading) {
      loadGarden();
    }
  }, [user, loading, setGardenState]);

  // Check auth
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  // Calculate flower counts per type
  const flowerCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    flowers.forEach(flower => {
      counts[flower.type] = (counts[flower.type] || 0) + 1;
    });
    return counts;
  }, [flowers]);

  const handleKeyPress = (key: string) => {
    plantFlower(key);
  };

  const handleBackClick = () => {
    setTransitioningOut(true);
    setTimeout(() => {
      router.push('/');
    }, 500);
  };

  if (loading || isLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-slate-400">Cargando jardín...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <GardenScene flowers={flowers} />

      <GardenUI
        onKeyPress={handleKeyPress}
        flowerCounts={flowerCounts}
        onBackClick={handleBackClick}
      />

      <SaveButton flowers={flowers} />

      {/* Transition overlay */}
      {transitioningOut && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-slate-900 z-50"
        />
      )}
    </div>
  );
}

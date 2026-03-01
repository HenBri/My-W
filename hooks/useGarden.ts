'use client';

import { useState, useCallback } from 'react';
import { Flower } from '@/lib/firestore-utils';
import { FLOWER_LIMIT, SCALE_INCREMENT, GARDEN_BOUNDS } from '@/utils/flower-types';

export interface GardenState {
  flowers: Flower[];
}

export function useGarden(initialFlowers: Flower[] = []) {
  const [flowers, setFlowers] = useState<Flower[]>(initialFlowers);

  const getFlowerCountByType = useCallback((type: string): number => {
    return flowers.filter(f => f.type === type).length;
  }, [flowers]);

  const plantFlower = useCallback((type: string) => {
    const count = getFlowerCountByType(type);
    
    if (count < FLOWER_LIMIT) {
      // Plant a new flower
      const x = (Math.random() - 0.5) * (GARDEN_BOUNDS * 2);
      const z = (Math.random() - 0.5) * (GARDEN_BOUNDS * 2);
      
      const newFlower: Flower = {
        type,
        position: [x, 0, z],
        scale: 1,
        plantedAt: Date.now(),
      };
      
      setFlowers(prev => [...prev, newFlower]);
      return { action: 'planted', flowerCount: count + 1 };
    } else {
      // Increase scale of all flowers of this type
      setFlowers(prev => 
        prev.map(flower => {
          if (flower.type === type) {
            return {
              ...flower,
              scale: flower.scale * (1 + SCALE_INCREMENT),
            };
          }
          return flower;
        })
      );
      return { action: 'scaled', flowerCount: count };
    }
  }, [getFlowerCountByType]);

  const removeFlower = useCallback((index: number) => {
    setFlowers(prev => prev.filter((_, i) => i !== index));
  }, []);

  const clearGarden = useCallback(() => {
    setFlowers([]);
  }, []);

  const setGardenState = useCallback((newFlowers: Flower[]) => {
    setFlowers(newFlowers);
  }, []);

  return {
    flowers,
    plantFlower,
    removeFlower,
    clearGarden,
    setGardenState,
    getFlowerCountByType,
  };
}

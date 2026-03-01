'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { FLOWER_LIMIT } from '@/utils/flower-types';

interface GardenUIProps {
  onKeyPress: (key: string) => void;
  flowerCounts: Record<string, number>;
  onBackClick: () => void;
}

export function GardenUI({ onKeyPress, flowerCounts, onBackClick }: GardenUIProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toUpperCase();
      if (key.length === 1 && /^[A-Z]$/.test(key)) {
        event.preventDefault();
        onKeyPress(key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onKeyPress]);

  return (
    <div className="fixed inset-0 pointer-events-none">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-slate-900 to-transparent p-6 pointer-events-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white text-balance">
              Jardín de Pensamientos
            </h1>
            <p className="text-slate-400 mt-1">
              Presiona las letras A-Z para plantar flores
            </p>
          </div>
          <Button
            onClick={onBackClick}
            variant="outline"
            className="bg-slate-800 hover:bg-slate-700 border-slate-600 text-white"
          >
            Volver al Mundo
          </Button>
        </div>
      </div>

      {/* Keyboard guide - left side */}
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-slate-900/80 backdrop-blur-sm p-4 rounded-lg border border-slate-700 max-h-[70vh] overflow-y-auto pointer-events-auto">
        <h2 className="text-sm font-semibold text-white mb-3">Flores (A-Z)</h2>
        <div className="grid grid-cols-2 gap-2">
          {Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ').map((letter) => {
            const count = flowerCounts[letter] || 0;
            const isAtLimit = count >= FLOWER_LIMIT;
            return (
              <div
                key={letter}
                className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                  isAtLimit
                    ? 'bg-purple-900/50 text-purple-200 border border-purple-700'
                    : 'bg-slate-700 text-slate-300 border border-slate-600'
                }`}
              >
                <span className="font-bold">{letter}</span>
                <span className="text-slate-400 ml-1">({count})</span>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-slate-500 mt-4">
          Max {FLOWER_LIMIT} flores por letra. Después escala +10%.
        </p>
      </div>

      {/* Info tooltip - center bottom */}
      <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 bg-slate-900/80 backdrop-blur-sm px-4 py-3 rounded-lg border border-slate-700 pointer-events-auto">
        <p className="text-slate-300 text-sm">
          💭 Presiona cualquier letra para plantar una flor
        </p>
      </div>
    </div>
  );
}

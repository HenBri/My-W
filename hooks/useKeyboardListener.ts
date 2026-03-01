'use client';

import { useEffect, useCallback } from 'react';

export function useKeyboardListener(onKeyPress: (key: string) => void) {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      const key = event.key.toUpperCase();
      
      // Check if it's a letter key (A-Z)
      if (key.length === 1 && /^[A-Z]$/.test(key)) {
        event.preventDefault();
        onKeyPress(key);
      }
    },
    [onKeyPress]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);
}

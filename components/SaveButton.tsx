'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Flower } from '@/lib/firestore-utils';
import { saveGarden } from '@/lib/firestore-utils';
import { useAuth } from '@/context/AuthContext';

interface SaveButtonProps {
  flowers: Flower[];
  onSave?: () => void;
}

export function SaveButton({ flowers, onSave }: SaveButtonProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');
  const { user } = useAuth();

  const handleSave = async () => {
    if (!user) return;

    try {
      setIsSaving(true);
      setMessage('');

      await saveGarden(user.uid, {
        timestamp: new Date(),
        flowers,
      });

      setMessage('¡Jardín guardado!');
      onSave?.();

      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Error al guardar');
      console.error('Save error:', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col items-end gap-2">
      <Button
        onClick={handleSave}
        disabled={isSaving || flowers.length === 0}
        className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold gap-2"
      >
        {isSaving ? 'Guardando...' : 'Guardar Jardín'}
      </Button>
      {message && (
        <div className="bg-slate-800 text-white px-4 py-2 rounded text-sm border border-slate-700">
          {message}
        </div>
      )}
    </div>
  );
}

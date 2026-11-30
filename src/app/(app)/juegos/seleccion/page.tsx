'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import { ScopeSelectionView, GameType } from '@/features/games/ScopeSelectionView';

function SelectionContent() {
  const searchParams = useSearchParams();
  const tipoParam = searchParams.get('tipo') as GameType;
  const vacioParam = searchParams.get('vacio') === 'true';

  const validTypes: GameType[] = ['quiz', 'sopa', 'ahorcado'];
  const gameType: GameType = validTypes.includes(tipoParam) ? tipoParam : 'quiz';

  return (
    <ScopeSelectionView
      gameType={gameType}
      hasCompletedLessons={!vacioParam}
      completedLessonsCount={1}
      availableLevel={1}
    />
  );
}

export default function JuegosSeleccionPage() {
  return (
    <React.Suspense fallback={<div className="p-8 text-center text-[#6B7280]">Cargando opciones de repaso...</div>}>
      <SelectionContent />
    </React.Suspense>
  );
}

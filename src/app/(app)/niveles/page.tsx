'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { SystemStateView } from '@/components/education/SystemStateView';
import { ApiClientError, learningService } from '@/lib/api';
import type { LevelSummary } from '@/types/api';

export default function NivelesPage() {
  const router = useRouter();
  const [levels, setLevels] = React.useState<LevelSummary[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [errorState, setErrorState] = React.useState<'none' | 'connection'>('none');

  const loadLevels = React.useCallback(async () => {
    setLoading(true);
    setErrorState('none');
    try {
      const data = await learningService.getLevels();
      setLevels(data.items || []);
    } catch (err) {
      if (err instanceof ApiClientError && err.isUnauthorized) {
        router.push('/login');
        return;
      }
      setErrorState('connection');
    } finally {
      setLoading(false);
    }
  }, [router]);

  React.useEffect(() => {
    loadLevels();
  }, [loadLevels]);

  if (loading) {
    return (
      <div className="w-full py-10">
        <SystemStateView state="preparing_activity" />
      </div>
    );
  }

  if (errorState === 'connection') {
    return (
      <div className="w-full py-10">
        <SystemStateView state="connection_error" onRetry={loadLevels} />
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-6 pb-12">
      <div className="flex flex-col gap-1">
        <span className="text-[11px] font-black uppercase tracking-wider text-primary-dark">
          Tu plan de estudios
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-text-primary tracking-tight">
          Niveles de Aprendizaje
        </h1>
        <p className="text-xs sm:text-sm text-text-secondary font-medium">
          Completa los {levels.length || 4} niveles temáticos para dominar la ética y legislación en TI.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {levels.map((lvl) => {
          const isUnlocked = lvl.status !== 'LOCKED';
          return (
            <Card
              key={lvl.id}
              variant={isUnlocked ? 'interactive' : 'locked'}
              className="p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full border ${
                      isUnlocked
                        ? 'bg-soft-green text-primary-dark border-primary/20'
                        : 'bg-neutral-disabled/60 text-text-secondary border-border'
                    }`}
                  >
                    {lvl.completedLessons} de {lvl.totalLessons} lecciones
                  </span>
                  {!isUnlocked && (
                    <svg className="w-4 h-4 text-text-secondary/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  )}
                </div>

                <h2 className="text-lg font-bold text-text-primary">
                  Nivel {lvl.order} • {lvl.title}
                </h2>
                <p className="text-xs text-text-secondary mt-1 leading-relaxed">
                  {lvl.description}
                </p>
              </div>

              <div className="flex flex-col gap-3 pt-3 border-t border-border">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-text-secondary">Progreso</span>
                  <span className="font-bold text-primary">{lvl.completionPercent}%</span>
                </div>
                <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-300"
                    style={{ width: `${lvl.completionPercent}%` }}
                  />
                </div>

                {isUnlocked ? (
                  <Link
                    href={`/niveles/${lvl.id}`}
                    className="w-full h-10 mt-1 rounded-full bg-text-primary text-white text-xs font-semibold hover:bg-black transition-all flex items-center justify-center gap-2"
                  >
                    <span>Explorar nivel</span>
                    <span>&rarr;</span>
                  </Link>
                ) : (
                  <div className="w-full h-10 mt-1 rounded-full bg-neutral-disabled/60 text-text-secondary/60 text-xs font-semibold flex items-center justify-center cursor-not-allowed">
                    Bloqueado
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

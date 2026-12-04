'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { BadgeItem } from '@/features/badges/badgesData';
import { BadgeIcon } from '@/features/badges/BadgeIcon';

type BadgeIconType = BadgeItem['iconType'];
import { SystemStateView } from '@/components/education/SystemStateView';
import { ApiClientError, learningService } from '@/lib/api';
import type { Badge } from '@/types/api';

function mapIconKey(iconKey: string): BadgeIconType {
  const valid: BadgeIconType[] = [
    'star',
    'shield',
    'ribbon',
    'brain',
    'heart',
    'scale',
    'book',
    'trend',
    'gamepad',
    'trophy',
  ];
  const normalized = iconKey.toLowerCase() as BadgeIconType;
  return valid.includes(normalized) ? normalized : 'star';
}

export default function DetalleInsigniaPage() {
  const params = useParams();
  const router = useRouter();
  const badgeId = (params?.badgeId as string) || '';

  const [badge, setBadge] = React.useState<Badge | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [errorState, setErrorState] = React.useState(false);

  const loadBadge = React.useCallback(async () => {
    if (!badgeId) return;
    setLoading(true);
    setErrorState(false);
    try {
      const data = await learningService.getBadgeDetail(badgeId);
      setBadge(data);
    } catch (err) {
      if (err instanceof ApiClientError && err.isUnauthorized) {
        router.push('/login');
        return;
      }
      setErrorState(true);
    } finally {
      setLoading(false);
    }
  }, [badgeId, router]);

  React.useEffect(() => {
    loadBadge();
  }, [loadBadge]);

  if (loading) {
    return (
      <div className="w-full py-10">
        <SystemStateView state="preparing_activity" />
      </div>
    );
  }

  if (errorState || !badge) {
    return (
      <div className="w-full py-10">
        <SystemStateView state="connection_error" onRetry={loadBadge} />
      </div>
    );
  }

  const isUnlocked = badge.earned;
  const iconType = mapIconKey(badge.iconKey);

  return (
    <div className="w-full flex flex-col gap-8 pb-12">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#6B7280]">
        <Link href="/insignias" className="hover:text-[#17191B] transition-colors">
          Mis insignias
        </Link>
        <span>&gt;</span>
        <span className="text-[#17191B] font-semibold">Detalle de insignia</span>
      </nav>

      <div className="flex flex-col gap-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
          MIS INSIGNIAS
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17191B] tracking-tight">
          Detalle de insignia
        </h1>
        <p className="text-base text-[#6B7280]">
          Un logro en tu camino de aprendizaje.
        </p>
      </div>

      <div className="w-full bg-white rounded-3xl border border-[#F0F1F2] p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 bg-[#F5F6F7]/60 rounded-3xl p-8 flex flex-col items-center justify-center text-center min-h-[380px]">
          <div
            className={`w-40 h-40 sm:w-48 sm:h-48 rounded-full flex items-center justify-center shadow-inner ${
              isUnlocked ? 'bg-[#D5EFE0] text-[#258B52]' : 'bg-[#ECEEF0] text-[#8C93A0]'
            }`}
          >
            {isUnlocked ? (
              <BadgeIcon type={iconType} className="w-20 h-20 sm:w-24 sm:h-24 stroke-[1.75]" />
            ) : (
              <svg className="w-20 h-20 sm:w-24 sm:h-24 text-[#8C93A0]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            )}
          </div>

          <span className={`text-xs font-semibold mt-6 ${isUnlocked ? 'text-[#258B52]' : 'text-[#6B7280]'}`}>
            {isUnlocked ? 'Insignia obtenida' : 'Por conseguir'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17191B] mt-1">
            {badge.name}
          </h2>
        </div>

        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          {isUnlocked ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#ECF8F1] text-[#258B52] border border-[#35C575]/20">
              <svg className="w-3.5 h-3.5 text-[#35C575]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Obtenida
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-medium bg-[#ECEEF0] text-[#6B7280]">
              Bloqueada
            </span>
          )}

          <div>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-[#17191B]">
              {badge.name}
            </h3>
            <p className="text-base text-[#6B7280] mt-1.5 leading-relaxed">
              {badge.description}
            </p>
            {isUnlocked && badge.earnedAt && (
              <p className="text-xs font-medium text-[#258B52] mt-2 flex items-center gap-1">
                <span>Desbloqueada el:</span>
                <span className="font-bold">{new Date(badge.earnedAt).toLocaleDateString('es-MX')}</span>
              </p>
            )}
          </div>

          <div className="w-full">
            <h4 className="text-base font-bold text-[#17191B] mb-1">
              ¿Cómo se consigue?
            </h4>
            <p className="text-sm text-[#6B7280] leading-relaxed">
              {badge.unlockCondition}
            </p>
          </div>

          <div className="w-full max-w-lg bg-[#ECF8F1] border border-[#D5EFE0] rounded-2xl p-4 flex items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-[#258B52]">
                {isUnlocked ? '¡Excelente trabajo!' : '¡Sigue adelante!'}
              </span>
              <span className="text-xs text-[#4B5563]">
                {isUnlocked
                  ? 'Cada insignia refleja tu compromiso ético.'
                  : 'Completa tus lecciones y desafíos para desbloquearla.'}
              </span>
            </div>
            <Image
              src={isUnlocked ? '/tapi/tapi_insignia.png' : '/tapi/tapi_saludando.png'}
              alt="Tapi"
              width={64}
              height={64}
              className="object-contain shrink-0"
            />
          </div>

          <Link
            href="/insignias"
            className="mt-2 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#17191B] hover:text-[#258B52] transition-colors"
          >
            &larr; Volver a mis insignias
          </Link>
        </div>
      </div>
    </div>
  );
}

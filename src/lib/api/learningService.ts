import { apiClient } from '@/lib/api/apiClient';
import type {
  Badge,
  BadgeList,
  HomeResponse,
  LessonDetail,
  LevelDetail,
  LevelList,
  ProgressOverviewResponse,
} from '@/types/api';

export const learningService = {
  /** Resumen principal del estudiante para /inicio */
  getHome(): Promise<HomeResponse> {
    return apiClient<HomeResponse>('/home');
  },

  /** Lista de los 4 niveles con estado de desbloqueo */
  getLevels(): Promise<LevelList> {
    return apiClient<LevelList>('/levels');
  },

  /** Detalle del nivel, sus 4 lecciones y desafío integrador */
  getLevelDetail(levelId: string): Promise<LevelDetail> {
    return apiClient<LevelDetail>(`/levels/${encodeURIComponent(levelId)}`);
  },

  /** Contenido teórico y estado de una lección */
  getLessonDetail(lessonId: string): Promise<LessonDetail> {
    return apiClient<LessonDetail>(`/lessons/${encodeURIComponent(lessonId)}`);
  },

  /** Avance global de lecciones y niveles del estudiante */
  getProgressOverview(): Promise<ProgressOverviewResponse> {
    return apiClient<ProgressOverviewResponse>('/users/me/progress');
  },

  /** Catálogo completo de insignias y estado de desbloqueo */
  getBadges(): Promise<BadgeList> {
    return apiClient<BadgeList>('/badges');
  },

  /** Detalle de una insignia específica */
  getBadgeDetail(badgeId: string): Promise<Badge> {
    return apiClient<Badge>(`/badges/${encodeURIComponent(badgeId)}`);
  },
};

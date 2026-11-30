export interface BadgeItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  requirement: string;
  isUnlocked: boolean;
  unlockedDate?: string;
  iconType: 'star' | 'shield' | 'ribbon' | 'brain' | 'heart' | 'scale' | 'book' | 'trend' | 'gamepad' | 'trophy';
}

export const BADGES_CATALOG: BadgeItem[] = [
  // ── Obtenidas (3) ──────────────────────────────────────────
  {
    id: 'primer-paso',
    title: 'Primer paso',
    shortDesc: 'Completa tu primera lección.',
    fullDesc: 'Completaste tu primera lección.',
    requirement: 'Completa por primera vez cualquier lección de ÉticaDev.',
    isUnlocked: true,
    unlockedDate: '24 de Noviembre, 2026',
    iconType: 'star',
  },
  {
    id: 'raices-eticas',
    title: 'Raíces éticas',
    shortDesc: 'Aprueba el desafío del nivel 1.',
    fullDesc: 'Superaste el desafío del nivel 1 demostrando fundamentos éticos sólidos.',
    requirement: 'Aprueba el desafío final del nivel 1 de ÉticaDev.',
    isUnlocked: true,
    unlockedDate: '25 de Noviembre, 2026',
    iconType: 'shield',
  },
  {
    id: 'respuesta-impecable',
    title: 'Respuesta impecable',
    shortDesc: 'Logra 5/5 en el primer intento de una actividad.',
    fullDesc: 'Lograste una puntuación perfecta de 5/5 en el primer intento de una actividad.',
    requirement: 'Logra 5/5 en el primer intento de una actividad.',
    isUnlocked: true,
    unlockedDate: '28 de Noviembre, 2026',
    iconType: 'ribbon',
  },

  // ── Por conseguir (7) ──────────────────────────────────────
  {
    id: 'buen-criterio',
    title: 'Buen criterio',
    shortDesc: 'Aprueba el desafío del nivel 2.',
    fullDesc: 'Todavía no has conseguido esta insignia.',
    requirement: 'Aprueba el desafío final del nivel 2 de ÉticaDev.',
    isUnlocked: false,
    iconType: 'brain',
  },
  {
    id: 'mente-responsable',
    title: 'Mente responsable',
    shortDesc: 'Aprueba el desafío del nivel 3.',
    fullDesc: 'Todavía no has conseguido esta insignia.',
    requirement: 'Aprueba el desafío final del nivel 3 de ÉticaDev.',
    isUnlocked: false,
    iconType: 'heart',
  },
  {
    id: 'etica-en-accion',
    title: 'Ética en acción',
    shortDesc: 'Aprueba el desafío del nivel 4.',
    fullDesc: 'Todavía no has conseguido esta insignia.',
    requirement: 'Aprueba el desafío final del nivel 4 de ÉticaDev.',
    isUnlocked: false,
    iconType: 'scale',
  },
  {
    id: 'aprendiz-dedicado',
    title: 'Aprendiz dedicado',
    shortDesc: 'Completa 5 lecciones diferentes.',
    fullDesc: 'Todavía no has conseguido esta insignia.',
    requirement: 'Completa 5 lecciones diferentes en cualquier nivel.',
    isUnlocked: false,
    iconType: 'book',
  },
  {
    id: 'gran-avance',
    title: 'Gran avance',
    shortDesc: 'Completa 10 lecciones diferentes.',
    fullDesc: 'Todavía no has conseguido esta insignia.',
    requirement: 'Completa 10 lecciones diferentes en el curso.',
    isUnlocked: false,
    iconType: 'trend',
  },
  {
    id: 'mente-versatil',
    title: 'Mente versátil',
    shortDesc: 'Supera una partida de cada juego de repaso.',
    fullDesc: 'Todavía no has conseguido esta insignia.',
    requirement: 'Supera una partida de cada juego de repaso (Quiz, Sopa y Ahorcado).',
    isUnlocked: false,
    iconType: 'gamepad',
  },
  {
    id: 'maestria-eticadev',
    title: 'Maestría ÉticaDev',
    shortDesc: 'Completa las 16 lecciones del curso.',
    fullDesc: 'Todavía no has conseguido esta insignia.',
    requirement: 'Completa las 16 lecciones del curso ÉticaDev.',
    isUnlocked: false,
    iconType: 'trophy',
  },
];

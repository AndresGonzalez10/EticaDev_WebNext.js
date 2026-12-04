/**
 * Contratos oficiales de la API REST de ÉticaDev-Backend v1.
 * Sincronizado con /v3/api-docs y context/CONTRATO_ENDPOINTS_FRONTEND.md.
 */

// ─── Errores Estándar (ApiError) ─────────────────────────────────────────────

export interface ApiErrorDetail {
  field: string;
  reason: string;
}

export type ApiErrorCode =
  | 'UNAUTHORIZED'
  | 'CONTENT_LOCKED'
  | 'STALE_LEGAL_DOCUMENT'
  | 'ENERGY_EXHAUSTED'
  | 'INVALID_ACTIVITY_RESPONSE'
  | 'GENERATION_UNAVAILABLE'
  | 'LEGAL_NOT_PUBLISHED'
  | 'VALIDATION_ERROR'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'INTERNAL_ERROR'
  | string;

export interface ApiErrorPayload {
  code: ApiErrorCode;
  message: string;
  requestId?: string;
  details?: ApiErrorDetail[];
}

// ─── Reglas y Documentos Legales ─────────────────────────────────────────────

export interface ScoringRule {
  totalItems: number;
  minCorrect: number;
}

export interface EnergyRules {
  max: number;
  regenerateOneEverySeconds: number;
  failureCost: number;
  successCost: number;
  reviewCost: number;
  requiresPositiveEnergyToStartAssessment: boolean;
}

export interface RewardRules {
  lessonFirstPassXp: number;
  challengeFirstPassXp: number;
  reviewFirstWinXp: number;
  reviewUniquenessScope: string;
}

export interface RulesResponse {
  levels: number;
  lessonsPerLevel: number;
  lessonAssessment: ScoringRule;
  levelChallenge: ScoringRule;
  reviewQuiz: ScoringRule;
  reviewWordSearch: ScoringRule;
  reviewHangman: ScoringRule;
  energy: EnergyRules;
  rewards: RewardRules;
  ruleVersion: string;
}

export type LegalDocumentType = 'TERMS' | 'PRIVACY_NOTICE';

export interface LegalDocumentResponse {
  id: string;
  type: LegalDocumentType | string;
  version: string;
  title: string;
  content: string;
  sha256: string;
  publishedAt: string;
  estado: string;
  avisoAcademico: string;
}

// ─── Autenticación y Usuario ─────────────────────────────────────────────────

export interface OptionalConsentDecision {
  purposeKey: string;
  granted: boolean;
}

export interface RegisterLegal {
  termsVersionId: string;
  termsAccepted: boolean;
  privacyNoticeVersionId: string;
  privacyNoticeAcknowledged: boolean;
  optionalConsents: OptionalConsentDecision[];
}

export interface RegisterRequest {
  name: string;
  email: string;
  age: number;
  password: string;
  legal: RegisterLegal;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RefreshRequest {
  refreshToken: string;
}

export interface UserResponse {
  id: string;
  name: string;
  email: string;
  age: number;
  accountStatus: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresInSeconds: number;
  user: UserResponse;
}

export interface UpdateNameRequest {
  name: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

// ─── Home, Gamificación y Progreso ───────────────────────────────────────────

export interface HomeUser {
  name: string;
}

export interface XpSummary {
  totalXp: number;
  earnedBadgeCount: number;
  lessonsCompleted: number;
}

export interface EnergyStatus {
  current: number;
  maximum: number;
  nextRechargeAt: string | null;
  regenerateOneEverySeconds: number;
  serverTime: string;
}

export interface LevelSummary {
  id: string;
  order: number;
  title: string;
  description: string;
  status: 'COMPLETED' | 'AVAILABLE' | 'IN_PROGRESS' | 'LOCKED' | string;
  completedLessons: number;
  totalLessons: number;
  completionPercent: number;
}

export interface LessonSummary {
  id: string;
  levelId: string;
  position: number;
  title: string;
  status: 'COMPLETED' | 'AVAILABLE' | 'LOCKED' | string;
  estimatedMinutes: number;
  activityType: string;
  firstPassXp: number;
}

export interface ChallengeSummary {
  available: boolean;
  completed: boolean;
  totalQuestions: number;
  minCorrect: number;
  firstPassXp: number;
  rewardBadgeId: string | null;
}

export interface LevelDetail {
  level: LevelSummary;
  lessons: LessonSummary[];
  challenge: ChallengeSummary;
}

export interface LevelList {
  items: LevelSummary[];
}

export interface ContentVersion {
  id: string;
  number: number;
  publishedAt: string;
}

export interface LessonSection {
  position: number;
  type: string;
  title: string;
  body: string;
  bullets: string[];
}

export interface LessonDetail {
  id: string;
  levelId: string;
  title: string;
  position: number;
  status: string;
  estimatedMinutes: number;
  version: ContentVersion;
  sections: LessonSection[];
  assessmentAvailable: boolean;
  activityType: string;
}

export interface ProgressOverviewResponse {
  completedLessons: number;
  totalLessons: number;
  completedLevels: number;
  totalLevels: number;
  levels: LevelSummary[];
  lastCompletedLessonAt: string | null;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  iconKey: string;
  position: number;
  earned: boolean;
  earnedAt: string | null;
  unlockCondition: string;
}

export interface BadgeAward {
  id: string;
  name: string;
}

export interface BadgeList {
  items: Badge[];
  earnedCount: number;
  total: number;
}

export interface XpEvent {
  id: string;
  reason: string;
  amount: number;
  earnedAt: string;
}

export interface XpEventList {
  items: XpEvent[];
  nextCursor: string | null;
}

export interface HomeResponse {
  user: HomeUser;
  xp: XpSummary;
  energy: EnergyStatus;
  currentLevel: LevelSummary;
  nextLesson: LessonSummary | null;
  recentBadges: Badge[];
  levelProgressPercent: number;
  serverTime: string;
}

// ─── Actividades Generadas por IA (Groq Server-Side) ─────────────────────────

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  hint?: string | null;
  options: QuizOption[];
}

export interface QuizActivity {
  type: 'QUIZ';
  minCorrect?: number;
  questions: QuizQuestion[];
}

export interface WordSearchTarget {
  id: string;
  label: string;
  word?: string;
  hint?: string;
}

export interface WordSearchActivity {
  type: 'WORD_SEARCH';
  minCorrect?: number;
  words?: WordSearchTarget[];
  targetWords: WordSearchTarget[];
  cells: string[][];
  requiredWords: number;
}

export interface HangmanPuzzle {
  id: string;
  hint: string;
  wordLength: number;
  maxMistakes: number;
}

export interface HangmanActivity {
  type: 'HANGMAN';
  minCorrect?: number;
  puzzles: HangmanPuzzle[];
  expiresAt?: string | null;
}

export type PublicActivity = QuizActivity | WordSearchActivity | HangmanActivity;

// ─── Evaluaciones y Desafíos ─────────────────────────────────────────────────

export interface ActivityScope {
  kind: 'LESSON' | 'LEVEL_CHALLENGE' | string;
  resourceId: string;
}

export interface AssessmentSession {
  assessmentToken: string;
  variantId: string;
  scope: ActivityScope;
  sourceVersions: ContentVersion[];
  activity: PublicActivity;
  totalItems: number;
  minCorrect: number;
  firstPassXp: number;
  energyRequired: number;
  expiresAt: string;
}

export interface QuizAnswer {
  type: 'QUIZ';
  itemId: string;
  optionId: string;
}

export interface WordSearchAnswer {
  type: 'WORD_SEARCH';
  itemId: string;
  startRow: number;
  startCol: number;
  endRow: number;
  endCol: number;
}

export interface HangmanAnswer {
  type: 'HANGMAN';
  itemId: string;
  guessedLetters: string[];
}

export type ActivityAnswer = QuizAnswer | WordSearchAnswer | HangmanAnswer;

export interface AssessmentSubmission {
  assessmentToken: string;
  answers: ActivityAnswer[];
}

export interface HangmanRevealRequest {
  assessmentToken: string;
  itemId: string;
  guessedLetters: string[];
}

export interface HangmanReveal {
  itemId: string;
  revealedMask: string;
  mistakesRemaining: number;
  finished: boolean;
  won: boolean;
}

export interface AssessmentResult {
  attemptId: string;
  scope: ActivityScope;
  passed: boolean;
  correctCount: number;
  totalItems: number;
  minimumRequired: number;
  energySpent: number;
  xpAwarded: number;
  newBadges: BadgeAward[];
  nextLessonUnlocked: boolean;
  nextLevelUnlocked: boolean;
  energy: EnergyStatus;
  evaluatedAt: string;
}

export interface AttemptSummary {
  id: string;
  scope: ActivityScope;
  passed: boolean;
  correctCount: number;
  totalItems: number;
  createdAt: string;
  energySpent: number;
  xpAwarded: number;
}

export interface AttemptList {
  items: AttemptSummary[];
  nextCursor: string | null;
}

// ─── Juegos de Repaso ────────────────────────────────────────────────────────

export type GameType = 'QUIZ' | 'WORD_SEARCH' | 'HANGMAN';
export type GameMode = 'GENERAL' | 'LEVEL';

export interface GameCell {
  row: number;
  col: number;
}

export interface GameOptions {
  supportedTypes: GameType[] | string[];
  generalAvailable: boolean;
  availableLevelIds: string[];
  energyCost: number;
  firstWinXp: number;
}

export interface GameStartRequest {
  gameType: GameType;
  mode: GameMode;
  levelId: string | null;
}

export type GameActionPayload =
  | { type: 'QUIZ_CHOICE'; itemId: string; optionId: string }
  | { type: 'WORD_FOUND'; wordId: string; start: GameCell; end: GameCell }
  | { type: 'LETTER_GUESS'; puzzleId: string; letter: string }
  | { type: 'FINISH_WORD_SEARCH' }
  | { type: 'NEXT_WORD'; puzzleId: string };

export interface GameActionRequest {
  action: GameActionPayload;
}

export interface GameProgress {
  completedItems: number;
  totalItems: number;
  mistakesRemaining: number | null;
  currentItemId: string | null;
  guessedLetters: string[];
  revealedMask: string | null;
  foundWordIds: string[];
  quizAnswers: Record<string, string>;
  foundSelections?: Record<string, { start: GameCell; end: GameCell }> | null;
}

export interface GameResult {
  success: boolean;
  correctCount: number;
  totalItems: number;
  xpAwarded: number;
  energySpent: number;
  finishedAt: string;
}

export interface GameSession {
  id: string;
  gameType: GameType;
  mode: GameMode;
  levelId: string | null;
  status: 'ACTIVE' | 'COMPLETED' | 'FAILED' | 'EXPIRED' | 'ABANDONED';
  activity: PublicActivity;
  progress: GameProgress;
  result: GameResult | null;
  startedAt: string;
  expiresAt: string | null;
}

export interface GameSessionList {
  items: GameSession[];
  nextCursor: string | null;
}

// ─── Privacidad, Consentimientos y Derechos ARCO ─────────────────────────────

export interface PrivacyRecord {
  id: string;
  documentVersionId: string;
  type: string;
  purposeKey: string;
  occurredAt: string;
}

export interface PrivacyRecordList {
  items: PrivacyRecord[];
  nextCursor: string | null;
}

export interface ConsentStatus {
  purposeKey: string;
  description: string;
  mandatory: boolean;
  granted: boolean;
  updatedAt: string;
}

export interface ConsentList {
  items: ConsentStatus[];
}

export interface ConsentDecisionRequest {
  granted: boolean;
}

export type ArcoRight = 'ACCESS' | 'RECTIFICATION' | 'CANCELLATION' | 'OPPOSITION';

export interface ArcoRequestCreate {
  right: ArcoRight | string;
  reasonCode: string;
}

export interface ArcoReceipt {
  requestId: string;
  folio: string;
  right: string;
  status: string;
  receivedAt: string;
  responseDueAt: string;
  executionDueAt: string;
  completedAt: string | null;
  resolutionCode: string | null;
}

export interface ArcoList {
  items: ArcoReceipt[];
  nextCursor: string | null;
}

export interface DeletionRequest {
  currentPassword: string;
  acknowledgedConsequences: boolean;
}

export interface DeletionReceipt {
  requestId: string;
  folio: string;
  status: string;
  receivedAt: string;
  message: string;
  trackingInstructions: string;
}

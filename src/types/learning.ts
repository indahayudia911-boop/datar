export type PageId =
  | 'home'
  | 'guide'
  | 'objectives'
  | 'meeting1'
  | 'meeting2'
  | 'meeting3'
  | 'explore'
  | 'calculator'
  | 'missions'
  | 'wisdom'
  | 'history'
  | 'quiz1'
  | 'quiz2'
  | 'quiz3'
  | 'scores'
  | 'reflection'
  | 'games'
  | 'flashcards'
  | 'contact';

export interface LevelInfo {
  level: number;
  name: string;
  minXp: number;
  maxXp: number | null;
  description: string;
}

export interface BadgeInfo {
  id: string;
  name: string;
  description: string;
  criteria: string;
  color: 'green' | 'blue' | 'yellow';
}

export interface QuizQuestion {
  id: string;
  topic: string;
  type: 'mcq' | 'numeric';
  question: string;
  diagram?: 'square_tile' | 'mosque_window' | 'rectangle_sides' | 'triangle_equilateral' | 'triangle_right' | 'hexagon_ornament' | 'octagon_star';
  options?: string[];
  correctAnswer: string;
  unit?: string;
  clue: string;
  explanation: {
    diketahui: string;
    ditanyakan: string;
    rumus: string;
    langkah: string[];
    jawabanAkhir: string;
    penjelasan: string;
  };
}

export interface QuizQuestionOutcome {
  questionId: string;
  topic: string;
  isCorrect: boolean;
  usedClue: boolean;
  usedExplanation: boolean;
  pointsEarned: number;
  studentAnswer: string;
}

export interface QuizAttemptResult {
  id: string;
  quizId: 'quiz1' | 'quiz2' | 'quiz3';
  studentName: string;
  score: number;
  maxScore: number;
  correctCount: number;
  wrongCount: number;
  clueCount: number;
  explanationCount: number;
  percentage: number;
  weakTopics: string[];
  outcomes: QuizQuestionOutcome[];
  completedAt: string;
}

export interface ReflectionEntry {
  id: string;
  meeting: 'p1' | 'p2' | 'p3';
  studentName: string;
  understanding: 'Sangat memahami' | 'Memahami' | 'Cukup memahami' | 'Masih membutuhkan bantuan';
  difficulty: 'Mudah' | 'Sedang' | 'Menantang';
  selfRating: number;
  answers: Record<string, string>;
  createdAt: string;
}

export interface ActivityLogItem {
  id: string;
  label: string;
  xpDelta: number;
  timestamp: string;
}

export interface WisdomCardItem {
  id: string;
  title: string;
  theme: string;
  arabic: string;
  surah: string;
  translation: string;
  context: string;
  tafsirSummary: string;
  tafsirSource: string;
  mathConnection: string;
  hikmahMessage: string;
  reflectionPrompt: string;
  accent: 'green' | 'blue' | 'yellow';
}

export interface ScholarItem {
  id: string;
  name: string;
  arabicName: string;
  period: string;
  origin: string;
  mainWork: string;
  imageUrl?: string;
  contributions: string[];
  smpExplanation: string;
  accent: 'green' | 'blue' | 'yellow';
}

export interface PerseveranceVerse {
  id: string;
  arabic: string;
  translation: string;
  source: string;
  motivation: string;
}

export interface InspirationMessage {
  id: string;
  quote: string;
  theme: string;
  subtext: string;
}

export interface LearningState {
  studentName: string;
  xp: number;
  completedActivities: string[];
  unlockedBadges: string[];
  quizResults: {
    quiz1?: QuizAttemptResult;
    quiz2?: QuizAttemptResult;
    quiz3?: QuizAttemptResult;
  };
  quizHistory: QuizAttemptResult[];
  reflections: ReflectionEntry[];
  activityLog: ActivityLogItem[];
}

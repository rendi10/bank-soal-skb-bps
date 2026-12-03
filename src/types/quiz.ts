export type QuestionCategory =
  | "statistika-dasar"
  | "probabilitas"
  | "inferensial"
  | "sampling"
  | "gsbpm"
  | "regulasi-indikator";

export type Difficulty = "mudah" | "sedang" | "sulit";

export interface Question {
  id: string;
  category: QuestionCategory;
  subtopic: string;
  difficulty: Difficulty;
  question: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  explanation: string;
  reference?: string;
}

export type ExamMode = "cat-simulasi" | "latihan-topik" | "review-salah";

export interface ExamAttempt {
  id: string;
  mode: ExamMode;
  categoryFilter?: string | null;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  rawScore: number;
  maxScore: number;
  scale100: number;
  durationSeconds: number;
  answers: Record<string, number>;
  createdAt: string;
}

export interface UserQuestionState {
  questionId: string;
  isBookmarked: boolean;
  timesAnswered: number;
  timesCorrect: number;
  lastSelectedIndex?: number | null;
  lastIsCorrect?: boolean | null;
  updatedAt: string;
}

export interface CategoryMeta {
  id: QuestionCategory;
  label: string;
  shortLabel: string;
  group: "Kemampuan Umum" | "Kemampuan Khusus";
  description: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "statistika-dasar",
    label: "Statistika Dasar & Deskriptif",
    shortLabel: "Stat. Dasar",
    group: "Kemampuan Umum",
    description: "Skala data, pemusatan, penyebaran, penyajian grafik, dan angka indeks.",
  },
  {
    id: "probabilitas",
    label: "Probabilitas & Distribusi Peluang",
    shortLabel: "Probabilitas",
    group: "Kemampuan Umum",
    description: "Peluang dasar, Teorema Bayes, Binomial, Poisson, dan Normal baku.",
  },
  {
    id: "inferensial",
    label: "Statistika Inferensial & Regresi",
    shortLabel: "Inferensial",
    group: "Kemampuan Umum",
    description: "Selang kepercayaan, uji hipotesis, ANOVA, korelasi, dan regresi linear.",
  },
  {
    id: "sampling",
    label: "Desain Survei & Teknik Sampling",
    shortLabel: "Sampling",
    group: "Kemampuan Khusus",
    description: "Metode penarikan sampel probabilitas, ukuran sampel, dan penimbang.",
  },
  {
    id: "gsbpm",
    label: "Siklus Statistik (GSBPM) & Pengolahan",
    shortLabel: "GSBPM",
    group: "Kemampuan Khusus",
    description: "8 fase proses bisnis statistik, moda pendataan, validasi, dan diseminasi.",
  },
  {
    id: "regulasi-indikator",
    label: "Regulasi Statistik & Indikator Makro",
    shortLabel: "Regulasi & Indikator",
    group: "Kemampuan Khusus",
    description: "UU Statistik, Satu Data Indonesia, kemiskinan, inflasi, TPT, Gini, dan IPM.",
  },
];

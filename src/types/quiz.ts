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
  group: "Kemampuan Umum" | "Kemampuan Khusus BPS";
  description: string;
  targetNote: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "statistika-dasar",
    label: "Statistika Dasar & Deskriptif",
    shortLabel: "Stat. Dasar",
    group: "Kemampuan Umum",
    description: "Skala pengukuran, pemusatan & dispersi, penyajian data, dan angka indeks.",
    targetNote: "Poin wajib S-1 Matematika — target akurasi ≥ 90%.",
  },
  {
    id: "probabilitas",
    label: "Probabilitas & Distribusi Peluang",
    shortLabel: "Probabilitas",
    group: "Kemampuan Umum",
    description: "Peluang bersyarat/Bayes, Binomial, Poisson, Normal, ekspektasi & varians.",
    targetNote: "Keunggulan utama S-1 Matematika untuk soal hitungan cepat.",
  },
  {
    id: "inferensial",
    label: "Statistika Inferensial & Regresi",
    shortLabel: "Inferensial",
    group: "Kemampuan Umum",
    description: "Estimasi parameter, uji hipotesis (z, t, chi-square, ANOVA), korelasi & regresi.",
    targetNote: "Pahami konsep p-value, derajat bebas, dan asumsi OLS/ANOVA.",
  },
  {
    id: "sampling",
    label: "Desain Survei & Teknik Sampling",
    shortLabel: "Sampling",
    group: "Kemampuan Khusus BPS",
    description: "SRS, stratified, cluster, systematic, ukuran sampel, weighting & margin of error.",
    targetNote: "Jantung pekerjaan Statistisi BPS — sering keluar teori maupun hitungan.",
  },
  {
    id: "gsbpm",
    label: "Siklus Statistik (GSBPM) & Pengolahan",
    shortLabel: "GSBPM",
    group: "Kemampuan Khusus BPS",
    description: "8 fase GSBPM, PAPI/CAPI/CAWI, editing, coding, imputasi, cleaning & diseminasi.",
    targetNote: "Wajib dihafal urutannya — materi khusus yang jarang ada di kuliah Matematika.",
  },
  {
    id: "regulasi-indikator",
    label: "Regulasi (UU 16/1997, SDI) & Indikator BPS",
    shortLabel: "Regulasi & Indikator",
    group: "Kemampuan Khusus BPS",
    description: "UU Statistik 16/1997, Perpres 39/2019 SDI, SIRuSa, IHK, PDB, TPT, Gini, Kemiskinan & IPM.",
    targetNote: "Sumber poin cepat untuk menyaingi lulusan S-1 Statistika.",
  },
];

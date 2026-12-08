import type { QuestionCategory } from "@/types/quiz";

export interface StudyModule {
  id: string;
  title: string;
  summary: string;
  concepts: { heading: string; body: string }[];
  formulas?: { name: string; formula: string; note: string }[];
  table?: { title: string; headers: string[]; rows: string[][] };
  example?: { problem: string; steps: string[]; answer: string };
  tips?: string[];
}

export interface Flashcard {
  id: string;
  front: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  back: string;
  explanation?: string;
  formula?: string;
  priority?: boolean;
}

export interface StudyNote {
  category: QuestionCategory;
  title: string;
  summary: string;
  modules: StudyModule[];
  flashcards: Flashcard[];
  quickTraps: string[];
}

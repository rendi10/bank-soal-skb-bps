import { QUESTIONS_UMUM } from "./questionsUmum";
import { QUESTIONS_KHUSUS } from "./questionsKhusus";
import type { Question } from "@/types/quiz";

export const ALL_QUESTIONS: Question[] = [
  ...QUESTIONS_UMUM,
  ...QUESTIONS_KHUSUS,
];

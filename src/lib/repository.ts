import { ALL_QUESTIONS } from "@/data/questions";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type {
  ExamAttempt,
  Question,
  QuestionCategory,
  Difficulty,
  UserQuestionState,
} from "@/types/quiz";

const LS_ATTEMPTS_KEY = "skb_bps_attempts_v1";
const LS_STATES_KEY = "skb_bps_states_v1";
const LS_CUSTOM_QUESTIONS_KEY = "skb_bps_custom_questions_v1";

const TABLES = {
  questions: "bps_skb_questions",
  attempts: "bps_skb_exam_attempts",
  states: "bps_skb_user_question_states",
} as const;

interface SupabaseQuestionRow {
  id: string;
  category: QuestionCategory;
  subtopic: string;
  difficulty: Difficulty;
  question: string;
  options: [string, string, string, string, string];
  correct_index: 0 | 1 | 2 | 3 | 4;
  explanation: string;
  reference: string | null;
}

interface SupabaseAttemptRow {
  id: string;
  mode: ExamAttempt["mode"];
  category_filter: string | null;
  total_questions: number;
  correct_count: number;
  wrong_count: number;
  unanswered_count: number;
  raw_score: number;
  max_score: number;
  scale_100: number;
  duration_seconds: number;
  answers: Record<string, number>;
  created_at: string;
}

interface SupabaseStateRow {
  question_id: string;
  is_bookmarked: boolean;
  times_answered: number;
  times_correct: number;
  last_selected_index: number | null;
  last_is_correct: boolean | null;
  updated_at: string;
}

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Abaikan kuota localStorage penuh
  }
}

function mapQuestionFromDb(r: SupabaseQuestionRow): Question {
  return {
    id: r.id,
    category: r.category,
    subtopic: r.subtopic,
    difficulty: r.difficulty,
    question: r.question,
    options: r.options,
    correctIndex: r.correct_index,
    explanation: r.explanation,
    reference: r.reference ?? undefined,
  };
}

export async function loadQuestions(): Promise<{
  questions: Question[];
  source: "supabase" | "local";
}> {
  const customLocal = readJson<Question[]>(LS_CUSTOM_QUESTIONS_KEY, []);

  if (isSupabaseConfigured()) {
    const supabase = createClient();
    if (supabase) {
      const { data, error } = await supabase
        .from(TABLES.questions)
        .select("*")
        .order("created_at", { ascending: true });

      if (!error && data && data.length > 0) {
        return {
          questions: (data as SupabaseQuestionRow[]).map(mapQuestionFromDb),
          source: "supabase",
        };
      }
    }
  }

  const mergedMap = new Map<string, Question>();
  for (const q of ALL_QUESTIONS) mergedMap.set(q.id, q);
  for (const q of customLocal) mergedMap.set(q.id, q);
  return { questions: Array.from(mergedMap.values()), source: "local" };
}

export async function loadUserProgress(userId: string | null): Promise<{
  attempts: ExamAttempt[];
  states: Record<string, UserQuestionState>;
}> {
  if (userId && isSupabaseConfigured()) {
    const supabase = createClient();
    if (supabase) {
      const [{ data: attData }, { data: stData }] = await Promise.all([
        supabase
          .from(TABLES.attempts)
          .select("*")
          .eq("user_id", userId)
          .order("created_at", { ascending: false })
          .limit(50),
        supabase
          .from(TABLES.states)
          .select("*")
          .eq("user_id", userId),
      ]);

      const attempts: ExamAttempt[] = ((attData ?? []) as SupabaseAttemptRow[]).map(
        (a) => ({
          id: a.id,
          mode: a.mode,
          categoryFilter: a.category_filter,
          totalQuestions: a.total_questions,
          correctCount: a.correct_count,
          wrongCount: a.wrong_count,
          unansweredCount: a.unanswered_count,
          rawScore: a.raw_score,
          maxScore: a.max_score,
          scale100: Number(a.scale_100),
          durationSeconds: a.duration_seconds,
          answers: a.answers ?? {},
          createdAt: a.created_at,
        })
      );

      const states: Record<string, UserQuestionState> = {};
      for (const s of (stData ?? []) as SupabaseStateRow[]) {
        states[s.question_id] = {
          questionId: s.question_id,
          isBookmarked: s.is_bookmarked,
          timesAnswered: s.times_answered,
          timesCorrect: s.times_correct,
          lastSelectedIndex: s.last_selected_index,
          lastIsCorrect: s.last_is_correct,
          updatedAt: s.updated_at,
        };
      }
      return { attempts, states };
    }
  }

  return {
    attempts: readJson<ExamAttempt[]>(LS_ATTEMPTS_KEY, []),
    states: readJson<Record<string, UserQuestionState>>(LS_STATES_KEY, {}),
  };
}

export async function saveExamAttempt(
  attempt: Omit<ExamAttempt, "id" | "createdAt">,
  questions: Question[],
  userId: string | null,
  currentStates: Record<string, UserQuestionState>
): Promise<{
  savedAttempt: ExamAttempt;
  updatedStates: Record<string, UserQuestionState>;
}> {
  const now = new Date().toISOString();
  const nextStates: Record<string, UserQuestionState> = { ...currentStates };

  for (const q of questions) {
    const selected = attempt.answers[q.id];
    if (selected === undefined) continue;
    const isCorrect = selected === q.correctIndex;
    const prev = nextStates[q.id];
    nextStates[q.id] = {
      questionId: q.id,
      isBookmarked: prev?.isBookmarked ?? false,
      timesAnswered: (prev?.timesAnswered ?? 0) + 1,
      timesCorrect: (prev?.timesCorrect ?? 0) + (isCorrect ? 1 : 0),
      lastSelectedIndex: selected,
      lastIsCorrect: isCorrect,
      updatedAt: now,
    };
  }

  if (userId && isSupabaseConfigured()) {
    const supabase = createClient();
    if (supabase) {
      const { data: inserted } = await supabase
        .from(TABLES.attempts)
        .insert({
          user_id: userId,
          mode: attempt.mode,
          category_filter: attempt.categoryFilter ?? null,
          total_questions: attempt.totalQuestions,
          correct_count: attempt.correctCount,
          wrong_count: attempt.wrongCount,
          unanswered_count: attempt.unansweredCount,
          raw_score: attempt.rawScore,
          max_score: attempt.maxScore,
          scale_100: attempt.scale100,
          duration_seconds: attempt.durationSeconds,
          answers: attempt.answers,
        })
        .select()
        .single();

      const stateRows = Object.values(nextStates)
        .filter((st) => attempt.answers[st.questionId] !== undefined)
        .map((st) => ({
          user_id: userId,
          question_id: st.questionId,
          is_bookmarked: st.isBookmarked,
          times_answered: st.timesAnswered,
          times_correct: st.timesCorrect,
          last_selected_index: st.lastSelectedIndex ?? null,
          last_is_correct: st.lastIsCorrect ?? null,
          updated_at: st.updatedAt,
        }));

      if (stateRows.length > 0) {
        await supabase
          .from(TABLES.states)
          .upsert(stateRows, { onConflict: "user_id,question_id" });
      }

      const row = inserted as SupabaseAttemptRow | null;
      return {
        savedAttempt: {
          ...attempt,
          id: row?.id ?? crypto.randomUUID(),
          createdAt: row?.created_at ?? now,
        },
        updatedStates: nextStates,
      };
    }
  }

  const localAttempt: ExamAttempt = {
    ...attempt,
    id: typeof crypto !== "undefined" ? crypto.randomUUID() : String(Date.now()),
    createdAt: now,
  };
  const existing = readJson<ExamAttempt[]>(LS_ATTEMPTS_KEY, []);
  writeJson(LS_ATTEMPTS_KEY, [localAttempt, ...existing].slice(0, 50));
  writeJson(LS_STATES_KEY, nextStates);
  return { savedAttempt: localAttempt, updatedStates: nextStates };
}

export async function toggleQuestionBookmark(
  questionId: string,
  userId: string | null,
  currentStates: Record<string, UserQuestionState>
): Promise<Record<string, UserQuestionState>> {
  const now = new Date().toISOString();
  const prev = currentStates[questionId];
  const nextItem: UserQuestionState = {
    questionId,
    isBookmarked: !(prev?.isBookmarked ?? false),
    timesAnswered: prev?.timesAnswered ?? 0,
    timesCorrect: prev?.timesCorrect ?? 0,
    lastSelectedIndex: prev?.lastSelectedIndex ?? null,
    lastIsCorrect: prev?.lastIsCorrect ?? null,
    updatedAt: now,
  };
  const nextStates = { ...currentStates, [questionId]: nextItem };

  if (userId && isSupabaseConfigured()) {
    const supabase = createClient();
    if (supabase) {
      await supabase.from(TABLES.states).upsert(
        {
          user_id: userId,
          question_id: questionId,
          is_bookmarked: nextItem.isBookmarked,
          times_answered: nextItem.timesAnswered,
          times_correct: nextItem.timesCorrect,
          last_selected_index: nextItem.lastSelectedIndex ?? null,
          last_is_correct: nextItem.lastIsCorrect ?? null,
          updated_at: now,
        },
        { onConflict: "user_id,question_id" }
      );
      return nextStates;
    }
  }

  writeJson(LS_STATES_KEY, nextStates);
  return nextStates;
}

export async function saveQuestionsBatch(
  newQuestions: Question[],
  userId: string | null
): Promise<{ ok: boolean; message: string }> {
  if (userId && isSupabaseConfigured()) {
    const supabase = createClient();
    if (supabase) {
      const payload = newQuestions.map((q) => ({
        id: q.id,
        category: q.category,
        subtopic: q.subtopic,
        difficulty: q.difficulty,
        question: q.question,
        options: q.options,
        correct_index: q.correctIndex,
        explanation: q.explanation,
        reference: q.reference ?? null,
        created_by: userId,
      }));
      const { error } = await supabase
        .from(TABLES.questions)
        .upsert(payload, { onConflict: "id" });
      if (error) {
        return { ok: false, message: `Gagal simpan ke Supabase: ${error.message}` };
      }
      return {
        ok: true,
        message: `${newQuestions.length} soal berhasil disinkronkan ke Supabase.`,
      };
    }
  }

  const existing = readJson<Question[]>(LS_CUSTOM_QUESTIONS_KEY, []);
  const map = new Map<string, Question>();
  for (const q of existing) map.set(q.id, q);
  for (const q of newQuestions) map.set(q.id, q);
  writeJson(LS_CUSTOM_QUESTIONS_KEY, Array.from(map.values()));
  return {
    ok: true,
    message: `${newQuestions.length} soal disimpan ke penyimpanan lokal browser.`,
  };
}

export async function deleteQuestionById(
  id: string,
  userId: string | null
): Promise<{ ok: boolean; message: string }> {
  if (userId && isSupabaseConfigured()) {
    const supabase = createClient();
    if (supabase) {
      const { error } = await supabase.from(TABLES.questions).delete().eq("id", id);
      if (error) return { ok: false, message: error.message };
      return { ok: true, message: "Soal dihapus dari Supabase." };
    }
  }

  const existing = readJson<Question[]>(LS_CUSTOM_QUESTIONS_KEY, []);
  const filtered = existing.filter((q) => q.id !== id);
  writeJson(LS_CUSTOM_QUESTIONS_KEY, filtered);
  return { ok: true, message: "Soal custom dihapus dari browser." };
}

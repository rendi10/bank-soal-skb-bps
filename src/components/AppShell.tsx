"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Bookmark, Clock, Layers, Play, RotateCcw } from "lucide-react";
import { ALL_QUESTIONS } from "@/data/questions";
import {
  deleteQuestionById,
  loadQuestions,
  loadUserProgress,
  saveExamAttempt,
  saveQuestionsBatch,
  toggleQuestionBookmark,
} from "@/lib/repository";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import {
  CATEGORIES,
  type ExamAttempt,
  type ExamMode,
  type Question,
  type QuestionCategory,
  type UserQuestionState,
} from "@/types/quiz";
import { AdminManager } from "./AdminManager";
import { CatSimulator } from "./CatSimulator";
import { IntegrationCalculator } from "./IntegrationCalculator";
import { Navbar, type AppTab } from "./Navbar";
import { StudyNotesView } from "./StudyNotesView";

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function AppShell() {
  const supabaseReady = isSupabaseConfigured();
  const [activeTab, setActiveTab] = useState<AppTab>("dashboard");
  const [questions, setQuestions] = useState<Question[]>(ALL_QUESTIONS);
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [attempts, setAttempts] = useState<ExamAttempt[]>([]);
  const [states, setStates] = useState<Record<string, UserQuestionState>>({});
  const [loading, setLoading] = useState(true);

  const [session, setSession] = useState<{
    mode: ExamMode;
    questions: Question[];
    categoryFilter?: string | null;
    instantFeedback: boolean;
    durationMinutes: number;
  } | null>(null);

  const refreshData = async (uid: string | null) => {
    const [qRes, pRes] = await Promise.all([
      loadQuestions(),
      loadUserProgress(uid),
    ]);
    setQuestions(qRes.questions);
    setAttempts(pRes.attempts);
    setStates(pRes.states);
  };

  useEffect(() => {
    let active = true;
    const init = async () => {
      let uid: string | null = null;
      let email: string | null = null;

      if (supabaseReady) {
        const supabase = createClient();
        if (supabase) {
          const { data } = await supabase.auth.getUser();
          uid = data.user?.id ?? null;
          email = data.user?.email ?? null;
        }
      }

      if (!active) return;
      setUserId(uid);
      setUserEmail(email);
      await refreshData(uid);
      if (active) setLoading(false);
    };

    void init();
    return () => {
      active = false;
    };
  }, [supabaseReady]);

  const handleSignOut = async () => {
    const supabase = createClient();
    if (supabase) await supabase.auth.signOut();
    setUserId(null);
    setUserEmail(null);
    await refreshData(null);
  };

  const startCatSimulation = (count: 100 | 80 | 30) => {
    const picked = shuffleArray(questions).slice(0, Math.min(count, questions.length));
    setSession({
      mode: "cat-simulasi",
      questions: picked,
      categoryFilter: null,
      instantFeedback: false,
      durationMinutes: count === 30 ? 35 : 90,
    });
  };

  const startCategoryPractice = (cat: QuestionCategory) => {
    const filtered = questions.filter((q) => q.category === cat);
    setSession({
      mode: "latihan-topik",
      questions: filtered,
      categoryFilter: cat,
      instantFeedback: true,
      durationMinutes: 60,
    });
  };

  const startReviewFocus = (kind: "wrong" | "bookmarked") => {
    const picked = questions.filter((q) => {
      const st = states[q.id];
      if (kind === "wrong") return st?.lastIsCorrect === false;
      return Boolean(st?.isBookmarked);
    });
    setSession({
      mode: "review-salah",
      questions: picked,
      categoryFilter: kind,
      instantFeedback: true,
      durationMinutes: 60,
    });
  };

  const statsSummary = useMemo(() => {
    const answeredList = Object.values(states).filter((s) => s.timesAnswered > 0);
    const wrongCount = Object.values(states).filter(
      (s) => s.lastIsCorrect === false
    ).length;
    const bookmarkedCount = Object.values(states).filter(
      (s) => s.isBookmarked
    ).length;
    const bestScale100 =
      attempts.length > 0
        ? Math.max(...attempts.map((a) => Number(a.scale100)))
        : null;

    return {
      totalBank: questions.length,
      practicedCount: answeredList.length,
      wrongCount,
      bookmarkedCount,
      bestScale100,
    };
  }, [attempts, questions.length, states]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setSession(null);
          setActiveTab(tab);
        }}
        userEmail={userEmail}
        onSignOut={handleSignOut}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 py-6 sm:py-8">
        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Memuat soal...
          </div>
        ) : session ? (
          <CatSimulator
            mode={session.mode}
            questions={session.questions}
            categoryFilter={session.categoryFilter}
            instantFeedbackDefault={session.instantFeedback}
            defaultDurationMinutes={session.durationMinutes}
            states={states}
            onToggleBookmark={async (qId) => {
              const next = await toggleQuestionBookmark(qId, userId, states);
              setStates(next);
            }}
            onFinishAttempt={async (attemptData, usedQuestions) => {
              const res = await saveExamAttempt(
                attemptData,
                usedQuestions,
                userId,
                states
              );
              setAttempts((prev) => [res.savedAttempt, ...prev]);
              setStates(res.updatedStates);
            }}
            onExit={() => setSession(null)}
          />
        ) : activeTab === "dashboard" ? (
          <div className="space-y-6">
            {/* Clean Hero Card */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
                <div className="max-w-xl">
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                    Latihan SKB Statistisi BPS
                  </h1>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {statsSummary.totalBank} soal pilihan ganda dengan pembahasan,
                    simulasi CAT 90 menit, serta 30 modul materi kisi-kisi &amp;
                    kartu hafalan.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => startCatSimulation(80)}
                    className="inline-flex items-center gap-2 rounded-xl bg-sky-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-800 transition"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Simulasi 80 Soal
                  </button>
                  <button
                    type="button"
                    onClick={() => startCatSimulation(30)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition"
                  >
                    <Clock className="w-4 h-4" />
                    Latihan 30 Soal
                  </button>
                  <Link
                    href="/hafalan"
                    className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-900 hover:bg-amber-100 transition"
                  >
                    <Layers className="w-4 h-4" />
                    Kartu Hafalan
                  </Link>
                </div>
              </div>

              {/* Compact Progress Strip */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-600">
                <div className="flex flex-wrap items-center gap-4">
                  <span>
                    Dikerjakan:{" "}
                    <strong className="text-slate-900">
                      {statsSummary.practicedCount}/{statsSummary.totalBank} soal
                    </strong>
                  </span>
                  {statsSummary.bestScale100 !== null && (
                    <span>
                      Skor terbaik:{" "}
                      <strong className="text-sky-900">
                        {statsSummary.bestScale100.toFixed(1)} / 100
                      </strong>
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {statsSummary.wrongCount > 0 && (
                    <button
                      type="button"
                      onClick={() => startReviewFocus("wrong")}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Ulangi Salah ({statsSummary.wrongCount})
                    </button>
                  )}
                  {statsSummary.bookmarkedCount > 0 && (
                    <button
                      type="button"
                      onClick={() => startReviewFocus("bookmarked")}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100"
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      Ditandai ({statsSummary.bookmarkedCount})
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* Category Cards */}
            <section>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold text-slate-900">
                  Pilih Bab Latihan
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab("notes")}
                  className="text-xs font-semibold text-sky-900 hover:underline"
                >
                  Baca Ringkasan Materi →
                </button>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {CATEGORIES.map((cat) => {
                  const catQs = questions.filter((q) => q.category === cat.id);
                  const answered = catQs.filter(
                    (q) => (states[q.id]?.timesAnswered ?? 0) > 0
                  ).length;
                  const correct = catQs.filter(
                    (q) => states[q.id]?.lastIsCorrect === true
                  ).length;
                  const acc = answered > 0 ? Math.round((correct / answered) * 100) : null;

                  return (
                    <div
                      key={cat.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                          <span className="font-medium text-sky-800">{cat.group}</span>
                          <span>{catQs.length} soal</span>
                        </div>
                        <h3 className="mt-2 text-base font-bold text-slate-900">
                          {cat.label}
                        </h3>
                        <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                          {cat.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <span className="text-xs text-slate-500">
                          {acc !== null ? `Benar ${correct}/${answered} (${acc}%)` : "Siap dipelajari"}
                        </span>
                        <button
                          type="button"
                          onClick={() => startCategoryPractice(cat.id)}
                          className="rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-900 transition"
                        >
                          Mulai
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Recent Attempts (only shown once user has attempts) */}
            {attempts.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
                <h2 className="text-base font-bold text-slate-900 mb-3">
                  Riwayat Latihan Terakhir
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="py-2 pr-4 font-medium">Waktu</th>
                        <th className="py-2 pr-4 font-medium">Sesi</th>
                        <th className="py-2 pr-4 font-medium">Benar</th>
                        <th className="py-2 pr-4 font-medium">Nilai (Skala 100)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {attempts.slice(0, 8).map((a) => (
                        <tr key={a.id}>
                          <td className="py-2.5 pr-4 text-slate-600">
                            {new Date(a.createdAt).toLocaleString("id-ID", {
                              day: "2-digit",
                              month: "short",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </td>
                          <td className="py-2.5 pr-4 font-medium text-slate-800">
                            {a.mode === "cat-simulasi"
                              ? "Simulasi CAT"
                              : CATEGORIES.find((c) => c.id === a.categoryFilter)?.shortLabel ||
                                "Review Fokus"}
                          </td>
                          <td className="py-2.5 pr-4">
                            {a.correctCount}/{a.totalQuestions}
                          </td>
                          <td className="py-2.5 pr-4 font-bold text-sky-900">
                            {Number(a.scale100).toFixed(1)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </div>
        ) : activeTab === "cat" ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm max-w-3xl mx-auto space-y-5">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Simulasi CAT BKN</h2>
              <p className="mt-1 text-sm text-slate-600">
                Durasi 90 menit (80 soal dominan hitungan atau 100 soal umum). Setiap
                jawaban benar bernilai +5 poin, salah atau kosong 0 poin.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-slate-900">Paket 80 Soal</h3>
                  <p className="mt-1 text-xs text-slate-600">
                    90 menit, format dominan hitungan BKN, pembahasan tampil di akhir.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startCatSimulation(80)}
                  className="mt-4 w-full rounded-xl bg-sky-900 py-2.5 text-sm font-semibold text-white hover:bg-sky-800"
                >
                  Mulai 80 Soal
                </button>
              </div>
              <div className="rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-slate-900">Paket 100 Soal</h3>
                  <p className="mt-1 text-xs text-slate-600">
                    90 menit, seluruh 100 soal acak dalam satu simulasi penuh.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startCatSimulation(100)}
                  className="mt-4 w-full rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  Mulai 100 Soal
                </button>
              </div>
              <div className="rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-slate-900">Latihan 30 Soal</h3>
                  <p className="mt-1 text-xs text-slate-600">
                    35 menit, cocok untuk latihan cepat harian.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startCatSimulation(30)}
                  className="mt-4 w-full rounded-xl border border-slate-300 bg-white py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Mulai 30 Soal
                </button>
              </div>
            </div>
          </div>
        ) : activeTab === "practice" ? (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900">
              Latihan Per Bab (Dengan Pembahasan Langsung)
            </h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {CATEGORIES.map((cat) => {
                const count = questions.filter((q) => q.category === cat.id).length;
                return (
                  <div
                    key={cat.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-xs font-medium text-sky-800">{cat.group}</span>
                      <h3 className="mt-1 text-base font-bold text-slate-900">
                        {cat.label}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600">{cat.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => startCategoryPractice(cat.id)}
                      className="mt-4 w-full rounded-xl bg-slate-900 py-2 text-xs font-semibold text-white hover:bg-sky-900"
                    >
                      Latihan ({count} Soal)
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : activeTab === "notes" ? (
          <StudyNotesView
            onPracticeCategory={(cat) => {
              setActiveTab("practice");
              startCategoryPractice(cat);
            }}
          />
        ) : activeTab === "calculator" ? (
          <IntegrationCalculator />
        ) : (
          <AdminManager
            questions={questions}
            userId={userId}
            requiresLogin={supabaseReady}
            onSaveQuestions={async (newQs) => {
              const res = await saveQuestionsBatch(newQs, userId);
              if (res.ok) await refreshData(userId);
              return res;
            }}
            onDeleteQuestion={async (id) => {
              const res = await deleteQuestionById(id, userId);
              if (res.ok) await refreshData(userId);
              return res;
            }}
          />
        )}
      </main>
    </div>
  );
}

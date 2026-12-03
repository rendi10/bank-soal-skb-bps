"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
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
  const [dataSource, setDataSource] = useState<"supabase" | "local">("local");
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [attempts, setAttempts] = useState<ExamAttempt[]>([]);
  const [states, setStates] = useState<Record<string, UserQuestionState>>({});
  const [loading, setLoading] = useState(true);

  // Active exam session state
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
    setDataSource(qRes.source);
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

  const startCatSimulation = (count: 80 | 30) => {
    const picked = shuffleArray(questions).slice(0, Math.min(count, questions.length));
    setSession({
      mode: "cat-simulasi",
      questions: picked,
      categoryFilter: null,
      instantFeedback: false,
      durationMinutes: count === 80 ? 90 : 35,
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
    const latestCat = attempts.find((a) => a.mode === "cat-simulasi") ?? attempts[0];
    const bestScale100 =
      attempts.length > 0
        ? Math.max(...attempts.map((a) => Number(a.scale100)))
        : null;

    return {
      totalBank: questions.length,
      practicedCount: answeredList.length,
      wrongCount,
      bookmarkedCount,
      latestCat,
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
        dataSource={dataSource}
        supabaseReady={supabaseReady}
        onSignOut={handleSignOut}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 py-6 sm:py-8">
        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Memuat Bank Soal SKB Statistisi BPS...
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
            {/* Hero Banner */}
            <div className="rounded-2xl bg-gradient-to-br from-sky-950 via-sky-900 to-teal-800 p-6 sm:p-8 text-white shadow-sm">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-sky-100">
                    <Sparkles className="w-3.5 h-3.5" />
                    Fokus CPNS 2026 • Statistisi Ahli Pertama BPS (100% CAT)
                  </span>
                  <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight">
                    Latihan &amp; Simulasi CAT SKB BPS
                  </h1>
                  <p className="mt-2 text-sm text-sky-100 leading-relaxed">
                    Disusun sesuai kisi-kisi resmi KemenPANRB: Kemampuan Umum (Statistika
                    Dasar, Probabilitas, Inferensial) dan Kemampuan Khusus BPS (Teknik
                    Sampling, 8 Fase GSBPM, UU 16/1997, SDI &amp; Indikator Makro).
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => startCatSimulation(80)}
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-sky-950 shadow-sm hover:bg-sky-50 transition"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Simulasi Full 80 Soal (90 Menit)
                  </button>
                  <button
                    type="button"
                    onClick={() => startCatSimulation(30)}
                    className="inline-flex items-center gap-2 rounded-xl bg-white/15 border border-white/25 px-4 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
                  >
                    <Clock className="w-4 h-4" />
                    Sprint 30 Soal
                  </button>
                </div>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="text-xs font-semibold text-slate-500 uppercase">
                  Total Bank Soal
                </div>
                <div className="mt-1.5 text-2xl font-extrabold text-slate-900">
                  {statsSummary.totalBank} Soal
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  Sudah dikerjakan: {statsSummary.practicedCount} soal unik
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="text-xs font-semibold text-slate-500 uppercase">
                  Skor Terbaik (Skala 100)
                </div>
                <div className="mt-1.5 text-2xl font-extrabold text-sky-900">
                  {statsSummary.bestScale100 !== null
                    ? statsSummary.bestScale100.toFixed(1)
                    : "Belum ada"}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  Target aman papan atas: ≥ 80,0
                </div>
              </div>

              <button
                type="button"
                disabled={statsSummary.wrongCount === 0}
                onClick={() => startReviewFocus("wrong")}
                className="text-left rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-rose-300 transition disabled:opacity-75"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500 uppercase">
                    Perlu Diulang (Salah)
                  </span>
                  <RotateCcw className="w-4 h-4 text-rose-500" />
                </div>
                <div className="mt-1.5 text-2xl font-extrabold text-rose-700">
                  {statsSummary.wrongCount} Soal
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {statsSummary.wrongCount > 0
                    ? "Klik untuk latih ulang soal salah"
                    : "Belum ada soal salah tercatat"}
                </div>
              </button>

              <button
                type="button"
                disabled={statsSummary.bookmarkedCount === 0}
                onClick={() => startReviewFocus("bookmarked")}
                className="text-left rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-amber-300 transition disabled:opacity-75"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500 uppercase">
                    Soal Ditandai
                  </span>
                  <Bookmark className="w-4 h-4 text-amber-500" />
                </div>
                <div className="mt-1.5 text-2xl font-extrabold text-amber-700">
                  {statsSummary.bookmarkedCount} Soal
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {statsSummary.bookmarkedCount > 0
                    ? "Klik untuk ulas soal bertanda"
                    : "Tandai soal sulit saat latihan"}
                </div>
              </button>
            </div>

            {/* Category Cards */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Target className="w-5 h-5 text-sky-900" />
                  Latihan Fokus Per Bab Kisi-Kisi
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab("notes")}
                  className="text-xs font-semibold text-sky-900 hover:underline"
                >
                  Baca Rangkuman Materi →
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
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              cat.group === "Kemampuan Khusus BPS"
                                ? "bg-teal-50 text-teal-800 border border-teal-200"
                                : "bg-sky-50 text-sky-800 border border-sky-200"
                            }`}
                          >
                            {cat.group}
                          </span>
                          <span className="text-xs font-semibold text-slate-500">
                            {catQs.length} soal
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-base font-bold text-slate-900">
                          {cat.label}
                        </h3>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          {cat.description}
                        </p>
                        <p className="mt-2 text-[11px] font-medium text-sky-900">
                          {cat.targetNote}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <span className="text-xs text-slate-500">
                          {acc !== null
                            ? `Akurasi terakhir: ${acc}% (${correct}/${answered})`
                            : "Belum dikerjakan"}
                        </span>
                        <button
                          type="button"
                          onClick={() => startCategoryPractice(cat.id)}
                          className="rounded-lg bg-sky-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-800"
                        >
                          Mulai Bab
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recent Attempts */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-3">
                <TrendingUp className="w-4 h-4 text-sky-900" />
                Riwayat Sesi Terakhir
              </h2>
              {attempts.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Belum ada riwayat sesi. Mulai simulasi CAT atau latihan per bab untuk
                  mencatat progres nilai.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="py-2 pr-4">Waktu</th>
                        <th className="py-2 pr-4">Mode</th>
                        <th className="py-2 pr-4">Benar</th>
                        <th className="py-2 pr-4">Skor Mentah</th>
                        <th className="py-2 pr-4">Skala 100</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {attempts.slice(0, 10).map((a) => (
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
                              : a.categoryFilter || a.mode}
                          </td>
                          <td className="py-2.5 pr-4">
                            {a.correctCount}/{a.totalQuestions}
                          </td>
                          <td className="py-2.5 pr-4 font-semibold">
                            {a.rawScore}/{a.maxScore}
                          </td>
                          <td className="py-2.5 pr-4">
                            <span className="inline-flex items-center gap-1 font-bold text-sky-900">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              {Number(a.scale100).toFixed(1)}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        ) : activeTab === "cat" ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm max-w-3xl mx-auto space-y-5">
            <h2 className="text-xl font-bold text-slate-900">
              Pilih Paket Simulasi CAT BKN
            </h2>
            <p className="text-sm text-slate-600">
              Sesuai KepmenPANRB No. 674/2026: durasi CAT SKB adalah 90 menit (80 soal
              dominan hitungan atau 100 soal umum), nilai benar +5, salah/kosong 0,
              tanpa passing grade.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-5 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-sky-950">
                    Tryout Full CAT (80 Soal)
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Waktu 90 menit, campuran seluruh 6 bab kisi-kisi resmi, hasil &amp;
                    integrasi SKD 423 tampil di akhir ujian.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startCatSimulation(80)}
                  className="mt-4 w-full rounded-xl bg-sky-900 py-2.5 text-sm font-bold text-white hover:bg-sky-800"
                >
                  Mulai 80 Soal (90 Menit)
                </button>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-slate-900">
                    Latihan Cepat (30 Soal Acak)
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Waktu 35 menit, cocok untuk latihan harian sebelum tidur atau di sela
                    aktivitas.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startCatSimulation(30)}
                  className="mt-4 w-full rounded-xl bg-slate-800 py-2.5 text-sm font-bold text-white hover:bg-slate-700"
                >
                  Mulai 30 Soal (35 Menit)
                </button>
              </div>
            </div>
          </div>
        ) : activeTab === "practice" ? (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900">
              Latihan Per Bab (Bisa Cek Pembahasan Langsung)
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
                      <span className="text-[11px] font-semibold uppercase text-sky-700">
                        {cat.group}
                      </span>
                      <h3 className="mt-1 text-base font-bold text-slate-900">
                        {cat.label}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-600">{cat.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => startCategoryPractice(cat.id)}
                      className="mt-4 w-full rounded-xl bg-sky-900 py-2 text-xs font-bold text-white hover:bg-sky-800"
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
            dataSource={dataSource}
            userId={userId}
            supabaseReady={supabaseReady}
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

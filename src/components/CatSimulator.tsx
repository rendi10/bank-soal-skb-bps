"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Flag,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  XCircle,
  Award,
  AlertTriangle,
} from "lucide-react";
import { CATEGORIES } from "@/types/quiz";
import type {
  ExamAttempt,
  ExamMode,
  Question,
  UserQuestionState,
} from "@/types/quiz";

interface CatSimulatorProps {
  mode: ExamMode;
  questions: Question[];
  categoryFilter?: string | null;
  instantFeedbackDefault?: boolean;
  defaultDurationMinutes: number;
  states: Record<string, UserQuestionState>;
  onToggleBookmark: (questionId: string) => void;
  onFinishAttempt: (
    attempt: Omit<ExamAttempt, "id" | "createdAt">,
    usedQuestions: Question[]
  ) => Promise<void>;
  onExit: () => void;
}

const OPTION_LETTERS = ["A", "B", "C", "D", "E"] as const;

export function CatSimulator({
  mode,
  questions,
  categoryFilter = null,
  instantFeedbackDefault = false,
  defaultDurationMinutes,
  states,
  onToggleBookmark,
  onFinishAttempt,
  onExit,
}: CatSimulatorProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [instantFeedback, setInstantFeedback] = useState(instantFeedbackDefault);
  const [secondsLeft, setSecondsLeft] = useState(defaultDurationMinutes * 60);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [skdInput, setSkdInput] = useState(423);
  const [reviewFilter, setReviewFilter] = useState<"all" | "wrong" | "bookmarked">("all");
  const [confirmEnd, setConfirmEnd] = useState(false);

  const currentQuestion = questions[currentIdx];

  const computeStats = useMemo(() => {
    let correctCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;
    for (const q of questions) {
      const sel = answers[q.id];
      if (sel === undefined) unansweredCount++;
      else if (sel === q.correctIndex) correctCount++;
      else wrongCount++;
    }
    const rawScore = correctCount * 5;
    const maxScore = questions.length * 5;
    const scale100 = maxScore > 0 ? Number(((rawScore / maxScore) * 100).toFixed(2)) : 0;
    return {
      correctCount,
      wrongCount,
      unansweredCount,
      rawScore,
      maxScore,
      scale100,
    };
  }, [answers, questions]);

  const handleSubmitExam = async () => {
    if (isSubmitted || saving) return;
    setSaving(true);
    setConfirmEnd(false);
    await onFinishAttempt(
      {
        mode,
        categoryFilter,
        totalQuestions: questions.length,
        ...computeStats,
        durationSeconds: elapsedSeconds,
        answers,
      },
      questions
    );
    setIsSubmitted(true);
    setSaving(false);
  };

  const submitRef = useRef(handleSubmitExam);
  useEffect(() => {
    submitRef.current = handleSubmitExam;
  });

  useEffect(() => {
    if (isSubmitted || questions.length === 0) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (mode === "cat-simulasi") {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            window.clearInterval(timer);
            window.setTimeout(() => void submitRef.current(), 0);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isSubmitted, mode, questions.length]);

  const formatTime = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const pad = (n: number) => String(n).padStart(2, "0");
    return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  };

  if (questions.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-slate-700 font-medium">
          Belum ada soal yang sesuai filter pilihan ini.
        </p>
        <button
          type="button"
          onClick={onExit}
          className="mt-4 rounded-lg bg-sky-900 px-4 py-2 text-sm font-semibold text-white"
        >
          Kembali ke Ringkasan
        </button>
      </div>
    );
  }

  if (isSubmitted) {
    const skdWeight = (skdInput / 550) * 40;
    const skbWeight = computeStats.scale100 * 0.6;
    const finalIntegration = skdWeight + skbWeight;

    const categoryBreakdown = CATEGORIES.map((cat) => {
      const catQs = questions.filter((q) => q.category === cat.id);
      if (catQs.length === 0) return null;
      const right = catQs.filter((q) => answers[q.id] === q.correctIndex).length;
      return {
        ...cat,
        total: catQs.length,
        right,
        pct: Math.round((right / catQs.length) * 100),
      };
    }).filter(Boolean) as (typeof CATEGORIES[number] & {
      total: number;
      right: number;
      pct: number;
    })[];

    const reviewList = questions.filter((q) => {
      const sel = answers[q.id];
      if (reviewFilter === "wrong") return sel !== q.correctIndex;
      if (reviewFilter === "bookmarked") return Boolean(states[q.id]?.isBookmarked);
      return true;
    });

    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                <Award className="w-3.5 h-3.5" />
                Hasil Evaluasi Sesi CAT
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900">
                Skor SKB: {computeStats.rawScore} / {computeStats.maxScore}{" "}
                <span className="text-sky-800">({computeStats.scale100} / 100)</span>
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Durasi pengerjaan: {formatTime(elapsedSeconds)} · Benar{" "}
                <strong className="text-emerald-700">{computeStats.correctCount}</strong> · Salah{" "}
                <strong className="text-rose-700">{computeStats.wrongCount}</strong> · Kosong{" "}
                <strong>{computeStats.unansweredCount}</strong>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onExit}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-800"
              >
                <RotateCcw className="w-4 h-4" />
                Kembali ke Menu
              </button>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-bold text-sky-950">
                  Simulasi Nilai Akhir Integrasi BPS (40% SKD + 60% SKB)
                </h3>
                <label className="flex items-center gap-1.5 text-xs text-slate-700">
                  SKD:
                  <input
                    type="number"
                    min={311}
                    max={550}
                    value={skdInput}
                    onChange={(e) => setSkdInput(Number(e.target.value) || 0)}
                    className="w-16 rounded-md border border-sky-300 bg-white px-2 py-1 text-right font-semibold text-slate-900"
                  />
                </label>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-white p-2.5 border border-sky-100">
                  <div className="text-[11px] text-slate-500">Bobot SKD (40%)</div>
                  <div className="text-base font-bold text-slate-900">
                    {skdWeight.toFixed(3)}
                  </div>
                </div>
                <div className="rounded-lg bg-white p-2.5 border border-sky-100">
                  <div className="text-[11px] text-slate-500">Bobot SKB (60%)</div>
                  <div className="text-base font-bold text-slate-900">
                    {skbWeight.toFixed(3)}
                  </div>
                </div>
                <div className="rounded-lg bg-sky-900 p-2.5 text-white">
                  <div className="text-[11px] text-sky-200">Nilai Akhir</div>
                  <div className="text-base font-bold">
                    {finalIntegration.toFixed(3)}
                  </div>
                </div>
              </div>
              <p className="mt-2.5 text-xs text-slate-600">
                Pembanding skor CAT 2024 Anda (290/400 = 72,5) pada skema 100% CAT memberi nilai
                akhir <strong>74,264</strong>; target aman papan atas umumnya di kisaran{" "}
                <strong>78,8+</strong> (SKB ≥ 80).
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="text-sm font-bold text-slate-900 mb-2.5">
                Akurasi Per Domain Kisi-Kisi
              </h3>
              <div className="space-y-2">
                {categoryBreakdown.map((c) => (
                  <div key={c.id}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-slate-700">{c.shortLabel}</span>
                      <span className="font-semibold text-slate-900">
                        {c.right}/{c.total} ({c.pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          c.pct >= 80
                            ? "bg-emerald-600"
                            : c.pct >= 65
                            ? "bg-amber-500"
                            : "bg-rose-500"
                        }`}
                        style={{ width: `${c.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h3 className="text-lg font-bold text-slate-900">
              Pembahasan Soal ({reviewList.length})
            </h3>
            <div className="flex gap-1.5">
              {[
                { id: "all", label: `Semua (${questions.length})` },
                {
                  id: "wrong",
                  label: `Salah / Kosong (${computeStats.wrongCount + computeStats.unansweredCount})`,
                },
                { id: "bookmarked", label: "Ditandai" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReviewFilter(tab.id as typeof reviewFilter)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    reviewFilter === tab.id
                      ? "bg-sky-900 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {reviewList.map((q) => {
              const idx = questions.findIndex((item) => item.id === q.id);
              const selected = answers[q.id];
              const isCorrect = selected === q.correctIndex;
              const bookmarked = Boolean(states[q.id]?.isBookmarked);
              return (
                <div
                  key={q.id}
                  className={`rounded-xl border p-4 ${
                    isCorrect
                      ? "border-emerald-200 bg-emerald-50/30"
                      : "border-rose-200 bg-rose-50/30"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold text-slate-900">Soal #{idx + 1}</span>
                      <span className="rounded bg-slate-200/80 px-2 py-0.5 text-slate-700 font-medium">
                        {q.subtopic}
                      </span>
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Benar (+5)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-700 font-semibold">
                          <XCircle className="w-3.5 h-3.5" />{" "}
                          {selected === undefined ? "Tidak Dijawab (0)" : "Salah (0)"}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(q.id)}
                      className={`rounded-lg p-1.5 border ${
                        bookmarked
                          ? "border-amber-300 bg-amber-50 text-amber-600"
                          : "border-slate-200 bg-white text-slate-400 hover:text-slate-600"
                      }`}
                      title="Tandai soal ini"
                    >
                      <Bookmark className="w-4 h-4 fill-current" />
                    </button>
                  </div>

                  <p className="mt-2.5 text-sm font-medium text-slate-900 leading-relaxed">
                    {q.question}
                  </p>

                  <div className="mt-3 grid gap-1.5">
                    {q.options.map((opt, optIdx) => {
                      const isKey = optIdx === q.correctIndex;
                      const isPicked = optIdx === selected;
                      return (
                        <div
                          key={optIdx}
                          className={`rounded-lg border px-3 py-2 text-xs sm:text-sm flex items-start gap-2 ${
                            isKey
                              ? "border-emerald-400 bg-emerald-50 text-emerald-950 font-semibold"
                              : isPicked
                              ? "border-rose-400 bg-rose-50 text-rose-900"
                              : "border-slate-200 bg-white text-slate-700"
                          }`}
                        >
                          <span className="font-bold">{OPTION_LETTERS[optIdx]}.</span>
                          <span>{opt}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-3 rounded-lg bg-white border border-slate-200 p-3 text-xs sm:text-sm text-slate-700">
                    <strong className="text-sky-900">Pembahasan:</strong> {q.explanation}
                    {q.reference && (
                      <div className="mt-1 text-[11px] text-slate-500">
                        Referensi: {q.reference}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const selectedAnswer = answers[currentQuestion.id];
  const isRevealed = Boolean(revealed[currentQuestion.id]);
  const isBookmarked = Boolean(states[currentQuestion.id]?.isBookmarked);
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="space-y-4">
      {/* Header status bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-lg bg-sky-900 px-3 py-1 text-xs font-bold text-white uppercase">
            {mode === "cat-simulasi"
              ? "Simulasi CAT BKN"
              : mode === "review-salah"
              ? "Review Fokus"
              : "Latihan Per Bab"}
          </span>
          <span className="text-sm font-semibold text-slate-800">
            Soal {currentIdx + 1} dari {questions.length}
          </span>
          <span className="text-xs text-slate-500">
            Terjawab: <strong>{answeredCount}</strong>/{questions.length}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {mode !== "cat-simulasi" && (
            <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={instantFeedback}
                onChange={(e) => setInstantFeedback(e.target.checked)}
                className="rounded border-slate-300 text-sky-900"
              />
              Lihat kunci langsung
            </label>
          )}
          <div
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-mono font-bold ${
              mode === "cat-simulasi" && secondsLeft < 300
                ? "bg-rose-100 text-rose-700"
                : "bg-slate-100 text-slate-800"
            }`}
          >
            <Clock className="w-4 h-4" />
            {mode === "cat-simulasi"
              ? formatTime(secondsLeft)
              : formatTime(elapsedSeconds)}
          </div>
          <button
            type="button"
            onClick={() => setConfirmEnd(true)}
            className="rounded-lg bg-emerald-700 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-800"
          >
            Selesai &amp; Nilai
          </button>
        </div>
      </div>

      {confirmEnd && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-amber-950">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <span>
              Akhiri sesi sekarang? Terjawab <strong>{answeredCount}</strong> dari{" "}
              <strong>{questions.length}</strong> soal (kosong{" "}
              {questions.length - answeredCount}).
            </span>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setConfirmEnd(false)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
            >
              Lanjut Kerjakan
            </button>
            <button
              type="button"
              onClick={handleSubmitExam}
              disabled={saving}
              className="rounded-lg bg-emerald-700 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-800"
            >
              {saving ? "Menyimpan..." : "Ya, Kumpulkan"}
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Main Question Card */}
        <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-900 border border-sky-200">
                  {CATEGORIES.find((c) => c.id === currentQuestion.category)?.shortLabel}
                </span>
                <span className="text-xs text-slate-500">
                  {currentQuestion.subtopic}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    currentQuestion.difficulty === "mudah"
                      ? "bg-emerald-50 text-emerald-700"
                      : currentQuestion.difficulty === "sedang"
                      ? "bg-amber-50 text-amber-700"
                      : "bg-rose-50 text-rose-700"
                  }`}
                >
                  {currentQuestion.difficulty}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setFlagged((prev) => ({
                      ...prev,
                      [currentQuestion.id]: !prev[currentQuestion.id],
                    }))
                  }
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium ${
                    flagged[currentQuestion.id]
                      ? "border-amber-400 bg-amber-50 text-amber-800"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  Ragu
                </button>
                <button
                  type="button"
                  onClick={() => onToggleBookmark(currentQuestion.id)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium ${
                    isBookmarked
                      ? "border-amber-400 bg-amber-50 text-amber-700"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  {isBookmarked ? "Ditandai" : "Tandai"}
                </button>
              </div>
            </div>

            <p className="text-base sm:text-[16.5px] font-medium text-slate-900 leading-relaxed mb-5">
              {currentQuestion.question}
            </p>

            <div className="space-y-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedAnswer === idx;
                const showResult =
                  instantFeedback && (isRevealed || selectedAnswer !== undefined);
                const isKey = idx === currentQuestion.correctIndex;

                let style =
                  "border-slate-200 bg-white hover:border-sky-300 hover:bg-sky-50/40 text-slate-800";
                if (showResult) {
                  if (isKey) {
                    style =
                      "border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold";
                  } else if (isSelected) {
                    style = "border-rose-400 bg-rose-50 text-rose-900";
                  }
                } else if (isSelected) {
                  style =
                    "border-sky-800 bg-sky-50 text-sky-950 ring-1 ring-sky-800 font-medium";
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setAnswers((prev) => ({
                        ...prev,
                        [currentQuestion.id]: idx,
                      }));
                      if (instantFeedback) {
                        setRevealed((prev) => ({
                          ...prev,
                          [currentQuestion.id]: true,
                        }));
                      }
                    }}
                    className={`w-full text-left rounded-xl border p-3.5 transition flex items-start gap-3 ${style}`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                        isSelected
                          ? "bg-sky-900 text-white"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span className="text-sm leading-snug pt-0.5">{opt}</span>
                  </button>
                );
              })}
            </div>

            {instantFeedback && (isRevealed || selectedAnswer !== undefined) && (
              <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-sm text-slate-800">
                <div className="font-bold text-sky-950 mb-1">
                  Kunci: {OPTION_LETTERS[currentQuestion.correctIndex]}
                </div>
                <p className="leading-relaxed">{currentQuestion.explanation}</p>
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
              Sebelumnya
            </button>

            {selectedAnswer !== undefined && (
              <button
                type="button"
                onClick={() =>
                  setAnswers((prev) => {
                    const copy = { ...prev };
                    delete copy[currentQuestion.id];
                    return copy;
                  })
                }
                className="text-xs text-slate-500 hover:text-rose-600"
              >
                Kosongkan jawaban
              </button>
            )}

            <button
              type="button"
              disabled={currentIdx === questions.length - 1}
              onClick={() =>
                setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
              }
              className="inline-flex items-center gap-1 rounded-xl bg-sky-900 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-800 disabled:opacity-40"
            >
              Berikutnya
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation Grid */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm h-fit">
          <h3 className="text-sm font-bold text-slate-900 mb-3">
            Navigasi Nomor Soal
          </h3>
          <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-1.5">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const isAnswered = answers[q.id] !== undefined;
              const isFlag = flagged[q.id];
              let cls = "bg-slate-100 text-slate-700 border-slate-200";
              if (isFlag) cls = "bg-amber-100 text-amber-900 border-amber-400";
              else if (isAnswered) cls = "bg-emerald-600 text-white border-emerald-600";
              if (isCurrent) cls += " ring-2 ring-sky-800 ring-offset-1";

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-9 rounded-lg border text-xs font-bold transition ${cls}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-[11px] text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-emerald-600 inline-block" /> Terjawab
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-amber-200 border border-amber-400 inline-block" /> Ragu-ragu
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-slate-100 border border-slate-300 inline-block" /> Kosong
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded ring-2 ring-sky-800 inline-block" /> Posisi aktif
            </div>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="mt-4 w-full rounded-xl border border-slate-200 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            Keluar Tanpa Simpan
          </button>
        </div>
      </div>
    </div>
  );
}

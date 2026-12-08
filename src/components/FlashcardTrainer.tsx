"use client";

import Link from "next/link";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { STUDY_NOTES } from "@/data/studyNotes";
import type { Flashcard } from "@/data/studyTypes";
import { CATEGORIES, type QuestionCategory } from "@/types/quiz";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  RotateCw,
  Shuffle,
  Sparkles,
  Star,
} from "lucide-react";

type FilterMode = "all" | "priority" | "unmastered" | QuestionCategory;

interface DeckCard extends Flashcard {
  category: QuestionCategory;
  categoryLabel: string;
}

interface FlashcardTrainerProps {
  standalone?: boolean;
}

const STORAGE_KEY = "bps_skb_mastered_flashcards_v1";
const MASTERED_EVENT = "bps-skb-flashcards-change";
const EMPTY_ARRAY: string[] = [];

let cachedRaw: string | null = null;
let cachedParsed: string[] = EMPTY_ARRAY;

function getMasteredSnapshot(): string[] {
  if (typeof window === "undefined") return EMPTY_ARRAY;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      const parsed = raw ? JSON.parse(raw) : [];
      cachedParsed = Array.isArray(parsed)
        ? parsed.filter((x): x is string => typeof x === "string")
        : EMPTY_ARRAY;
    } catch {
      cachedParsed = EMPTY_ARRAY;
    }
  }
  return cachedParsed;
}

function getMasteredServerSnapshot(): string[] {
  return EMPTY_ARRAY;
}

function subscribeMastered(callback: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  const onLocal = () => callback();
  window.addEventListener("storage", onStorage);
  window.addEventListener(MASTERED_EVENT, onLocal);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(MASTERED_EVENT, onLocal);
  };
}

function setCardMastered(cardId: string, mastered: boolean) {
  if (typeof window === "undefined") return;
  const current = getMasteredSnapshot();
  const exists = current.includes(cardId);
  let next = current;
  if (mastered && !exists) {
    next = [...current, cardId];
  } else if (!mastered && exists) {
    next = current.filter((id) => id !== cardId);
  } else {
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(MASTERED_EVENT));
}

function resetAllMastered() {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
  window.dispatchEvent(new Event(MASTERED_EVENT));
}

function buildAllCards(): DeckCard[] {
  const list: DeckCard[] = [];
  for (const note of STUDY_NOTES) {
    const meta = CATEGORIES.find((c) => c.id === note.category);
    for (const fc of note.flashcards) {
      list.push({
        ...fc,
        category: note.category,
        categoryLabel: meta?.shortLabel ?? note.title,
      });
    }
  }
  return list;
}

const ALL_CARDS: DeckCard[] = buildAllCards();

export function FlashcardTrainer({ standalone = false }: FlashcardTrainerProps) {
  const [filter, setFilter] = useState<FilterMode>("priority");
  const [shuffledIds, setShuffledIds] = useState<string[] | null>(null);
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const masteredIds = useSyncExternalStore(
    subscribeMastered,
    getMasteredSnapshot,
    getMasteredServerSnapshot
  );

  const masteredSet = useMemo(() => new Set(masteredIds), [masteredIds]);
  const totalMastered = useMemo(
    () => ALL_CARDS.filter((c) => masteredSet.has(c.id)).length,
    [masteredSet]
  );

  const filteredCards = useMemo(() => {
    let base: DeckCard[];
    if (filter === "all") {
      base = ALL_CARDS;
    } else if (filter === "priority") {
      base = ALL_CARDS.filter((c) => Boolean(c.priority));
    } else if (filter === "unmastered") {
      base = ALL_CARDS.filter((c) => !masteredSet.has(c.id));
    } else {
      base = ALL_CARDS.filter((c) => c.category === filter);
    }

    if (!shuffledIds) return base;
    const orderMap = new Map(shuffledIds.map((id, pos) => [id, pos]));
    return [...base].sort(
      (a, b) => (orderMap.get(a.id) ?? 9999) - (orderMap.get(b.id) ?? 9999)
    );
  }, [filter, masteredSet, shuffledIds]);

  const safeIdx =
    filteredCards.length > 0
      ? ((index % filteredCards.length) + filteredCards.length) %
        filteredCards.length
      : 0;
  const activeCard = filteredCards[safeIdx] ?? null;

  const progressPct =
    ALL_CARDS.length > 0
      ? Math.round((totalMastered / ALL_CARDS.length) * 100)
      : 0;

  const handleSelectFilter = (nextFilter: FilterMode) => {
    setFilter(nextFilter);
    setIndex(0);
    setIsFlipped(false);
  };

  const handleMove = (delta: number) => {
    if (filteredCards.length === 0) return;
    setIndex(
      (prev) => (prev + delta + filteredCards.length) % filteredCards.length
    );
    setIsFlipped(false);
  };

  const handleShuffle = () => {
    const ids = ALL_CARDS.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledIds(ids);
    setIndex(0);
    setIsFlipped(false);
  };

  const handleMarkStatus = (mastered: boolean) => {
    if (!activeCard) return;
    setCardMastered(activeCard.id, mastered);
    setIsFlipped(false);
    if (filter === "unmastered" && mastered) {
      // List shrinks by 1, keeping index pointing at the next item safely
      setIndex((prev) =>
        filteredCards.length <= 1 ? 0 : prev % (filteredCards.length - 1)
      );
    } else {
      handleMove(1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
    touchStartY.current = e.changedTouches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const endY = e.changedTouches[0]?.clientY ?? touchStartY.current;
    const dx = endX - touchStartX.current;
    const dy = endY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      handleMove(dx < 0 ? 1 : -1);
    }
  };

  const priorityCount = useMemo(
    () => ALL_CARDS.filter((c) => c.priority).length,
    []
  );
  const unmasteredCount = ALL_CARDS.length - totalMastered;

  return (
    <div
      className={`mx-auto w-full max-w-lg flex flex-col ${
        standalone ? "min-h-dvh px-4 py-4 sm:py-6" : "py-1"
      }`}
    >
      {/* Top Bar */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          {standalone ? (
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-2xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Beranda
            </Link>
          ) : (
            <div className="text-sm font-bold text-slate-900">
              Mode Hafalan Santai
            </div>
          )}

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              {totalMastered}/{ALL_CARDS.length} Hafal ({progressPct}%)
            </span>
            {standalone && (
              <Link
                href="/"
                className="sr-only"
                aria-hidden="true"
              >
                Beranda
              </Link>
            )}
          </div>
        </div>

        {/* Thin Master Progress Bar */}
        <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Horizontal Scrollable Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          <button
            type="button"
            onClick={() => handleSelectFilter("priority")}
            className={`shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold border transition ${
              filter === "priority"
                ? "bg-amber-500 text-white border-amber-500 shadow-xs"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            <Star className="w-3 h-3 fill-current" />
            Prioritas ({priorityCount})
          </button>

          <button
            type="button"
            onClick={() => handleSelectFilter("unmastered")}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold border transition ${
              filter === "unmastered"
                ? "bg-sky-900 text-white border-sky-900 shadow-xs"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            Belum Hafal ({unmasteredCount})
          </button>

          <button
            type="button"
            onClick={() => handleSelectFilter("all")}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold border transition ${
              filter === "all"
                ? "bg-sky-900 text-white border-sky-900 shadow-xs"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            Semua ({ALL_CARDS.length})
          </button>

          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleSelectFilter(cat.id)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold border transition ${
                filter === cat.id
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {cat.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Main Card Area */}
      <div className="flex-1 flex flex-col justify-center py-4">
        {activeCard ? (
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="select-none"
          >
            <button
              type="button"
              onClick={() => setIsFlipped((v) => !v)}
              className={`w-full text-left rounded-3xl border-2 p-5 sm:p-7 shadow-sm transition-all min-h-[340px] sm:min-h-[380px] flex flex-col justify-between ${
                isFlipped
                  ? "bg-white border-indigo-300"
                  : "bg-white border-slate-200 hover:border-indigo-200 active:scale-[0.995]"
              }`}
            >
              {/* Card Meta Header */}
              <div className="flex items-center justify-between gap-2 w-full">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700">
                    {activeCard.categoryLabel}
                  </span>
                  {activeCard.priority && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
                      <Star className="w-2.5 h-2.5 fill-current" />
                      Wajib
                    </span>
                  )}
                  {masteredSet.has(activeCard.id) && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                      <CheckCircle2 className="w-3 h-3" />
                      Hafal
                    </span>
                  )}
                </div>
                <span className="text-xs font-semibold text-slate-400 shrink-0">
                  {safeIdx + 1} / {filteredCards.length}
                </span>
              </div>

              {/* Card Body */}
              {!isFlipped ? (
                <div className="my-auto py-6 text-center space-y-3">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Pertanyaan Hafalan
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                    {activeCard.front}
                  </h2>
                </div>
              ) : (
                <div className="my-4 space-y-3.5 w-full">
                  <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                      Jawaban Inti
                    </div>
                    <p className="text-sm sm:text-base font-bold text-slate-900 whitespace-pre-line leading-relaxed">
                      {activeCard.back}
                    </p>
                  </div>

                  {activeCard.formula && (
                    <div className="rounded-2xl bg-slate-900 text-white p-3 space-y-1">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                        <Calculator className="w-3.5 h-3.5" />
                        Rumus Kunci
                      </div>
                      <div className="font-mono text-xs sm:text-sm font-semibold overflow-x-auto">
                        {activeCard.formula}
                      </div>
                    </div>
                  )}

                  {activeCard.explanation && (
                    <div className="rounded-2xl bg-sky-50/80 border border-sky-200 p-3.5 space-y-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-800">
                        <Lightbulb className="w-3.5 h-3.5 text-sky-600" />
                        Penjelasan Singkat
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {activeCard.explanation}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Card Tap Footer */}
              <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-indigo-600 pt-1">
                <RotateCw className="w-3.5 h-3.5" />
                {isFlipped
                  ? "Ketuk untuk kembali ke pertanyaan"
                  : "Ketuk untuk lihat jawaban & penjelasan"}
              </div>
            </button>
          </div>
        ) : (
          <div className="rounded-3xl border border-emerald-200 bg-white p-8 text-center space-y-4 shadow-xs">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">
                Semua Kartu di Filter Ini Sudah Hafal!
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Kamu sudah menandai seluruh kartu pada filter ini sebagai hafal.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => handleSelectFilter("all")}
                className="rounded-xl bg-sky-900 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800"
              >
                Lihat Semua Kartu
              </button>
              <button
                type="button"
                onClick={resetAllMastered}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Reset Progres Hafalan
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Thumb-Zone Bottom Action Bar */}
      {activeCard && (
        <div className="space-y-2.5 pt-1 pb-2">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleMarkStatus(false)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs sm:text-sm font-bold text-amber-900 hover:bg-amber-100 active:scale-[0.99] transition"
            >
              <RotateCcw className="w-4 h-4" />
              Masih Lupa
            </button>

            <button
              type="button"
              onClick={() => handleMarkStatus(true)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3 text-xs sm:text-sm font-bold text-white hover:bg-emerald-700 active:scale-[0.99] shadow-xs transition"
            >
              <CheckCircle2 className="w-4 h-4" />
              Sudah Hafal
            </button>
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => handleMove(-1)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Sebelumnya
            </button>

            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Acak
            </button>

            <button
              type="button"
              onClick={() => handleMove(1)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Berikutnya
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

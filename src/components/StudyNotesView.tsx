"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { STUDY_NOTES } from "@/data/studyNotes";
import type { StudyModule } from "@/data/studyTypes";
import { CATEGORIES, type QuestionCategory } from "@/types/quiz";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Layers,
  Lightbulb,
  Search,
  Table2,
  X,
  XCircle,
} from "lucide-react";

interface StudyNotesViewProps {
  onPracticeCategory: (cat: QuestionCategory) => void;
}

const STORAGE_KEY = "bps_skb_learned_modules_v1";
const LEARNED_EVENT = "bps-skb-learned-change";
const EMPTY_LEARNED: string[] = [];

let cachedRaw: string | null = null;
let cachedParsed: string[] = EMPTY_LEARNED;

function getLearnedSnapshot(): string[] {
  if (typeof window === "undefined") return EMPTY_LEARNED;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      const parsed = raw ? JSON.parse(raw) : [];
      cachedParsed = Array.isArray(parsed)
        ? parsed.filter((item): item is string => typeof item === "string")
        : EMPTY_LEARNED;
    } catch {
      cachedParsed = EMPTY_LEARNED;
    }
  }
  return cachedParsed;
}

function getLearnedServerSnapshot(): string[] {
  return EMPTY_LEARNED;
}

function subscribeLearned(callback: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) callback();
  };
  const onLocal = () => callback();
  window.addEventListener("storage", onStorage);
  window.addEventListener(LEARNED_EVENT, onLocal);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(LEARNED_EVENT, onLocal);
  };
}

function toggleLearnedModule(moduleId: string) {
  if (typeof window === "undefined") return;
  const current = getLearnedSnapshot();
  const next = current.includes(moduleId)
    ? current.filter((id) => id !== moduleId)
    : [...current, moduleId];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(LEARNED_EVENT));
}

function moduleMatchesQuery(mod: StudyModule, query: string): boolean {
  const q = query.toLowerCase();
  if (
    mod.title.toLowerCase().includes(q) ||
    mod.summary.toLowerCase().includes(q)
  ) {
    return true;
  }
  if (
    mod.concepts.some(
      (c) =>
        c.heading.toLowerCase().includes(q) || c.body.toLowerCase().includes(q)
    )
  ) {
    return true;
  }
  if (
    mod.formulas?.some(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.formula.toLowerCase().includes(q) ||
        f.note.toLowerCase().includes(q)
    )
  ) {
    return true;
  }
  if (
    mod.table &&
    (mod.table.title.toLowerCase().includes(q) ||
      mod.table.rows.some((r) => r.some((cell) => cell.toLowerCase().includes(q))))
  ) {
    return true;
  }
  if (
    mod.example &&
    (mod.example.problem.toLowerCase().includes(q) ||
      mod.example.answer.toLowerCase().includes(q))
  ) {
    return true;
  }
  if (mod.tips?.some((t) => t.toLowerCase().includes(q))) {
    return true;
  }
  return false;
}

export function StudyNotesView({ onPracticeCategory }: StudyNotesViewProps) {
  const [activeCategory, setActiveCategory] =
    useState<QuestionCategory>("statistika-dasar");
  const [studyMode, setStudyMode] = useState<"modules" | "flashcards">(
    "modules"
  );
  const [expandedIds, setExpandedIds] = useState<string[]>(["sd-1"]);
  const [searchQuery, setSearchQuery] = useState("");
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);

  const learnedIds = useSyncExternalStore(
    subscribeLearned,
    getLearnedSnapshot,
    getLearnedServerSnapshot
  );

  const activeNote = useMemo(
    () =>
      STUDY_NOTES.find((n) => n.category === activeCategory) ?? STUDY_NOTES[0],
    [activeCategory]
  );

  const totalModules = useMemo(
    () => STUDY_NOTES.reduce((acc, note) => acc + note.modules.length, 0),
    []
  );

  const learnedSet = useMemo(() => new Set(learnedIds), [learnedIds]);
  const totalLearned = useMemo(
    () =>
      STUDY_NOTES.reduce(
        (acc, note) =>
          acc + note.modules.filter((m) => learnedSet.has(m.id)).length,
        0
      ),
    [learnedSet]
  );

  const progressPct =
    totalModules > 0 ? Math.round((totalLearned / totalModules) * 100) : 0;

  const trimmedQuery = searchQuery.trim();
  const searchHits = useMemo(() => {
    if (trimmedQuery.length < 2) return [];
    const hits: {
      category: QuestionCategory;
      categoryLabel: string;
      module: StudyModule;
    }[] = [];
    for (const note of STUDY_NOTES) {
      const catMeta = CATEGORIES.find((c) => c.id === note.category);
      for (const mod of note.modules) {
        if (moduleMatchesQuery(mod, trimmedQuery)) {
          hits.push({
            category: note.category,
            categoryLabel: catMeta?.shortLabel ?? note.title,
            module: mod,
          });
        }
      }
    }
    return hits;
  }, [trimmedQuery]);

  const umumCats = CATEGORIES.filter((c) => c.group === "Kemampuan Umum");
  const khususCats = CATEGORIES.filter((c) => c.group === "Kemampuan Khusus");

  const handleSelectCategory = (cat: QuestionCategory) => {
    setActiveCategory(cat);
    const note = STUDY_NOTES.find((n) => n.category === cat);
    if (note && note.modules.length > 0) {
      setExpandedIds([note.modules[0].id]);
    }
    setFlashcardIndex(0);
    setSelectedChoice(null);
  };

  const toggleModuleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpandedInCategory = activeNote.modules.every((m) =>
    expandedIds.includes(m.id)
  );

  const handleToggleAllModules = () => {
    if (allExpandedInCategory) {
      setExpandedIds([]);
    } else {
      setExpandedIds(activeNote.modules.map((m) => m.id));
    }
  };

  const handleJumpToHit = (category: QuestionCategory, moduleId: string) => {
    setActiveCategory(category);
    setStudyMode("modules");
    setExpandedIds((prev) =>
      prev.includes(moduleId) ? prev : [...prev, moduleId]
    );
    setFlashcardIndex(0);
    setSelectedChoice(null);
    setSearchQuery("");
  };

  const flashcards = activeNote.flashcards;
  const safeCardIdx =
    flashcards.length > 0
      ? ((flashcardIndex % flashcards.length) + flashcards.length) %
        flashcards.length
      : 0;
  const activeCard = flashcards[safeCardIdx];

  const handleMoveCard = (delta: number) => {
    if (flashcards.length === 0) return;
    setFlashcardIndex(
      (prev) => (prev + delta + flashcards.length) % flashcards.length
    );
    setSelectedChoice(null);
  };

  const renderCategoryButton = (cat: (typeof CATEGORIES)[number]) => {
    const note = STUDY_NOTES.find((n) => n.category === cat.id);
    const modCount = note?.modules.length ?? 0;
    const doneCount =
      note?.modules.filter((m) => learnedSet.has(m.id)).length ?? 0;
    const isActive = activeCategory === cat.id;

    return (
      <button
        key={cat.id}
        type="button"
        onClick={() => handleSelectCategory(cat.id)}
        className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-all ${
          isActive
            ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
            : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-semibold text-sm leading-snug">
            {cat.shortLabel}
          </span>
          <span
            className={`text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
              isActive
                ? "bg-indigo-500/70 text-white"
                : doneCount === modCount && modCount > 0
                ? "bg-emerald-100 text-emerald-700"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            {doneCount}/{modCount}
          </span>
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Progress & Global Search */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Pusat Materi Kisi-Kisi SKB Statistisi BPS
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                {totalModules} modul terstruktur lengkap dengan rumus, tabel
                pembanding, contoh hitung, dan kartu hafalan cepat.
              </p>
            </div>
          </div>

          <div className="w-full md:w-64 shrink-0 bg-slate-50 rounded-xl p-3 border border-slate-200/80">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1.5">
              <span>Progres Belajar</span>
              <span className="text-indigo-700">
                {totalLearned}/{totalModules} modul ({progressPct}%)
              </span>
            </div>
            <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-600 rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari topik, rumus, atau istilah (misal: Bayes, RAL, Deff, GSBPM, Gini, TPT, PDB)..."
            className="w-full pl-10 pr-10 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Hapus pencarian"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Search Results Dropdown/Panel */}
        {trimmedQuery.length >= 2 && (
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold text-indigo-900">
              <span>
                Ditemukan {searchHits.length} modul cocok untuk &ldquo;
                {trimmedQuery}&rdquo;
              </span>
            </div>
            {searchHits.length === 0 ? (
              <p className="text-xs text-slate-600">
                Belum ada modul yang cocok. Coba kata kunci lain seperti{" "}
                <button
                  type="button"
                  onClick={() => setSearchQuery("Bayes")}
                  className="underline text-indigo-700 font-medium"
                >
                  Bayes
                </button>
                ,{" "}
                <button
                  type="button"
                  onClick={() => setSearchQuery("Stratified")}
                  className="underline text-indigo-700 font-medium"
                >
                  Stratified
                </button>
                , atau{" "}
                <button
                  type="button"
                  onClick={() => setSearchQuery("IPM")}
                  className="underline text-indigo-700 font-medium"
                >
                  IPM
                </button>
                .
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-1">
                {searchHits.map((hit) => (
                  <button
                    key={hit.module.id}
                    type="button"
                    onClick={() =>
                      handleJumpToHit(hit.category, hit.module.id)
                    }
                    className="text-left p-2.5 rounded-lg bg-white border border-indigo-100 hover:border-indigo-300 hover:shadow-xs transition-all"
                  >
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-indigo-600 mb-0.5">
                      {hit.categoryLabel}
                    </span>
                    <div className="text-xs font-semibold text-slate-800 line-clamp-1">
                      {hit.module.title}
                    </div>
                    <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                      {hit.module.summary}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Main Content Split */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Category Sidebar */}
        <aside className="lg:w-72 shrink-0 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-4">
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
                Kemampuan Umum
              </div>
              <div className="space-y-1.5">
                {umumCats.map(renderCategoryButton)}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-3 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
                Kemampuan Khusus BPS
              </div>
              <div className="space-y-1.5">
                {khususCats.map(renderCategoryButton)}
              </div>
            </div>
          </div>
        </aside>

        {/* Active Category Details */}
        <section className="flex-1 min-w-0 space-y-5">
          {/* Category Header */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700">
                  {CATEGORIES.find((c) => c.id === activeNote.category)?.group ??
                    "Materi SKB"}
                </span>
                <h3 className="text-xl font-bold text-slate-900">
                  {activeNote.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activeNote.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onPracticeCategory(activeNote.category)}
                className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 shadow-xs transition-colors"
              >
                Latihan Soal Bab Ini
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Study Mode Switch + Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
              <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200/70">
                <button
                  type="button"
                  onClick={() => setStudyMode("modules")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    studyMode === "modules"
                      ? "bg-white text-indigo-700 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Baca Materi ({activeNote.modules.length} Modul)
                </button>
                <button
                  type="button"
                  onClick={() => setStudyMode("flashcards")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    studyMode === "flashcards"
                      ? "bg-white text-indigo-700 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  Kuis Hafalan ({activeNote.flashcards.length})
                </button>
              </div>

              {studyMode === "modules" && (
                <button
                  type="button"
                  onClick={handleToggleAllModules}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 px-2.5 py-1.5 rounded-lg hover:bg-indigo-50 transition-colors"
                >
                  {allExpandedInCategory ? "Tutup Semua Modul" : "Buka Semua Modul"}
                </button>
              )}
            </div>
          </div>

          {studyMode === "modules" ? (
            <>
              {/* Quick Module Jump Bar */}
              <div className="flex flex-wrap gap-2">
                {activeNote.modules.map((mod, idx) => {
                  const isOpen = expandedIds.includes(mod.id);
                  const isDone = learnedSet.has(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => {
                        if (!isOpen) toggleModuleExpand(mod.id);
                        document
                          .getElementById(`mod-${mod.id}`)
                          ?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        isDone
                          ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                          : isOpen
                          ? "bg-indigo-50 border-indigo-200 text-indigo-800"
                          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <span className="font-bold text-slate-400">
                          {idx + 1}.
                        </span>
                      )}
                      <span className="truncate max-w-[180px]">
                        {mod.title.replace(/^\d+\.\s*/, "")}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Module Accordions */}
              <div className="space-y-3.5">
                {activeNote.modules.map((mod) => {
                  const isOpen = expandedIds.includes(mod.id);
                  const isDone = learnedSet.has(mod.id);

                  return (
                    <article
                      key={mod.id}
                      id={`mod-${mod.id}`}
                      className={`bg-white rounded-2xl border transition-all scroll-mt-4 ${
                        isDone
                          ? "border-emerald-200 shadow-xs"
                          : "border-slate-200 shadow-xs"
                      }`}
                    >
                      {/* Module Header Row */}
                      <div className="p-4 sm:p-5 flex items-start justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => toggleModuleExpand(mod.id)}
                          className="flex-1 text-left space-y-1 group"
                        >
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="text-base font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                              {mod.title}
                            </h4>
                            {isDone && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                                <CheckCircle2 className="w-3 h-3" />
                                Dipelajari
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-slate-500">
                            {mod.summary}
                          </p>
                        </button>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleLearnedModule(mod.id)}
                            title={
                              isDone
                                ? "Batalkan tanda sudah dipelajari"
                                : "Tandai modul sudah dipelajari"
                            }
                            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                              isDone
                                ? "bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700"
                                : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                            }`}
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            ) : (
                              <Circle className="w-3.5 h-3.5" />
                            )}
                            <span className="hidden sm:inline">
                              {isDone ? "Selesai" : "Tandai"}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleModuleExpand(mod.id)}
                            aria-label={
                              isOpen ? "Tutup modul" : "Buka modul"
                            }
                            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
                          >
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Expanded Module Body */}
                      {isOpen && (
                        <div className="px-4 pb-5 sm:px-5 sm:pb-6 pt-2 border-t border-slate-100 space-y-5">
                          {/* Concepts */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                            {mod.concepts.map((c) => (
                              <div
                                key={c.heading}
                                className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-1"
                              >
                                <h5 className="text-xs font-bold uppercase tracking-wide text-indigo-800">
                                  {c.heading}
                                </h5>
                                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                                  {c.body}
                                </p>
                              </div>
                            ))}
                          </div>

                          {/* Comparison Table */}
                          {mod.table && (
                            <div className="space-y-2">
                              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                                <Table2 className="w-4 h-4 text-indigo-600" />
                                {mod.table.title}
                              </div>
                              <div className="overflow-x-auto rounded-xl border border-slate-200">
                                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                                  <thead>
                                    <tr className="bg-slate-100 text-slate-700">
                                      {mod.table.headers.map((h) => (
                                        <th
                                          key={h}
                                          className="px-3 py-2.5 font-semibold border-b border-slate-200"
                                        >
                                          {h}
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-100 bg-white">
                                    {mod.table.rows.map((row, rIdx) => (
                                      <tr
                                        key={rIdx}
                                        className="hover:bg-slate-50/70"
                                      >
                                        {row.map((cell, cIdx) => (
                                          <td
                                            key={cIdx}
                                            className={`px-3 py-2 text-slate-700 align-top ${
                                              cIdx === 0
                                                ? "font-semibold text-slate-900"
                                                : ""
                                            }`}
                                          >
                                            {cell}
                                          </td>
                                        ))}
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          )}

                          {/* Formulas */}
                          {mod.formulas && mod.formulas.length > 0 && (
                            <div className="space-y-2">
                              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                                <Calculator className="w-4 h-4 text-indigo-600" />
                                Rumus Penting
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {mod.formulas.map((f) => (
                                  <div
                                    key={f.name}
                                    className="rounded-xl bg-slate-900 text-slate-100 p-3.5 space-y-1.5"
                                  >
                                    <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                                      {f.name}
                                    </div>
                                    <div className="font-mono text-xs sm:text-sm font-semibold text-white bg-slate-800/90 px-2.5 py-1.5 rounded-lg overflow-x-auto">
                                      {f.formula}
                                    </div>
                                    <div className="text-xs text-slate-300 leading-snug">
                                      {f.note}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Worked Example */}
                          {mod.example && (
                            <div className="rounded-xl bg-indigo-50/70 border border-indigo-200 p-4 space-y-2.5">
                              <div className="text-xs font-bold uppercase tracking-wider text-indigo-800">
                                Contoh Soal & Langkah Penyelesaian
                              </div>
                              <p className="text-xs sm:text-sm font-medium text-slate-900">
                                {mod.example.problem}
                              </p>
                              <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm text-slate-700">
                                {mod.example.steps.map((step, sIdx) => (
                                  <li key={sIdx}>{step}</li>
                                ))}
                              </ol>
                              <div className="pt-1.5 border-t border-indigo-200/70 text-xs sm:text-sm font-bold text-indigo-900">
                                Jawaban: {mod.example.answer}
                              </div>
                            </div>
                          )}

                          {/* Quick Tips */}
                          {mod.tips && mod.tips.length > 0 && (
                            <div className="rounded-xl bg-emerald-50/80 border border-emerald-200 p-3.5 flex items-start gap-2.5">
                              <Lightbulb className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <div className="space-y-1 text-xs sm:text-sm text-emerald-950">
                                {mod.tips.map((tip, tIdx) => (
                                  <p key={tIdx}>{tip}</p>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              {/* Category Quick Traps */}
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 sm:p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  Jebakan Ujian yang Sering Muncul di Bab Ini
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-amber-950 list-disc list-inside">
                  {activeNote.quickTraps.map((trap, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {trap}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            /* Interactive Multiple-Choice Hafalan Mode */
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 shadow-xs space-y-5">
              {activeCard ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-500">
                    <span>
                      Soal Hafalan {safeCardIdx + 1} dari {flashcards.length}
                    </span>
                    <Link
                      href="/hafalan"
                      className="inline-flex items-center gap-1 rounded-lg bg-amber-50 border border-amber-200 px-2.5 py-1 text-xs font-semibold text-amber-900 hover:bg-amber-100"
                    >
                      Mode Santai HP (Semua Bab)
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 sm:p-6 space-y-4">
                    <h4 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                      {activeCard.front}
                    </h4>

                    <div className="space-y-2">
                      {activeCard.options.map((opt, idx) => {
                        const letters = ["A", "B", "C", "D"] as const;
                        const isAnswered = selectedChoice !== null;
                        const isSelected = selectedChoice === idx;
                        const isCorrect = activeCard.correctIndex === idx;

                        let style =
                          "bg-white border-slate-200 text-slate-800 hover:bg-slate-50 hover:border-indigo-300";
                        let badge = "bg-slate-100 text-slate-700";

                        if (isAnswered) {
                          if (isCorrect) {
                            style =
                              "bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold";
                            badge = "bg-emerald-600 text-white";
                          } else if (isSelected) {
                            style =
                              "bg-rose-50 border-rose-400 text-rose-900";
                            badge = "bg-rose-600 text-white";
                          } else {
                            style =
                              "bg-white/60 border-slate-200/70 text-slate-400";
                            badge = "bg-slate-100 text-slate-400";
                          }
                        }

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={isAnswered}
                            onClick={() => setSelectedChoice(idx)}
                            className={`w-full text-left rounded-xl border px-3.5 py-2.5 flex items-start gap-3 transition ${style}`}
                          >
                            <span
                              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${badge}`}
                            >
                              {letters[idx]}
                            </span>
                            <span className="text-xs sm:text-sm leading-relaxed flex-1">
                              {opt}
                            </span>
                            {isAnswered && isCorrect && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                            )}
                            {isAnswered && isSelected && !isCorrect && (
                              <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-1" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {selectedChoice !== null && (
                      <div className="space-y-2.5 pt-1">
                        {activeCard.formula && (
                          <div className="rounded-xl bg-slate-900 text-white px-3.5 py-2.5 font-mono text-xs sm:text-sm">
                            {activeCard.formula}
                          </div>
                        )}
                        {activeCard.explanation && (
                          <div className="rounded-xl bg-white border border-indigo-200 px-4 py-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                            <span className="font-semibold text-indigo-800">
                              Penjelasan:{" "}
                            </span>
                            {activeCard.explanation}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => handleMoveCard(-1)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Sebelumnya
                    </button>

                    <div className="flex items-center gap-1.5">
                      {flashcards.map((fc, idx) => (
                        <button
                          key={fc.id}
                          type="button"
                          aria-label={`Pilih soal ${idx + 1}`}
                          onClick={() => {
                            setFlashcardIndex(idx);
                            setSelectedChoice(null);
                          }}
                          className={`h-2 rounded-full transition-all ${
                            idx === safeCardIdx
                              ? "w-6 bg-indigo-600"
                              : "w-2 bg-slate-300 hover:bg-slate-400"
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleMoveCard(1)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 transition-colors"
                    >
                      Berikutnya
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </>
              ) : (
                <p className="text-sm text-slate-500 text-center py-8">
                  Belum ada soal hafalan untuk bab ini.
                </p>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

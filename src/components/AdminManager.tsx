"use client";

import { useState } from "react";
import {
  CloudUpload,
  Download,
  PlusCircle,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import { ALL_QUESTIONS } from "@/data/questions";
import {
  CATEGORIES,
  type Difficulty,
  type Question,
  type QuestionCategory,
} from "@/types/quiz";

interface AdminManagerProps {
  questions: Question[];
  dataSource: "supabase" | "local";
  userId: string | null;
  supabaseReady: boolean;
  onSaveQuestions: (newQuestions: Question[]) => Promise<{ ok: boolean; message: string }>;
  onDeleteQuestion: (id: string) => Promise<{ ok: boolean; message: string }>;
}

const TEMPLATE_JSON = JSON.stringify(
  [
    {
      id: "custom-01",
      category: "gsbpm",
      subtopic: "Contoh Subtopik",
      difficulty: "sedang",
      question: "Tuliskan teks pertanyaan di sini...",
      options: ["Opsi A", "Opsi B", "Opsi C", "Opsi D", "Opsi E"],
      correctIndex: 0,
      explanation: "Tuliskan pembahasan singkat jawaban yang benar.",
      reference: "Modul BPS",
    },
  ],
  null,
  2
);

export function AdminManager({
  questions,
  dataSource,
  userId,
  supabaseReady,
  onSaveQuestions,
  onDeleteQuestion,
}: AdminManagerProps) {
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(
    null
  );
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState<string>("all");

  // Form tambah 1 soal
  const [category, setCategory] = useState<QuestionCategory>("gsbpm");
  const [subtopic, setSubtopic] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("sedang");
  const [questionText, setQuestionText] = useState("");
  const [options, setOptions] = useState<[string, string, string, string, string]>([
    "",
    "",
    "",
    "",
    "",
  ]);
  const [correctIndex, setCorrectIndex] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [explanation, setExplanation] = useState("");
  const [reference, setReference] = useState("");

  // Import JSON
  const [jsonText, setJsonText] = useState("");

  const handleSyncSeed = async () => {
    setBusy(true);
    const res = await onSaveQuestions(ALL_QUESTIONS);
    setStatusMsg({ ok: res.ok, text: res.message });
    setBusy(false);
  };

  const handleAddSingle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subtopic.trim() || !questionText.trim() || options.some((o) => !o.trim())) {
      setStatusMsg({
        ok: false,
        text: "Lengkapi subtopik, teks soal, dan kelima opsi A–E terlebih dahulu.",
      });
      return;
    }
    setBusy(true);
    const newQ: Question = {
      id: `custom-${Date.now()}`,
      category,
      subtopic: subtopic.trim(),
      difficulty,
      question: questionText.trim(),
      options: options.map((o) => o.trim()) as Question["options"],
      correctIndex,
      explanation: explanation.trim() || "Pembahasan belum diisi.",
      reference: reference.trim() || undefined,
    };
    const res = await onSaveQuestions([newQ]);
    setStatusMsg({ ok: res.ok, text: res.message });
    if (res.ok) {
      setSubtopic("");
      setQuestionText("");
      setOptions(["", "", "", "", ""]);
      setExplanation("");
      setReference("");
    }
    setBusy(false);
  };

  const handleImportJson = async () => {
    try {
      const parsed = JSON.parse(jsonText) as Question[];
      if (!Array.isArray(parsed) || parsed.length === 0) {
        setStatusMsg({ ok: false, text: "JSON harus berupa array berisi minimal 1 soal." });
        return;
      }
      for (const item of parsed) {
        if (
          !item.question ||
          !Array.isArray(item.options) ||
          item.options.length !== 5 ||
          typeof item.correctIndex !== "number"
        ) {
          setStatusMsg({
            ok: false,
            text: `Format soal tidak valid pada id: ${item.id ?? "(tanpa id)"}`,
          });
          return;
        }
      }
      setBusy(true);
      const normalized = parsed.map((item, i) => ({
        ...item,
        id: item.id || `import-${Date.now()}-${i}`,
        difficulty: item.difficulty || "sedang",
        subtopic: item.subtopic || "Umum",
        explanation: item.explanation || "-",
      }));
      const res = await onSaveQuestions(normalized);
      setStatusMsg({ ok: res.ok, text: res.message });
      if (res.ok) setJsonText("");
      setBusy(false);
    } catch {
      setStatusMsg({ ok: false, text: "JSON tidak valid. Periksa tanda kutip dan koma." });
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(questions, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bank-soal-skb-bps.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = questions.filter((q) => {
    const matchCat = catFilter === "all" || q.category === catFilter;
    const term = search.toLowerCase();
    const matchText =
      !term ||
      q.question.toLowerCase().includes(term) ||
      q.subtopic.toLowerCase().includes(term) ||
      q.id.toLowerCase().includes(term);
    return matchCat && matchText;
  });

  return (
    <div className="space-y-6">
      {/* Status & Cloud Sync */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Kelola Bank Soal ({questions.length} Soal Aktif)
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Sumber data aktif:{" "}
              <strong>
                {dataSource === "supabase" ? "Supabase Database" : "Bawaan + Browser Lokal"}
              </strong>
              {supabaseReady && !userId
                ? " · Login dulu jika ingin menulis/sync soal langsung ke Supabase."
                : ""}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Download className="w-4 h-4" />
              Ekspor JSON
            </button>
            <button
              type="button"
              disabled={busy || (supabaseReady && !userId)}
              onClick={handleSyncSeed}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-900 px-4 py-2 text-xs font-bold text-white hover:bg-sky-800 disabled:opacity-50"
            >
              <CloudUpload className="w-4 h-4" />
              {supabaseReady ? "Sync 80 Soal Bawaan ke Supabase" : "Simpan 80 Soal Lokal"}
            </button>
          </div>
        </div>

        {statusMsg && (
          <div
            className={`mt-4 rounded-xl border px-4 py-3 text-sm ${
              statusMsg.ok
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-rose-200 bg-rose-50 text-rose-900"
            }`}
          >
            {statusMsg.text}
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Form Tambah 1 Soal */}
        <form
          onSubmit={handleAddSingle}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3.5"
        >
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <PlusCircle className="w-4 h-4 text-sky-900" />
            Tambah Soal Baru
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Kategori Kisi-Kisi
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as QuestionCategory)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-medium bg-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shortLabel}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Tingkat Kesulitan
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-medium bg-white"
              >
                <option value="mudah">Mudah</option>
                <option value="sedang">Sedang</option>
                <option value="sulit">Sulit</option>
              </select>
            </div>
          </div>

          <input
            type="text"
            placeholder="Subtopik (misal: GSBPM Fase Collect)"
            value={subtopic}
            onChange={(e) => setSubtopic(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />

          <textarea
            rows={3}
            placeholder="Teks pertanyaan..."
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />

          <div className="space-y-2">
            {["A", "B", "C", "D", "E"].map((letter, idx) => (
              <div key={letter} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="correctIdx"
                  checked={correctIndex === idx}
                  onChange={() => setCorrectIndex(idx as 0 | 1 | 2 | 3 | 4)}
                  title={`Jadikan opsi ${letter} sebagai kunci`}
                />
                <span className="text-xs font-bold w-4">{letter}.</span>
                <input
                  type="text"
                  placeholder={`Jawaban opsi ${letter}`}
                  value={options[idx]}
                  onChange={(e) => {
                    const next = [...options] as Question["options"];
                    next[idx] = e.target.value;
                    setOptions(next);
                  }}
                  className="flex-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                />
              </div>
            ))}
          </div>

          <textarea
            rows={2}
            placeholder="Pembahasan jawaban..."
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />

          <input
            type="text"
            placeholder="Referensi (opsional, misal: UU 16/1997 Pasal 21)"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
          />

          <button
            type="submit"
            disabled={busy || (supabaseReady && !userId)}
            className="w-full rounded-xl bg-sky-900 py-2.5 text-sm font-bold text-white hover:bg-sky-800 disabled:opacity-50"
          >
            Simpan Soal
          </button>
        </form>

        {/* Bulk Import JSON */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Upload className="w-4 h-4 text-sky-900" />
                Impor Massal (JSON)
              </h3>
              <button
                type="button"
                onClick={() => setJsonText(TEMPLATE_JSON)}
                className="text-xs font-semibold text-sky-800 hover:underline"
              >
                Isi Contoh Format
              </button>
            </div>
            <p className="text-xs text-slate-500 mb-3">
              Tempel array JSON berisi daftar soal untuk langsung menambahkan puluhan
              soal sekaligus ke database.
            </p>
            <textarea
              rows={13}
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              placeholder='[{"id":"custom-01","category":"gsbpm", ...}]'
              className="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-xs"
            />
          </div>
          <button
            type="button"
            disabled={busy || !jsonText.trim() || (supabaseReady && !userId)}
            onClick={handleImportJson}
            className="w-full rounded-xl bg-emerald-700 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-50"
          >
            Impor Soal JSON
          </button>
        </div>
      </div>

      {/* Daftar Soal */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h3 className="text-base font-bold text-slate-900">
            Daftar Bank Soal ({filtered.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Cari soal / subtopik..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="rounded-xl border border-slate-300 pl-9 pr-3 py-1.5 text-xs"
              />
            </div>
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs bg-white"
            >
              <option value="all">Semua Kategori</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.shortLabel}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="max-h-96 overflow-y-auto divide-y divide-slate-100">
          {filtered.map((q) => (
            <div key={q.id} className="py-3 flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs mb-1">
                  <span className="font-mono text-slate-400">{q.id}</span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
                    {q.subtopic}
                  </span>
                </div>
                <p className="text-sm text-slate-800 line-clamp-2">{q.question}</p>
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={async () => {
                  const res = await onDeleteQuestion(q.id);
                  setStatusMsg({ ok: res.ok, text: res.message });
                }}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 shrink-0"
                title="Hapus soal"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { Download, PlusCircle, Search, Trash2, Upload } from "lucide-react";
import {
  CATEGORIES,
  type Difficulty,
  type Question,
  type QuestionCategory,
} from "@/types/quiz";

interface AdminManagerProps {
  questions: Question[];
  userId: string | null;
  requiresLogin: boolean;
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
      reference: "Referensi materi",
    },
  ],
  null,
  2
);

export function AdminManager({
  questions,
  userId,
  requiresLogin,
  onSaveQuestions,
  onDeleteQuestion,
}: AdminManagerProps) {
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(
    null
  );
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState<string>("all");
  const [showImport, setShowImport] = useState(false);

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
  const [jsonText, setJsonText] = useState("");

  const locked = requiresLogin && !userId;

  const handleAddSingle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subtopic.trim() || !questionText.trim() || options.some((o) => !o.trim())) {
      setStatusMsg({
        ok: false,
        text: "Lengkapi subtopik, teks soal, dan kelima pilihan jawaban.",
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
      explanation: explanation.trim() || "-",
      reference: reference.trim() || undefined,
    };
    const res = await onSaveQuestions([newQ]);
    setStatusMsg({
      ok: res.ok,
      text: res.ok ? "Soal baru berhasil ditambahkan." : res.message,
    });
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
        setStatusMsg({ ok: false, text: "Data harus berisi minimal 1 soal." });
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
      setStatusMsg({
        ok: res.ok,
        text: res.ok ? `${normalized.length} soal berhasil diimpor.` : res.message,
      });
      if (res.ok) setJsonText("");
      setBusy(false);
    } catch {
      setStatusMsg({ ok: false, text: "Format JSON belum sesuai." });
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
      q.subtopic.toLowerCase().includes(term);
    return matchCat && matchText;
  });

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Kelola Bank Soal ({questions.length} Soal)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {locked ? (
                <>
                  Silakan{" "}
                  <Link href="/login" className="font-semibold text-sky-900 underline">
                    masuk akun
                  </Link>{" "}
                  terlebih dahulu untuk menambah atau mengubah soal.
                </>
              ) : (
                "Tambahkan soal baru, impor beberapa soal sekaligus, atau kelola daftar soal."
              )}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowImport((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Upload className="w-4 h-4" />
              {showImport ? "Tutup Impor" : "Impor Massal"}
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Download className="w-4 h-4" />
              Unduh Backup
            </button>
          </div>
        </div>

        {statusMsg && (
          <div
            className={`mt-4 rounded-xl border px-4 py-2.5 text-xs font-medium ${
              statusMsg.ok
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-rose-200 bg-rose-50 text-rose-900"
            }`}
          >
            {statusMsg.text}
          </div>
        )}
      </div>

      {showImport && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-bold text-slate-900">
              Impor Soal Massal
            </h3>
            <button
              type="button"
              onClick={() => setJsonText(TEMPLATE_JSON)}
              className="text-xs font-semibold text-sky-900 hover:underline"
            >
              Lihat Contoh Format
            </button>
          </div>
          <textarea
            rows={10}
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
            placeholder='[{"id":"custom-01","category":"gsbpm", ...}]'
            className="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-xs"
          />
          <button
            type="button"
            disabled={busy || !jsonText.trim() || locked}
            onClick={handleImportJson}
            className="rounded-xl bg-sky-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-800 disabled:opacity-50"
          >
            Impor Sekarang
          </button>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {!locked && (
          <form
            onSubmit={handleAddSingle}
            className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-3.5 h-fit"
          >
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <PlusCircle className="w-4 h-4 text-sky-900" />
              Tambah Soal Baru
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Kategori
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
                  Kesulitan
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
              placeholder="Subtopik (misal: Metode Sampling)"
              value={subtopic}
              onChange={(e) => setSubtopic(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />

            <textarea
              rows={3}
              placeholder="Tulis pertanyaan..."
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
                    title={`Kunci jawaban ${letter}`}
                  />
                  <span className="text-xs font-bold w-4">{letter}.</span>
                  <input
                    type="text"
                    placeholder={`Opsi ${letter}`}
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
              placeholder="Referensi (opsional)"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
            />

            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-sky-900 py-2.5 text-sm font-semibold text-white hover:bg-sky-800 disabled:opacity-50"
            >
              Simpan Soal
            </button>
          </form>
        )}

        <div
          className={`${
            locked ? "lg:col-span-12" : "lg:col-span-7"
          } rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h3 className="text-base font-bold text-slate-900">
              Daftar Soal ({filtered.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2" />
                <input
                  type="text"
                  placeholder="Cari soal..."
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
                <option value="all">Semua Bab</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shortLabel}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="max-h-[520px] overflow-y-auto divide-y divide-slate-100">
            {filtered.map((q) => (
              <div key={q.id} className="py-3 flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-sky-900 mb-0.5">
                    {q.subtopic}
                  </div>
                  <p className="text-sm text-slate-800 line-clamp-2">{q.question}</p>
                </div>
                {!locked && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={async () => {
                      const res = await onDeleteQuestion(q.id);
                      setStatusMsg({
                        ok: res.ok,
                        text: res.ok ? "Soal berhasil dihapus." : res.message,
                      });
                    }}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 shrink-0"
                    title="Hapus soal"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

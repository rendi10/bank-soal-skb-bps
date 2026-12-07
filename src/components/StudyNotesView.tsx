"use client";

import { useState } from "react";
import { AlertCircle, BookOpen, Calculator, CheckCircle2, Play } from "lucide-react";
import { STUDY_NOTES } from "@/data/studyNotes";
import { CATEGORIES, type QuestionCategory } from "@/types/quiz";

interface StudyNotesViewProps {
  onPracticeCategory: (cat: QuestionCategory) => void;
}

export function StudyNotesView({ onPracticeCategory }: StudyNotesViewProps) {
  const [selected, setSelected] = useState<QuestionCategory>("gsbpm");
  const note = STUDY_NOTES.find((n) => n.category === selected) ?? STUDY_NOTES[0];
  const meta = CATEGORIES.find((c) => c.id === note.category);

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="lg:col-span-4 space-y-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-sky-900" />
            Daftar Bab Materi
          </h2>
          <div className="space-y-1.5">
            {CATEGORIES.map((c) => {
              const active = c.id === selected;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelected(c.id)}
                  className={`w-full text-left rounded-xl border p-3 transition ${
                    active
                      ? "border-sky-900 bg-sky-50 text-sky-950"
                      : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <div className="text-[11px] font-semibold text-sky-800">
                    {c.group}
                  </div>
                  <div className="text-sm font-bold mt-0.5">{c.label}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="max-w-xl">
            <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-900 border border-sky-200">
              {meta?.group}
            </span>
            <h2 className="mt-2 text-xl font-bold text-slate-900">{note.title}</h2>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">{note.summary}</p>
          </div>
          <button
            type="button"
            onClick={() => onPracticeCategory(note.category)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-900 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800 shrink-0"
          >
            <Play className="w-3.5 h-3.5" />
            Latihan Soal Bab Ini
          </button>
        </div>

        {/* Poin Inti */}
        <div className="grid gap-3">
          {note.keyPoints.map((kp) => (
            <div
              key={kp.heading}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
            >
              <h3 className="text-sm font-bold text-sky-950">{kp.heading}</h3>
              <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                {kp.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Rumus Kunci */}
        {note.formulas && note.formulas.length > 0 && (
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-2.5 flex items-center gap-1.5">
              <Calculator className="w-4 h-4 text-sky-900" />
              Rumus Cepat &amp; Formula Inti
            </h3>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {note.formulas.map((f) => (
                <div
                  key={f.name}
                  className="rounded-xl border border-sky-200 bg-sky-50/40 p-3.5"
                >
                  <div className="text-xs font-bold text-sky-950">{f.name}</div>
                  <div className="mt-1 rounded-md bg-white border border-sky-100 px-2.5 py-1.5 font-mono text-xs font-semibold text-slate-900">
                    {f.formula}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600">{f.note}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tabel Perbandingan */}
        {note.comparisonTable && (
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-2.5">
              {note.comparisonTable.title}
            </h3>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    {note.comparisonTable.headers.map((h) => (
                      <th key={h} className="px-3.5 py-2.5 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {note.comparisonTable.rows.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 1 ? "bg-slate-50/70" : ""}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-3.5 py-2.5 ${
                            cIdx === 0 ? "font-semibold text-slate-900" : "text-slate-700"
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

        {/* Contoh Hitungan Singkat */}
        {note.workedExample && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
            <h3 className="text-sm font-bold text-emerald-950 flex items-center gap-1.5 mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              Contoh Soal &amp; Langkah Penyelesaian
            </h3>
            <p className="text-sm font-medium text-slate-900 mb-2">
              {note.workedExample.problem}
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm text-slate-700">
              {note.workedExample.steps.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ol>
            <div className="mt-2.5 rounded-lg bg-white border border-emerald-200 px-3 py-2 text-xs sm:text-sm font-bold text-emerald-900">
              Hasil: {note.workedExample.answer}
            </div>
          </div>
        )}

        {/* Jebakan Ujian */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-950 mb-2">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            Poin Penting yang Sering Keluar
          </div>
          <ul className="list-disc pl-5 space-y-1 text-sm text-amber-950">
            {note.quickTraps.map((trap) => (
              <li key={trap}>{trap}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

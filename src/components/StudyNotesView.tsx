"use client";

import { useState } from "react";
import { BookOpen, AlertCircle, Play } from "lucide-react";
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
            Pilih Topik Rangkuman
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
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-sky-700">
                    {c.group}
                  </div>
                  <div className="text-sm font-bold mt-0.5">{c.label}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-semibold text-sky-900">
              {meta?.group}
            </span>
            <h2 className="mt-2 text-xl font-bold text-slate-900">{note.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{note.summary}</p>
          </div>
          <button
            type="button"
            onClick={() => onPracticeCategory(note.category)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-900 px-4 py-2 text-xs font-bold text-white hover:bg-sky-800 shrink-0"
          >
            <Play className="w-3.5 h-3.5" />
            Latihan Soal Bab Ini
          </button>
        </div>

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

        <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-950 mb-2">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            Jebakan Ujian yang Sering Keluar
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

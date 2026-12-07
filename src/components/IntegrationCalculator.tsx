"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";

export function IntegrationCalculator() {
  const [skdScore, setSkdScore] = useState(423);
  const [formatSoal, setFormatSoal] = useState<80 | 100>(80);
  const [correctCount, setCorrectCount] = useState(64);

  const clampedCorrect = Math.min(Math.max(0, correctCount), formatSoal);
  const skbRaw = clampedCorrect * 5;
  const skbMax = formatSoal * 5;
  const skbScale100 = (skbRaw / skbMax) * 100;

  const skdScale100 = (skdScore / 550) * 100;
  const skdContribution = skdScale100 * 0.4;
  const skbContribution = skbScale100 * 0.6;
  const totalFinal = skdContribution + skbContribution;
  const pointPerQuestion = formatSoal === 80 ? "0,75" : "0,60";

  const presets =
    formatSoal === 80
      ? [
          { label: "Skala 70 (56/80)", q: 56 },
          { label: "Skala 75 (60/80)", q: 60 },
          { label: "Skala 80 (64/80)", q: 64 },
          { label: "Skala 85 (68/80)", q: 68 },
        ]
      : [
          { label: "Skala 70 (70/100)", q: 70 },
          { label: "Skala 75 (75/100)", q: 75 },
          { label: "Skala 80 (80/100)", q: 80 },
          { label: "Skala 85 (85/100)", q: 85 },
        ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2.5 mb-2">
          <div className="rounded-lg bg-sky-100 p-2 text-sky-900">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Kalkulator Nilai Akhir Integrasi BPS 2026
            </h2>
            <p className="text-xs text-slate-500">
              Skema BPS: 40% SKD (maks 550) + 60% SKB CAT BKN.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Skor SKD (Maksimal 550)
              </label>
              <input
                type="number"
                min={311}
                max={550}
                value={skdScore}
                onChange={(e) => setSkdScore(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-bold text-slate-900"
              />
              <p className="mt-1 text-xs text-slate-500">
                Skala 100: {skdScale100.toFixed(3)} · Kontribusi 40%:{" "}
                <strong>{skdContribution.toFixed(3)}</strong>
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Format Jumlah Soal SKB CAT BKN
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[80, 100].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      setFormatSoal(num as 80 | 100);
                      setCorrectCount((prev) =>
                        Math.round((prev / formatSoal) * num)
                      );
                    }}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      formatSoal === num
                        ? "border-sky-900 bg-sky-900 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {num} Soal (Maks {num * 5})
                  </button>
                ))}
              </div>
              <p className="mt-1 text-xs text-slate-500">
                80 soal bila dominan hitungan, 100 soal bila umum.
              </p>
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold text-slate-700 mb-1">
                <span>Target Jawaban Benar SKB</span>
                <span className="text-sky-900">
                  {clampedCorrect} / {formatSoal} ({skbRaw} poin)
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={formatSoal}
                value={clampedCorrect}
                onChange={(e) => setCorrectCount(Number(e.target.value))}
                className="w-full accent-sky-900"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {presets.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setCorrectCount(p.q)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-sky-50 hover:border-sky-300"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900 text-white p-6 flex flex-col justify-between">
            <div>
              <div className="text-xs uppercase tracking-wider text-sky-300 font-semibold">
                Simulasi Skor Integrasi Akhir
              </div>
              <div className="mt-2 text-4xl font-extrabold tracking-tight">
                {totalFinal.toFixed(3)}
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between border-b border-slate-700/80 pb-2">
                  <span className="text-slate-300">SKD ({skdScore}/550 × 40)</span>
                  <span className="font-bold">{skdContribution.toFixed(3)}</span>
                </div>
                <div className="flex justify-between border-b border-slate-700/80 pb-2">
                  <span className="text-slate-300">
                    SKB ({skbScale100.toFixed(1)} × 60%)
                  </span>
                  <span className="font-bold">{skbContribution.toFixed(3)}</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-slate-300">Skor Mentah SKB CAT</span>
                  <span className="font-bold">
                    {skbRaw} / {skbMax}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-xl bg-slate-800/90 p-3.5 text-xs text-slate-200 leading-relaxed">
              Pada format {formatSoal} soal, setiap tambahan{" "}
              <strong>1 soal benar (+5 poin)</strong> langsung menambah{" "}
              <strong>+{pointPerQuestion} poin</strong> di Nilai Akhir Integrasi.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

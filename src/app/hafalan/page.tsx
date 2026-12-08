import type { Metadata } from "next";
import { FlashcardTrainer } from "@/components/FlashcardTrainer";

export const metadata: Metadata = {
  title: "Kuis Hafalan Pilihan Ganda SKB Statistisi BPS — Mode HP",
  description:
    "Kuis pilihan ganda ringkas lengkap dengan rumus dan penjelasan singkat untuk belajar santai dari HP: UU 16/1997, SDI, GSBPM, Sampling, dan Indikator BPS.",
};

export default function HafalanPage() {
  return (
    <main className="min-h-dvh bg-slate-50">
      <FlashcardTrainer standalone />
    </main>
  );
}

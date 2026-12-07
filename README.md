# Bank Soal SKB Statistisi Ahli Pertama BPS 2026

Aplikasi Next.js (App Router + TypeScript + Tailwind CSS) + Supabase untuk persiapan **SKB CAT BKN Statistisi Ahli Pertama BPS 2026**, siap dijalankan di lokal maupun di-deploy ke **Vercel**.

## Fitur Utama
- **100 Soal Bawaan + Pembahasan Lengkap** sesuai kisi-kisi resmi KemenPANRB/BPS:
  - *Kemampuan Umum:* Statistika Dasar, Probabilitas & Distribusi, Statistika Inferensial, Regresi, Rancangan Percobaan (RAL/RAK), & Deret Waktu.
  - *Kemampuan Khusus BPS:* Desain Survei & Teknik Sampling, 8 Fase GSBPM & Pengolahan Data, UU No. 16/1997, Satu Data Indonesia (SDI), SIRuSa & Indikator Makro BPS.
- **Simulasi CAT BKN (80 Soal / 100 Soal / 30 Soal):** lengkap dengan penanda Ragu-ragu, navigasi nomor, skor mentah (`+5/0`), konversi skala 100, serta simulasi **Nilai Akhir Integrasi (40% SKD + 60% SKB)**.
- **Mode Latihan Per Bab, Review Salah, & Bookmark:** mendukung cek pembahasan langsung per soal.
- **Rangkuman Materi Khas BPS** + **Kalkulator Integrasi SKD+SKB**.
- **Kelola Soal (`/admin` via tab Kelola Soal):** tambah soal manual, impor JSON massal, ekspor JSON, dan sinkronisasi 1-klik ke Supabase.
- **Mode Ganda (Cloud Supabase / Lokal Browser):** berjalan otomatis meski `.env.local` belum diisi.

---

## Cara Menjalankan di Lokal
```bash
npm install
npm run dev
```
Buka `http://localhost:3000`.

---

## Cara Menghubungkan Supabase & Deploy ke Vercel

1. **Buat Proyek Supabase** di [supabase.com](https://supabase.com).
2. **Jalankan Skema & Seed SQL:**
   - Buka **SQL Editor** di dashboard Supabase.
   - Jalankan isi file [`supabase/schema.sql`](./supabase/schema.sql) untuk membuat tabel ber-prefix (`bps_skb_questions`, `bps_skb_exam_attempts`, `bps_skb_user_question_states`) beserta kebijakan RLS agar aman digabung di 1 database dengan proyek lain.
   - Jalankan isi file [`supabase/seed.sql`](./supabase/seed.sql) untuk mengisi seluruh 80 soal awal.
3. **Isi Environment Variables:**
   - Salin `.env.example` menjadi `.env.local` untuk pengujian lokal:
     ```env
     NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
     NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
     ```
   - *(Opsional untuk Auth cepat)* Di Supabase **Authentication → Providers → Email**, Anda dapat mematikan *Confirm email* jika ingin login langsung setelah daftar tanpa verifikasi email.
4. **Deploy ke Vercel:**
   - Push folder ini ke GitHub/GitLab/Bitbucket (atau impor lewat Vercel CLI).
   - Di **Vercel Project Settings → Environment Variables**, tambahkan `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
   - Klik **Deploy**.

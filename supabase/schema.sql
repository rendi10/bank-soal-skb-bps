-- Skema Database Supabase untuk Aplikasi Bank Soal SKB Statistisi BPS
-- Menggunakan prefix "bps_skb_" agar aman digabung dengan proyek lain dalam 1 database Supabase
-- Jalankan file ini di Supabase Dashboard -> SQL Editor

create extension if not exists "pgcrypto";

-- 1. Tabel Bank Soal
create table if not exists public.bps_skb_questions (
  id text primary key,
  category text not null check (
    category in (
      'statistika-dasar',
      'probabilitas',
      'inferensial',
      'sampling',
      'gsbpm',
      'regulasi-indikator'
    )
  ),
  subtopic text not null,
  difficulty text not null default 'sedang' check (difficulty in ('mudah', 'sedang', 'sulit')),
  question text not null,
  options jsonb not null,
  correct_index integer not null check (correct_index between 0 and 4),
  explanation text not null,
  reference text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

-- 2. Tabel Riwayat Ujian / Simulasi CAT
create table if not exists public.bps_skb_exam_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  mode text not null check (mode in ('cat-simulasi', 'latihan-topik', 'review-salah')),
  category_filter text,
  total_questions integer not null,
  correct_count integer not null,
  wrong_count integer not null,
  unanswered_count integer not null,
  raw_score integer not null,
  max_score integer not null,
  scale_100 numeric(6, 2) not null,
  duration_seconds integer not null,
  answers jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- 3. Tabel Progres & Bookmark Per Soal Per User
create table if not exists public.bps_skb_user_question_states (
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id text not null references public.bps_skb_questions(id) on delete cascade,
  is_bookmarked boolean not null default false,
  times_answered integer not null default 0,
  times_correct integer not null default 0,
  last_selected_index integer,
  last_is_correct boolean,
  updated_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

-- Index performa
create index if not exists idx_bps_skb_questions_category
  on public.bps_skb_questions (category);
create index if not exists idx_bps_skb_attempts_user_created
  on public.bps_skb_exam_attempts (user_id, created_at desc);
create index if not exists idx_bps_skb_states_user
  on public.bps_skb_user_question_states (user_id);

-- Aktifkan Row Level Security (RLS)
alter table public.bps_skb_questions enable row level security;
alter table public.bps_skb_exam_attempts enable row level security;
alter table public.bps_skb_user_question_states enable row level security;

-- Policy untuk bps_skb_questions: semua bisa membaca soal, user login bisa menambah/mengedit soal
drop policy if exists "bps_skb_questions_select_all" on public.bps_skb_questions;
create policy "bps_skb_questions_select_all"
  on public.bps_skb_questions for select
  using (true);

drop policy if exists "bps_skb_questions_insert_auth" on public.bps_skb_questions;
create policy "bps_skb_questions_insert_auth"
  on public.bps_skb_questions for insert
  to authenticated
  with check (auth.uid() is not null);

drop policy if exists "bps_skb_questions_update_auth" on public.bps_skb_questions;
create policy "bps_skb_questions_update_auth"
  on public.bps_skb_questions for update
  to authenticated
  using (auth.uid() is not null)
  with check (auth.uid() is not null);

drop policy if exists "bps_skb_questions_delete_auth" on public.bps_skb_questions;
create policy "bps_skb_questions_delete_auth"
  on public.bps_skb_questions for delete
  to authenticated
  using (created_by is null or auth.uid() = created_by);

-- Policy untuk bps_skb_exam_attempts: hanya pemilik data
drop policy if exists "bps_skb_attempts_own_all" on public.bps_skb_exam_attempts;
create policy "bps_skb_attempts_own_all"
  on public.bps_skb_exam_attempts for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Policy untuk bps_skb_user_question_states: hanya pemilik data
drop policy if exists "bps_skb_states_own_all" on public.bps_skb_user_question_states;
create policy "bps_skb_states_own_all"
  on public.bps_skb_user_question_states for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

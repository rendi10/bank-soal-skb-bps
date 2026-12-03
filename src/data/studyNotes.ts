import type { QuestionCategory } from "@/types/quiz";

export interface StudyNote {
  category: QuestionCategory;
  title: string;
  summary: string;
  keyPoints: { heading: string; detail: string }[];
  quickTraps: string[];
}

export const STUDY_NOTES: StudyNote[] = [
  {
    category: "statistika-dasar",
    title: "Statistika Dasar, Skala Data & Indeks",
    summary:
      "Bagian termudah untuk mengunci poin maksimal bagi lulusan Matematika. Fokus pada sifat aljabar rata-rata/varians serta perbedaan skala pengukuran.",
    keyPoints: [
      {
        heading: "4 Skala Pengukuran (NOIR)",
        detail:
          "Nominal (kategori tanpa urutan: jenis kelamin, kode wilayah), Ordinal (bertingkat tanpa jarak sama: tingkat kepuasan, ranking), Interval (jarak sama, nol tidak mutlak: suhu °C, tahun), Rasio (nol mutlak, bisa dibandingkan kelipatan: pendapatan, berat, umur).",
      },
      {
        heading: "Transformasi Linear Y = aX + b",
        detail:
          "Mean(Y) = a·Mean(X) + b. Namun ukuran penyebaran tidak terpengaruh pergeseran b: SD(Y) = |a|·SD(X) dan Var(Y) = a²·Var(X).",
      },
      {
        heading: "Bentuk Kemencengan (Skewness)",
        detail:
          "Menceng kanan (positif): Modus < Median < Mean. Simetris: Mean = Median = Modus. Menceng kiri (negatif): Mean < Median < Modus.",
      },
      {
        heading: "Angka Indeks Harga",
        detail:
          "Laspeyres memakai bobot kuantitas tahun dasar (Q₀); Paasche memakai kuantitas tahun berjalan (Qₜ); Fisher Ideal = √(Laspeyres × Paasche).",
      },
    ],
    quickTraps: [
      "Jangan tertukar antara varians populasi (pembagi N) dengan varians sampel (pembagi n − 1).",
      "Koefisien Variasi (CV = s / x̄ × 100%) dipakai membandingkan sebaran dua data yang satuannya berbeda.",
    ],
  },
  {
    category: "probabilitas",
    title: "Probabilitas, Bayes & Distribusi Peluang",
    summary:
      "Soal CAT sering menguji distribusi diskrit (Binomial, Poisson, Hipergeometrik), Normal baku Z, serta Teorema Bayes sederhana.",
    keyPoints: [
      {
        heading: "Teorema Bayes & Kejadian Bebas",
        detail:
          "Jika A dan B saling bebas: P(A ∩ B) = P(A)·P(B), dan P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Jika saling lepas (mutually exclusive): P(A ∩ B) = 0.",
      },
      {
        heading: "Distribusi Diskrit Kunci",
        detail:
          "Binomial(n, p): E(X) = np, Var(X) = np(1−p) [pengambilan dengan pengembalian]. Hipergeometrik [tanpa pengembalian]. Poisson(λ): E(X) = Var(X) = λ [kejadian langka per interval].",
      },
      {
        heading: "Aljabar Ekspektasi & Varians",
        detail:
          "Untuk X, Y independen: E(aX ± bY) = aE(X) ± bE(Y), tetapi Var(aX ± bY) = a²Var(X) + b²Var(Y) — tanda minus tetap menjadi plus pada varians!",
      },
      {
        heading: "Transformasi Z Normal Baku",
        detail:
          "Z = (X − μ) / σ. Jika yang ditanya adalah rata-rata sampel X̄ berukuran n, gunakan simpangan baku X̄: Z = (X̄ − μ) / (σ / √n).",
      },
    ],
    quickTraps: [
      "Var(X − Y) = Var(X) + Var(Y) bila X, Y independen — BUKAN dikurang!",
      "Sifat PDF kontinu f(x): luas total ∫ f(x) dx = 1 dan P(X = c) tepat satu titik selalu bernilai 0.",
    ],
  },
  {
    category: "inferensial",
    title: "Uji Hipotesis, ANOVA & Regresi OLS",
    summary:
      "Fokus pada interpretasi p-value, penentuan derajat bebas (df), uji klasik OLS, serta padanan non-parametriknya.",
    keyPoints: [
      {
        heading: "Keputusan Uji Hipotesis",
        detail:
          "Tolak H₀ jika p-value ≤ α (atau |statistik hitung| > titik kritis). Galat Tipe I (α) = menolak H₀ yang benar. Galat Tipe II (β) = gagal menolak H₀ yang salah. Power = 1 − β.",
      },
      {
        heading: "Derajat Bebas (df) Populer",
        detail:
          "Uji t 1 sampel: n−1. Uji t 2 sampel ragam sama: n₁ + n₂ − 2. Chi-square kontingensi r×c: (r−1)(c−1). ANOVA k kelompok, total N: df_between = k−1, df_within = N−k.",
      },
      {
        heading: "Regresi & Diagnostik Asumsi OLS",
        detail:
          "R² = r² menunjukkan proporsi variasi Y yang dijelaskan model. Multikolinearitas dicek via VIF (>10 bermasalah); Heteroskedastisitas via Glejser/Breusch-Pagan; Autokorelasi via Durbin-Watson.",
      },
      {
        heading: "Padanan Uji Non-Parametrik",
        detail:
          "2 sampel independen → Mann-Whitney U. 2 sampel berpasangan → Wilcoxon Signed-Rank. >2 sampel independen → Kruskal-Wallis. >2 sampel berpasangan → Friedman.",
      },
    ],
    quickTraps: [
      "Memperkecil Margin of Error menjadi 1/2-nya menuntut ukuran sampel n menjadi 4× lipat (karena MOE ∝ 1/√n).",
      "Korelasi negatif kuat (misal r = −0,85) tetap menghasilkan R² tinggi (0,7225).",
    ],
  },
  {
    category: "sampling",
    title: "Desain Survei & Teknik Sampling BPS",
    summary:
      "Materi inti metodologi survei BPS: perbedaan sampling probabilitas vs non-probabilitas, rumus Slovin/proporsi, serta konsep sampling error vs non-sampling error.",
    keyPoints: [
      {
        heading: "Sampling Probabilitas (Resmi untuk Inferensi)",
        detail:
          "Simple Random Sampling (SRS — butuh kerangka sampel lengkap), Stratified Sampling (populasi heterogen dibagi strata homogen), Cluster Sampling (populasi luas dibagi klaster wilayah/blok sensus, lalu ambil acak klaster), Systematic Sampling (interval k = N/n).",
      },
      {
        heading: "Sampling Error vs Non-Sampling Error",
        detail:
          "Sampling error muncul karena hanya meneliti sampel bukan sensus (bisa diperkecil dengan memperbesar n). Non-sampling error muncul di sensus maupun survei (kesalahan kuesioner, responden berbohong, non-respons, salah input).",
      },
      {
        heading: "Alokasi Neyman / Proporsional & Weighting",
        detail:
          "Penimbang (weight) = kebalikan dari peluang terpilih (1 / πᵢ) agar estimasi populasi tidak bias saat probabilitas pemilihan antar-unit berbeda.",
      },
      {
        heading: "Design Effect (Deff)",
        detail:
          "Rasio varians desain kompleks (misal cluster/multistage) dibanding SRS dengan ukuran sampel sama. Deff > 1 berarti butuh sampel n_efektif = n_SRS × Deff.",
      },
    ],
    quickTraps: [
      "Sensus tetap memiliki non-sampling error, walaupun sampling error-nya 0!",
      "Stratified meningkatkan presisi bila antar-strata heterogen dan di dalam strata homogen; Cluster kebalikannya (di dalam klaster heterogen, antar-klaster homogen).",
    ],
  },
  {
    category: "gsbpm",
    title: "8 Fase GSBPM & Siklus Pengolahan Data BPS",
    summary:
      "Standar internasional proses bisnis statistik (Generic Statistical Business Process Model) yang dipakai BPS — wajib hafal urutan 8 fasenya!",
    keyPoints: [
      {
        heading: "Urutan Baku 8 Fase GSBPM",
        detail:
          "1. Specify Needs (Identifikasi kebutuhan) → 2. Design (Perancangan) → 3. Build (Pembangunan sistem/instrumen) → 4. Collect (Pengumpulan data) → 5. Process (Pengolahan) → 6. Analyze (Analisis) → 7. Disseminate (Diseminasi) → 8. Evaluate (Evaluasi).",
      },
      {
        heading: "Moda Pengumpulan Data (Fase 4: Collect)",
        detail:
          "PAPI (Paper and Pencil Interviewing — kuesioner kertas), CAPI (Computer-Assisted Personal Interviewing — tatap muka pakai tablet/HP), CATI (via telepon), CAWI (kuesioner web mandiri), dan Kompilasi Produk Administrasi (Kompromin).",
      },
      {
        heading: "Tahap Process (Fase 5)",
        detail:
          "Editing (cek konsistensi logis isian), Coding (pemberian kode klasifikasi misal KBLI/KBJI), Entry/Capture, Data Cleaning, Imputasi (mengisi missing value), Weighting (penimbang), serta Anonimisasi microdata.",
      },
      {
        heading: "Tahap Analyze & Disseminate (Fase 6–7)",
        detail:
          "Validasi output terhadap referensi makro, pengendalian pengungkapan statistik (disclosure control agar individu responden tak terlacak), rilis BRS/publikasi, dan pengelolaan umpan balik pengguna.",
      },
    ],
    quickTraps: [
      "Uji coba kuesioner / pembangunan aplikasi FASIH masuk fase Build (fase 3), bukan Design (fase 2) ataupun Collect (fase 4).",
      "Imputasi data hilang dan pemberian penimbang (weighting) masuk fase Process (fase 5), bukan Analyze.",
    ],
  },
  {
    category: "regulasi-indikator",
    title: "UU 16/1997, Satu Data Indonesia, SIRuSa & Indikator BPS",
    summary:
      "Kombinasi regulasi kelembagaan BPS dan definisi resmi indikator sosial-ekonomi yang paling sering muncul di SKB Statistisi.",
    keyPoints: [
      {
        heading: "UU No. 16 Tahun 1997 tentang Statistik",
        detail:
          "3 jenis statistik: Statistik Dasar (oleh BPS, luas/lintas sektor), Statistik Sektoral (oleh instansi pemerintah sesuai tugasnya), Statistik Khusus (oleh masyarakat/swasta/perorangan). Pasal 21 menjamin kerahasiaan keterangan individu responden.",
      },
      {
        heading: "Perpres No. 39 Tahun 2019 tentang Satu Data Indonesia (SDI)",
        detail:
          "4 prinsip SDI: Standar Data, Metadata (kegiatan, variabel, indikator), Interoperabilitas Data, dan Kode Referensi/Data Induk. BPS berperan sebagai Pembina Data Statistik.",
      },
      {
        heading: "SIRuSa & Romantik",
        detail:
          "SIRuSa (Sistem Rujukan Informasi Statistik) adalah portal rujukan metadata kegiatan, variabel, dan indikator statistik. Romantik adalah layanan rekomendasi penyelenggaraan survei statistik sektoral oleh instansi pemerintah.",
      },
      {
        heading: "Indikator Utama BPS",
        detail:
          "Kemiskinan BPS diukur berbasis pendekatan kebutuhan dasar (Basic Needs Approach / pengeluaran per kapita di bawah Garis Kemiskinan makanan + non-makanan). TPT = (Pengangguran Terbuka / Angkatan Kerja) × 100%. IPM = 3 dimensi (Umur panjang/kesehatan, Pengetahuan, Standar hidup layak/pengeluaran per kapita riil). Rasio Gini 0 (merata sempurna) s.d. 1 (ketimpangan sempurna).",
      },
    ],
    quickTraps: [
      "Survei instansi dinas daerah atau kementerian (Statistik Sektoral) wajib mendapat rekomendasi BPS (melalui Romantik), bukan izin komersial.",
      "Dalam ketenagakerjaan Sakernas, penduduk usia kerja adalah penduduk berumur 15 tahun ke atas; yang masih sekolah/mengurus rumah tangga masuk 'Bukan Angkatan Kerja'.",
    ],
  },
];

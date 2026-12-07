import type { QuestionCategory } from "@/types/quiz";

export interface StudyNote {
  category: QuestionCategory;
  title: string;
  summary: string;
  keyPoints: { heading: string; detail: string }[];
  formulas?: { name: string; formula: string; note: string }[];
  comparisonTable?: {
    title: string;
    headers: string[];
    rows: string[][];
  };
  workedExample?: {
    problem: string;
    steps: string[];
    answer: string;
  };
  quickTraps: string[];
}

export const STUDY_NOTES: StudyNote[] = [
  {
    category: "statistika-dasar",
    title: "Statistika Dasar, Skala Data, Ukuran Sebaran & Angka Indeks",
    summary:
      "Modul fondasi yang mencakup 4 skala pengukuran (NOIR), ukuran pemusatan (termasuk data berkelompok & rata-rata harmonik/ukur), sifat aljabar penyebaran, deteksi pencilan, hingga indeks harga ekonomi.",
    keyPoints: [
      {
        heading: "1. Empat Skala Pengukuran (NOIR)",
        detail:
          "Nominal hanya membedakan kategori (jenis kelamin, kode provinsi); Ordinal memiliki urutan tetapi jaraknya tidak sama (ranking, tingkat kepuasan); Interval memiliki jarak satuan seragam tanpa nol mutlak (suhu °C, tahun kalender); Rasio memiliki nol mutlak sehingga kelipatan sah dibandingkan (pendapatan, berat, usia).",
      },
      {
        heading: "2. Transformasi Linear Y = aX + b",
        detail:
          "Penambahan konstanta b menggeser ukuran lokasi (Mean, Median, Modus, Kuartil ikut bertambah b), namun tidak mengubah ukuran penyebaran (Range, IQR, Simpangan Baku, Varians). Pengalian konstanta a mengubah SD menjadi |a|·SD(X) dan Varians menjadi a²·Var(X).",
      },
      {
        heading: "3. Kemencengan Distribusi (Skewness)",
        detail:
          "Menceng kanan (positif, misal distribusi pendapatan): Modus < Median < Mean. Simetris: Mean = Median = Modus. Menceng kiri (negatif): Mean < Median < Modus.",
      },
      {
        heading: "4. Angka Indeks Harga Tertimbang",
        detail:
          "Indeks Laspeyres menggunakan kuantitas tahun dasar (Q₀) sebagai bobot (cenderung bias ke atas saat harga naik); Indeks Paasche menggunakan kuantitas tahun berjalan (Qₜ); Indeks Fisher Ideal = √(Laspeyres × Paasche).",
      },
    ],
    formulas: [
      {
        name: "Varians Sampel (s²)",
        formula: "s² = Σ(xᵢ − x̄)² / (n − 1)",
        note: "Pembagi (n − 1) agar tak bias; varians populasi memakai pembagi N.",
      },
      {
        name: "Koefisien Variasi (CV)",
        formula: "CV = (s / x̄) × 100%",
        note: "Membandingkan keragaman dua variabel dengan satuan atau skala berbeda.",
      },
      {
        name: "Median Data Berkelompok",
        formula: "Me = b + [((n/2 − F) / fₘ) × p]",
        note: "b = tepi bawah kelas median, F = frek. kumulatif sebelumnya, p = panjang kelas.",
      },
      {
        name: "Pagar Pencilan Tukey",
        formula: "Batas Bawah = Q₁ − 1,5·IQR | Batas Atas = Q₃ + 1,5·IQR",
        note: "IQR = Q₃ − Q₁; Simpangan Kuartil (Qd) = (Q₃ − Q₁) / 2.",
      },
      {
        name: "Rata-rata Ukur & Harmonik",
        formula: "G = √(a·b) | H = 2ab / (a + b)",
        note: "G dipakai untuk laju pertumbuhan/rasio indeks; H untuk rata-rata laju/kecepatan.",
      },
    ],
    comparisonTable: {
      title: "Perbandingan Cepat Skala Pengukuran (NOIR)",
      headers: ["Skala", "Urutan", "Jarak Sama", "Nol Mutlak", "Contoh Variabel"],
      rows: [
        ["Nominal", "Tidak", "Tidak", "Tidak", "Jenis kelamin, kode wilayah, agama"],
        ["Ordinal", "Ya", "Tidak", "Tidak", "Pendidikan (SD/SMP/SMA), tingkat kepuasan"],
        ["Interval", "Ya", "Ya", "Tidak", "Suhu (°C / °F), skor IQ, tahun"],
        ["Rasio", "Ya", "Ya", "Ya", "Pengeluaran, jumlah penduduk, luas panen"],
      ],
    },
    workedExample: {
      problem:
        "Diketahui data X memiliki rata-rata 10 dan simpangan baku 3. Hitung rata-rata dan varians dari Y = 2X + 5.",
      steps: [
        "Mean(Y) = 2 × Mean(X) + 5 = 2(10) + 5 = 25.",
        "Penambahan +5 tidak memengaruhi simpangan baku, hanya faktor kali 2: SD(Y) = |2| × 3 = 6.",
        "Varians(Y) = SD(Y)² = 6² = 36.",
      ],
      answer: "Rata-rata Y = 25 dan Varians Y = 36.",
    },
    quickTraps: [
      "Jangan tertukar antara varians populasi (pembagi N) dengan varians sampel (pembagi n − 1).",
      "Jika semua data ditambah konstanta k, simpangan baku dan varians tetap sama (tidak ikut bertambah k).",
    ],
  },
  {
    category: "probabilitas",
    title: "Probabilitas, Teorema Bayes, Distribusi & Teorema Limit Pusat",
    summary:
      "Mencakup hukum peluang, Bayes, sifat PDF kontinu, distribusi diskrit utama (Binomial, Poisson, Hipergeometrik), transformasi Z Normal, hingga distribusi sampling rata-rata.",
    keyPoints: [
      {
        heading: "1. Kejadian Saling Bebas vs Saling Lepas",
        detail:
          "Saling bebas (independen): P(A ∩ B) = P(A)·P(B), dan P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Saling lepas (mutually exclusive): A dan B tak mungkin terjadi bersamaan sehingga P(A ∩ B) = 0.",
      },
      {
        heading: "2. Teorema Bayes & Peluang Komplemen",
        detail:
          "Bayes: P(Aᵢ | B) = P(B | Aᵢ)·P(Aᵢ) / Σ P(B | Aⱼ)·P(Aⱼ). Untuk soal 'minimal 1 sukses' pada percobaan independen, jauh lebih cepat memakai komplemen: 1 − P(semuanya gagal).",
      },
      {
        heading: "3. Sifat PDF Kontinu & Teorema Limit Pusat",
        detail:
          "Fungsi padat peluang kontinu f(x) harus memenuhi f(x) ≥ 0 dan ∫ f(x) dx = 1 (peluang tepat satu titik P(X = c) selalu 0). Menurut Central Limit Theorem (CLT), untuk n besar, rata-rata sampel X̄ mendekati Normal(μ, σ²/n).",
      },
    ],
    formulas: [
      {
        name: "Distribusi Binomial(n, p)",
        formula: "P(X = k) = C(n, k)·pᵏ·(1 − p)ⁿ⁻ᵏ | Mean = np | Var = np(1 − p)",
        note: "Untuk n percobaan independen atau pengambilan DENGAN pengembalian.",
      },
      {
        name: "Distribusi Poisson(λ)",
        formula: "P(X = k) = (λᵏ · e⁻λ) / k! | Mean = λ | Var = λ",
        note: "Ciri khas: nilai harapan dan varians keduanya sama dengan λ.",
      },
      {
        name: "Aljabar Ekspektasi & Varians",
        formula: "Var(aX ± bY) = a²Var(X) + b²Var(Y)",
        note: "Berlaku bila X dan Y independen (tanda minus tetap menjadi plus).",
      },
      {
        name: "Z-Score Individu vs Rata-rata Sampel",
        formula: "Z = (X − μ) / σ  |  Z_sampel = (X̄ − μ) / (σ / √n)",
        note: "Perhatikan apakah soal menanyakan 1 individu atau rata-rata dari n sampel.",
      },
    ],
    comparisonTable: {
      title: "Kapan Memilih Distribusi Diskrit?",
      headers: ["Distribusi", "Ciri Khas Kejadian", "Mean", "Varians"],
      rows: [
        ["Binomial", "n percobaan tetap, peluang p konstan (dengan pengembalian)", "np", "np(1 − p)"],
        ["Hipergeometrik", "Populasi terbatas N, pengambilan TANPA pengembalian", "n(K/N)", "n(K/N)(1 − K/N)(N−n)/(N−1)"],
        ["Poisson", "Banyak kejadian langka per satuan waktu/luas", "λ", "λ"],
        ["Geometrik", "Banyak percobaan hingga sukses pertama terjadi", "1/p", "(1 − p)/p²"],
      ],
    },
    workedExample: {
      problem:
        "Mesin 1 memasok 60% produksi (cacat 2%) dan Mesin 2 memasok 40% (cacat 3%). Diambil 1 barang cacat, berapa peluang berasal dari Mesin 1?",
      steps: [
        "P(Cacat ∩ M1) = 0,60 × 0,02 = 0,012.",
        "P(Cacat ∩ M2) = 0,40 × 0,03 = 0,012.",
        "Total P(Cacat) = 0,012 + 0,012 = 0,024 → P(M1 | Cacat) = 0,012 / 0,024 = 0,50.",
      ],
      answer: "Peluang berasal dari Mesin 1 adalah 0,50 (50%).",
    },
    quickTraps: [
      "Var(3X − 2Y) = 9·Var(X) + 4·Var(Y), BUKAN dikurang!",
      "Pengambilan sampel dari populasi kecil tanpa pengembalian memakai Hipergeometrik, bukan Binomial.",
    ],
  },
  {
    category: "inferensial",
    title: "Inferensial, ANOVA, Regresi, Rancangan Percobaan & Deret Waktu",
    summary:
      "Mencakup uji hipotesis, selang kepercayaan, regresi OLS, non-parametrik, Rancangan Percobaan (RAL, RAK, Faktorial), serta dasar Deret Waktu (Time Series).",
    keyPoints: [
      {
        heading: "1. Uji Hipotesis, P-Value & Galat I/II",
        detail:
          "Tolak H₀ jika p-value ≤ α. Galat Tipe I (α) = menolak H₀ padahal benar; Galat Tipe II (β) = gagal menolak H₀ padahal salah; Kuasa uji (Power) = 1 − β.",
      },
      {
        heading: "2. Diagnostik Asumsi Klasik OLS",
        detail:
          "Multikolinearitas (korelasi antar-prediktor tinggi → VIF > 10 / Tolerance < 0,1); Heteroskedastisitas (ragam galat tidak konstan → uji Glejser / Breusch-Pagan); Autokorelasi (korelasi galat antar-waktu → uji Durbin-Watson; DW ≈ 2 berarti bebas autokorelasi, mendekati 0 positif, mendekati 4 negatif).",
      },
      {
        heading: "3. Rancangan Percobaan (RAL vs RAK)",
        detail:
          "RAL (Rancangan Acak Lengkap / CRD) dipakai bila unit percobaan homogen dan hanya ada 1 faktor perlakuan (df galat = N − p). RAK (Rancangan Acak Kelompok / RCBD) dipakai bila unit heterogen dalam 1 arah sehingga dikelompokkan dalam k blok (df perlakuan = p − 1, df kelompok = k − 1, df galat = (p − 1)(k − 1)). Rancangan Faktorial menguji efek utama dan interaksi ≥ 2 faktor sekaligus.",
      },
      {
        heading: "4. Deret Waktu (Time Series)",
        detail:
          "Terdiri atas 4 komponen: Tren (arah jangka panjang), Musiman/Seasonal (fluktuasi berulang dalam ≤ 1 tahun, misal Ramadan/panen), Siklis/Cyclical (gelombang multi-tahun), dan Acak/Irregular. Peramalan sederhana memakai Moving Average (rata-rata k periode terakhir) atau Exponential Smoothing.",
      },
    ],
    formulas: [
      {
        name: "Statistik Uji Z & Selang Kepercayaan",
        formula: "Z = (x̄ − μ₀) / (σ / √n)  |  CI = x̄ ± z_(α/2) · (σ / √n)",
        note: "Memperkecil MOE menjadi 1/2 kali menuntut ukuran sampel n menjadi 4× lipat.",
      },
      {
        name: "Derajat Bebas (df) Populer",
        formula: "t 2-sampel: n₁+n₂−2 | Chi-Sq: (r−1)(c−1) | ANOVA: k−1 & N−k",
        note: "Pada regresi sederhana, uji t slope: t = b₁ / SE(b₁) dan R² = r².",
      },
      {
        name: "Derajat Bebas RAK (p perlakuan, k blok)",
        formula: "df_P = p − 1  |  df_Blok = k − 1  |  df_Galat = (p − 1)(k − 1)",
        note: "Total df = p·k − 1 = df_P + df_Blok + df_Galat.",
      },
    ],
    comparisonTable: {
      title: "Padanan Uji Parametrik vs Non-Parametrik",
      headers: ["Desain Perbandingan", "Uji Parametrik (Normal)", "Uji Non-Parametrik"],
      rows: [
        ["2 Kelompok Independen", "Independent t-test", "Mann-Whitney U"],
        ["2 Kelompok Berpasangan", "Paired t-test", "Wilcoxon Signed-Rank"],
        ["> 2 Kelompok Independen", "One-Way ANOVA", "Kruskal-Wallis"],
        ["> 2 Kelompok Berpasangan / Blok", "Repeated Measures / RAK", "Friedman"],
        ["Korelasi 2 Variabel", "Pearson r", "Spearman ρ / Kendall τ"],
      ],
    },
    workedExample: {
      problem:
        "Diketahui korelasi Pearson r = −0,80 dan pada RAK ada 4 perlakuan dengan 5 kelompok blok. Berapa R² dan df galat RAK?",
      steps: [
        "Koefisien determinasi R² = r² = (−0,80)² = 0,64 (64%).",
        "df galat RAK = (p − 1)(k − 1) = (4 − 1)(5 − 1) = 3 × 4 = 12.",
      ],
      answer: "R² = 0,64 (64%) dan df galat RAK = 12.",
    },
    quickTraps: [
      "Nilai Durbin-Watson (DW) yang ideal bebas autokorelasi adalah mendekati 2, bukan 0.",
      "Musiman (Seasonal) periodenya berulang dalam 1 tahun; fluktuasi ekonomi multi-tahun masuk komponen Siklis.",
    ],
  },
  {
    category: "sampling",
    title: "Desain Survei, Teknik Sampling BPS & Penentuan Ukuran Sampel",
    summary:
      "Materi metodologi inti survei BPS: sampling probabilitas vs non-probabilitas, Slovin, PPS & Blok Sensus, FPC, Alokasi Neyman, penimbang (weighting), serta error survei.",
    keyPoints: [
      {
        heading: "1. Sampling Probabilitas vs Non-Probabilitas",
        detail:
          "Inferensi resmi wajib memakai probability sampling (SRS, Stratified, Cluster, Systematic, Multistage/PPS) karena peluang terpilih πᵢ > 0 dan diketahui. Non-probability (Purposive, Quota, Convenience, Snowball untuk populasi tersembunyi/tanpa kerangka sampel) tidak sah untuk estimasi parameter secara ketat.",
      },
      {
        heading: "2. PPS, Blok Sensus (PSU) & Penimbang (Weight)",
        detail:
          "Survei BPS (Susenas/Sakernas) memakai multistage sampling: tahap pertama memilih Blok Sensus (BS) sebagai Primary Sampling Unit (PSU) memakai Probability Proportional to Size (PPS) sesuai muatan rumah tangga. Penimbang dasar wᵢ = 1 / πᵢ dan perlu disesuaikan jika terjadi non-respons.",
      },
      {
        heading: "3. Kesalahan Kerangka & Kualitas Data",
        detail:
          "Sampling error muncul karena meneliti sampel (nol pada sensus). Non-sampling error terjadi di sensus maupun survei (kesalahan kuesioner, interviewer effect, non-respons). Kerangka sampel yang tak mencatat unit baru memicu undercoverage; unit di luar sasaran yang tercatat memicu overcoverage.",
      },
    ],
    formulas: [
      {
        name: "Rumus Slovin",
        formula: "n = N / (1 + N·e²)",
        note: "N = ukuran populasi, e = batas toleransi kesalahan (misal 0,05).",
      },
      {
        name: "Ukuran Sampel Proporsi Maksimum",
        formula: "n₀ = z² · p(1 − p) / e²   (pakai p = 0,5 jika belum diketahui)",
        note: "p = 0,5 memaksimumkan p(1 − p) = 0,25 sehingga n paling aman. Jika respons rate r, n_tarik = n / r.",
      },
      {
        name: "Faktor Koreksi Populasi Terhingga (FPC)",
        formula: "Var(x̄) = [(N − n) / (N − 1)] · (S² / n)",
        note: "Digunakan pada SRS tanpa pengembalian bila fraksi sampling f = n/N > 5%.",
      },
      {
        name: "Alokasi Strata & Design Effect",
        formula: "Proporsional: nₕ = (Nₕ/N)·n | Neyman: nₕ ∝ Nₕ·Sₕ | n_klaster = n_SRS × Deff",
        note: "Design weight wᵢ = 1 / πᵢ.",
      },
    ],
    comparisonTable: {
      title: "Stratified Sampling vs Cluster Sampling",
      headers: ["Aspek", "Stratified Sampling", "Cluster Sampling"],
      rows: [
        ["Karakter Internal Kelompok", "Di dalam strata HOMOGEN", "Di dalam klaster HETEROGEN"],
        ["Karakter Antar-Kelompok", "Antar-strata HETEROGEN", "Antar-klaster HOMOGEN"],
        ["Pemilihan Kelompok", "SEMUA strata diambil sampelnya", "Hanya SEBAGIAN klaster dipilih acak"],
        ["Tujuan Utama", "Meningkatkan presisi (memperkecil varians)", "Efisiensi biaya & cakupan wilayah luas"],
      ],
    },
    workedExample: {
      problem:
        "Populasi N = 10.000 dengan e = 5%, lalu perkiraan response rate lapangan adalah 90%. Berapa sampel Slovin awal dan sampel yang harus dikunjungi?",
      steps: [
        "Slovin: n = 10.000 / (1 + 10.000 × 0,05²) = 10.000 / 26 ≈ 384,62 → 385 unit.",
        "Penyesuaian non-respons (response rate 0,9): 385 / 0,9 ≈ 428 unit.",
      ],
      answer: "Slovin awal = 385; disesuaikan non-respons 90% = 428 unit.",
    },
    quickTraps: [
      "Sensus memiliki sampling error = 0, tetapi TETAP berisiko mengalami non-sampling error!",
      "Pada PPS, Blok Sensus yang muatan rumah tangganya lebih besar memiliki peluang terpilih lebih besar di tahap pertama.",
    ],
  },
  {
    category: "gsbpm",
    title: "8 Fase GSBPM, Moda Pendataan & Pengolahan Data BPS",
    summary:
      "Standar proses bisnis statistik internasional (Generic Statistical Business Process Model) beserta moda pengumpulan data dan teknik pengolahan/pengamanan data mikro.",
    keyPoints: [
      {
        heading: "1. Moda Pengumpulan Data (Fase Collect)",
        detail:
          "PAPI (kuesioner kertas), CAPI (tatap muka memakai tablet/smartphone seperti aplikasi FASIH), CATI (wawancara telepon berbantuan komputer), CAWI (isian web mandiri oleh responden), dan Kompromin (Kompilasi Produk Administrasi dari catatan instansi lain).",
      },
      {
        heading: "2. Pengolahan Data (Fase Process): Editing, Coding & Imputasi",
        detail:
          "Editing memeriksa konsistensi logis isian (misal balita tercatat bekerja). Coding memberi kode baku klasifikasi: KBLI untuk lapangan usaha/industri dan KBJI untuk jenis pekerjaan/okupasi. Hot-deck imputation mengisi item missing value memakai data responden donor lain yang karakteristiknya mirip.",
      },
      {
        heading: "3. Analisis & Pengamanan Data (Analyze & Disseminate)",
        detail:
          "Statistical Disclosure Control (SDC) dilakukan pada fase Analyze agar identitas individu/perusahaan tidak terlacak dari tabel rinci atau microdata. Fase Disseminate merilis BRS, tabel dinamis, serta melayani konsultasi pengguna; fase Evaluate mengumpulkan masukan seluruh fase untuk siklus berikutnya.",
      },
    ],
    comparisonTable: {
      title: "Ringkasan 8 Fase Baku GSBPM",
      headers: ["No", "Fase GSBPM", "Fokus Aktivitas Utama"],
      rows: [
        ["1", "Specify Needs", "Identifikasi kebutuhan pengguna & cek ketersediaan data eksisting"],
        ["2", "Design", "Merancang output, definisi variabel, metodologi sampling & alur pengolahan"],
        ["3", "Build", "Membangun aplikasi/kuesioner digital & melakukan uji coba instrumen"],
        ["4", "Collect", "Menyiapkan kerangka sampel & pencacahan lapangan (PAPI/CAPI/CATI/CAWI)"],
        ["5", "Process", "Entri data, editing, coding (KBLI/KBJI), imputasi, cleaning & weighting"],
        ["6", "Analyze", "Validasi output, interpretasi hasil & Statistical Disclosure Control (SDC)"],
        ["7", "Disseminate", "Rilis BRS/publikasi, pembaruan tabel dinamis & layanan pengguna data"],
        ["8", "Evaluate", "Evaluasi menyeluruh tiap fase & rencana perbaikan siklus berikutnya"],
      ],
    },
    quickTraps: [
      "Uji coba instrumen/aplikasi masuk fase Build (3), bukan Design (2) ataupun Collect (4).",
      "Imputasi missing value dan penghitungan penimbang (weighting) masuk fase Process (5), bukan Analyze (6).",
    ],
  },
  {
    category: "regulasi-indikator",
    title: "UU 16/1997, Satu Data Indonesia, Survei Inti & Indikator BPS",
    summary:
      "Landasan hukum penyelenggaraan statistik Indonesia, tata kelola SDI & SIRuSa/Romantik, daftar sensus & survei inti BPS, serta definisi indikator makro utama.",
    keyPoints: [
      {
        heading: "1. UU No. 16 Tahun 1997 tentang Statistik",
        detail:
          "Membedakan 3 jenis statistik: Statistik Dasar (BPS), Statistik Sektoral (kementerian/dinas), dan Statistik Khusus (swasta/masyarakat). Pasal 8 menetapkan 3 sensus minimal 10 tahun sekali: Sensus Penduduk (tahun berakhiran 0), Pertanian (3), Ekonomi (6). Pasal 21 menjamin kerahasiaan data individu responden.",
      },
      {
        heading: "2. Satu Data Indonesia (Perpres 39/2019), SIRuSa & Romantik",
        detail:
          "4 prinsip SDI: Standar Data, Metadata (Kegiatan, Variabel, Indikator), Interoperabilitas, serta Kode Referensi/Data Induk. BPS adalah Pembina Data Statistik. SIRuSa menghimpun metadata/standar konsep resmi; Romantik adalah layanan rekomendasi kegiatan survei statistik sektoral bagi instansi pemerintah.",
      },
      {
        heading: "3. Kemiskinan, Ketenagakerjaan & Ketimpangan",
        detail:
          "Kemiskinan BPS memakai Basic Needs Approach (rata-rata pengeluaran per kapita di bawah Garis Kemiskinan makanan 2.100 kkal + non-makanan; P₀ = persentase miskin, P₁ = kedalaman kemiskinan, P₂ = keparahan). TPT = (Pengangguran Terbuka / Angkatan Kerja) × 100%. Rasio Gini: 0 (merata sempurna) s.d. 1 (ketimpangan sempurna).",
      },
      {
        heading: "4. PDB/PDRB, Inflasi & IPM",
        detail:
          "PDB ADHB (harga berlaku) dipakai melihat nilai nominal & struktur/kontribusi sektor; PDB ADHK (harga konstan) dipakai mengukur laju pertumbuhan ekonomi riil. Inflasi mtm = [(IHK_t − IHK_{t-1}) / IHK_{t-1}] × 100%. IPM memuat 3 dimensi: Umur panjang/sehat, Pengetahuan (HLS & RLS), serta Standar hidup layak.",
      },
    ],
    comparisonTable: {
      title: "Survei & Pendataan Utama BPS",
      headers: ["Nama Kegiatan", "Fokus Utama Data", "Indikator Kunci yang Dihasilkan"],
      rows: [
        ["SUSENAS", "Sosial ekonomi & konsumsi rumah tangga", "Angka kemiskinan (P₀, P₁, P₂), Rasio Gini, pendidikan/kesehatan"],
        ["SAKERNAS", "Ketenagakerjaan (usia 15 tahun ke atas)", "TPT, TPAK, status pekerjaan formal/informal"],
        ["PODES", "Potensi wilayah setingkat desa/kelurahan", "Infrastruktur desa, fasilitas pendidikan/kesehatan, IDM/IGD"],
        ["SUPAS", "Demografi antar-sensus penduduk", "Proyeksi penduduk, fertilitas, mortalitas & migrasi"],
      ],
    },
    workedExample: {
      problem:
        "Penduduk usia ≥15 tahun: Bekerja = 95 juta, Pengangguran Terbuka = 5 juta, Bukan Angkatan Kerja = 40 juta. Hitung TPT!",
      steps: [
        "Angkatan Kerja = Bekerja + Pengangguran Terbuka = 95 + 5 = 100 juta (Bukan Angkatan Kerja tidak ikut di penyebut).",
        "TPT = (5 / 100) × 100% = 5,00%.",
      ],
      answer: "Tingkat Pengangguran Terbuka (TPT) = 5,00%.",
    },
    quickTraps: [
      "Survei instansi pemerintah (Statistik Sektoral) wajib melapor untuk memperoleh rekomendasi BPS via Romantik.",
      "Untuk menghitung pertumbuhan ekonomi riil pakai PDB ADHK, sedangkan untuk persentase pangsa sektor ekonomi pakai PDB ADHB.",
    ],
  },
];

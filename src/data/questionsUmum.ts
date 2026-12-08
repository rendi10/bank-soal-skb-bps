import type { Question } from "@/types/quiz";

export const QUESTIONS_UMUM: Question[] = [
  // ================= STATISTIKA DASAR & DESKRIPTIF (12 soal) =================
  {
    id: "stat-01",
    category: "statistika-dasar",
    subtopic: "Ukuran Pemusatan",
    difficulty: "mudah",
    question:
      "Diketahui data hasil survei jumlah kunjungan harian (unit): 4, 6, 6, 8, 10, 12, 17. Nilai rata-rata (mean), median, dan modus data tersebut berturut-turut adalah...",
    options: [
      "9, 8, dan 6",
      "8, 9, dan 6",
      "9, 10, dan 6",
      "8, 8, dan 6",
      "9, 8, dan 8",
    ],
    correctIndex: 0,
    explanation:
      "Jumlah data = 4 + 6 + 6 + 8 + 10 + 12 + 17 = 63, dengan n = 7. Mean = 63 / 7 = 9. Karena data sudah terurut dengan n ganjil, median berada di posisi ke-(7+1)/2 = 4, yaitu 8. Nilai yang paling sering muncul (modus) adalah 6 (muncul 2 kali).",
    reference: "Statistika Deskriptif Dasar",
  },
  {
    id: "stat-02",
    category: "statistika-dasar",
    subtopic: "Skala Pengukuran Data",
    difficulty: "mudah",
    question:
      "Dalam kuesioner survei, terdapat variabel suhu udara ruangan dalam derajat Celcius (°C) dan variabel pengeluaran rumah tangga per bulan dalam rupiah. Skala pengukuran kedua variabel tersebut secara berturut-turut adalah...",
    options: [
      "Rasio dan Rasio",
      "Interval dan Rasio",
      "Ordinal dan Interval",
      "Interval dan Interval",
      "Nominal dan Rasio",
    ],
    correctIndex: 1,
    explanation:
      "Suhu dalam °C berskala Interval karena memiliki jarak satuan tetap tetapi nilai 0 °C bukanlah nol mutlak (tidak berarti ketiadaan suhu/energi). Pengeluaran dalam rupiah berskala Rasio karena 0 rupiah bermakna tidak ada pengeluaran sama sekali sehingga perbandingan kelipatan berlaku sah.",
    reference: "Kisi-kisi KemenPANRB: Skala Pengukuran",
  },
  {
    id: "stat-03",
    category: "statistika-dasar",
    subtopic: "Ukuran Penyebaran (Varians)",
    difficulty: "mudah",
    question:
      "Diberikan data sampel berukuran n = 5 sebagai berikut: 2, 4, 6, 8, 10. Nilai varians sampel (s²) dari data tersebut adalah...",
    options: ["6", "8", "10", "12", "40"],
    correctIndex: 2,
    explanation:
      "Rata-rata sampel x̄ = (2 + 4 + 6 + 8 + 10) / 5 = 6. Jumlah kuadrat simpangan Σ(xᵢ − x̄)² = (−4)² + (−2)² + 0² + 2² + 4² = 16 + 4 + 0 + 4 + 16 = 40. Karena yang ditanyakan varians sampel, pembaginya adalah (n − 1) = 4, sehingga s² = 40 / 4 = 10.",
    reference: "Statistika Deskriptif: Dispersi",
  },
  {
    id: "stat-04",
    category: "statistika-dasar",
    subtopic: "Koefisien Variasi",
    difficulty: "mudah",
    question:
      "Sebuah kelompok komoditas pangan memiliki rata-rata harga Rp80.000 dengan simpangan baku Rp12.000. Nilai koefisien variasi (Coefficient of Variation) harga komoditas tersebut adalah...",
    options: ["10%", "12%", "15%", "18%", "20%"],
    correctIndex: 2,
    explanation:
      "Koefisien Variasi (CV) = (Simpangan Baku / Rata-rata) × 100% = (12.000 / 80.000) × 100% = 0,15 × 100% = 15%.",
    reference: "Ukuran Penyebaran Relatif",
  },
  {
    id: "stat-05",
    category: "statistika-dasar",
    subtopic: "Transformasi Linear Data",
    difficulty: "sedang",
    question:
      "Sekumpulan data X memiliki rata-rata 10 dan simpangan baku 3. Jika setiap nilai X ditransformasikan menjadi Y = 2X + 5, maka rata-rata dan varians dari Y berturut-turut adalah...",
    options: [
      "20 dan 6",
      "25 dan 6",
      "25 dan 12",
      "25 dan 36",
      "20 dan 36",
    ],
    correctIndex: 3,
    explanation:
      "Untuk transformasi linear Y = aX + b: Mean(Y) = a·Mean(X) + b = 2(10) + 5 = 25. Simpangan baku hanya dipengaruhi skala a, bukan pergeseran b: SD(Y) = |2|·3 = 6, sehingga Varians(Y) = SD(Y)² = 6² = 36.",
    reference: "Sifat Aljabar Mean & Varians",
  },
  {
    id: "stat-06",
    category: "statistika-dasar",
    subtopic: "Bentuk Distribusi & Skewness",
    difficulty: "mudah",
    question:
      "Data pendapatan rumah tangga di suatu wilayah umumnya memiliki ekor panjang ke kanan (menceng kanan / positively skewed) karena sebagian kecil rumah tangga berpendapatan sangat tinggi. Hubungan ukuran pemusatan yang lazim terjadi adalah...",
    options: [
      "Mean < Median < Modus",
      "Modus < Median < Mean",
      "Median < Mean < Modus",
      "Mean = Median = Modus",
      "Modus < Mean < Median",
    ],
    correctIndex: 1,
    explanation:
      "Pada distribusi menceng kanan (positively skewed), nilai ekstrem besar di kanan menarik Mean ke arah lebih besar, sedangkan puncak (Modus) tetap berada paling kiri dan Median di tengah: Modus < Median < Mean.",
    reference: "Karakteristik Distribusi Data",
  },
  {
    id: "stat-07",
    category: "statistika-dasar",
    subtopic: "Angka Indeks",
    difficulty: "sedang",
    question:
      "Dalam penghitungan Indeks Harga Konsumen (IHK) atau indeks harga agregatif tertimbang, formula Indeks Laspeyres menggunakan bobot berupa...",
    options: [
      "Kuantitas pada tahun berjalan (Qₜ)",
      "Kuantitas pada tahun dasar (Q₀)",
      "Rata-rata geometris harga tahun dasar dan tahun berjalan",
      "Selisih kuantitas tahun berjalan dan tahun dasar",
      "Harga barang pada tahun berjalan (Pₜ)",
    ],
    correctIndex: 1,
    explanation:
      "Indeks Laspeyres L = [Σ(Pₜ·Q₀) / Σ(P₀·Q₀)] × 100 menggunakan kuantitas tahun dasar (Q₀) sebagai penimbang tetap. Sebaliknya, Indeks Paasche memakai kuantitas tahun berjalan (Qₜ), dan Indeks Fisher adalah √(L × P).",
    reference: "Angka Indeks Statistik Ekonomi",
  },
  {
    id: "stat-08",
    category: "statistika-dasar",
    subtopic: "Deteksi Pencilan (Outlier)",
    difficulty: "sedang",
    question:
      "Diketahui kuartil pertama (Q₁) suatu distribusi upah adalah 20 dan kuartil ketiga (Q₃) adalah 32. Berdasarkan aturan pagar Tukey (1,5 × IQR), suatu pengamatan dikatakan pencilan atas (upper outlier) apabila nilainya lebih dari...",
    options: ["38", "44", "48", "50", "52"],
    correctIndex: 3,
    explanation:
      "Jangkauan interkuartil IQR = Q₃ − Q₁ = 32 − 20 = 12. Pagar atas Tukey = Q₃ + 1,5 × IQR = 32 + 1,5(12) = 32 + 18 = 50. Nilai > 50 dikategorikan pencilan atas.",
    reference: "Eksplorasi Data & Boxplot",
  },
  {
    id: "stat-09",
    category: "statistika-dasar",
    subtopic: "Rata-rata Gabungan",
    difficulty: "mudah",
    question:
      "Kelompok A terdiri dari 20 responden dengan rata-rata skor 75, sedangkan kelompok B terdiri dari 30 responden dengan rata-rata skor 85. Rata-rata skor gabungan seluruh 50 responden tersebut adalah...",
    options: ["79", "80", "81", "82", "83"],
    correctIndex: 2,
    explanation:
      "Rata-rata gabungan = [(20 × 75) + (30 × 85)] / (20 + 30) = (1.500 + 2.550) / 50 = 4.050 / 50 = 81.",
    reference: "Rata-rata Tertimbang",
  },
  {
    id: "stat-10",
    category: "statistika-dasar",
    subtopic: "Penyajian Data",
    difficulty: "mudah",
    question:
      "Untuk memvisualisasikan pola hubungan dan arah korelasi antara dua variabel numerik kontinu secara bersamaan (misalnya luas panen dan volume produksi padi per kabupaten), grafik yang paling tepat digunakan adalah...",
    options: [
      "Diagram batang majemuk",
      "Diagram lingkaran (pie chart)",
      "Histogram",
      "Diagram pencar (scatter plot)",
      "Ogive kumulatif",
    ],
    correctIndex: 3,
    explanation:
      "Diagram pencar (scatter plot) memetakan pasangan nilai (X, Y) pada bidang kartesius sehingga langsung memperlihatkan pola linear/non-linear, arah korelasi, serta titik pencilan antara dua variabel kuantitatif.",
    reference: "Penyajian Data Statistik",
  },
  {
    id: "stat-11",
    category: "statistika-dasar",
    subtopic: "Rata-rata Ukur (Geometric Mean)",
    difficulty: "sedang",
    question:
      "Faktor pertumbuhan ekonomi suatu wilayah pada dua tahun berturut-turut tercatat bernilai 4 dan 9 (dalam satuan rasio indeks). Nilai rata-rata ukur (geometric mean) dari kedua angka tersebut adalah...",
    options: ["5,0", "5,5", "6,0", "6,5", "7,0"],
    correctIndex: 2,
    explanation:
      "Rata-rata ukur (geometric mean) untuk dua bilangan positif a dan b adalah √(a × b) = √(4 × 9) = √36 = 6,0.",
    reference: "Ukuran Pemusatan Laju Pertumbuhan",
  },
  {
    id: "stat-12",
    category: "statistika-dasar",
    subtopic: "Median Data Berkelompok",
    difficulty: "sulit",
    question:
      "Suatu tabel distribusi frekuensi dengan panjang kelas p = 10 memiliki 4 kelas dengan frekuensi berurutan: 4, 6, 10, dan 5 (total n = 25). Jika tepi bawah kelas ke-3 adalah 60,5, maka nilai median data berkelompok tersebut adalah...",
    options: ["62,0", "62,5", "63,0", "64,5", "65,5"],
    correctIndex: 2,
    explanation:
      "Letak median = n/2 = 25/2 = 12,5. Frekuensi kumulatif sebelum kelas ke-3 adalah F = 4 + 6 = 10, sehingga kelas median adalah kelas ke-3 (fₘ = 10, tepi bawah b = 60,5). Median = b + [(n/2 − F) / fₘ] × p = 60,5 + [(12,5 − 10) / 10] × 10 = 60,5 + 2,5 = 63,0.",
    reference: "Distribusi Frekuensi Berkelompok",
  },

  // ================= PROBABILITAS & DISTRIBUSI (13 soal) =================
  {
    id: "prob-01",
    category: "probabilitas",
    subtopic: "Ruang Sampel & Peluang Klasik",
    difficulty: "mudah",
    question:
      "Dua buah dadu bersisi enam yang setimbang dilempar secara bersamaan satu kali. Peluang munculnya jumlah kedua mata dadu sama dengan 9 adalah...",
    options: ["1/12", "1/9", "5/36", "1/6", "2/9"],
    correctIndex: 1,
    explanation:
      "Total ruang sampel dua dadu = 6 × 6 = 36. Pasangan yang berjumlah 9 adalah (3,6), (4,5), (5,4), dan (6,3) sebanyak 4 kejadian. Maka P = 4 / 36 = 1/9.",
    reference: "Teori Peluang Dasar",
  },
  {
    id: "prob-02",
    category: "probabilitas",
    subtopic: "Kejadian Saling Bebas",
    difficulty: "mudah",
    question:
      "Diketahui A dan B adalah dua kejadian yang saling bebas (independen) dengan P(A) = 0,4 dan P(B) = 0,5. Nilai P(A ∪ B) adalah...",
    options: ["0,20", "0,60", "0,70", "0,80", "0,90"],
    correctIndex: 2,
    explanation:
      "Karena A dan B saling bebas, P(A ∩ B) = P(A) × P(B) = 0,4 × 0,5 = 0,2. Maka P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 0,4 + 0,5 − 0,2 = 0,70.",
    reference: "Aksioma & Hukum Penjumlahan Peluang",
  },
  {
    id: "prob-03",
    category: "probabilitas",
    subtopic: "Teorema Bayes",
    difficulty: "sulit",
    question:
      "Sebuah pabrik memproduksi unit melalui Mesin 1 (60% total produksi, tingkat cacat 2%) dan Mesin 2 (40% total produksi, tingkat cacat 3%). Jika diambil 1 unit secara acak dan ternyata cacat, peluang unit tersebut berasal dari Mesin 1 adalah...",
    options: ["0,25", "0,40", "0,50", "0,60", "0,75"],
    correctIndex: 2,
    explanation:
      "P(Cacat ∩ M1) = 0,60 × 0,02 = 0,012. P(Cacat ∩ M2) = 0,40 × 0,03 = 0,012. Total P(Cacat) = 0,012 + 0,012 = 0,024. Dengan Teorema Bayes, P(M1 | Cacat) = 0,012 / 0,024 = 0,50.",
    reference: "Peluang Bersyarat & Bayes",
  },
  {
    id: "prob-04",
    category: "probabilitas",
    subtopic: "Distribusi Binomial",
    difficulty: "sedang",
    question:
      "Dalam survei kecil terhadap 4 responden independen, peluang setiap responden menjawab 'Ya' adalah 0,5. Peluang tepat 3 responden menjawab 'Ya' adalah...",
    options: ["0,125", "0,250", "0,3125", "0,375", "0,500"],
    correctIndex: 1,
    explanation:
      "Menggunakan Binomial(n = 4, p = 0,5): P(X = 3) = C(4, 3) × (0,5)³ × (0,5)¹ = 4 × (1/16) = 4/16 = 0,250.",
    reference: "Distribusi Peluang Diskrit",
  },
  {
    id: "prob-05",
    category: "probabilitas",
    subtopic: "Parameter Distribusi Binomial",
    difficulty: "mudah",
    question:
      "Suatu peubah acak X berdistribusi Binomial dengan n = 100 dan peluang sukses p = 0,2. Nilai simpangan baku (standar deviasi) dari X adalah...",
    options: ["2", "4", "8", "16", "20"],
    correctIndex: 1,
    explanation:
      "Varians distribusi Binomial = n·p·(1 − p) = 100 × 0,2 × 0,8 = 16. Maka simpangan baku = √16 = 4.",
    reference: "Distribusi Binomial",
  },
  {
    id: "prob-06",
    category: "probabilitas",
    subtopic: "Distribusi Poisson",
    difficulty: "sedang",
    question:
      "Suatu kejadian kesalahan pencatatan mengikuti distribusi Poisson dengan rata-rata λ = 2 per 100 dokumen. Pernyataan berikut yang BENAR mengenai distribusi Poisson tersebut adalah...",
    options: [
      "Variansnya sama dengan 4",
      "Simpangan bakunya sama dengan 2",
      "Nilai rata-rata dan variansnya sama-sama bernilai 2",
      "P(X = 0) sama dengan 0",
      "Domain nilainya terbatas dari 0 hingga 2",
    ],
    correctIndex: 2,
    explanation:
      "Ciri khas distribusi Poisson(λ) adalah nilai harapan E(X) dan varians Var(X) keduanya sama dengan λ. Jadi untuk λ = 2, mean = 2 dan varians = 2 (simpangan baku √2).",
    reference: "Distribusi Poisson",
  },
  {
    id: "prob-07",
    category: "probabilitas",
    subtopic: "Distribusi Normal Baku (Z-Score)",
    difficulty: "mudah",
    question:
      "Nilai ujian suatu populasi berdistribusi Normal dengan rata-rata μ = 70 dan varians σ² = 25. Skor Z (standard score) bagi peserta yang memperoleh nilai X = 80 adalah...",
    options: ["0,4", "1,5", "2,0", "2,5", "4,0"],
    correctIndex: 2,
    explanation:
      "Karena σ² = 25, maka simpangan baku σ = √25 = 5. Skor Z = (X − μ) / σ = (80 − 70) / 5 = 10 / 5 = 2,0.",
    reference: "Distribusi Normal",
  },
  {
    id: "prob-08",
    category: "probabilitas",
    subtopic: "Nilai Harapan Peubah Acak Diskrit",
    difficulty: "mudah",
    question:
      "Peubah acak diskrit X memiliki nilai 1, 2, dan 3 dengan peluang berturut-turut P(X=1) = 0,2; P(X=2) = 0,5; dan P(X=3) = 0,3. Nilai harapan E(X) adalah...",
    options: ["1,9", "2,0", "2,1", "2,2", "2,5"],
    correctIndex: 2,
    explanation:
      "E(X) = Σ x·P(X=x) = (1 × 0,2) + (2 × 0,5) + (3 × 0,3) = 0,2 + 1,0 + 0,9 = 2,1.",
    reference: "Ekspektasi Matematika",
  },
  {
    id: "prob-09",
    category: "probabilitas",
    subtopic: "Varians Kombinasi Linear",
    difficulty: "sedang",
    question:
      "Diketahui X dan Y dua peubah acak yang saling bebas (independen) dengan Var(X) = 4 dan Var(Y) = 3. Nilai dari Var(3X − 2Y) adalah...",
    options: ["18", "24", "30", "42", "48"],
    correctIndex: 4,
    explanation:
      "Untuk peubah acak independen, Var(aX − bY) = a²Var(X) + (−b)²Var(Y) = a²Var(X) + b²Var(Y). Jadi Var(3X − 2Y) = 3²(4) + 2²(3) = 9(4) + 4(3) = 36 + 12 = 48.",
    reference: "Sifat Varians Peubah Acak",
  },
  {
    id: "prob-10",
    category: "probabilitas",
    subtopic: "Kombinatorika",
    difficulty: "mudah",
    question:
      "Dari 6 calon statistisi daerah akan dipilih 3 orang secara bersamaan untuk membentuk tim supervisi tanpa memperhatikan urutan jabatan. Banyaknya susunan tim yang dapat dibentuk adalah...",
    options: ["15", "18", "20", "30", "120"],
    correctIndex: 2,
    explanation:
      "Pemilihan tanpa memperhatikan urutan menggunakan kombinasi: C(6, 3) = 6! / (3! × 3!) = (6 × 5 × 4) / (3 × 2 × 1) = 20 cara.",
    reference: "Kaidah Pencacahan & Kombinasi",
  },
  {
    id: "prob-11",
    category: "probabilitas",
    subtopic: "Fungsi Padat Peluang (PDF Kontinu)",
    difficulty: "sedang",
    question:
      "Peubah acak kontinu X memiliki fungsi padat peluang f(x) = k·x untuk 0 ≤ x ≤ 2 dan bernilai 0 di luar selang tersebut. Agar f(x) merupakan PDF yang sah, nilai konstanta k haruslah...",
    options: ["0,25", "0,50", "1,00", "1,50", "2,00"],
    correctIndex: 1,
    explanation:
      "Syarat sah PDF adalah ∫₀² k·x dx = 1. Integralnya = k [x² / 2]₀² = k(4/2 − 0) = 2k = 1, sehingga k = 0,50.",
    reference: "Peubah Acak Kontinu",
  },
  {
    id: "prob-12",
    category: "probabilitas",
    subtopic: "Pemilihan Model Distribusi",
    difficulty: "sedang",
    question:
      "Dari sebuah kotak berisi 20 kuesioner (5 di antaranya cacat cetak), diambil 4 kuesioner sekaligus TANPA pengembalian. Distribusi peluang yang paling tepat untuk memodelkan banyaknya kuesioner cacat yang terambil adalah...",
    options: [
      "Distribusi Binomial",
      "Distribusi Poisson",
      "Distribusi Hipergeometrik",
      "Distribusi Eksponensial",
      "Distribusi Geometrik",
    ],
    correctIndex: 2,
    explanation:
      "Pengambilan sampel berukuran n dari populasi terbatas N yang terbagi atas sukses/gagal secara TANPA pengembalian (peluang berubah tiap tarikan) dimodelkan oleh distribusi Hipergeometrik. Binomial mensyaratkan peluang konstan (dengan pengembalian atau populasi tak terbatas).",
    reference: "Distribusi Diskrit Lanjut",
  },
  {
    id: "prob-13",
    category: "probabilitas",
    subtopic: "Teorema Limit Pusat",
    difficulty: "sedang",
    question:
      "Berdasarkan Teorema Limit Pusat (Central Limit Theorem), apabila diambil sampel acak berukuran besar n dari sembarang populasi dengan rata-rata μ dan varians σ², maka distribusi rata-rata sampel X̄ akan menghampiri...",
    options: [
      "Distribusi t dengan derajat bebas n",
      "Distribusi Seragam pada [μ − σ, μ + σ]",
      "Distribusi Normal dengan rata-rata μ dan varians σ²/n",
      "Distribusi Normal dengan rata-rata μ/n dan varians σ²",
      "Distribusi Chi-Square dengan derajat bebas n − 1",
    ],
    correctIndex: 2,
    explanation:
      "Teorema Limit Pusat menyatakan bahwa untuk n cukup besar, rata-rata sampel X̄ berdistribusi menghampiri Normal dengan mean tetap μ dan varians sebesar σ²/n (standard error = σ/√n).",
    reference: "Distribusi Sampling",
  },

  // ================= STATISTIKA INFERENSIAL & REGRESI (13 soal) =================
  {
    id: "inf-01",
    category: "inferensial",
    subtopic: "Kesalahan Uji Hipotesis",
    difficulty: "mudah",
    question:
      "Dalam pengujian hipotesis statistik, melakukan Kesalahan Tipe I (taraf signifikansi α) berarti...",
    options: [
      "Menolak H₀ padahal H₀ benar",
      "Gagal menolak H₀ padahal H₀ salah",
      "Menerima H₁ ketika H₁ benar",
      "Menggunakan sampel yang lebih besar dari populasi",
      "Menghitung selang kepercayaan di atas 95%",
    ],
    correctIndex: 0,
    explanation:
      "Kesalahan Tipe I (α) adalah menolak H₀ saat H₀ sesungguhnya benar (false positive). Sedangkan Kesalahan Tipe II (β) adalah gagal menolak H₀ saat H₀ salah, dan kuasa uji (power) bernilai 1 − β.",
    reference: "Konsep Pengujian Hipotesis",
  },
  {
    id: "inf-02",
    category: "inferensial",
    subtopic: "Interpretasi P-Value",
    difficulty: "mudah",
    question:
      "Seorang statistisi menguji H₀: μ = 50 melawan H₁: μ ≠ 50 pada taraf nyata α = 0,05 dan memperoleh p-value = 0,018. Keputusan statistik yang tepat adalah...",
    options: [
      "Gagal menolak H₀ karena p-value < α",
      "Tolak H₀ karena p-value ≤ α (0,018 ≤ 0,05)",
      "Gagal menolak H₀ karena p-value > 0,01",
      "Mengulang penarikan sampel hingga p-value = 0,05",
      "Menerima H₀ karena 0,018 mendekati nol",
    ],
    correctIndex: 1,
    explanation:
      "Aturan baku p-value: tolak H₀ apabila p-value ≤ α. Karena 0,018 ≤ 0,05, terdapat cukup bukti statistik untuk menolak H₀ pada taraf nyata 5%.",
    reference: "Uji Signifikansi Statistik",
  },
  {
    id: "inf-03",
    category: "inferensial",
    subtopic: "Uji Z Satu Sampel",
    difficulty: "sedang",
    question:
      "Diketahui simpangan baku populasi σ = 10 dan rata-rata hipotesis nol μ₀ = 50. Dari sampel acak berukuran n = 25 diperoleh rata-rata x̄ = 54. Nilai statistik uji Z adalah...",
    options: ["0,4", "1,6", "2,0", "2,5", "4,0"],
    correctIndex: 2,
    explanation:
      "Standard error SE = σ / √n = 10 / √25 = 10 / 5 = 2. Maka Z = (x̄ − μ₀) / SE = (54 − 50) / 2 = 4 / 2 = 2,0.",
    reference: "Uji Hipotesis Rata-rata",
  },
  {
    id: "inf-04",
    category: "inferensial",
    subtopic: "Selang Kepercayaan",
    difficulty: "sedang",
    question:
      "Sampel acak berukuran n = 100 menghasilkan rata-rata x̄ = 100. Jika simpangan baku populasi diketahui σ = 20 dan digunakan z₀,₀₂₅ = 1,96, maka selang kepercayaan 95% bagi rata-rata populasi μ adalah...",
    options: [
      "98,04 hingga 101,96",
      "96,08 hingga 103,92",
      "95,00 hingga 105,00",
      "92,16 hingga 107,84",
      "80,40 hingga 119,60",
    ],
    correctIndex: 1,
    explanation:
      "SE = σ / √n = 20 / √100 = 2. Margin of Error = 1,96 × 2 = 3,92. Selang kepercayaan 95% = 100 ± 3,92 = [96,08 ; 103,92].",
    reference: "Estimasi Interval Parameter",
  },
  {
    id: "inf-05",
    category: "inferensial",
    subtopic: "Uji t Dua Sampel Independen",
    difficulty: "mudah",
    question:
      "Uji t dua sampel independen (pooled variance / asumsi ragam populasi sama) dilakukan antara kelompok A (n₁ = 12) dan kelompok B (n₂ = 15). Nilai derajat bebas (df) pada tabel t yang digunakan adalah...",
    options: ["13", "25", "26", "27", "29"],
    correctIndex: 1,
    explanation:
      "Untuk uji t dua sampel independen dengan asumsi varians sama, derajat bebas df = n₁ + n₂ − 2 = 12 + 15 − 2 = 25.",
    reference: "Uji Beda Dua Rata-rata",
  },
  {
    id: "inf-06",
    category: "inferensial",
    subtopic: "Uji Chi-Square Independensi",
    difficulty: "mudah",
    question:
      "Sebuah tabel kontingensi berukuran 3 baris × 4 kolom digunakan dalam uji Chi-Square untuk memeriksa keterkaitan antara tingkat pendidikan dan status pekerjaan. Derajat bebas (df) untuk uji tersebut adalah...",
    options: ["5", "6", "7", "11", "12"],
    correctIndex: 1,
    explanation:
      "Derajat bebas uji independensi Chi-Square pada tabel kontingensi r × c adalah (r − 1)(c − 1) = (3 − 1)(4 − 1) = 2 × 3 = 6.",
    reference: "Analisis Data Kategorik",
  },
  {
    id: "inf-07",
    category: "inferensial",
    subtopic: "ANOVA Satu Arah",
    difficulty: "sedang",
    question:
      "Penelitian membandingkan rata-rata produktivitas pada k = 4 provinsi dengan total keseluruhan observasi N = 40 menggunakan ANOVA satu arah (One-Way ANOVA). Pasangan derajat bebas antar-kelompok (df₁) dan dalam-kelompok (df₂) adalah...",
    options: [
      "3 dan 36",
      "4 dan 36",
      "3 dan 39",
      "4 dan 40",
      "3 dan 37",
    ],
    correctIndex: 0,
    explanation:
      "Pada One-Way ANOVA, df antar-kelompok (between) = k − 1 = 4 − 1 = 3, dan df galat/dalam-kelompok (within) = N − k = 40 − 4 = 36 (total df = N − 1 = 39).",
    reference: "Analisis Ragam (ANOVA)",
  },
  {
    id: "inf-08",
    category: "inferensial",
    subtopic: "Korelasi & Koefisien Determinasi",
    difficulty: "mudah",
    question:
      "Korelasi Pearson antara tingkat kemiskinan (Y) dan rata-rata lama sekolah (X) tercatat sebesar r = −0,80. Nilai Koefisien Determinasi (R²) pada regresi linear sederhana antara kedua variabel tersebut adalah...",
    options: ["-0,80", "-0,64", "0,20", "0,64", "0,80"],
    correctIndex: 3,
    explanation:
      "Pada regresi linear sederhana, Koefisien Determinasi R² = r² = (−0,80)² = 0,64 (artinya 64% variasi Y dapat dijelaskan oleh X).",
    reference: "Korelasi & Regresi Linear",
  },
  {
    id: "inf-09",
    category: "inferensial",
    subtopic: "Interpretasi Model Regresi",
    difficulty: "mudah",
    question:
      "Hasil estimasi regresi linear sederhana menghasilkan persamaan Ŷ = 12 + 3,5X. Interpretasi yang paling tepat terhadap koefisien kemiringan (slope) 3,5 adalah...",
    options: [
      "Jika X bernilai 0, maka Y pasti bernilai 3,5",
      "Setiap kenaikan 1 satuan pada X diperkirakan menaikkan rata-rata Y sebesar 3,5 satuan",
      "Setiap kenaikan 3,5 satuan X menaikkan Y sebesar 12 satuan",
      "Variabel X menjelaskan 35% keragaman dari Y",
      "Korelasi antara X dan Y adalah 0,35",
    ],
    correctIndex: 1,
    explanation:
      "Slope b₁ = 3,5 menunjukkan perubahan rata-rata nilai prediksi Y (Ŷ) setiap kali variabel bebas X meningkat 1 satuan. Angka 12 adalah intersep (nilai prediksi saat X = 0).",
    reference: "Regresi Linear Sederhana",
  },
  {
    id: "inf-10",
    category: "inferensial",
    subtopic: "Uji Asumsi Klasik OLS",
    difficulty: "sedang",
    question:
      "Dalam analisis regresi berganda metode OLS, kondisi ketika antar-variabel independen (prediktor) memiliki korelasi yang sangat kuat sehingga nilai Variance Inflation Factor (VIF) melampaui 10 disebut masalah...",
    options: [
      "Heteroskedastisitas",
      "Autokorelasi",
      "Multikolinearitas",
      "Non-normalitas residual",
      "Bias spesifikasi",
    ],
    correctIndex: 2,
    explanation:
      "Multikolinearitas terjadi saat variabel prediktor saling berkorelasi tinggi (dideteksi via VIF > 10 atau Tolerance < 0,1). Heteroskedastisitas menyangkut ragam galat tak konstan (Glejser/BP), sedangkan autokorelasi menyangkut korelasi galat antar-waktu (Durbin-Watson).",
    reference: "Ekonometrika & Asumsi OLS",
  },
  {
    id: "inf-11",
    category: "inferensial",
    subtopic: "Uji Signifikansi Koefisien Regresi",
    difficulty: "sedang",
    question:
      "Pada output regresi diperoleh estimasi koefisien b₁ = 6,0 dengan galat baku (standard error) SE(b₁) = 1,5. Nilai statistik t-hitung untuk menguji H₀: β₁ = 0 adalah...",
    options: ["0,25", "3,0", "4,0", "4,5", "9,0"],
    correctIndex: 2,
    explanation:
      "Statistik uji t untuk koefisien regresi = b₁ / SE(b₁) = 6,0 / 1,5 = 4,0.",
    reference: "Inferensi Model Regresi",
  },
  {
    id: "inf-12",
    category: "inferensial",
    subtopic: "Statistika Non-Parametrik",
    difficulty: "sedang",
    question:
      "Seorang peneliti ingin membandingkan nilai median antara 4 kelompok sampel independen, tetapi asumsi normalitas data sangat dilanggar sehingga ANOVA satu arah tidak dapat dipakai. Uji non-parametrik pengganti yang paling tepat adalah...",
    options: [
      "Uji Mann-Whitney U",
      "Uji Wilcoxon Signed-Rank",
      "Uji Kruskal-Wallis",
      "Uji Korelasi Spearman",
      "Uji McNemar",
    ],
    correctIndex: 2,
    explanation:
      "Uji Kruskal-Wallis adalah padanan non-parametrik dari One-Way ANOVA untuk membandingkan >2 kelompok independen. Mann-Whitney untuk 2 kelompok independen; Wilcoxon untuk 2 kelompok berpasangan.",
    reference: "Statistika Non-Parametrik",
  },
  {
    id: "inf-13",
    category: "inferensial",
    subtopic: "Hubungan Ukuran Sampel dan MOE",
    difficulty: "sulit",
    question:
      "Pada taraf kepercayaan yang sama, jika seorang perancang survei ingin memperkecil Margin of Error (lebar setengah selang kepercayaan rata-rata) menjadi setengah (1/2) dari semula, maka ukuran sampel n harus diubah menjadi...",
    options: [
      "2 kali lipat",
      "3 kali lipat",
      "4 kali lipat",
      "1/2 kali lipat",
      "1/4 kali lipat",
    ],
    correctIndex: 2,
    explanation:
      "Margin of Error (MOE) = z · (σ / √n), artinya MOE berbanding terbalik dengan √n. Agar MOE menjadi 1/2 kali semula, √n harus menjadi 2 kali semula, sehingga n harus diperbesar 2² = 4 kali lipat.",
    reference: "Presisi Estimasi & Ukuran Sampel",
  },
  {
    id: "stat-13",
    category: "statistika-dasar",
    subtopic: "Simpangan Kuartil",
    difficulty: "mudah",
    question:
      "Diberikan data terurut: 10, 14, 18, 22, 26, 30, 34. Nilai simpangan kuartil (jangkauan semi-interkuartil) dari data tersebut adalah...",
    options: ["4", "6", "8", "12", "16"],
    correctIndex: 2,
    explanation:
      "Dengan n = 7, Q₁ berada pada data ke-(7+1)/4 = 2 yaitu 14, dan Q₃ berada pada data ke-3(7+1)/4 = 6 yaitu 30. Simpangan kuartil Qd = (Q₃ − Q₁) / 2 = (30 − 14) / 2 = 8.",
    reference: "Ukuran Penyebaran Kuartil",
  },
  {
    id: "stat-14",
    category: "statistika-dasar",
    subtopic: "Rata-rata Harmonik",
    difficulty: "sedang",
    question:
      "Seorang petugas survei menempuh perjalanan pulang-pergi pada rute yang sama: saat berangkat berkecepatan rata-rata 40 km/jam dan saat pulang 60 km/jam. Rata-rata kecepatan keseluruhan perjalanan (rata-rata harmonik) adalah...",
    options: ["45 km/jam", "48 km/jam", "50 km/jam", "52 km/jam", "54 km/jam"],
    correctIndex: 1,
    explanation:
      "Untuk jarak tempuh yang sama, rata-rata kecepatan menggunakan rata-rata harmonik: H = 2ab / (a + b) = (2 × 40 × 60) / (40 + 60) = 4.800 / 100 = 48 km/jam.",
    reference: "Ukuran Pemusatan Laju",
  },
  {
    id: "stat-15",
    category: "statistika-dasar",
    subtopic: "Sifat Pergeseran Data",
    difficulty: "mudah",
    question:
      "Apabila seluruh nilai dalam suatu gugus data numerik ditambah dengan konstanta positif 15, maka ukuran statistik di bawah ini yang NILAINYA TETAP (tidak berubah) adalah...",
    options: [
      "Mean dan Median",
      "Modus dan Kuartil Pertama",
      "Simpangan Baku dan Varians",
      "Median dan Desil Ke-8",
      "Nilai Minimum dan Maksimum",
    ],
    correctIndex: 2,
    explanation:
      "Menambah seluruh observasi dengan konstanta c hanya menggeser pusat/posisi data (Mean, Median, Modus, Kuartil, Min, Maks ikut bertambah c), tetapi jarak antar-titik data tidak berubah sehingga Simpangan Baku, Varians, Range, dan IQR bernilai tetap.",
    reference: "Sifat Ukuran Lokasi vs Dispersi",
  },
  {
    id: "prob-14",
    category: "probabilitas",
    subtopic: "Distribusi Sampling Rata-rata",
    difficulty: "sedang",
    question:
      "Suatu populasi memiliki rata-rata μ = 60 dan simpangan baku σ = 12. Jika diambil sampel acak berukuran n = 36 dan diperoleh rata-rata sampel X̄ = 63, maka skor Z untuk rata-rata sampel tersebut adalah...",
    options: ["0,25", "1,00", "1,25", "1,50", "2,00"],
    correctIndex: 3,
    explanation:
      "Standard error rata-rata sampel SE = σ / √n = 12 / √36 = 12 / 6 = 2. Maka Z = (X̄ − μ) / SE = (63 − 60) / 2 = 3 / 2 = 1,50.",
    reference: "Distribusi Sampling Mean",
  },
  {
    id: "prob-15",
    category: "probabilitas",
    subtopic: "Peluang Komplemen",
    difficulty: "mudah",
    question:
      "Dua sistem verifikasi data bekerja secara independen dengan peluang masing-masing gagal sebesar 0,2 dan 0,3. Peluang bahwa MINIMAL SATU sistem berhasil melakukan verifikasi adalah...",
    options: ["0,06", "0,50", "0,56", "0,88", "0,94"],
    correctIndex: 4,
    explanation:
      "Gunakan hukum komplemen: P(minimal 1 berhasil) = 1 − P(keduanya gagal) = 1 − (0,2 × 0,3) = 1 − 0,06 = 0,94.",
    reference: "Peluang Komplemen Kejadian Bebas",
  },
  {
    id: "prob-16",
    category: "probabilitas",
    subtopic: "Ekspektasi Peubah Seragam Diskrit",
    difficulty: "mudah",
    question:
      "Sebuah dadu setimbang bermata 1 hingga 6 dilempar satu kali. Nilai harapan (ekspektasi matematis) dari mata dadu yang muncul adalah...",
    options: ["3,0", "3,2", "3,5", "4,0", "4,5"],
    correctIndex: 2,
    explanation:
      "Setiap angka 1..6 memiliki peluang 1/6, sehingga E(X) = (1 + 2 + 3 + 4 + 5 + 6) / 6 = 21 / 6 = 3,5.",
    reference: "Ekspektasi Distribusi Seragam Diskrit",
  },
  {
    id: "inf-14",
    category: "inferensial",
    subtopic: "Rancangan Acak Lengkap (RAL)",
    difficulty: "sedang",
    question:
      "Dalam rancangan percobaan (Design of Experiment), Rancangan Acak Lengkap (RAL / Completely Randomized Design) paling tepat dipilih ketika...",
    options: [
      "Unit percobaan memiliki dua sumber keragaman heterogen yang saling tegak lurus",
      "Unit percobaan relatif homogen dan hanya menguji satu faktor perlakuan",
      "Data tidak berdistribusi normal dan berskala nominal",
      "Variabel prediktor mengalami multikolinearitas tinggi",
      "Jumlah perlakuan selalu lebih banyak daripada unit percobaan",
    ],
    correctIndex: 1,
    explanation:
      "RAL digunakan apabila kondisi seluruh satuan percobaan bersifat homogen (seragam) dan hanya menguji satu faktor perlakuan, sehingga pengacakan dilakukan langsung pada seluruh unit tanpa pengelompokan (blocking).",
    reference: "Kisi-kisi KemenPANRB: Rancangan Percobaan",
  },
  {
    id: "inf-15",
    category: "inferensial",
    subtopic: "Rancangan Acak Kelompok (RAK)",
    difficulty: "sulit",
    question:
      "Sebuah percobaan menggunakan Rancangan Acak Kelompok (RAK / RCBD) untuk menguji p = 4 perlakuan dengan k = 5 kelompok/blok (total 20 unit percobaan). Derajat bebas galat (error) pada tabel ANOVA RAK tersebut adalah...",
    options: ["3", "4", "12", "15", "19"],
    correctIndex: 2,
    explanation:
      "Pada RAK, total df = pk − 1 = 19, dengan df perlakuan = p − 1 = 3, df kelompok = k − 1 = 4, dan df galat = (p − 1)(k − 1) = (4 − 1)(5 − 1) = 3 × 4 = 12.",
    reference: "Rancangan Percobaan: RAK",
  },
  {
    id: "inf-16",
    category: "inferensial",
    subtopic: "Komponen Deret Waktu (Time Series)",
    difficulty: "mudah",
    question:
      "Pola pergerakan data deret waktu (time series) yang berulang secara periodik dalam rentang satu tahun kalender, seperti lonjakan harga komoditas setiap menjelang Hari Raya atau musim panen, merupakan komponen...",
    options: [
      "Tren sekuler (Secular Trend)",
      "Variasi musiman (Seasonal Variation)",
      "Variasi siklis (Cyclical Variation)",
      "Gerakan acak (Irregular)",
      "Stasioneritas ragam",
    ],
    correctIndex: 1,
    explanation:
      "Komponen Musiman (Seasonal) adalah pola fluktuasi teratur yang berulang dalam periode 1 tahun atau kurang (harian, bulanan, triwulanan). Siklis berlangsung jangka panjang multi-tahun (>1 tahun) terkait siklus bisnis/ekonomi.",
    reference: "Analisis Deret Waktu (Time Series)",
  },
  {
    id: "inf-17",
    category: "inferensial",
    subtopic: "Peramalan Moving Average",
    difficulty: "mudah",
    question:
      "Diketahui data indeks produksi bulanan berturut-turut untuk bulan 1 sampai 5 adalah: 10, 12, 14, 16, 18. Menggunakan metode Simple Moving Average 3-periode (MA-3), nilai ramalan untuk bulan ke-6 adalah...",
    options: ["14", "15", "16", "17", "18"],
    correctIndex: 2,
    explanation:
      "Metode MA-3 mengambil rata-rata 3 periode terakhir (bulan ke-3, ke-4, ke-5): (14 + 16 + 18) / 3 = 48 / 3 = 16.",
    reference: "Metode Peramalan Deret Waktu",
  },
  {
    id: "inf-18",
    category: "inferensial",
    subtopic: "Uji Autokorelasi Durbin-Watson",
    difficulty: "sedang",
    question:
      "Dalam regresi data deret waktu menggunakan uji Durbin-Watson (DW) yang bernilai antara 0 hingga 4, indikasi bahwa model terbebas dari masalah autokorelasi residual adalah apabila nilai statistik DW berada di sekitar...",
    options: ["0", "0,5", "1,0", "2,0", "4,0"],
    correctIndex: 3,
    explanation:
      "Statistik Durbin-Watson mendekati 2 (DW ≈ 2(1 − ρ) saat ρ ≈ 0) menandakan tidak ada autokorelasi. Nilai mendekati 0 mengindikasikan autokorelasi positif, sedangkan mendekati 4 mengindikasikan autokorelasi negatif.",
    reference: "Diagnostik Regresi Deret Waktu",
  },
  // ================= TAMBAHAN FR SKB & KISI-KISI: STATISTIKA DASAR (+15 = 30) =================
  {
    id: "stat-16",
    category: "statistika-dasar",
    subtopic: "Z-Score & Perbandingan Antar-Distribusi",
    difficulty: "sedang",
    question:
      "Di Provinsi A, rata-rata pengeluaran konsumsi per kapita adalah Rp1.400.000 dengan simpangan baku Rp200.000. Di Provinsi B, rata-ratanya Rp1.200.000 dengan simpangan baku Rp150.000. Jika Rumah Tangga X di Provinsi A berpenghasilan setara pengeluaran Rp1.700.000 dan Rumah Tangga Y di Provinsi B Rp1.500.000, pernyataan yang benar berdasarkan skor baku (Z-score) adalah...",
    options: [
      "Rumah Tangga X memiliki posisi relatif lebih tinggi (Z = 2,0 vs 1,5)",
      "Rumah Tangga Y memiliki posisi relatif lebih tinggi (Z = 2,0 vs 1,5)",
      "Keduanya memiliki posisi relatif yang sama persis (Z = 1,5)",
      "Rumah Tangga X lebih tinggi karena selisih nominalnya lebih besar",
      "Tidak dapat dibandingkan karena standar deviasinya berbeda",
    ],
    correctIndex: 1,
    explanation:
      "Z_X = (1.700.000 − 1.400.000) / 200.000 = 300.000 / 200.000 = 1,5. Z_Y = (1.500.000 − 1.200.000) / 150.000 = 300.000 / 150.000 = 2,0. Jadi posisi relatif Rumah Tangga Y di daerahnya lebih tinggi.",
    reference: "Standarisasi Data & Z-Score",
  },
  {
    id: "stat-17",
    category: "statistika-dasar",
    subtopic: "Desil & Kuintil Data Sosial Ekonomi",
    difficulty: "mudah",
    question:
      "Dalam basis data pensasaran kemiskinan dan analisis distribusi pengeluaran Susenas, populasi rumah tangga diurutkan dari pengeluaran terendah ke tertinggi lalu dibagi menjadi 10 kelompok beranggotakan sama banyak (masing-masing 10%). Kelompok pertama (10% termiskin) disebut...",
    options: [
      "Kuartil 1",
      "Kuintil 1",
      "Desil 1",
      "Persentil 1",
      "Median Bawah",
    ],
    correctIndex: 2,
    explanation:
      "Desil membagi data terurut menjadi 10 bagian sama besar (masing-masing 10%). Kuintil membagi menjadi 5 bagian (masing-masing 20%), Kuartil menjadi 4 bagian (25%), dan Persentil menjadi 100 bagian (1%).",
    reference: "Statistika Deskriptif & Distribusi Pengeluaran",
  },
  {
    id: "stat-18",
    category: "statistika-dasar",
    subtopic: "Sifat Minimum Mean vs Median",
    difficulty: "sedang",
    question:
      "Untuk suatu gugus data numerik x₁, x₂, ..., xₙ, nilai konstanta c yang meminimumkan jumlah kuadrat simpangan Σ(xᵢ − c)² dan nilai c yang meminimumkan jumlah simpangan mutlak Σ|xᵢ − c| secara berturut-turut adalah...",
    options: [
      "Median dan Mean",
      "Modus dan Median",
      "Mean dan Median",
      "Mean dan Modus",
      "Midrange dan Mean",
    ],
    correctIndex: 2,
    explanation:
      "Secara kalkulus dan optimasi, jumlah kuadrat deviasi Σ(xᵢ − c)² mencapai minimum pada c = Mean (rata-rata hitung), sedangkan jumlah jarak mutlak Σ|xᵢ − c| mencapai minimum pada c = Median.",
    reference: "Sifat Matematis Ukuran Pemusatan",
  },
  {
    id: "stat-19",
    category: "statistika-dasar",
    subtopic: "Histogram vs Diagram Batang",
    difficulty: "mudah",
    question:
      "Perbedaan prinsip penyajian antara Histogram dan Diagram Batang (Bar Chart) adalah...",
    options: [
      "Batang-batang Histogram berhimpitan tanpa celah untuk data kontinu, sedangkan Diagram Batang memiliki celah untuk data kategorik.",
      "Histogram hanya memakai persen, sedangkan Diagram Batang hanya memakai frekuensi absolut.",
      "Diagram Batang wajib diurutkan dari nilai terkecil ke terbesar, sedangkan Histogram tidak.",
      "Histogram untuk variabel nominal, sedangkan Diagram Batang untuk variabel rasio.",
      "Tidak ada perbedaan; keduanya istilah yang dapat saling dipertukarkan.",
    ],
    correctIndex: 0,
    explanation:
      "Histogram menggambarkan distribusi frekuensi variabel numerik/kontinu berinterval kelas sehingga persegi panjang saling menempel (tepi kelas berlanjut). Diagram Batang menggambarkan frekuensi kategori terpisah (nominal/ordinal) sehingga antar-batang diberi jarak.",
    reference: "Penyajian Data Statistika",
  },
  {
    id: "stat-20",
    category: "statistika-dasar",
    subtopic: "Ogive & Frekuensi Kumulatif",
    difficulty: "mudah",
    question:
      "Untuk menentukan persentase rumah tangga yang memiliki pengeluaran di bawah suatu ambang batas tertentu secara grafis dari tabel distribusi frekuensi berkelompok, grafik yang paling sesuai digunakan adalah...",
    options: [
      "Diagram Lingkaran (Pie Chart)",
      "Poligon Frekuensi Relatif",
      "Ogive (Kurva Frekuensi Kumulatif)",
      "Scatter Plot",
      "Diagram Dahan dan Daun",
    ],
    correctIndex: 2,
    explanation:
      "Ogive memplot tepi atas kelas terhadap frekuensi kumulatif (atau persentase kumulatif), sehingga sangat efektif untuk membaca proporsi observasi 'kurang dari' atau 'lebih dari' nilai tertentu.",
    reference: "Penyajian Data Berkelompok",
  },
  {
    id: "stat-21",
    category: "statistika-dasar",
    subtopic: "Kurtosis (Keruncingan Distribusi)",
    difficulty: "sedang",
    question:
      "Suatu distribusi data memiliki ekor yang lebih tebal dan puncak lebih runcing daripada distribusi Normal baku (excess kurtosis > 0). Bentuk distribusi tersebut dinamakan...",
    options: [
      "Platikurtik",
      "Mesokurtik",
      "Leptokurtik",
      "Simetris Bimodal",
      "Negatively Skewed",
    ],
    correctIndex: 2,
    explanation:
      "Mesokurtik adalah keruncingan normal (kurtosis = 3, excess = 0). Leptokurtik berarti lebih runcing dan berekor tebal (excess > 0). Platikurtik berarti lebih datar dan berekor tipis (excess < 0).",
    reference: "Momen Keempat & Bentuk Distribusi",
  },
  {
    id: "stat-22",
    category: "statistika-dasar",
    subtopic: "Mean Data Berkelompok",
    difficulty: "mudah",
    question:
      "Tabel usia pekerja menunjukkan kelas 20–29 tahun (f = 10), 30–39 tahun (f = 20), dan 40–49 tahun (f = 10). Taksiran nilai rata-rata (mean) usia pekerja tersebut adalah...",
    options: [
      "30,0 tahun",
      "33,5 tahun",
      "34,5 tahun",
      "35,0 tahun",
      "36,5 tahun",
    ],
    correctIndex: 2,
    explanation:
      "Titik tengah tiap kelas berturut-turut: 24,5; 34,5; dan 44,5. Mean = (10×24,5 + 20×34,5 + 10×44,5) / 40 = (245 + 690 + 445) / 40 = 1380 / 40 = 34,5 tahun.",
    reference: "Ukuran Pemusatan Data Berkelompok",
  },
  {
    id: "stat-23",
    category: "statistika-dasar",
    subtopic: "Modus Data Berkelompok",
    difficulty: "sedang",
    question:
      "Pada tabel distribusi frekuensi pendapatan berkelompok: kelas 2–4 juta (f = 8), kelas 4–6 juta (f = 18), dan kelas 6–8 juta (f = 10) dengan batas kelas kontinu. Taksiran nilai Modus adalah...",
    options: [
      "Rp4,89 juta",
      "Rp5,11 juta",
      "Rp5,25 juta",
      "Rp5,33 juta",
      "Rp5,50 juta",
    ],
    correctIndex: 1,
    explanation:
      "Kelas modus berada pada frekuensi terbesar yaitu 4–6 juta (L = 4, p = 2, d₁ = 18 − 8 = 10, d₂ = 18 − 10 = 8). Mo = L + p × [d₁ / (d₁ + d₂)] = 4 + 2 × (10 / 18) = 4 + 1,111 = Rp5,11 juta.",
    reference: "Ukuran Pemusatan Data Berkelompok",
  },
  {
    id: "stat-24",
    category: "statistika-dasar",
    subtopic: "Hubungan Empiris Skewness Pearson",
    difficulty: "sedang",
    question:
      "Pada distribusi yang sedikit miring (moderately skewed), berlaku hubungan empiris Pearson: Mean − Modus ≈ 3 × (Mean − Median). Jika diketahui Mean = 60 dan Median = 57, maka taksiran Modus distribusi tersebut adalah...",
    options: ["51", "53", "54", "55", "58"],
    correctIndex: 0,
    explanation:
      "Mean − Modus ≈ 3 × (60 − 57) = 9, sehingga Modus ≈ 60 − 9 = 51.",
    reference: "Hubungan Empiris Pemusatan Data",
  },
  {
    id: "stat-25",
    category: "statistika-dasar",
    subtopic: "Rata-rata Tertimbang (Weighted Mean)",
    difficulty: "mudah",
    question:
      "Sebuah kabupaten memiliki 3 wilayah: Wilayah Barat (rata-rata pengeluaran Rp1,2 juta; bobot populasi 50%), Wilayah Tengah (Rp1,5 juta; bobot 30%), dan Wilayah Timur (Rp2,0 juta; bobot 20%). Rata-rata pengeluaran kabupaten tersebut adalah...",
    options: [
      "Rp1,42 juta",
      "Rp1,45 juta",
      "Rp1,50 juta",
      "Rp1,55 juta",
      "Rp1,57 juta",
    ],
    correctIndex: 1,
    explanation:
      "Weighted Mean = (0,50 × 1,2) + (0,30 × 1,5) + (0,20 × 2,0) = 0,60 + 0,45 + 0,40 = Rp1,45 juta.",
    reference: "Ukuran Pemusatan Tertimbang",
  },
  {
    id: "stat-26",
    category: "statistika-dasar",
    subtopic: "Indeks Rantai (Chain Index)",
    difficulty: "sulit",
    question:
      "Jika Indeks Harga tahun 2024 terhadap 2023 adalah 105, dan Indeks Harga tahun 2025 terhadap 2024 adalah 110, maka Indeks Berantai tahun 2025 dengan tahun dasar 2023 = 100 adalah...",
    options: ["107,5", "115,0", "115,5", "116,0", "121,0"],
    correctIndex: 2,
    explanation:
      "Indeks berantai dihitung dengan mengalikan indeks tautan: I_(2025/2023) = (105 × 110) / 100 = 115,5.",
    reference: "Angka Indeks Ekonomi",
  },
  {
    id: "stat-27",
    category: "statistika-dasar",
    subtopic: "Bias Indeks Laspeyres vs Paasche",
    difficulty: "sedang",
    question:
      "Ketika harga suatu komoditas melonjak tajam, konsumen cenderung mengurangi pembelian komoditas tersebut dan beralih ke barang substitusi yang lebih murah. Akibat mengabaikan perubahan keranjang konsumsi tersebut, Indeks Harga Laspeyres cenderung bersifat...",
    options: [
      "Underestimate terhadap kenaikan biaya hidup sebenarnya",
      "Overestimate terhadap kenaikan biaya hidup sebenarnya",
      "Selalu sama persis dengan Indeks Paasche",
      "Selalu bernilai lebih kecil dari 100",
      "Bebas dari pengaruh tahun dasar",
    ],
    correctIndex: 1,
    explanation:
      "Indeks Laspeyres mengunci bobot kuantitas pada tahun dasar (Q₀) sebelum harga naik. Karena tidak memperhitungkan substitusi konsumen ke barang lebih murah, Laspeyres cenderung melebih-lebihkan (overestimate) kenaikan biaya hidup, sedangkan Paasche cenderung underestimate.",
    reference: "Teori Angka Indeks",
  },
  {
    id: "stat-28",
    category: "statistika-dasar",
    subtopic: "Identifikasi Skala Pengukuran (Kasus Khusus)",
    difficulty: "mudah",
    question:
      "Dalam kuesioner evaluasi layanan statistik BPS, responden diminta memilih tingkat kepuasan: 1 = Sangat Tidak Puas, 2 = Tidak Puas, 3 = Cukup, 4 = Puas, 5 = Sangat Puas (Skala Likert murni), serta mengisi Kode Wilayah Provinsi (misal '33' untuk Jawa Tengah). Skala pengukuran kedua data tersebut berturut-turut adalah...",
    options: [
      "Interval dan Nominal",
      "Ordinal dan Nominal",
      "Ordinal dan Ordinal",
      "Rasio dan Nominal",
      "Interval dan Interval",
    ],
    correctIndex: 1,
    explanation:
      "Pilihan kategori kepuasan memiliki urutan tingkatan namun jarak antar-kategori belum tentu identik secara kuantitatif sehingga berskala Ordinal. Kode wilayah '33' hanya sebagai label identitas geografis tanpa makna urutan besaran sehingga berskala Nominal.",
    reference: "Klasifikasi Skala Data Survei",
  },
  {
    id: "stat-29",
    category: "statistika-dasar",
    subtopic: "Trimmed Mean untuk Mengatasi Outlier",
    difficulty: "sedang",
    question:
      "Diketahui 10 data terurut: 2, 5, 6, 7, 8, 9, 10, 11, 12, 80. Untuk meredam pengaruh nilai ekstrem tanpa langsung memakainya atau menebak median saja, seorang statistisi menghitung 10% Trimmed Mean (memangkas 10% data terendah dan 10% tertinggi). Nilai 10% Trimmed Mean tersebut adalah...",
    options: ["7,5", "8,0", "8,5", "9,0", "15,0"],
    correctIndex: 2,
    explanation:
      "10% dari 10 data adalah 1 observasi di ujung kiri (2) dan 1 observasi di ujung kanan (80). Sisa 8 data: 5 + 6 + 7 + 8 + 9 + 10 + 11 + 12 = 68. Maka Trimmed Mean = 68 / 8 = 8,5.",
    reference: "Statistika Robust & Pemusatan Data",
  },
  {
    id: "stat-30",
    category: "statistika-dasar",
    subtopic: "Transformasi Koefisien Variasi",
    difficulty: "sulit",
    question:
      "Sebuah gugus data positif memiliki rata-rata 40 dan simpangan baku 8 (sehingga Koefisien Variasi = 20%). Jika seluruh nilai data dikalikan 2 (tanpa ditambah konstanta), maka Koefisien Variasi yang baru adalah...",
    options: ["10%", "20%", "40%", "80%", "Tidak dapat ditentukan"],
    correctIndex: 1,
    explanation:
      "Ketika seluruh data dikali konstanta positif a = 2, rata-rata menjadi 2×40 = 80 dan simpangan baku juga menjadi 2×8 = 16. Akibatnya KV baru = (16 / 80) × 100% = 20% (invarian terhadap perubahan skala satuan!).",
    reference: "Sifat Ukuran Penyebaran",
  },
  // ================= TAMBAHAN FR SKB & KISI-KISI: PROBABILITAS (+14 = 30) =================
  {
    id: "prob-17",
    category: "probabilitas",
    subtopic: "Distribusi Hipergeometrik (Hitung Eksak)",
    difficulty: "sulit",
    question:
      "Sebuah kotak arsip berisi 8 dokumen survei: 3 dokumen berkategori 'Belum Lengkap' dan 5 dokumen 'Lengkap'. Jika petugas pengawas mengambil 2 dokumen secara acak TANPA pengembalian, peluang tepat 1 dokumen berkategori 'Belum Lengkap' adalah...",
    options: ["15/56", "15/28", "3/8", "9/64", "21/28"],
    correctIndex: 1,
    explanation:
      "Menggunakan Distribusi Hipergeometrik: P(X=1) = [C(3,1) × C(5,1)] / C(8,2) = (3 × 5) / 28 = 15/28.",
    reference: "Distribusi Peluang Diskrit",
  },
  {
    id: "prob-18",
    category: "probabilitas",
    subtopic: "Distribusi Geometrik",
    difficulty: "sedang",
    question:
      "Peluang seorang petugas lapangan berhasil menemui kepala rumah tangga pada satu kali kunjungan adalah p = 0,4 (independen antar-kunjungan). Peluang petugas tersebut BARU berhasil pada kunjungan ke-3 adalah...",
    options: ["0,064", "0,096", "0,144", "0,216", "0,432"],
    correctIndex: 2,
    explanation:
      "Menggunakan Distribusi Geometrik: gagal pada kunjungan 1 dan 2, lalu berhasil pada ke-3. P(X = 3) = (1 − 0,4)² × 0,4 = (0,6)² × 0,4 = 0,36 × 0,4 = 0,144.",
    reference: "Distribusi Geometrik",
  },
  {
    id: "prob-19",
    category: "probabilitas",
    subtopic: "Peluang Bersyarat Tabel Kontingensi",
    difficulty: "sedang",
    question:
      "Dari 200 responden survei: 120 berdomisili di perkotaan (30 di antaranya bekerja di sektor pertanian) dan 80 di perdesaan (50 bekerja di sektor pertanian). Jika seorang responden dipilih acak dan diketahui bekerja di sektor pertanian, peluang ia berdomisili di perdesaan adalah...",
    options: ["3/8", "5/8", "5/20", "3/5", "8/20"],
    correctIndex: 1,
    explanation:
      "Total pekerja pertanian = 30 + 50 = 80 orang. Dari 80 orang tersebut, yang tinggal di perdesaan berjumlah 50. Maka P(Perdesaan | Pertanian) = 50 / 80 = 5/8.",
    reference: "Peluang Bersyarat",
  },
  {
    id: "prob-20",
    category: "probabilitas",
    subtopic: "Teorema Bayes (Kontrol Kualitas Data)",
    difficulty: "sulit",
    question:
      "Proses entri data dilakukan oleh Tim A (60% berkas, tingkat salah entri 2%) dan Tim B (40% berkas, tingkat salah entri 5%). Jika ditemukan 1 berkas yang salah entri, peluang berkas tersebut dikerjakan oleh Tim B adalah...",
    options: ["10/32", "12/32", "20/32", "22/32", "2/5"],
    correctIndex: 2,
    explanation:
      "P(Salah) = (0,60 × 0,02) + (0,40 × 0,05) = 0,012 + 0,020 = 0,032. Dengan Teorema Bayes, P(Tim B | Salah) = 0,020 / 0,032 = 20 / 32 (atau 5/8 = 0,625).",
    reference: "Teorema Bayes",
  },
  {
    id: "prob-21",
    category: "probabilitas",
    subtopic: "Aturan Empiris Distribusi Normal",
    difficulty: "mudah",
    question:
      "Nilai skor ujian berdistribusi Normal dengan rata-rata 75 dan simpangan baku 5. Persentase peserta yang memperoleh skor antara 65 hingga 85 (rentang μ ± 2σ) mendekati...",
    options: ["68,3%", "80,0%", "90,0%", "95,4%", "99,7%"],
    correctIndex: 3,
    explanation:
      "Rentang 65 sampai 85 sama dengan 75 ± 2(5) yaitu μ ± 2σ. Berdasarkan aturan empiris Normal (68–95–99,7), sekitar 95,44% observasi berada di dalam μ ± 2σ.",
    reference: "Sifat Kurva Normal",
  },
  {
    id: "prob-22",
    category: "probabilitas",
    subtopic: "Kovarians & Varians Tak Bebas",
    difficulty: "sulit",
    question:
      "Diketahui dua peubah acak X dan Y TIDAK saling bebas, dengan Var(X) = 9, Var(Y) = 16, dan Cov(X, Y) = 6. Berapakah nilai Var(X − Y)?",
    options: ["7", "13", "25", "31", "37"],
    correctIndex: 1,
    explanation:
      "Untuk peubah tak bebas: Var(X − Y) = Var(X) + Var(Y) − 2·Cov(X, Y) = 9 + 16 − 2(6) = 25 − 12 = 13.",
    reference: "Aljabar Peubah Acak Multivariat",
  },
  {
    id: "prob-23",
    category: "probabilitas",
    subtopic: "Pendekatan Poisson terhadap Binomial",
    difficulty: "sedang",
    question:
      "Peluang sebuah halaman kuesioner memiliki salah cetak sangat kecil yakni p = 0,005. Dalam satu bundel berisi n = 400 halaman, parameter rata-rata λ yang tepat untuk mengaproksimasi jumlah halaman salah cetak dengan Distribusi Poisson adalah...",
    options: ["0,5", "1,0", "2,0", "4,0", "20,0"],
    correctIndex: 2,
    explanation:
      "Ketika n besar dan p sangat kecil (np moderat), Binomial(n, p) dapat didekati dengan Poisson(λ = n × p). Di sini λ = 400 × 0,005 = 2,0.",
    reference: "Aproksimasi Distribusi Peluang",
  },
  {
    id: "prob-24",
    category: "probabilitas",
    subtopic: "Sifat Aditif Distribusi Poisson",
    difficulty: "sedang",
    question:
      "Banyaknya kesalahan input dari Petugas 1 berdistribusi X₁ ~ Poisson(3) dan dari Petugas 2 berdistribusi X₂ ~ Poisson(5) secara independen. Distribusi jumlah total kesalahan X₁ + X₂ adalah...",
    options: [
      "Poisson(4)",
      "Poisson(8)",
      "Poisson(15)",
      "Normal(8, 15)",
      "Binomial(8, 0,5)",
    ],
    correctIndex: 1,
    explanation:
      "Berdasarkan sifat reproduktif (aditif) distribusi Poisson: jika X₁ ~ Poisson(λ₁) dan X₂ ~ Poisson(λ₂) independen, maka X₁ + X₂ ~ Poisson(λ₁ + λ₂) = Poisson(3 + 5) = Poisson(8).",
    reference: "Sifat Reproduktif Distribusi",
  },
  {
    id: "prob-25",
    category: "probabilitas",
    subtopic: "Distribusi Eksponensial (Memoryless)",
    difficulty: "sedang",
    question:
      "Jika banyaknya kedatangan responden ke posko pendataan per jam mengikuti proses Poisson dengan laju rata-rata λ = 4 orang/jam, maka rata-rata waktu tunggu antar-kedatangan mengikuti Distribusi Eksponensial dengan nilai harapan...",
    options: [
      "4 jam",
      "2 jam",
      "1 jam",
      "15 menit (0,25 jam)",
      "10 menit (0,17 jam)",
    ],
    correctIndex: 3,
    explanation:
      "Jika laju kedatangan Poisson adalah λ = 4 per jam, maka waktu antar-kejadian X ~ Eksponensial(λ) memiliki nilai harapan E(X) = 1/λ = 1/4 jam = 15 menit.",
    reference: "Proses Poisson & Distribusi Eksponensial",
  },
  {
    id: "prob-26",
    category: "probabilitas",
    subtopic: "Distribusi Uniform Kontinu",
    difficulty: "mudah",
    question:
      "Waktu keterlambatan pengiriman berkas berdistribusi Seragam Kontinu X ~ Uniform(0, 20) menit. Peluang berkas mengalami keterlambatan antara 6 hingga 11 menit adalah...",
    options: ["0,20", "0,25", "0,30", "0,40", "0,55"],
    correctIndex: 1,
    explanation:
      "Pada Uniform(a, b), P(c < X < d) = (d − c) / (b − a) = (11 − 6) / (20 − 0) = 5 / 20 = 0,25.",
    reference: "Distribusi Kontinu",
  },
  {
    id: "prob-27",
    category: "probabilitas",
    subtopic: "Hubungan Z², Chi-Square, t, dan F",
    difficulty: "sulit",
    question:
      "Jika Z adalah peubah acak Normal Baku N(0, 1) dan t adalah peubah Student-t dengan derajat bebas ν = 10, pernyataan yang selalu benar secara teoretis adalah...",
    options: [
      "Z² ~ χ² dengan df = 1, dan t² ~ F dengan df₁ = 1, df₂ = 10",
      "Z² ~ χ² dengan df = 2, dan t² ~ χ² dengan df = 10",
      "Z ~ F(1, 1) dan t ~ N(0, 10)",
      "Z² berdistribusi Normal Baku N(0, 1)",
      "t² tidak pernah bernilai positif",
    ],
    correctIndex: 0,
    explanation:
      "Kuadrat dari satu peubah Normal Baku berdistribusi Chi-Square dengan df = 1 (Z² ~ χ²₁). Sedangkan kuadrat dari statistik t dengan df = ν identik dengan distribusi F dengan df pembilang = 1 dan df penyebut = ν (t²_ν ~ F_(1,ν)).",
    reference: "Distribusi Sampling Turunan",
  },
  {
    id: "prob-28",
    category: "probabilitas",
    subtopic: "Kombinatorika Pembentukan Tim Lapangan",
    difficulty: "sedang",
    question:
      "Tersedia 5 kandidat PML dan 6 kandidat PPL. Akan dibentuk satu tim survei yang terdiri atas tepat 1 PML dan 3 PPL. Berapa banyak variasi susunan tim berbeda yang dapat dibentuk?",
    options: ["25", "60", "80", "100", "120"],
    correctIndex: 3,
    explanation:
      "Banyak cara memilih 1 PML dari 5 = C(5,1) = 5. Banyak cara memilih 3 PPL dari 6 = C(6,3) = (6×5×4)/(3×2×1) = 20. Total kombinasi = 5 × 20 = 100.",
    reference: "Kombinatorika Terapan",
  },
  {
    id: "prob-29",
    category: "probabilitas",
    subtopic: "Hukum Peluang Total",
    difficulty: "sedang",
    question:
      "Sebuah survei didistribusikan ke 30% rumah tangga kota dan 70% rumah tangga desa. Tingkat keberhasilan wawancara pada kunjungan pertama di kota adalah 60% dan di desa 80%. Peluang seorang responden terpilih acak berhasil diwawancarai pada kunjungan pertama adalah...",
    options: ["0,66", "0,70", "0,72", "0,74", "0,78"],
    correctIndex: 3,
    explanation:
      "Menggunakan Hukum Peluang Total: P(Berhasil) = P(Kota)·P(Berhasil|Kota) + P(Desa)·P(Berhasil|Desa) = (0,30 × 0,60) + (0,70 × 0,80) = 0,18 + 0,56 = 0,74.",
    reference: "Hukum Peluang Total",
  },
  {
    id: "prob-30",
    category: "probabilitas",
    subtopic: "Peluang Gabungan Dua Kejadian Umum",
    difficulty: "mudah",
    question:
      "Diketahui peluang seorang peserta lulus subtes Teori adalah P(A) = 0,70, peluang lulus subtes Praktik adalah P(B) = 0,60, dan peluang lulus keduanya P(A ∩ B) = 0,45. Berapakah peluang peserta tersebut TIDAK lulus satu pun dari kedua subtes itu?",
    options: ["0,10", "0,15", "0,20", "0,25", "0,85"],
    correctIndex: 1,
    explanation:
      "P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 0,70 + 0,60 − 0,45 = 0,85. Maka peluang tidak lulus keduanya adalah komplemennya: 1 − 0,85 = 0,15.",
    reference: "Aksioma Peluang",
  },
  // ================= TAMBAHAN FR SKB & KISI-KISI: INFERENSIAL & MULTIVARIAT (+12 = 30) =================
  {
    id: "inf-19",
    category: "inferensial",
    subtopic: "Analisis Jalur (Path Analysis — Pengaruh Tidak Langsung)",
    difficulty: "sedang",
    question:
      "Dalam model Analisis Jalur (Path Analysis) dengan variabel eksogen Pendidikan (X), variabel mediasi Produktivitas (M), dan variabel endogen Pendapatan (Y), diketahui koefisien jalur p_(MX) = 0,60 dan p_(YM) = 0,50, serta jalur langsung p_(YX) = 0,25. Berapakah besar pengaruh TIDAK LANGSUNG (indirect effect) dan pengaruh TOTAL dari X terhadap Y?",
    options: [
      "Tidak langsung = 0,30; Total = 0,55",
      "Tidak langsung = 0,15; Total = 0,40",
      "Tidak langsung = 1,10; Total = 1,35",
      "Tidak langsung = 0,30; Total = 0,30",
      "Tidak langsung = 0,25; Total = 0,85",
    ],
    correctIndex: 0,
    explanation:
      "Pengaruh tidak langsung X → M → Y = p_(MX) × p_(YM) = 0,60 × 0,50 = 0,30. Pengaruh total = Pengaruh langsung + Pengaruh tidak langsung = 0,25 + 0,30 = 0,55.",
    reference: "FR SKB BPS: Path Analysis",
  },
  {
    id: "inf-20",
    category: "inferensial",
    subtopic: "Analisis Jalur (Mediasi Penuh vs Parsial)",
    difficulty: "sulit",
    question:
      "Dalam analisis jalur, sebelum memasukkan variabel mediasi M, pengaruh X terhadap Y signifikan. Setelah M dimasukkan ke dalam model, pengaruh tidak langsung X → M → Y menjadi signifikan, sedangkan pengaruh langsung X → Y turun hingga TIDAK signifikan secara statistik. Kondisi ini menunjukkan peran M sebagai...",
    options: [
      "Variabel moderator murni",
      "Variabel mediasi penuh (full mediation)",
      "Variabel mediasi parsial (partial mediation)",
      "Variabel pengganggu (confounding tanpa efek mediasi)",
      "Pelanggaran asumsi identifikasi model",
    ],
    correctIndex: 1,
    explanation:
      "Mediasi penuh (full mediation) terjadi apabila seluruh efek X ke Y bekerja lewat M sehingga koefisien jalur langsung X → Y menjadi tidak signifikan saat M dikontrol. Jika jalur langsung masih signifikan namun nilainya mengecil, disebut mediasi parsial.",
    reference: "Analisis Jalur & Pemodelan Struktural",
  },
  {
    id: "inf-21",
    category: "inferensial",
    subtopic: "Uji t Berpasangan (Paired t-Test)",
    difficulty: "mudah",
    question:
      "Untuk menguji efektivitas pelatihan metode CAPI terhadap kecepatan wawancara petugas yang SAMA (diukur waktu pengerjaan sebelum pelatihan dan sesudah pelatihan pada 25 petugas yang identik), uji parametrik yang paling tepat adalah...",
    options: [
      "Independent Samples t-Test",
      "Paired Samples t-Test (Uji t Berpasangan)",
      "One-Way ANOVA",
      "Chi-Square Independensi",
      "Korelasi Rank Spearman",
    ],
    correctIndex: 1,
    explanation:
      "Karena dua pengukuran (sebelum dan sesudah) berasal dari subjek yang sama sehingga saling berpasangan/tidak independen, uji parametrik yang tepat adalah Paired t-Test pada selisih dᵢ = Sesudah − Sebelum.",
    reference: "Pengujian Hipotesis Dua Sampel",
  },
  {
    id: "inf-22",
    category: "inferensial",
    subtopic: "Dampak Heteroskedastisitas pada Regresi OLS",
    difficulty: "sedang",
    question:
      "Seorang statistisi mendeteksi adanya masalah heteroskedastisitas pada model regresi OLS melalui uji Breusch-Pagan / Glejser. Konsekuensi teoretis yang paling akurat atas kondisi tersebut adalah...",
    options: [
      "Koefisien dugaan OLS menjadi bias dan tidak konsisten",
      "Nilai R² otomatis menjadi nol",
      "Estimator OLS tetap tak bias dan konsisten, tetapi Standard Error tidak valid sehingga uji t dan uji F menyesatkan",
      "Menyebabkan multikolinearitas sempurna antar-variabel X",
      "Model hanya dapat diselesaikan dengan mengganti Y menjadi variabel biner",
    ],
    correctIndex: 2,
    explanation:
      "Ketika varian galat tidak konstan (heteroskedastisitas), taksiran koefisien β̂ OLS tetap tak bias (unbiased) dan konsisten, tetapi tidak lagi efisien (bukan BLUE) dan rumus standard error standar menjadi salah sehingga t-hitung/p-value tidak valid.",
    reference: "Ekonometrika & Asumsi Klasik OLS",
  },
  {
    id: "inf-23",
    category: "inferensial",
    subtopic: "R² vs Adjusted R² dalam Regresi Berganda",
    difficulty: "sedang",
    question:
      "Mengapa dalam regresi linear berganda yang membandingkan model dengan jumlah variabel independen (k) berbeda, peneliti lebih disarankan melihat Adjusted R² dibandingkan R² biasa?",
    options: [
      "Karena R² biasa nilainya dapat menjadi negatif",
      "Karena R² biasa selalu naik (atau minimal tetap) setiap ada penambahan variabel X baru meski tidak relevan, sedangkan Adjusted R² memberi penalti atas penambahan variabel yang tidak informatif",
      "Karena Adjusted R² tidak memerlukan asumsi linearitas",
      "Karena Adjusted R² mengukur koefisien korelasi biner",
      "Karena R² biasa hanya berlaku jika k = 1",
    ],
    correctIndex: 1,
    explanation:
      "Nilai R² tidak pernah turun saat variabel bebas baru ditambahkan, bahkan jika variabel tersebut acak. Adjusted R² memperhitungkan derajat bebas (n − k − 1) sehingga akan turun jika tambahan variabel baru tidak menaikkan daya jelas model secara sepadan.",
    reference: "Analisis Regresi Berganda",
  },
  {
    id: "inf-24",
    category: "inferensial",
    subtopic: "Regresi Logistik Biner & Odds Ratio",
    difficulty: "sulit",
    question:
      "Dalam pemodelan status kemiskinan rumah tangga (Y = 1 jika Miskin, Y = 0 jika Tidak Miskin) dengan Regresi Logistik Biner, diperoleh koefisien untuk variabel 'Kepala RT Tidak Tamat SD' sebesar β = 0,693 (dengan e^(0,693) ≈ 2,0). Interpretasi paling tepat adalah...",
    options: [
      "Rumah tangga tersebut pasti miskin dengan probabilitas 200%",
      "Peluang (probability) miskin meningkat persis sebesar 69,3 poin persentase",
      "Odds rumah tangga tersebut untuk berada dalam status miskin adalah sekitar 2 kali lipat dibandingkan kelompok pembanding (ceteris paribus)",
      "Pengeluaran rumah tangga turun sebesar Rp2 juta",
      "Model mengalami multikolinearitas karena Odds Ratio > 1",
    ],
    correctIndex: 2,
    explanation:
      "Pada regresi logistik, exp(β) = e^β menyatakan Odds Ratio (OR). Nilai OR = 2,0 berarti kecenderungan/odds terjadinya Y = 1 pada kategori tersebut adalah 2 kali lipat kategori referensi.",
    reference: "Analisis Peubah Ganda & Regresi Logistik",
  },
  {
    id: "inf-25",
    category: "inferensial",
    subtopic: "Membaca Tabel ANOVA",
    difficulty: "sedang",
    question:
      "Suatu eksperimen RAL membandingkan 4 perlakuan (k = 4) pada total 24 unit percobaan (N = 24). Diketahui Jumlah Kuadrat Perlakuan (JKP) = 90 dan Jumlah Kuadrat Galat (JKG) = 100. Berapakah nilai F-hitung pada tabel ANOVA tersebut?",
    options: ["3,00", "4,50", "6,00", "9,00", "18,00"],
    correctIndex: 2,
    explanation:
      "df Perlakuan = k − 1 = 4 − 1 = 3, sehingga KTP = 90 / 3 = 30. df Galat = N − k = 24 − 4 = 20, sehingga KTG = 100 / 20 = 5. Maka F-hitung = KTP / KTG = 30 / 5 = 6,00.",
    reference: "Analysis of Variance (ANOVA)",
  },
  {
    id: "inf-26",
    category: "inferensial",
    subtopic: "Rancangan Bujur Sangkar Latin (RBSL)",
    difficulty: "sedang",
    question:
      "Berbeda dari Rancangan Acak Kelompok (RAK) yang mengendalikan keragaman dari 1 arah, Rancangan Bujur Sangkar Latin (RBSL) digunakan apabila unit percobaan memiliki sumber keragaman luar dari...",
    options: [
      "Tidak ada sumber keragaman sama sekali (homogen penuh)",
      "2 arah sekaligus (misal perbedaan arah baris dan arah kolom)",
      "3 atau lebih faktor perlakuan yang diinteraksikan",
      "Data yang hanya berskala nominal",
      "Pengamatan berulang pada waktu yang tidak beraturan",
    ],
    correctIndex: 1,
    explanation:
      "RBSL membentuk blok 2 arah (baris dan kolom) dengan syarat jumlah perlakuan = jumlah baris = jumlah kolom, sehingga setiap perlakuan muncul tepat satu kali di tiap baris dan tiap kolom.",
    reference: "Rancangan Percobaan (RAL, RAK, RBSL)",
  },
  {
    id: "inf-27",
    category: "inferensial",
    subtopic: "Rancangan Faktorial & Efek Interaksi",
    difficulty: "sulit",
    question:
      "Dalam penelitian yang menguji kombinasi 3 jenis moda survei (Faktor A) dan 2 skema insentif (Faktor B) secara bersamaan, keuntungan utama menggunakan Rancangan Faktorial dibanding menguji Faktor A dan B secara terpisah adalah...",
    options: [
      "Membutuhkan jumlah total ulangan yang jauh lebih sedikit untuk tiap sel",
      "Menghapus kebutuhan akan kelompok kontrol",
      "Dapat mendeteksi dan mengukur Efek Interaksi antara Faktor A dan Faktor B",
      "Tidak memerlukan asumsi homogenitas varians galat",
      "Selalu menghasilkan p-value yang lebih kecil dari 0,01",
    ],
    correctIndex: 2,
    explanation:
      "Percobaan faktor tunggal sekaligus tidak bisa mengetahui apakah pengaruh Faktor A berubah ketika level Faktor B berubah. Rancangan Faktorial memungkinkan pengujian Efek Utama (main effects) sekaligus Efek Interaksi (A × B).",
    reference: "Rancangan Percobaan Faktorial",
  },
  {
    id: "inf-28",
    category: "inferensial",
    subtopic: "Uji Non-Parametrik Berpasangan & k-Sampel Terkait",
    difficulty: "sedang",
    question:
      "Pada data berskala ordinal atau ketika sebaran data melanggar asumsi normalitas berat, uji non-parametrik yang menjadi padanan bagi Paired t-Test (2 pengukuran berpasangan) dan Repeated Measures ANOVA (>2 pengukuran berulang pada subjek sama) berturut-turut adalah...",
    options: [
      "Mann-Whitney U dan Kruskal-Wallis",
      "Wilcoxon Signed-Rank dan Uji Friedman",
      "Spearman Rho dan Chi-Square",
      "Kolmogorov-Smirnov dan Levene Test",
      "Uji Friedman dan Wilcoxon Signed-Rank",
    ],
    correctIndex: 1,
    explanation:
      "Untuk sampel berpasangan/berulang non-parametrik: 2 kondisi memakai Wilcoxon Signed-Rank Test, sedangkan 3 atau lebih kondisi memakai Uji Friedman. (Untuk sampel independen memakai Mann-Whitney U dan Kruskal-Wallis).",
    reference: "Statistika Non-Parametrik",
  },
  {
    id: "inf-29",
    category: "inferensial",
    subtopic: "Chi-Square Goodness of Fit",
    difficulty: "sedang",
    question:
      "Seorang peneliti menguji apakah distribusi persentase mata pencaharian penduduk di suatu kecamatan masih sesuai dengan proporsi standar sensus 10 tahun lalu yang terdiri atas k = 5 kategori sektor usaha (tanpa menaksir parameter tambahan dari sampel). Derajat bebas (df) uji Chi-Square Goodness of Fit adalah...",
    options: ["1", "3", "4", "5", "8"],
    correctIndex: 2,
    explanation:
      "Pada uji Goodness of Fit (kecocokan distribusi) dengan k kategori dan 0 parameter yang ditaksir dari sampel, derajat bebasnya adalah df = k − 1 − 0 = 5 − 1 = 4.",
    reference: "Uji Kecocokan Distribusi",
  },
  {
    id: "inf-30",
    category: "inferensial",
    subtopic: "Single Exponential Smoothing (Peramalan)",
    difficulty: "sedang",
    question:
      "Pada metode Single Exponential Smoothing dengan konstanta pemulusan α = 0,2, diketahui nilai peramalan periode ke-t adalah Fₜ = 100 dan nilai aktual periode ke-t adalah Yₜ = 115. Nilai peramalan untuk periode ke-(t+1) adalah...",
    options: ["102", "103", "105", "112", "115"],
    correctIndex: 1,
    explanation:
      "Rumus Exponential Smoothing: F_(t+1) = Fₜ + α(Yₜ − Fₜ) = 100 + 0,2 × (115 − 100) = 100 + 0,2 × 15 = 100 + 3 = 103.",
    reference: "Peramalan Deret Waktu",
  },
];

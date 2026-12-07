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
];

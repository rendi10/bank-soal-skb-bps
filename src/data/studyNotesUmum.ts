import type { StudyNote } from "./studyTypes";

export const STUDY_NOTES_UMUM: StudyNote[] = [
  {
    category: "statistika-dasar",
    title: "Statistika Dasar, Ukuran Data, Pencilan & Angka Indeks",
    summary:
      "Materi fondasi Kemampuan Umum: skala pengukuran NOIR, jenis grafik, pemusatan & penyebaran data tunggal/berkelompok, sifat aljabar transformasi linear, kemencengan distribusi, dan angka indeks ekonomi.",
    modules: [
      {
        id: "sd-1",
        title: "Modul 1.1 — Pengertian Dasar & 4 Skala Pengukuran (NOIR)",
        summary: "Membedakan statistik vs statistika serta menentukan skala pengukuran variabel survei.",
        concepts: [
          {
            heading: "Statistik vs Statistika & Datum vs Data",
            body: "Statistika adalah ilmu pengetahuan yang mempelajari cara pengumpulan, pengolahan, penyajian, analisis, hingga penarikan kesimpulan data. Statistik adalah nilai ringkas yang dihitung dari sampel (misal rata-rata sampel x̄), sedangkan ukuran dari populasi disebut parameter (misal μ). Fakta tunggal disebut datum, kumpulan datum disebut data.",
          },
          {
            heading: "4 Skala Pengukuran (Nominal, Ordinal, Interval, Rasio)",
            body: "Nominal hanya mengklasifikasi kategori tanpa urutan (jenis kelamin, kode wilayah, agama). Ordinal memiliki tingkatan urutan namun selisih antar-tingkat tidak seragam (ranking, kepuasan, jenjang pendidikan). Interval memiliki jarak satuan seragam tanpa titik nol mutlak (suhu °C/°F, tahun kalender). Rasio memiliki jarak seragam sekaligus titik nol mutlak sehingga operasi perbandingan kelipatan sah (pendapatan, usia, produksi padi).",
          },
        ],
        table: {
          title: "Ringkasan Sifat Skala Pengukuran (NOIR)",
          headers: ["Skala", "Membedakan", "Urutan", "Jarak Sama", "Nol Mutlak", "Statistik yang Sah"],
          rows: [
            ["Nominal", "Ya", "Tidak", "Tidak", "Tidak", "Modus, frekuensi, persentase"],
            ["Ordinal", "Ya", "Ya", "Tidak", "Tidak", "Modus, Median, Kuartil, Spearman"],
            ["Interval", "Ya", "Ya", "Ya", "Tidak", "Mean, SD, Korelasi Pearson"],
            ["Rasio", "Ya", "Ya", "Ya", "Ya", "Semua (+ Koefisien Variasi, Rata-rata Ukur)"],
          ],
        },
        tips: [
          "Suhu 0 °C bukan berarti tidak ada panas/energi sehingga berskala Interval; sedangkan 0 Kelvin adalah nol mutlak (Rasio).",
        ],
      },
      {
        id: "sd-2",
        title: "Modul 1.2 — Penyajian Data & Pemilihan Grafik",
        summary: "Menentukan tabel dan diagram yang tepat sesuai jenis variabel dan tujuan analisis.",
        concepts: [
          {
            heading: "Diagram Data Kategorik vs Numerik",
            body: "Diagram batang dan diagram lingkaran (pie chart) digunakan untuk data kategorik/diskrit (nominal/ordinal). Histogram dan poligon frekuensi digunakan untuk data numerik kontinu berkelompok (batang histogram saling menempel tanpa celah).",
          },
          {
            heading: "Ogive, Boxplot & Scatter Plot",
            body: "Ogive menggambarkan distribusi frekuensi kumulatif (kurang dari / lebih dari). Boxplot (diagram kotak-garis) menampilkan 5 ringkasan angka (Min, Q₁, Median, Q₃, Maks) sekaligus pencilan. Diagram pencar (scatter plot) memetakan hubungan dua variabel numerik (X, Y) beserta arah dan pola korelasinya.",
          },
        ],
      },
      {
        id: "sd-3",
        title: "Modul 1.3 — Ukuran Pemusatan (Tunggal, Berkelompok, Ukur & Harmonik)",
        summary: "Penghitungan Mean, Median, Modus, Rata-rata Gabungan, Rata-rata Ukur, dan Harmonik.",
        concepts: [
          {
            heading: "Mean, Median & Modus",
            body: "Mean (rata-rata hitung) sensitif terhadap nilai ekstrem (pencilan). Median adalah nilai tengah data terurut sehingga tahan (robust) terhadap pencilan. Modus adalah nilai dengan frekuensi terbanyak dan satu-satunya ukuran pemusatan yang sah untuk skala nominal.",
          },
          {
            heading: "Kapan Memakai Rata-rata Ukur vs Harmonik?",
            body: "Rata-rata Ukur (Geometric Mean) dipakai untuk menghitung rata-rata laju pertumbuhan atau rasio indeks antar-periode. Rata-rata Harmonik dipakai untuk menghitung rata-rata kecepatan/laju apabila jarak atau beban tiap segmen sama.",
          },
        ],
        formulas: [
          {
            name: "Rata-rata Gabungan",
            formula: "x̄_gab = (n₁·x̄₁ + n₂·x̄₂) / (n₁ + n₂)",
            note: "Menggabungkan rata-rata dari dua atau lebih subkelompok dengan ukuran berbeda.",
          },
          {
            name: "Median Data Berkelompok",
            formula: "Me = b + [((n/2 − F) / fₘ) × p]",
            note: "b = tepi bawah kelas median, F = frek. kumulatif sebelum kelas median, fₘ = frek. kelas median, p = panjang kelas.",
          },
          {
            name: "Rata-rata Ukur & Harmonik (2 nilai)",
            formula: "G = √(a·b)   |   H = 2ab / (a + b)",
            note: "Urutan umum untuk bilangan positif tak sama: H < G < x̄.",
          },
        ],
        example: {
          problem: "Kecepatan pergi 40 km/jam dan pulang 60 km/jam pada rute yang sama. Berapa rata-rata kecepatannya?",
          steps: [
            "Karena jarak pulang dan pergi sama, gunakan Rata-rata Harmonik.",
            "H = (2 × 40 × 60) / (40 + 60) = 4.800 / 100 = 48.",
          ],
          answer: "48 km/jam (bukan 50 km/jam).",
        },
      },
      {
        id: "sd-4",
        title: "Modul 1.4 — Ukuran Penyebaran, Transformasi Linear, Skewness & Pencilan",
        summary: "Varians sampel vs populasi, koefisien variasi, efek pergeseran/skala, kemencengan, dan pagar Tukey.",
        concepts: [
          {
            heading: "Varians Sampel, Simpangan Baku & Koefisien Variasi",
            body: "Range = Maks − Min. Simpangan kuartil Qd = (Q₃ − Q₁)/2. Varians sampel membagi jumlah kuadrat simpangan dengan (n − 1) agar menjadi penduga tak bias bagi varians populasi σ². Koefisien Variasi (CV) mengukur keragaman relatif dalam persen sehingga dapat membandingkan dua data berbeda satuan (misal tinggi badan vs berat badan).",
          },
          {
            heading: "Sifat Transformasi Linear Y = aX + b & Kemencengan",
            body: "Menambah seluruh data dengan konstanta b menggeser Mean, Median, Modus, dan Kuartil sebesar +b, tetapi TIDAK mengubah Range, IQR, SD, maupun Varians. Mengali seluruh data dengan a mengubah SD(Y) = |a|·SD(X) dan Var(Y) = a²·Var(X). Pada distribusi menceng kanan (ekor panjang ke kanan), berlaku Modus < Median < Mean; pada distribusi menceng kiri berlaku Mean < Median < Modus.",
          },
        ],
        formulas: [
          {
            name: "Varians Sampel & Koefisien Variasi",
            formula: "s² = Σ(xᵢ − x̄)² / (n − 1)   |   CV = (s / x̄) × 100%",
            note: "Data dengan CV lebih kecil berarti lebih seragam/homogen.",
          },
          {
            name: "Deteksi Pencilan Pagar Tukey",
            formula: "Pagar Bawah = Q₁ − 1,5·IQR   |   Pagar Atas = Q₃ + 1,5·IQR",
            note: "IQR = Q₃ − Q₁. Pengamatan di luar pagar dikategorikan outlier.",
          },
        ],
      },
      {
        id: "sd-5",
        title: "Modul 1.5 — Angka Indeks Ekonomi",
        summary: "Indeks harga sederhana serta indeks tertimbang Laspeyres, Paasche, Drobisch, dan Fisher.",
        concepts: [
          {
            heading: "Laspeyres vs Paasche",
            body: "Indeks Laspeyres menggunakan kuantitas tahun dasar (Q₀) sebagai penimbang tetap — praktis karena tidak perlu menyurvei ulang kuantitas tiap periode, tetapi cenderung melebih-lebihkan inflasi (overestimate) saat konsumen beralih ke barang substitusi lebih murah. Indeks Paasche menggunakan kuantitas tahun berjalan (Qₜ) sehingga cenderung underestimate.",
          },
          {
            heading: "Indeks Drobisch & Indeks Ideal Fisher",
            body: "Untuk meredam bias Laspeyres dan Paasche, Drobisch mengambil rata-rata aritmetik (L + P)/2, sedangkan Fisher Ideal mengambil rata-rata geometris √(L × P) yang dipakai luas dalam statistik harga dan PDB.",
          },
        ],
        formulas: [
          {
            name: "Indeks Laspeyres & Paasche",
            formula: "L = [Σ(Pₜ·Q₀)/Σ(P₀·Q₀)] × 100  |  P = [Σ(Pₜ·Qₜ)/Σ(P₀·Qₜ)] × 100",
            note: "Fisher Ideal: F = √(L × P).",
          },
        ],
      },
    ],
    flashcards: [
      {
        id: "fc-sd-1",
        front: "Apa perbedaan utama antara skala pengukuran Interval dan Rasio?",
        options: [
          "Interval hanya berupa kategori nama, sedangkan Rasio memiliki urutan.",
          "Interval tidak memiliki nol mutlak, sedangkan Rasio memiliki nol mutlak sehingga kelipatan sah.",
          "Interval hanya untuk data diskrit, sedangkan Rasio hanya untuk data kontinu.",
          "Interval bisa dihitung rata-ratanya, sedangkan Rasio tidak boleh dirata-ratakan.",
        ],
        correctIndex: 1,
        back: "Interval tidak punya nol mutlak; Rasio punya nol mutlak sehingga perbandingan kelipatan sah.",
        explanation: "Pada skala Interval (misal suhu 20°C vs 40°C), angka 0 bukan berarti 'tidak ada suhu', jadi 40°C tidak bisa disebut 2x lebih panas. Sebaliknya, gaji Rp0 atau berat 0 kg berarti tidak ada nilai sama sekali (skala Rasio), sehingga Rp4 juta sah disebut 2x lipat Rp2 juta.",
        priority: true,
      },
      {
        id: "fc-sd-2",
        front: "Pembagi yang benar untuk varians sampel (s²) dibanding varians populasi (σ²) adalah...",
        options: [
          "Sampel dibagi (n − 1); Populasi dibagi N.",
          "Sampel dibagi n; Populasi dibagi (N − 1).",
          "Keduanya sama-sama dibagi n atau N tanpa koreksi.",
          "Sampel dibagi (n + 1); Populasi dibagi N.",
        ],
        correctIndex: 0,
        back: "Sampel membagi dengan (n − 1); Populasi membagi dengan N.",
        formula: "s² = Σ(xᵢ − x̄)² / (n − 1)  |  σ² = Σ(xᵢ − μ)² / N",
        explanation: "Pembagi (n − 1) disebut koreksi Bessel karena menggunakan rata-rata sampel x̄ mengurangi 1 derajat kebebasan (df). Pembagi (n − 1) membuat s² menjadi penaksir tak bias (unbiased estimator) bagi σ².",
        priority: true,
      },
      {
        id: "fc-sd-3",
        front: "Jika seluruh nilai dalam suatu himpunan data ditambah 15, apa efeknya ke Mean dan Simpangan Baku?",
        options: [
          "Mean dan Simpangan Baku sama-sama bertambah 15.",
          "Mean tetap, sedangkan Simpangan Baku bertambah 15.",
          "Mean bertambah 15, sedangkan Simpangan Baku TETAP.",
          "Mean bertambah 15, sedangkan Simpangan Baku dikali 15.",
        ],
        correctIndex: 2,
        back: "Mean ikut bertambah 15; Simpangan Baku & Varians TETAP.",
        formula: "E(aX + b) = a·E(X) + b  |  SD(aX + b) = |a|·SD(X)",
        explanation: "Penambahan/pengurangan konstanta (+b) hanya menggeser posisi seluruh titik data secara serentak tanpa mengubah jarak antar-titik. Hanya perkalian/pembagian skala (a) yang mengubah simpangan baku sebesar |a| dan varians sebesar a².",
        priority: true,
      },
      {
        id: "fc-sd-4",
        front: "Bagaimana urutan nilai Modus, Median, dan Mean pada distribusi yang menceng kanan (positively skewed)?",
        options: [
          "Mean < Median < Modus",
          "Median < Modus < Mean",
          "Modus < Mean < Median",
          "Modus < Median < Mean",
        ],
        correctIndex: 3,
        back: "Modus < Median < Mean",
        explanation: "Distribusi menceng kanan memiliki ekor panjang berisi beberapa nilai ekstrem besar di kanan (contoh: pendapatan penduduk). Nilai ekstrem besar menarik rata-rata (Mean) ke kanan, sedangkan Median paling tahan terhadap outlier dan Modus berada di puncak kiri.",
        priority: true,
      },
      {
        id: "fc-sd-5",
        front: "Menurut aturan Tukey Fence (boxplot), sebuah nilai dikategorikan pencilan (outlier) atas bila melebihi...",
        options: [
          "Q₃ + 1,0 × IQR",
          "Q₃ + 1,5 × IQR",
          "Q₃ + 2,5 × IQR",
          "Median + 1,5 × SD",
        ],
        correctIndex: 1,
        back: "Bawah: Q₁ − 1,5 × IQR  |  Atas: Q₃ + 1,5 × IQR",
        formula: "IQR = Q₃ − Q₁",
        explanation: "Nilai yang jatuh di luar rentang [Q₁ − 1,5·IQR, Q₃ + 1,5·IQR] dikategorikan sebagai pencilan (outlier) pada boxplot. Karena memakai kuartil, metode ini jauh lebih kebal terhadap nilai ekstrem dibanding rata-rata & SD.",
      },
      {
        id: "fc-sd-6",
        front: "Perbedaan bobot kuantitas pada Indeks Harga Laspeyres, Paasche, dan Fisher adalah...",
        options: [
          "Laspeyres pakai Q₀, Paasche pakai Qₜ, Fisher = √(L × P).",
          "Laspeyres pakai Qₜ, Paasche pakai Q₀, Fisher = (L + P)/2.",
          "Laspeyres pakai Q₀, Paasche pakai Qₜ, Fisher = (L + P)/2.",
          "Keduanya memakai harga tahun dasar P₀ sebagai bobot tetap.",
        ],
        correctIndex: 0,
        back: "Laspeyres pakai kuantitas tahun dasar (Q₀); Paasche pakai kuantitas tahun berjalan (Qₜ); Fisher = √(L × P).",
        formula: "I_L = (ΣPₜQ₀ / ΣP₀Q₀)×100  |  I_P = (ΣPₜQₜ / ΣP₀Qₜ)×100",
        explanation: "Laspeyres cenderung melebih-lebihkan kenaikan harga (overestimate) karena mengabaikan substitusi barang oleh konsumen saat harga naik. Paasche cenderung underestimate. Indeks Ideal Fisher mengambil rata-rata geometrik keduanya untuk menetralkan bias.",
        priority: true,
      },
      {
        id: "fc-sd-7",
        front: "Rata-rata yang paling tepat digunakan untuk menghitung rata-rata laju kecepatan pulang-pergi pada jarak sama adalah...",
        options: [
          "Rata-rata Aritmetik",
          "Rata-rata Geometrik (Ukur)",
          "Rata-rata Harmonik",
          "Rata-rata Terpotong (Trimmed Mean)",
        ],
        correctIndex: 2,
        back: "Geometrik untuk rasio/laju pertumbuhan; Harmonik untuk laju/kecepatan pada jarak sama.",
        formula: "G = (∏xᵢ)^(1/n)  |  H = n / Σ(1/xᵢ)",
        explanation: "Jika pergi 40 km/jam dan pulang 60 km/jam menempuh jarak sama, rata-rata kecepatannya adalah Harmonik = 2/(1/40 + 1/60) = 48 km/jam, bukan 50. Sementara untuk laju pertumbuhan majemuk tahunan dipakai Geometrik.",
      },
      {
        id: "fc-sd-8",
        front: "Untuk membandingkan keragaman relatif dua kelompok data yang berbeda satuan (misal tinggi badan dalam cm dan gaji dalam rupiah), ukuran yang dipakai adalah...",
        options: [
          "Simpangan Baku (Standard Deviation)",
          "Jangkauan Antarkuartil (IQR)",
          "Varians Gabungan",
          "Koefisien Variasi (KV)",
        ],
        correctIndex: 3,
        back: "Gunakan Koefisien Variasi (KV / Coefficient of Variation).",
        formula: "KV = (s / x̄) × 100%",
        explanation: "Simpangan baku bergantung pada satuan dan besarannya. Membagi SD dengan rata-rata menghasilkan rasio bebas satuan (%) sehingga penyebaran relatif dua variabel berbeda skala bisa dibandingkan langsung.",
      },
    ],
    quickTraps: [
      "Jangan tertukar antara varians populasi (pembagi N) dengan varians sampel (pembagi n − 1).",
      "Pada kecepatan pulang-pergi jarak sama, gunakan Rata-rata Harmonik, bukan rata-rata aritmetik.",
    ],
  },
  {
    category: "probabilitas",
    title: "Probabilitas, Teorema Bayes, Distribusi Peluang & CLT",
    summary:
      "Mencakup kombinatorika, hukum peluang, peluang bersyarat & Bayes, peubah acak diskrit/kontinu, distribusi diskrit & kontinu utama, hingga Teorema Limit Pusat.",
    modules: [
      {
        id: "pr-1",
        title: "Modul 2.1 — Kombinatorika & Hukum Dasar Peluang",
        summary: "Permutasi vs kombinasi serta pembedaan kejadian saling bebas dan saling lepas.",
        concepts: [
          {
            heading: "Permutasi (Urutan Penting) vs Kombinasi (Urutan Bebas)",
            body: "Gunakan Permutasi P(n, r) = n! / (n − r)! jika urutan pemilihan menentukan jabatan berbeda (misal Ketua & Sekretaris). Gunakan Kombinasi C(n, r) = n! / [r!(n − r)!] jika hanya memilih anggota tim tanpa melihat urutan.",
          },
          {
            heading: "Saling Bebas (Independen) vs Saling Lepas (Mutually Exclusive)",
            body: "Dua kejadian A dan B saling bebas bila terjadinya A tidak memengaruhi peluang B: P(A ∩ B) = P(A)·P(B). Saling lepas berarti A dan B tidak mungkin terjadi bersamaan: P(A ∩ B) = 0 (sehingga dua kejadian berpeluang positif yang saling lepas justru TIDAK saling bebas).",
          },
          {
            heading: "Hukum Komplemen",
            body: "Untuk menghitung peluang 'minimal satu sukses' dari n kejadian independen, paling mudah menghitung 1 − P(semuanya gagal).",
          },
        ],
        formulas: [
          {
            name: "Hukum Penjumlahan Umum",
            formula: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)",
            note: "Jika saling lepas P(A ∩ B) = 0; jika saling bebas P(A ∩ B) = P(A)·P(B).",
          },
        ],
      },
      {
        id: "pr-2",
        title: "Modul 2.2 — Peluang Bersyarat & Teorema Bayes",
        summary: "Menghitung peluang terbalik setelah suatu informasi/bukti baru diketahui.",
        concepts: [
          {
            heading: "Peluang Bersyarat & Hukum Total Peluang",
            body: "Peluang A terjadi setelah diketahui B pasti terjadi adalah P(A | B) = P(A ∩ B) / P(B). Apabila ruang sampel terpartisi oleh himpunan saling lepas A₁, A₂, ..., Aₖ, maka peluang total kejadian B adalah P(B) = Σ P(B | Aᵢ)·P(Aᵢ).",
          },
          {
            heading: "Teorema Bayes",
            body: "Bayes membalik arah kondisi: dari informasi awal P(Aᵢ) (prior) dan peluang bukti P(B | Aᵢ) (likelihood), kita menghitung peluang penyebab P(Aᵢ | B) (posterior).",
          },
        ],
        formulas: [
          {
            name: "Teorema Bayes",
            formula: "P(Aᵢ | B) = [P(B | Aᵢ) · P(Aᵢ)] / Σⱼ [P(B | Aⱼ) · P(Aⱼ)]",
            note: "Langkah paling mudah: hitung dulu seluruh P(Aⱼ ∩ B), jumlahkan sebagai penyebut.",
          },
        ],
        example: {
          problem: "Mesin 1 (60% produksi, cacat 2%) & Mesin 2 (40%, cacat 3%). Diambil 1 barang ternyata cacat. Peluang berasal dari Mesin 1?",
          steps: [
            "P(M1 ∩ Cacat) = 0,60 × 0,02 = 0,012.",
            "P(M2 ∩ Cacat) = 0,40 × 0,03 = 0,012.",
            "Total P(Cacat) = 0,024 → P(M1 | Cacat) = 0,012 / 0,024 = 0,50.",
          ],
          answer: "0,50 (50%).",
        },
      },
      {
        id: "pr-3",
        title: "Modul 2.3 — Peubah Acak Diskrit/Kontinu & Aljabar Ekspektasi-Varians",
        summary: "PMF, PDF, CDF, nilai harapan, dan sifat linearitas ekspektasi vs varians.",
        concepts: [
          {
            heading: "Fungsi Massa Peluang (PMF) vs Fungsi Padat Peluang (PDF)",
            body: "Pada peubah acak diskrit, jumlah seluruh peluang Σ P(X = x) = 1. Pada peubah acak kontinu, f(x) ≥ 0 dan luas di bawah kurva ∫ f(x) dx = 1; peluang tepat satu nilai titik P(X = c) selalu bernilai 0, dan peluang berada di interval [a, b] adalah integral ∫ₐᵇ f(x) dx = F(b) − F(a).",
          },
          {
            heading: "Aljabar Ekspektasi & Varians",
            body: "E(aX ± bY) = a·E(X) ± b·E(Y) selalu berlaku. Untuk X dan Y saling bebas, Var(aX ± bY) = a²Var(X) + b²Var(Y) — perhatikan koefisien minus tetap dikuadratkan menjadi positif (+). Jika tidak independen, ada suku tambahan ±2ab·Cov(X, Y).",
          },
        ],
        formulas: [
          {
            name: "Ekspektasi & Varians Dasar",
            formula: "E(X) = Σ x·p(x)   |   Var(X) = E(X²) − [E(X)]²",
            note: "Untuk X, Y independen: Var(3X − 2Y) = 9·Var(X) + 4·Var(Y).",
          },
        ],
      },
      {
        id: "pr-4",
        title: "Modul 2.4 — Distribusi Peluang Diskrit Utama",
        summary: "Bernoulli, Binomial, Hipergeometrik, Poisson, Geometrik, dan Seragam Diskrit.",
        concepts: [
          {
            heading: "Bernoulli & Binomial vs Hipergeometrik",
            body: "Bernoulli memodelkan 1 kali percobaan sukses/gagal (Mean = p, Var = p(1 − p)). Binomial mengulang n kali percobaan independen dengan p konstan (atau penarikan DENGAN pengembalian). Jika penarikan dilakukan dari populasi terbatas berukuran N TANPA pengembalian sehingga peluang berubah tiap tarikan, gunakan Distribusi Hipergeometrik.",
          },
          {
            heading: "Poisson & Geometrik",
            body: "Poisson(λ) memodelkan banyaknya kejadian langka per satuan waktu/ruang (misal jumlah cacat per 100 dokumen) dengan sifat unik Mean = Varians = λ. Geometrik menghitung jumlah percobaan hingga sukses pertama terjadi (Mean = 1/p).",
          },
        ],
        table: {
          title: "Ringkasan Distribusi Diskrit",
          headers: ["Distribusi", "Syarat Penggunaan", "Mean E(X)", "Varians Var(X)"],
          rows: [
            ["Seragam Diskrit (1..k)", "Semua k hasil berpeluang sama 1/k", "(k + 1) / 2", "(k² − 1) / 12"],
            ["Binomial(n, p)", "n tetap, p konstan (dengan pengembalian)", "n·p", "n·p·(1 − p)"],
            ["Hipergeometrik(N, K, n)", "Populasi N terbatas, TANPA pengembalian", "n·(K/N)", "n·(K/N)(1 − K/N)(N−n)/(N−1)"],
            ["Poisson(λ)", "Kejadian acak per interval waktu/area", "λ", "λ"],
            ["Geometrik(p)", "Menghitung uji coba sampai sukses ke-1", "1 / p", "(1 − p) / p²"],
          ],
        },
      },
      {
        id: "pr-5",
        title: "Modul 2.5 — Distribusi Kontinu & Teorema Limit Pusat (CLT)",
        summary: "Uniform, Eksponensial, Normal/Z, t, Chi-Square, F, serta distribusi sampling rata-rata.",
        concepts: [
          {
            heading: "Normal Baku (Z), Eksponensial & Distribusi Uji (t, χ², F)",
            body: "Distribusi Normal simetris berbentuk lonceng (aturan empiris: ~68% data di μ ± 1σ, ~95% di μ ± 2σ, ~99,7% di μ ± 3σ). Distribusi Eksponensial memodelkan waktu tunggu antar-kejadian Poisson dan memiliki sifat memoryless. Distribusi t, Chi-Square (χ²), dan F adalah turunan Normal yang dipakai pada inferensi rata-rata, varians/kategori, dan ANOVA.",
          },
          {
            heading: "Teorema Limit Pusat (Central Limit Theorem)",
            body: "Untuk ukuran sampel cukup besar (umumnya n ≥ 30) dari populasi dengan bentuk distribusi apa pun asal memiliki mean μ dan varians σ² terhingga, distribusi rata-rata sampel X̄ akan menghampiri Normal dengan rata-rata μ dan varians σ² / n (Standard Error = σ / √n).",
          },
        ],
        formulas: [
          {
            name: "Transformasi Normal Baku Z",
            formula: "Z = (X − μ) / σ   |   Z_mean = (X̄ − μ) / (σ / √n)",
            note: "Gunakan σ/√n apabila yang ditanya adalah rata-rata dari sampel berukuran n.",
          },
        ],
      },
    ],
    flashcards: [
      {
        id: "fc-pr-1",
        front: "Nilai peluang irisan P(A ∩ B) saat A dan B Saling Bebas dibanding Saling Lepas berturut-turut adalah...",
        options: [
          "Saling bebas: 0; Saling lepas: P(A)·P(B).",
          "Saling bebas: P(A)·P(B); Saling lepas: 0.",
          "Keduanya bernilai P(A)·P(B).",
          "Saling bebas: P(A) + P(B); Saling lepas: P(A)·P(B).",
        ],
        correctIndex: 1,
        back: "Saling bebas (independen): P(A)·P(B). Saling lepas (disjoint): 0.",
        explanation: "Saling lepas berarti A dan B mustahil terjadi bersamaan (irisannya kosong, P(A ∩ B) = 0) sehingga justru saling bergantung — jika A terjadi, B pasti tidak terjadi! Sementara saling bebas berarti terjadinya A tidak mengubah peluang terjadinya B.",
        priority: true,
      },
      {
        id: "fc-pr-2",
        front: "Ciri khas utama dari Distribusi Poisson dengan parameter λ adalah...",
        options: [
          "Nilai Mean dan Varians sama persis dengan λ.",
          "Nilai Mean = λ, sedangkan Varians = λ².",
          "Hanya memiliki tepat 2 keluaran gagal dan berhasil dalam n ulangan.",
          "Nilai Mean = 0 dan Varians = 1.",
        ],
        correctIndex: 0,
        back: "Nilai harapan (Mean) dan Varians keduanya sama persis dengan λ.",
        formula: "E(X) = Var(X) = λ  |  P(X=k) = (e⁻λ · λᵏ) / k!",
        explanation: "Poisson memodelkan jumlah kemunculan kejadian langka dalam interval waktu/ruang tetap (misal cacat per halaman kuesioner atau antrean per jam). Jika soal menyebut mean = varians = 4, langsung kenali itu distribusi Poisson.",
        priority: true,
      },
      {
        id: "fc-pr-3",
        front: "Jika 5 dokumen diambil TANPA pengembalian dari kotak berisi 20 dokumen (4 di antaranya cacat), distribusi yang tepat untuk jumlah dokumen cacat adalah...",
        options: [
          "Distribusi Binomial",
          "Distribusi Poisson",
          "Distribusi Hipergeometrik",
          "Distribusi Geometrik",
        ],
        correctIndex: 2,
        back: "Gunakan Distribusi Hipergeometrik (bukan Binomial).",
        explanation: "Pada Binomial, setiap percobaan independen dengan peluang p konstan. Jika kita mengambil sampel tanpa pengembalian dari populasi berhingga kecil (N = 20), peluang terambilnya dokumen cacat berubah di setiap tarikan sehingga wajib memakai Hipergeometrik.",
      },
      {
        id: "fc-pr-4",
        front: "Jika X dan Y saling bebas (independen), maka nilai Var(3X − 2Y) sama dengan...",
        options: [
          "3·Var(X) − 2·Var(Y)",
          "9·Var(X) − 4·Var(Y)",
          "3·Var(X) + 2·Var(Y)",
          "9·Var(X) + 4·Var(Y)",
        ],
        correctIndex: 3,
        back: "9·Var(X) + 4·Var(Y) — tanda minus di koefisien tetap menjadi PLUS.",
        formula: "Var(aX − bY) = a²·Var(X) + b²·Var(Y)  (jika independen)",
        explanation: "Karena simpangan bekerja kuadratik (−b)² = +b², pengurangan dua variabel acak bebas tidak saling meniadakan ketidakpastian, melainkan justru menggabungkan ketidakpastian keduanya.",
        priority: true,
      },
      {
        id: "fc-pr-5",
        front: "Menurut Teorema Limit Pusat (CLT), untuk ukuran sampel n cukup besar (n ≥ 30), sebaran rata-rata sampel X̄ akan mendekati...",
        options: [
          "Distribusi Normal dengan mean μ dan varians σ²",
          "Distribusi Normal dengan mean μ dan varians σ² / n",
          "Distribusi Seragam dengan batas atas μ + σ",
          "Distribusi Binomial dengan parameter n dan μ",
        ],
        correctIndex: 1,
        back: "Distribusi Normal(μ, σ²/n) apa pun bentuk distribusi awalnya.",
        formula: "Z = (X̄ − μ) / (σ / √n)",
        explanation: "CLT adalah jembatan mengapa uji Z/t dan selang kepercayaan tetap bisa dipakai meski data asli populasi tidak berdistribusi Normal. Jangan lupa membagi σ dengan √n ketika yang ditanya peluang rata-rata sampel X̄.",
        priority: true,
      },
      {
        id: "fc-pr-6",
        front: "Untuk peubah acak kontinu X ~ N(10, 4), berapakah nilai peluang tepat di satu titik P(X = 10)?",
        options: [
          "0",
          "0,50",
          "0,3989",
          "1,00",
        ],
        correctIndex: 0,
        back: "Selalu 0.",
        explanation: "Peluang pada distribusi kontinu dihitung sebagai luas di bawah kurva PDF dari a ke b. Sebuah garis vertikal tunggal (lebar = 0) tidak memiliki luas, sehingga P(X ≤ 10) sama nilainya dengan P(X < 10).",
      },
      {
        id: "fc-pr-7",
        front: "Dari 10 pegawai akan dipilih Ketua, Sekretaris, dan Bendahara. Karena urutan jabatan penting, rumus yang digunakan adalah...",
        options: [
          "Kombinasi C(10, 3) = 120",
          "Permutasi P(10, 3) = 720",
          "Distribusi Binomial dengan n = 10",
          "Faktorial 3! = 6",
        ],
        correctIndex: 1,
        back: "Permutasi jika URUTAN posisi penting; Kombinasi jika urutan TIDAK penting.",
        formula: "P(n,r) = n! / (n−r)!  |  C(n,r) = n! / [r!(n−r)!]",
        explanation: "Cek dengan pertanyaan cepat: apakah menukar orang A dan B menghasilkan susunan berbeda? Karena posisi Ketua–Sekretaris–Bendahara berbeda jabatan, pakai Permutasi P(10, 3) = 10 × 9 × 8 = 720.",
      },
      {
        id: "fc-pr-8",
        front: "Fungsi utama Teorema Bayes dalam soal uji diagnosis atau kontrol kualitas survei adalah...",
        options: [
          "Menentukan apakah dua sampel memiliki rata-rata sama",
          "Mengubah peluang bersyarat P(Bukti | Kondisi) menjadi peluang posterior P(Kondisi | Bukti)",
          "Menghitung koefisien variasi data kategori",
          "Menentukan ukuran sampel optimal tiap strata",
        ],
        correctIndex: 1,
        back: "Membalik arah kondisi dari P(Bukti | Kondisi) menjadi posterior P(Kondisi | Bukti).",
        formula: "P(Aᵢ|B) = [P(B|Aᵢ)·P(Aᵢ)] / Σ[P(B|Aⱼ)·P(Aⱼ)]",
        explanation: "Penyebutnya adalah peluang total kejadian B dari seluruh skenario yang mungkin. Pembilangnya adalah skenario khusus Aᵢ yang benar-benar menghasilkan B.",
      },
    ],
    quickTraps: [
      "Var(X − Y) = Var(X) + Var(Y) bila independen — jangan sekali-kali dikurangi!",
      "Baca teliti apakah soal menanyakan Z dari 1 individu (bagi σ) atau Z dari rata-rata sampel n (bagi σ/√n).",
    ],
  },
  {
    category: "inferensial",
    title: "Inferensial, ANOVA, Regresi, Rancangan Percobaan & Deret Waktu",
    summary:
      "Mencakup estimasi parameter & selang kepercayaan, uji hipotesis & p-value, ANOVA, regresi OLS & uji asumsi klasik, uji non-parametrik, Rancangan Percobaan (RAL/RAK/Faktorial), dan Deret Waktu.",
    modules: [
      {
        id: "in-1",
        title: "Modul 3.1 — Estimasi Titik, Selang Kepercayaan & Hubungan Ukuran Sampel",
        summary: "Sifat penduga baik (BLUE), interval kepercayaan rata-rata/proporsi, dan margin of error.",
        concepts: [
          {
            heading: "Kriteria Penduga (Estimator) yang Baik",
            body: "Sebuah penduga θ̂ disebut: (1) Tak Bias (Unbiased) jika E(θ̂) = θ; (2) Efisien jika memiliki varians terkecil di antara semua penduga tak bias; (3) Konsisten jika semakin besar n, θ̂ semakin mendekati nilai parameter θ sebenarnya.",
          },
          {
            heading: "Selang Kepercayaan & Margin of Error (MOE)",
            body: "Selang kepercayaan = Estimasi Titik ± Margin of Error. Pada taraf kepercayaan 95% nilai z = 1,96 (atau 90% → 1,645; 99% → 2,576). Jika σ populasi tidak diketahui, ganti z dengan t_(α/2, df = n − 1). Memperkecil MOE menjadi 1/k kali semula membutuhkan ukuran sampel k² kali lebih besar (MOE setengah → sampel 4× lipat).",
          },
        ],
        formulas: [
          {
            name: "Selang Kepercayaan Rata-rata",
            formula: "CI = x̄ ± z_(α/2) · (σ / √n)",
            note: "Semakin tinggi taraf kepercayaan (misal 95% → 99%), selang makin lebar.",
          },
        ],
      },
      {
        id: "in-2",
        title: "Modul 3.2 — Pengujian Hipotesis, Galat I/II & Uji Chi-Square",
        summary: "Aturan keputusan p-value, kuasa uji, uji Z, uji t 1/2 sampel, dan uji Chi-Square.",
        concepts: [
          {
            heading: "Galat Tipe I, Tipe II & Kuasa Uji",
            body: "Galat Tipe I (α) terjadi saat menolak H₀ padahal H₀ benar. Galat Tipe II (β) terjadi saat gagal menolak H₀ padahal H₀ salah. Kuasa Uji (Power = 1 − β) adalah peluang berhasil menolak H₀ yang memang salah. Dengan aturan p-value: Tolak H₀ jika p-value ≤ α.",
          },
          {
            heading: "Uji Rata-rata & Uji Chi-Square",
            body: "Uji t dua sampel independen (ragam sama) memakai df = n₁ + n₂ − 2; uji t berpasangan memakai df = n_pasangan − 1. Uji Chi-Square independensi pada tabel kontingensi r × c memakai df = (r − 1)(c − 1).",
          },
        ],
        formulas: [
          {
            name: "Statistik Uji Z & Uji t",
            formula: "Z = (x̄ − μ₀) / (σ / √n)   |   t_regresi = b₁ / SE(b₁)",
            note: "Pada uji Chi-Square independensi: df = (r − 1)(c − 1).",
          },
        ],
      },
      {
        id: "in-3",
        title: "Modul 3.3 — ANOVA, Korelasi, Regresi Linear & Asumsi Klasik OLS",
        summary: "One-Way ANOVA, koefisien determinasi R², interpretasi slope, dan uji diagnostik OLS.",
        concepts: [
          {
            heading: "One-Way ANOVA & Korelasi/Regresi",
            body: "One-Way ANOVA membandingkan rata-rata k kelompok (total N observasi): df antar-kelompok = k − 1, df galat/dalam-kelompok = N − k, F = MSB / MSW. Pada regresi linear Ŷ = b₀ + b₁X, b₁ adalah rata-rata perubahan Ŷ tiap kenaikan 1 satuan X, dan Koefisien Determinasi R² = r² menunjukkan proporsi keragaman Y yang dijelaskan model.",
          },
          {
            heading: "4 Asumsi Klasik OLS (Gauss-Markov / BLUE)",
            body: "(1) Multikolinearitas: prediktor berkorelasi tinggi, dideteksi via VIF (> 10 bermasalah) atau Tolerance (< 0,1). (2) Heteroskedastisitas: ragam residual tidak konstan, diuji via Glejser / Breusch-Pagan / White. (3) Autokorelasi: korelasi residual antar-periode, diuji via Durbin-Watson (DW ≈ 2 bebas autokorelasi; dekat 0 positif; dekat 4 negatif). (4) Normalitas residual: diuji via Kolmogorov-Smirnov / Shapiro-Wilk / Jarque-Bera.",
          },
        ],
        table: {
          title: "Ringkasan Diagnostik Asumsi Klasik OLS",
          headers: ["Masalah Asumsi", "Arti", "Cara Deteksi", "Indikasi Aman"],
          rows: [
            ["Multikolinearitas", "Antar-X saling berkorelasi kuat", "VIF & Tolerance", "VIF < 10 (Tolerance > 0,1)"],
            ["Heteroskedastisitas", "Ragam residual berubah-ubah", "Uji Glejser / Breusch-Pagan", "p-value > α (0,05)"],
            ["Autokorelasi", "Residual periode t & t−1 berkorelasi", "Uji Durbin-Watson (DW)", "Nilai DW mendekati 2"],
            ["Non-normalitas", "Residual tidak berdistribusi normal", "Shapiro-Wilk / Jarque-Bera", "p-value > α (0,05)"],
          ],
        },
      },
      {
        id: "in-4",
        title: "Modul 3.4 — Statistika Non-Parametrik",
        summary: "Alternatif uji statistik saat asumsi normalitas dilanggar atau data berskala ordinal.",
        concepts: [
          {
            heading: "Padanan Non-Parametrik Berdasarkan Desain",
            body: "Uji non-parametrik bekerja memakai peringkat (rank) sehingga tidak mensyaratkan distribusi normal. Gunakan Mann-Whitney U untuk 2 kelompok independen; Wilcoxon Signed-Rank untuk 2 kelompok berpasangan; Kruskal-Wallis untuk >2 kelompok independen; Friedman untuk >2 kelompok berpasangan/blok; serta Spearman/Kendall untuk korelasi.",
          },
        ],
        table: {
          title: "Tabel Padanan Parametrik vs Non-Parametrik",
          headers: ["Kasus / Desain", "Parametrik", "Non-Parametrik"],
          rows: [
            ["2 Sampel Independen", "Independent t-test", "Mann-Whitney U"],
            ["2 Sampel Berpasangan", "Paired t-test", "Wilcoxon Signed-Rank"],
            [">2 Sampel Independen", "One-Way ANOVA", "Kruskal-Wallis"],
            [">2 Sampel Berpasangan / Blok", "ANOVA RAK / Repeated", "Uji Friedman"],
            ["Korelasi Dua Variabel", "Korelasi Pearson r", "Spearman ρ / Kendall τ"],
          ],
        },
      },
      {
        id: "in-5",
        title: "Modul 3.5 — Rancangan Percobaan (RAL/RAK/Faktorial) & Deret Waktu",
        summary: "Materi kisi-kisi eksperimen pertanian/lapangan serta komponen dan peramalan time series.",
        concepts: [
          {
            heading: "RAL, RAK, RBSL & Rancangan Faktorial",
            body: "RAL (Rancangan Acak Lengkap / CRD) dipakai bila satuan percobaan seragam/homogen dan hanya ada 1 faktor perlakuan (df galat = N − p). RAK (Rancangan Acak Kelompok / RCBD) mengelompokkan unit heterogen 1 arah menjadi k blok (df perlakuan = p − 1, df blok = k − 1, df galat = (p − 1)(k − 1)). RBSL (Bujur Sangkar Latin) mengendalikan heterogenitas 2 arah (baris & kolom). Faktorial menguji efek utama & interaksi ≥ 2 faktor sekaligus.",
          },
          {
            heading: "Analisis Deret Waktu (Time Series)",
            body: "Pergerakan deret waktu dipecah menjadi 4 komponen: Tren Sekuler (arah jangka panjang), Musiman/Seasonal (berulang periodik dalam ≤ 1 tahun, misal Ramadan/panen raya), Siklis/Cyclical (fluktuasi ekonomi multi-tahun > 1 tahun), dan Acak/Irregular. Peramalan dasar memakai Moving Average (MA-k = rata-rata k periode terakhir) atau Exponential Smoothing.",
          },
        ],
        example: {
          problem: "Diketahui data produksi 5 bulan berurutan: 10, 12, 14, 16, 18. Hitung ramalan bulan ke-6 dengan MA-3, dan tentukan df galat RAK dengan 4 perlakuan & 5 blok!",
          steps: [
            "MA-3 mengambil 3 bulan terakhir (bulan 3, 4, 5): (14 + 16 + 18) / 3 = 16.",
            "df galat RAK = (p − 1)(k − 1) = (4 − 1)(5 − 1) = 3 × 4 = 12.",
          ],
          answer: "Ramalan MA-3 = 16 dan df galat RAK = 12.",
        },
      },
    ],
    flashcards: [
      {
        id: "fc-in-1",
        front: "Agar Margin of Error selang kepercayaan menyusut menjadi 1/2-nya (pada selang & ragam tetap), ukuran sampel n harus dinaikkan menjadi...",
        options: [
          "2 kali lipat",
          "3 kali lipat",
          "4 kali lipat",
          "8 kali lipat",
        ],
        correctIndex: 2,
        back: "4 kali lipat.",
        formula: "MOE = Z_(α/2) · (σ / √n)",
        explanation: "Margin of error berbanding terbalik dengan akar kuadrat n (1/√n). Untuk memotong kesalahan estimasi menjadi separuh (1/2), penyebut √n harus menjadi 2 kali lipat, yang berarti n harus 2² = 4 kali lebih besar.",
        priority: true,
      },
      {
        id: "fc-in-2",
        front: "Definisi yang benar mengenai Galat Tipe I (α), Galat Tipe II (β), dan Power uji adalah...",
        options: [
          "α = gagal menolak H₀ yang salah; β = menolak H₀ yang benar; Power = 1 − α.",
          "α = menolak H₀ padahal H₀ benar; β = gagal menolak H₀ padahal H₀ salah; Power = 1 − β.",
          "α = menerima H₁ yang salah; Power = α + β.",
          "α dan β selalu bisa dibuat nol secara bersamaan tanpa mengubah n.",
        ],
        correctIndex: 1,
        back: "α = menolak H₀ padahal H₀ benar; β = gagal menolak H₀ padahal H₀ salah. Power = 1 − β.",
        explanation: "Analoginya di pengadilan: H₀ = terdakwa tak bersalah. Menghukum orang tak bersalah adalah Galat Tipe I (α); membebaskan pelaku bersalah adalah Galat Tipe II (β). Memperbesar n membantu memperkecil α sekaligus menaikkan Power (1 − β).",
        priority: true,
      },
      {
        id: "fc-in-3",
        front: "Berapakah derajat bebas (df) uji Chi-Square independensi pada tabel kontingensi berukuran 3 baris × 4 kolom?",
        options: [
          "12",
          "11",
          "7",
          "6",
        ],
        correctIndex: 3,
        back: "df = (3 − 1) × (4 − 1) = 6.",
        formula: "df = (r − 1)(c − 1)  |  Uji Goodness-of-Fit: df = k − 1 − m",
        explanation: "Pada uji independensi dua variabel kategorik r baris × c kolom, total baris dan kolom sudah terkunci sehingga hanya (r − 1)(c − 1) sel yang bebas bervariasi.",
      },
      {
        id: "fc-in-4",
        front: "Dalam diagnostik asumsi klasik OLS, nilai statistik Durbin-Watson (DW) yang menandakan model bebas autokorelasi adalah...",
        options: [
          "Mendekati 0",
          "Mendekati 1",
          "Mendekati 2",
          "Mendekati 4",
        ],
        correctIndex: 2,
        back: "Mendekati 2.",
        explanation: "Nilai DW berada pada rentang 0 sampai 4. DW ≈ 2 menunjukkan tidak ada autokorelasi sisaan; mendekati 0 mengindikasikan autokorelasi positif kuat (umum pada data deret waktu); mendekati 4 berarti autokorelasi negatif.",
        priority: true,
      },
      {
        id: "fc-in-5",
        front: "Pasangan uji Non-Parametrik yang tepat untuk menggantikan Uji t-independen dan One-Way ANOVA secara berurutan adalah...",
        options: [
          "Wilcoxon Signed-Rank dan Friedman",
          "Mann-Whitney U dan Kruskal-Wallis",
          "Kruskal-Wallis dan Mann-Whitney U",
          "Chi-Square dan Spearman",
        ],
        correctIndex: 1,
        back: "t-independen → Mann-Whitney U; Paired-t → Wilcoxon Signed-Rank; One-Way ANOVA → Kruskal-Wallis.",
        explanation: "Uji non-parametrik bekerja menggunakan peringkat (rank) alih-alih nilai asli, sehingga aman dipakai ketika sampel kecil, data berskala ordinal, atau asumsi normalitas dilanggar berat.",
        priority: true,
      },
      {
        id: "fc-in-6",
        front: "Jika percobaan pertanian memiliki perbedaan kesuburan tanah satu arah (misal lereng bukit) di samping perlakuan pupuk, rancangan yang paling tepat adalah...",
        options: [
          "Rancangan Acak Lengkap (RAL)",
          "Rancangan Acak Kelompok (RAK)",
          "Rancangan Bujur Sangkar Latin (RBSL)",
          "Regresi Linear Sederhana",
        ],
        correctIndex: 1,
        back: "RAL: unit homogen; RAK: ada keragaman 1 arah (blok); RBSL: ada keragaman 2 arah (baris & kolom).",
        explanation: "RAK mengelompokkan unit percobaan menjadi blok searah kontur lereng sehingga keragaman tanah terisolasi dari Galat Percobaan dan uji F perlakuan menjadi lebih peka.",
        priority: true,
      },
      {
        id: "fc-in-7",
        front: "Indikator umum adanya Multikolinearitas tinggi dalam regresi berganda beserta dampaknya adalah...",
        options: [
          "VIF > 10; standard error membengkak sehingga uji t sering tidak signifikan walau R² tinggi.",
          "VIF < 1; koefisien regresi menjadi bias dan tidak konsisten.",
          "Durbin-Watson = 2; varians galat tidak konstan.",
          "R² = 0; seluruh variabel bebas tidak berkorelasi satu sama lain.",
        ],
        correctIndex: 0,
        back: "Nilai VIF > 10 (atau Tolerance < 0,1). Standard error koefisien membengkak sehingga t-hitung tidak signifikan walau R² tinggi.",
        formula: "VIF_j = 1 / (1 − R²_j)",
        explanation: "Multikolinearitas adalah korelasi tinggi antar variabel independen (X), bukan dengan Y. Estimasi koefisien masih tak bias (BLUE), tetapi menjadi sangat labil dan uji parsial (uji t) sering tampak gagal.",
      },
      {
        id: "fc-in-8",
        front: "Aturan keputusan menolak hipotesis nol (H₀) menggunakan p-value terhadap taraf signifikansi α (misal 5%) adalah...",
        options: [
          "Tolak H₀ jika p-value > α",
          "Tolak H₀ jika p-value = 1 − α",
          "Tolak H₀ jika p-value < α",
          "Terima H₁ jika p-value > 0,50",
        ],
        correctIndex: 2,
        back: "Tolak H₀ jika p-value < α (biasanya α = 0,05).",
        explanation: "Ingat aturan cepatnya: 'If p is low, the null must go!' Semakin kecil p-value, semakin kecil peluang data sampel terjadi secara kebetulan bila H₀ benar, sehingga bukti untuk menolak H₀ semakin kuat.",
        priority: true,
      },
    ],
    quickTraps: [
      "Korelasi negatif kuat (r = −0,80) tetap memiliki R² tinggi sebesar 0,64 (64%).",
      "Musiman (Seasonal) berulang dalam 1 tahun kalender; Siklis berulang antar beberapa tahun.",
    ],
  },
];

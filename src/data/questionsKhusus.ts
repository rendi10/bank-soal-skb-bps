import type { Question } from "@/types/quiz";

export const QUESTIONS_KHUSUS: Question[] = [
  // ================= DESAIN SURVEI & TEKNIK SAMPLING (14 soal) =================
  {
    id: "samp-01",
    category: "sampling",
    subtopic: "Sampling Probabilitas vs Non-Probabilitas",
    difficulty: "mudah",
    question:
      "Manakah di antara teknik penarikan sampel berikut yang BUKAN merupakan metode probability sampling sehingga tidak sah dipakai untuk inferensi parameter populasi secara ketat?",
    options: [
      "Simple Random Sampling (SRS)",
      "Stratified Random Sampling",
      "Cluster Sampling",
      "Systematic Sampling",
      "Purposive Sampling",
    ],
    correctIndex: 4,
    explanation:
      "Purposive Sampling (pemilihan berdasarkan pertimbangan subjektif peneliti) adalah metode non-probability sampling karena tidak setiap unit populasi memiliki peluang terpilih yang diketahui (>0). Keempat teknik lainnya adalah probability sampling.",
    reference: "Metodologi Survei BPS",
  },
  {
    id: "samp-02",
    category: "sampling",
    subtopic: "Systematic Sampling",
    difficulty: "mudah",
    question:
      "Populasi terdiri atas N = 500 rumah tangga dalam daftar berurut nomor 1 hingga 500, dan akan diambil n = 25 rumah tangga dengan Systematic Sampling. Jika angka acak pertama terpilih adalah 7, maka nomor urut responden ke-2 dan ke-3 adalah...",
    options: [
      "17 dan 27",
      "27 dan 47",
      "14 dan 21",
      "25 dan 45",
      "27 dan 54",
    ],
    correctIndex: 1,
    explanation:
      "Interval penarikan sampel k = N / n = 500 / 25 = 20. Dimulai dari unit ke-7, maka unit berikutnya adalah 7 + 20 = 27 dan 27 + 20 = 47.",
    reference: "Teknik Sampling Sistematik",
  },
  {
    id: "samp-03",
    category: "sampling",
    subtopic: "Stratified Random Sampling",
    difficulty: "mudah",
    question:
      "Sebuah kecamatan memiliki N = 1.000 usaha yang dikelompokkan menjadi usaha kecil (N₁ = 500), menengah (N₂ = 300), dan besar (N₃ = 200). Jika diambil sampel berukuran n = 100 dengan alokasi proporsional, jumlah sampel dari strata usaha besar adalah...",
    options: ["10", "20", "30", "40", "50"],
    correctIndex: 1,
    explanation:
      "Pada alokasi proporsional, nₕ = (Nₕ / N) × n. Untuk usaha besar: n₃ = (200 / 1.000) × 100 = 20 usaha (usaha kecil 50, menengah 30).",
    reference: "Sampling Berstrata Proporsional",
  },
  {
    id: "samp-04",
    category: "sampling",
    subtopic: "Stratified vs Cluster Sampling",
    difficulty: "sedang",
    question:
      "Prinsip pembagian kelompok agar Stratified Sampling menghasilkan estimasi paling presisi (ragam kecil) sekaligus membedakannya dari Cluster Sampling adalah...",
    options: [
      "Di dalam strata heterogen, antar-strata homogen",
      "Di dalam strata homogen, antar-strata heterogen",
      "Di dalam strata dan antar-strata sama-sama homogen",
      "Di dalam strata dan antar-strata sama-sama heterogen",
      "Strata hanya dipilih sebagian secara acak tanpa diambil semuanya",
    ],
    correctIndex: 1,
    explanation:
      "Stratified Sampling efektif apabila unit di dalam tiap strata dibuat sehomogen mungkin, sementara antar-strata berbeda jauh (heterogen), lalu setiap strata diambil sampelnya. Kebalikannya, Cluster Sampling efisien jika di dalam tiap klaster heterogen dan antar-klaster mirip/homogen.",
    reference: "Perbandingan Stratified & Cluster",
  },
  {
    id: "samp-05",
    category: "sampling",
    subtopic: "Ukuran Sampel Rumus Slovin",
    difficulty: "sedang",
    question:
      "Dengan menggunakan rumus Slovin untuk populasi berukuran N = 10.000 rumah tangga dan batas toleransi kesalahan (margin of error) e = 5% (0,05), ukuran sampel minimal n (dibulatkan ke atas) adalah...",
    options: ["200", "278", "370", "385", "400"],
    correctIndex: 3,
    explanation:
      "Rumus Slovin: n = N / (1 + N·e²) = 10.000 / (1 + 10.000 × 0,05²) = 10.000 / (1 + 25) = 10.000 / 26 ≈ 384,62. Dibulatkan ke atas menjadi 385.",
    reference: "Penentuan Ukuran Sampel",
  },
  {
    id: "samp-06",
    category: "sampling",
    subtopic: "Penimbang Desain (Design Weight)",
    difficulty: "sedang",
    question:
      "Dalam suatu survei kompleks, sebuah rumah tangga memiliki peluang terpilih (inclusion probability) πᵢ = 0,02. Nilai penimbang dasar (base/design weight) rumah tangga tersebut dalam estimasi total populasi adalah...",
    options: ["0,02", "2", "20", "50", "500"],
    correctIndex: 3,
    explanation:
      "Design weight adalah kebalikan dari peluang terpilih: wᵢ = 1 / πᵢ = 1 / 0,02 = 50. Artinya 1 rumah tangga sampel tersebut mewakili 50 rumah tangga di populasi.",
    reference: "Pengolahan & Penimbangan Survei BPS",
  },
  {
    id: "samp-07",
    category: "sampling",
    subtopic: "Sampling Error vs Non-Sampling Error",
    difficulty: "mudah",
    question:
      "Kesalahan berikut yang TETAP dapat muncul baik pada pelaksanaan SENSUS lengkap maupun SURVEI sampel (tidak hilang meski seluruh populasi dicacah) adalah...",
    options: [
      "Sampling error",
      "Varians estimasi karena ukuran sampel kecil",
      "Non-sampling error (misal salah tafsir pertanyaan atau non-respons)",
      "Galat penimbangan antar-strata",
      "Design effect (Deff)",
    ],
    correctIndex: 2,
    explanation:
      "Pada sensus, sampling error bernilai nol karena seluruh unit populasi dicacah. Namun non-sampling error (kesalahan pewawancara, responden menolak/keliru menjawab, error entri data, cakupan kerangka kurang lengkap) tetap terjadi baik di sensus maupun survei.",
    reference: "Kualitas Data Survei & Sensus",
  },
  {
    id: "samp-08",
    category: "sampling",
    subtopic: "Faktor Koreksi Populasi Terhingga (FPC)",
    difficulty: "sulit",
    question:
      "Pada Simple Random Sampling tanpa pengembalian dari populasi terbatas N dengan fraksi sampling f = n/N yang cukup besar (misal > 5%), faktor koreksi populasi terhingga (Finite Population Correction / FPC) yang mengalikan varians S²/n adalah...",
    options: [
      "(N − n) / (N − 1)",
      "n / N",
      "(n − 1) / (N − 1)",
      "N / (N − n)",
      "1 + (n / N)",
    ],
    correctIndex: 0,
    explanation:
      "Pada SRS tanpa pengembalian, Var(x̄) = [(N − n) / (N − 1)] × (S² / n) atau sering ditulis (1 − f)·(s² / n) dengan pembagi n − 1 pada s². Semakin mendekati sensus (n → N), faktor FPC mendekati 0 sehingga sampling error menyusut.",
    reference: "Teori Sampling Klasik",
  },
  {
    id: "samp-09",
    category: "sampling",
    subtopic: "Kerangka Sampel (Sampling Frame)",
    difficulty: "sedang",
    question:
      "Jika dalam sebuah survei usaha terdapat sejumlah usaha baru di lapangan yang belum tercatat sama sekali di dalam daftar kerangka sampel (sampling frame), maka potensi bias yang timbul disebut...",
    options: [
      "Overcoverage error",
      "Undercoverage error",
      "Recall bias",
      "Item non-response",
      "Interviewer effect",
    ],
    correctIndex: 1,
    explanation:
      "Undercoverage terjadi ketika sebagian unit populasi sasaran tidak tercantum di dalam kerangka sampel sehingga peluang terpilihnya nol. Kebalikannya, unit di luar populasi yang masuk ke kerangka sampel disebut overcoverage.",
    reference: "Desain Kerangka Sampel BPS",
  },
  {
    id: "samp-10",
    category: "sampling",
    subtopic: "Probability Proportional to Size (PPS)",
    difficulty: "sulit",
    question:
      "Pada survei dua tahap (Two-Stage Sampling) di BPS seperti pemilihan Blok Sensus (PSU) pada tahap pertama, metode Probability Proportional to Size (PPS) bertujuan agar...",
    options: [
      "Semua blok sensus kecil dan besar memiliki peluang terpilih yang persis sama",
      "Blok sensus dengan jumlah muatan rumah tangga lebih besar memiliki peluang terpilih lebih besar di tahap pertama",
      "Setiap kabupaten hanya diwakili oleh 1 blok sensus saja",
      "Tidak diperlukan lagi penimbang pada tahap kedua",
      "Responden boleh memilih sendiri kuesionernya",
    ],
    correctIndex: 1,
    explanation:
      "PPS memberikan peluang terpilih di tahap pertama sebanding dengan ukuran (size, misalnya banyaknya muatan rumah tangga/penduduk) tiap Blok Sensus (PSU), sehingga bila tahap kedua mengambil jumlah unit tetap per BS, rancangan menjadi mendekati self-weighting.",
    reference: "Multistage & PPS Sampling BPS",
  },
  {
    id: "samp-11",
    category: "sampling",
    subtopic: "Design Effect (Deff)",
    difficulty: "sedang",
    question:
      "Jika ukuran sampel yang dibutuhkan dengan metode Simple Random Sampling (SRS) adalah 400 rumah tangga, dan diketahui survei klaster yang direncanakan memiliki Design Effect (Deff) sebesar 2,0, maka ukuran sampel efektif yang dibutuhkan menjadi...",
    options: ["200", "400", "600", "800", "1.600"],
    correctIndex: 3,
    explanation:
      "Design Effect (Deff) = Var(desain kompleks) / Var(SRS). Untuk mempertahankan tingkat presisi yang sama dengan SRS, jumlah sampel desain kompleks = n_SRS × Deff = 400 × 2,0 = 800 rumah tangga.",
    reference: "Efisiensi Desain Sampel",
  },
  {
    id: "samp-12",
    category: "sampling",
    subtopic: "Alokasi Neyman",
    difficulty: "sulit",
    question:
      "Selain mempertimbangkan ukuran populasi tiap strata (Nₕ), Alokasi Neyman (Neyman Allocation) dalam Stratified Sampling juga mengalokasikan sampel lebih banyak ke strata yang memiliki...",
    options: [
      "Biaya pencacahan paling mahal",
      "Simpangan baku (keragaman internal Sₕ) paling besar",
      "Rata-rata nilai variabel paling kecil",
      "Lokasi paling dekat dengan kantor provinsi",
      "Tingkat respons paling rendah",
    ],
    correctIndex: 1,
    explanation:
      "Pada Alokasi Neyman, nₕ sebanding dengan Nₕ × Sₕ. Strata yang lebih besar ukurannya dan lebih beragam/heterogen (Sₕ besar) diberi sampel lebih banyak untuk meminimalkan varians total estimator.",
    reference: "Alokasi Optimum Sampel Berstrata",
  },
  {
    id: "samp-13",
    category: "sampling",
    subtopic: "Non-Response Bias",
    difficulty: "mudah",
    question:
      "Dalam survei pengeluaran rumah tangga, ditemukan bahwa mayoritas rumah tangga berpendapatan sangat tinggi menolak diwawancarai atau tidak pernah berada di rumah. Kondisi ini dapat memicu...",
    options: [
      "Overestimasi rata-rata pengeluaran karena sampel lengkap",
      "Unit non-response bias yang menyebabkan estimasi pengeluaran rata-rata menjadi bias ke bawah (underestimate)",
      "Hilangnya sampling error pada populasi",
      "Perubahan skala data dari rasio menjadi nominal",
      "Peningkatan presisi karena ragam mengecil secara alami",
    ],
    correctIndex: 1,
    explanation:
      "Ketika kelompok karakteristik tertentu (misal rumah tangga kaya) secara sistematis gagal terwawancarai (unit non-response), rata-rata sampel kehilangan nilai ekstrem atas sehingga meng-underestimate nilai populasi sebenarnya.",
    reference: "Penanganan Non-Respons Survei",
  },
  {
    id: "samp-14",
    category: "sampling",
    subtopic: "Blok Sensus & SLS",
    difficulty: "sedang",
    question:
      "Dalam operasional survei lapangan BPS berbasis area, wilayah pencacahan terkecil yang dibentuk untuk keperluan sensus/survei dengan batas jelas (alami/buatan) dan muatan sekitar seratusan rumah tangga disebut...",
    options: [
      "Provinsi Statistik",
      "Blok Sensus (BS)",
      "Zona Ekonomi Eksklusif",
      "Distrik Fiskal",
      "Klaster Industri Baku",
    ],
    correctIndex: 1,
    explanation:
      "Blok Sensus (BS) adalah wilayah kerja pencacahan yang merupakan bagian dari wilayah desa/kelurahan dan menjadi kerangka sampel area (Primary Sampling Unit / PSU) dalam berbagai survei BPS seperti Susenas dan Sakernas.",
    reference: "Operasional Lapangan BPS",
  },

  // ================= GSBPM & PENGOLAHAN DATA (14 soal) =================
  {
    id: "gsbpm-01",
    category: "gsbpm",
    subtopic: "Urutan Fase GSBPM",
    difficulty: "mudah",
    question:
      "Urutan lengkap delapan fase dalam standar proses bisnis statistik GSBPM (Generic Statistical Business Process Model) yang menjadi rujukan BPS adalah...",
    options: [
      "Specify Needs – Design – Build – Collect – Process – Analyze – Disseminate – Evaluate",
      "Design – Specify Needs – Collect – Build – Process – Analyze – Disseminate – Evaluate",
      "Specify Needs – Build – Design – Collect – Analyze – Process – Disseminate – Evaluate",
      "Specify Needs – Design – Collect – Build – Process – Disseminate – Analyze – Evaluate",
      "Plan – Design – Build – Collect – Clean – Analyze – Publish – Audit",
    ],
    correctIndex: 0,
    explanation:
      "Urutan baku 8 fase GSBPM adalah: (1) Specify Needs, (2) Design, (3) Build, (4) Collect, (5) Process, (6) Analyze, (7) Disseminate, dan (8) Evaluate.",
    reference: "Modul Diklat Pusdiklat BPS: GSBPM",
  },
  {
    id: "gsbpm-02",
    category: "gsbpm",
    subtopic: "Fase Specify Needs",
    difficulty: "mudah",
    question:
      "Kegiatan mengidentifikasi kebutuhan data pengguna, berkonsultasi dengan pemangku kepentingan, dan mengecek ketersediaan data yang sudah ada sebelum merancang survei baru berada pada fase...",
    options: [
      "Design",
      "Specify Needs",
      "Build",
      "Collect",
      "Analyze",
    ],
    correctIndex: 1,
    explanation:
      "Fase 1 (Specify Needs) berfokus pada identifikasi kebutuhan data, konfirmasi kebutuhan bersama pemangku kepentingan, penetapan tujuan keluaran, identifikasi konsep, dan pengecekan ketersediaan data eksisting.",
    reference: "GSBPM Fase 1",
  },
  {
    id: "gsbpm-03",
    category: "gsbpm",
    subtopic: "Fase Design",
    difficulty: "sedang",
    question:
      "Perancangan metodologi sampling, penyusunan draf konsep variabel/definisi, perancangan alur kuesioner, dan desain sistem pengolahan merupakan aktivitas utama pada fase GSBPM...",
    options: [
      "Specify Needs",
      "Design",
      "Build",
      "Process",
      "Evaluate",
    ],
    correctIndex: 1,
    explanation:
      "Fase 2 (Design) berisi kegiatan perancangan output, deskripsi variabel, metodologi pengumpulan data, kerangka & metode sampling, serta desain alur pengolahan dan analisis sebelum instrumen dibangun secara fisik/digital.",
    reference: "GSBPM Fase 2",
  },
  {
    id: "gsbpm-04",
    category: "gsbpm",
    subtopic: "Fase Build",
    difficulty: "sedang",
    question:
      "Pengembangan aplikasi pendataan digital (seperti konfigurasi kuesioner CAPI pada tablet), pengujian instrumen/uji coba (pilot test), dan penyiapan panduan pencacahan termasuk ke dalam fase GSBPM...",
    options: [
      "Specify Needs",
      "Design",
      "Build",
      "Collect",
      "Process",
    ],
    correctIndex: 2,
    explanation:
      "Fase 3 (Build) adalah fase membangun dan menguji semua instrumen pengumpulan data, komponen sistem perangkat lunak pengolahan/diseminasi, alur kerja produksi, hingga melakukan uji coba instrumen sebelum terjun ke lapangan.",
    reference: "GSBPM Fase 3",
  },
  {
    id: "gsbpm-05",
    category: "gsbpm",
    subtopic: "Moda Pengumpulan Data CAPI",
    difficulty: "mudah",
    question:
      "Metode wawancara tatap muka di mana petugas pencacah lapangan membawa perangkat elektronik (tablet/smartphone) untuk langsung mengisi kuesioner digital dan memvalidasi isian di lokasi responden dikenal sebagai...",
    options: ["PAPI", "CAPI", "CATI", "CAWI", "Kompromin"],
    correctIndex: 1,
    explanation:
      "CAPI (Computer-Assisted Personal Interviewing) adalah wawancara tatap muka berbantuan perangkat komputer/tablet. PAPI memakai kertas; CATI via telepon; CAWI pengisian web mandiri oleh responden; Kompromin adalah kompilasi produk administrasi.",
    reference: "Moda Pendataan BPS (Fase Collect)",
  },
  {
    id: "gsbpm-06",
    category: "gsbpm",
    subtopic: "Moda CAWI vs CATI",
    difficulty: "mudah",
    question:
      "Pada Sensus Penduduk atau survei perusahaan tertentu, BPS mengirimkan tautan agar responden dapat mengisi formulir survei secara daring dan mandiri melalui peramban web tanpa didatangi pewawancara. Moda ini disebut...",
    options: ["PAPI", "CAPI", "CATI", "CAWI", "Census Enumeration"],
    correctIndex: 3,
    explanation:
      "CAWI (Computer-Assisted Web Interviewing) adalah metode pengumpulan data mandiri berbasis web oleh responden.",
    reference: "Moda Pendataan BPS",
  },
  {
    id: "gsbpm-07",
    category: "gsbpm",
    subtopic: "Fase Process: Editing & Validasi",
    difficulty: "mudah",
    question:
      "Pemeriksaan konsistensi logis antar-isian kuesioner (misalnya memastikan usia balita tidak tercatat sudah menamatkan jenjang S-1 atau berstatus bekerja) dalam tahapan pengolahan data disebut...",
    options: [
      "Coding",
      "Editing",
      "Weighting",
      "Tabulating",
      "Dissemination",
    ],
    correctIndex: 1,
    explanation:
      "Editing adalah proses memeriksa kewajaran, kelengkapan, dan konsistensi logis data hasil pencacahan agar kesalahan entri atau wawancara dapat dideteksi dan diperbaiki sebelum analisis.",
    reference: "GSBPM Fase 5: Process",
  },
  {
    id: "gsbpm-08",
    category: "gsbpm",
    subtopic: "Fase Process: Coding (KBLI/KBJI)",
    difficulty: "sedang",
    question:
      "Pemberian kode numerik standar terhadap uraian teks lapangan usaha responden (misal berdasarkan KBLI) atau jenis pekerjaan (KBJI) agar data dapat diklasifikasikan secara seragam merupakan kegiatan...",
    options: [
      "Imputasi",
      "Coding",
      "Sampling",
      "Anonimisasi",
      "Kalibrasi",
    ],
    correctIndex: 1,
    explanation:
      "Coding (pengkodean) menerjemahkan jawaban kualitatif/teks terbuka menjadi kode klasifikasi baku seperti KBLI (Klasifikasi Baku Lapangan Usaha Indonesia) atau KBJI (Klasifikasi Baku Jabatan Indonesia).",
    reference: "GSBPM Fase 5: Process",
  },
  {
    id: "gsbpm-09",
    category: "gsbpm",
    subtopic: "Penanganan Missing Value (Imputasi)",
    difficulty: "sedang",
    question:
      "Pada tahap pengolahan data survei, metode mengisi nilai variabel yang hilang (item non-response) menggunakan informasi dari responden lain yang karakteristiknya paling mirip disebut...",
    options: [
      "Hot-deck imputation",
      "Listwise deletion",
      "Post-stratification",
      "Simple random weighting",
      "Data truncation",
    ],
    correctIndex: 0,
    explanation:
      "Hot-deck imputation mengisi nilai yang hilang pada seorang responden dengan meminjam nilai dari responden donor yang cocok pada variabel bantu tertentu dalam survei yang sama. Listwise deletion justru membuang seluruh baris pengamatan.",
    reference: "GSBPM Fase 5: Impute",
  },
  {
    id: "gsbpm-10",
    category: "gsbpm",
    subtopic: "Fase Analyze vs Process",
    difficulty: "sedang",
    question:
      "Sub-proses berikut yang termasuk ke dalam fase ke-6 GSBPM (Analyze), BUKAN fase ke-5 (Process), adalah...",
    options: [
      "Data capture / entri data kuesioner",
      "Pemberian penimbang (calculate weights)",
      "Imputasi nilai yang hilang",
      "Pengendalian pengungkapan statistik (apply disclosure control) dan interpretasi output",
      "Pengkodean KBLI dan wilayah",
    ],
    correctIndex: 3,
    explanation:
      "Pada GSBPM, fase Analyze mencakup penyiapan draf output, validasi output terhadap sumber lain, interpretasi dan penjelasan hasil, penerapan Statistical Disclosure Control (agar identitas individu responden tidak bisa dilacak dari tabel/microdata), serta finalisasi output.",
    reference: "GSBPM Fase 6: Analyze",
  },
  {
    id: "gsbpm-11",
    category: "gsbpm",
    subtopic: "Statistical Disclosure Control",
    difficulty: "sulit",
    question:
      "Mengapa sebelum tabel silang atau data mikro (microdata) hasil survei dipublikasikan kepada umum pada tahap Analyze/Disseminate, BPS harus melakukan Statistical Disclosure Control (SDC)?",
    options: [
      "Agar ukuran file PDF menjadi lebih ringan diunduh",
      "Untuk mencegah teridentifikasinya identitas individu responden atau perusahaan tertentu dari sel tabel yang terlalu rinci",
      "Untuk memperbesar nilai R² pada analisis regresi",
      "Agar semua responden mendapat hasil survei lewat pos",
      "Untuk menaikkan angka respons lapangan",
    ],
    correctIndex: 1,
    explanation:
      "Statistical Disclosure Control (seperti penghapusan variabel pengenal langsung, pengelompokan kategori ekstrem, atau supresi sel dengan jumlah unit sangat sedikit) menjaga kerahasiaan data individu sebagaimana diamanatkan UU Statistik.",
    reference: "Kerahasiaan & Diseminasi Data",
  },
  {
    id: "gsbpm-12",
    category: "gsbpm",
    subtopic: "Fase Disseminate",
    difficulty: "mudah",
    question:
      "Rilis Berita Resmi Statistik (BRS), pemutakhiran sistem diseminasi/tabel dinamis web, serta penyediaan dukungan layanan konsultasi pengguna data berada pada fase GSBPM...",
    options: [
      "Collect",
      "Process",
      "Analyze",
      "Disseminate",
      "Specify Needs",
    ],
    correctIndex: 3,
    explanation:
      "Fase 7 (Disseminate) mengelola pelepasan produk statistik ke pelanggan, pembaruan sistem keluaran, promosi produk diseminasi, serta manajemen dukungan pengguna data.",
    reference: "GSBPM Fase 7: Disseminate",
  },
  {
    id: "gsbpm-13",
    category: "gsbpm",
    subtopic: "Fase Evaluate",
    difficulty: "mudah",
    question:
      "Berdasarkan prinsip GSBPM, kapan evaluasi kualitas proses bisnis statistik pada fase ke-8 (Evaluate) idealnya dijalankan?",
    options: [
      "Hanya 5 tahun sekali setelah sensus berakhir",
      "Dilakukan berdasarkan masukan dari seluruh fase untuk menghasilkan rencana perbaikan bagi siklus kegiatan berikutnya",
      "Hanya dilakukan apabila terjadi kekurangan anggaran",
      "Dilakukan sebelum fase Specify Needs dimulai",
      "Hanya mengevaluasi kemampuan mencetak PDF publikasi",
    ],
    correctIndex: 1,
    explanation:
      "Fase Evaluate mengumpulkan masukan evaluasi dari tiap fase (metodologi, aplikasi, pencacahan, pengolahan, diseminasi) dan menyusun laporan evaluasi serta rencana aksi perbaikan untuk pelaksanaan berikutnya.",
    reference: "GSBPM Fase 8: Evaluate",
  },
  {
    id: "gsbpm-14",
    category: "gsbpm",
    subtopic: "Kompilasi Produk Administrasi",
    difficulty: "sedang",
    question:
      "Metode pengumpulan data yang memanfaatkan catatan, registrasi, atau basis data administratif yang sudah dikumpulkan oleh instansi/dinas untuk kepentingan pelayanan (bukan wawancara survei baru) dikenal di BPS dengan istilah...",
    options: [
      "Sensus Penduduk Lengkap",
      "Kompilasi Produk Administrasi (Kompromin)",
      "Survei Panel Rumah Tangga",
      "Snowball Sampling",
      "Observasi Eksperimen",
    ],
    correctIndex: 1,
    explanation:
      "Kompilasi Produk Administrasi (Kompromin) memanfaatkan data registrasi/administrasi milik instansi (misal data Adminduk, catatan ekspor-impor Bea Cukai, kunjungan hotel/wisata, atau statistik dinas) menjadi informasi statistik.",
    reference: "Cara Pengumpulan Data UU 16/1997",
  },

  // ================= REGULASI (UU 16/1997, SDI) & INDIKATOR BPS (14 soal) =================
  {
    id: "reg-01",
    category: "regulasi-indikator",
    subtopic: "Jenis Statistik UU 16/1997",
    difficulty: "mudah",
    question:
      "Menurut UU Nomor 16 Tahun 1997 tentang Statistik, berdasarkan tujuan pemanfaatannya secara luas maupun instansional, kegiatan statistik dibagi menjadi tiga jenis yaitu...",
    options: [
      "Statistik Deskriptif, Inferensial, dan Non-Parametrik",
      "Statistik Dasar, Statistik Sektoral, dan Statistik Khusus",
      "Statistik Nasional, Provinsi, dan Kabupaten/Kota",
      "Statistik Ekonomi, Sosial, dan Kependudukan",
      "Statistik Primer, Sekunder, dan Tersier",
    ],
    correctIndex: 1,
    explanation:
      "UU No. 16 Tahun 1997 membagi statistik menjadi: Statistik Dasar (diselenggarakan oleh BPS), Statistik Sektoral (diselenggarakan oleh instansi pemerintah sesuai lingkup tugasnya), dan Statistik Khusus (diselenggarakan oleh masyarakat/swasta/perorangan).",
    reference: "UU No. 16 Tahun 1997 Pasal 11–14",
  },
  {
    id: "reg-02",
    category: "regulasi-indikator",
    subtopic: "Kerahasiaan Data Responden",
    difficulty: "mudah",
    question:
      "Berdasarkan UU No. 16 Tahun 1997, petugas statistik maupun BPS wajib menjamin kerahasiaan keterangan yang diberikan responden. Keterangan perseorangan/perusahaan responden...",
    options: [
      "Wajib dibuka kepada aparat pajak apabila diminta secara lisan",
      "Boleh dijual kepada perusahaan pemasaran untuk pendanaan survei",
      "Tidak boleh disebarluaskan atau dijadikan alat bukti hukum/pajak terhadap responden secara individu",
      "Hanya dirahasiakan selama 1 tahun sejak pencacahan",
      "Wajib dipublikasikan nama dan alamatnya di lampiran BRS",
    ],
    correctIndex: 2,
    explanation:
      "Pasal 21 UU No. 16 Tahun 1997 menjamin kerahasiaan keterangan yang diberikan responden kepada penyelenggara kegiatan statistik dasar/sektoral, sehingga data individu tidak dapat dipublikasikan atau digunakan untuk merugikan responden.",
    reference: "UU No. 16 Tahun 1997 Pasal 21",
  },
  {
    id: "reg-03",
    category: "regulasi-indikator",
    subtopic: "Rekomendasi Statistik Sektoral (Romantik)",
    difficulty: "sedang",
    question:
      "Apabila suatu Dinas atau Kementerian hendak menyelenggarakan survei Statistik Sektoral yang hasilnya akan dipublikasikan, instansi tersebut wajib memberitahukan rancangan penyelenggaraannya kepada BPS untuk mendapatkan...",
    options: [
      "Izin usaha statistik komersial",
      "Rekomendasi kegiatan statistik (melalui layanan Romantik)",
      "Surat pengesahan APBN dari BPS",
      "Sertifikat akreditasi BAN-PT",
      "Keputusan Presiden khusus survei",
    ],
    correctIndex: 1,
    explanation:
      "Sesuai UU 16/1997 dan PP No. 51 Tahun 1999, penyelenggara statistik sektoral wajib memberitahukan rencana survei kepada BPS untuk memperoleh Rekomendasi (saat ini difasilitasi melalui aplikasi Romantik BPS) guna mencegah duplikasi survei dan menjaga standar metodologi.",
    reference: "Pembinaan Statistik Sektoral BPS",
  },
  {
    id: "reg-04",
    category: "regulasi-indikator",
    subtopic: "Prinsip Satu Data Indonesia (SDI)",
    difficulty: "mudah",
    question:
      "Dalam Peraturan Presiden No. 39 Tahun 2019 tentang Satu Data Indonesia (SDI), data yang dihasilkan oleh Produsen Data harus memenuhi empat prinsip utama yaitu...",
    options: [
      "Cepat, murah, rahasia, dan eksklusif",
      "Standar Data, Metadata, Interoperabilitas Data, serta Kode Referensi dan/atau Data Induk",
      "Sensus, survei, kompromin, dan big data",
      "Desain, build, collect, dan disseminate",
      "Validitas, reliabilitas, normalitas, dan homoskedastisitas",
    ],
    correctIndex: 1,
    explanation:
      "Pasal 3 Perpres No. 39 Tahun 2019 menetapkan 4 prinsip Satu Data Indonesia: (1) memenuhi Standar Data, (2) memiliki Metadata, (3) memenuhi kaidah Interoperabilitas Data, dan (4) menggunakan Kode Referensi dan/atau Data Induk.",
    reference: "Perpres No. 39 Tahun 2019 tentang SDI",
  },
  {
    id: "reg-05",
    category: "regulasi-indikator",
    subtopic: "Peran BPS dalam SDI & SIRuSa",
    difficulty: "mudah",
    question:
      "Dalam tata kelola Satu Data Indonesia (SDI), Badan Pusat Statistik (BPS) ditetapkan berperan sebagai Pembina Data tingkat pusat khusus untuk jenis data...",
    options: [
      "Data Geospasial",
      "Data Keuangan Negara",
      "Data Statistik",
      "Data Kepegawaian ASN",
      "Data Pertanahan",
    ],
    correctIndex: 2,
    explanation:
      "Dalam SDI, Pembina Data tingkat pusat meliputi BPS (untuk Data Statistik), Badan Informasi Geospasial / BIG (untuk Data Geospasial), dan Kementerian Keuangan (untuk Data Keuangan Negara tingkat pusat). SIRuSa (sirusa.bps.go.id) menjadi portal rujukan metadata statistiknya.",
    reference: "Perpres SDI & SIRuSa BPS",
  },
  {
    id: "reg-06",
    category: "regulasi-indikator",
    subtopic: "Konsep Kemiskinan BPS",
    difficulty: "sedang",
    question:
      "Dalam mengukur angka kemiskinan di Indonesia menggunakan data SUSENAS, BPS menerapkan pendekatan kemampuan memenuhi kebutuhan dasar (Basic Needs Approach). Seseorang dikategorikan miskin apabila...",
    options: [
      "Tidak memiliki rekening bank dan rumah permanen",
      "Rata-rata pengeluaran per kapita per bulan berada di bawah Garis Kemiskinan (makanan dan bukan makanan)",
      "Pendapatan rumah tangganya lebih kecil dari Upah Minimum Provinsi (UMP)",
      "Status pekerjaannya adalah pekerja bebas atau tidak tetap",
      "Tidak menamatkan pendidikan menengah atas",
    ],
    correctIndex: 1,
    explanation:
      "BPS menggunakan pendekatan Basic Needs Approach: penduduk miskin adalah penduduk yang memiliki rata-rata pengeluaran per kapita per bulan di bawah Garis Kemiskinan (gabungan Garis Kemiskinan Makanan setara 2.100 kilokalori per orang per hari dan Garis Kemiskinan Non-Makanan).",
    reference: "Konsep & Definisi Kemiskinan BPS",
  },
  {
    id: "reg-07",
    category: "regulasi-indikator",
    subtopic: "Penghitungan TPT (SAKERNAS)",
    difficulty: "sedang",
    question:
      "Hasil SAKERNAS suatu wilayah mencatat penduduk usia kerja (15 tahun ke atas) berjumlah 140 juta orang, terdiri atas: Bekerja = 95 juta, Pengangguran Terbuka = 5 juta, dan Bukan Angkatan Kerja (sekolah/mengurus rumah tangga/lainnya) = 40 juta. Tingkat Pengangguran Terbuka (TPT) wilayah tersebut adalah...",
    options: ["3,57%", "4,00%", "5,00%", "5,26%", "7,14%"],
    correctIndex: 2,
    explanation:
      "Angkatan Kerja = Bekerja + Pengangguran Terbuka = 95 + 5 = 100 juta (Bukan Angkatan Kerja tidak ikut di penyebut). Maka TPT = (Pengangguran Terbuka / Angkatan Kerja) × 100% = (5 / 100) × 100% = 5,00%.",
    reference: "Indikator Ketenagakerjaan BPS",
  },
  {
    id: "reg-08",
    category: "regulasi-indikator",
    subtopic: "Komponen Indeks Pembangunan Manusia (IPM)",
    difficulty: "mudah",
    question:
      "Indeks Pembangunan Manusia (IPM) metode baru yang dipublikasikan BPS diukur melalui tiga dimensi dasar yaitu...",
    options: [
      "Pendapatan per kapita, tingkat inflasi, dan rasio Gini",
      "Umur panjang & hidup sehat, pengetahuan (pendidikan), dan standar hidup layak",
      "Angka pengangguran, tingkat kemiskinan, dan pertumbuhan ekonomi",
      "Harapan hidup, kualitas lingkungan, dan kesetaraan gender",
      "PDRB per kapita, angka melek huruf, dan rasio ketergantungan",
    ],
    correctIndex: 1,
    explanation:
      "IPM mencakup 3 dimensi: (1) Umur panjang dan hidup sehat (Umur Harapan Hidup saat lahir), (2) Pengetahuan (Harapan Lama Sekolah dan Rata-rata Lama Sekolah), dan (3) Standar hidup layak (Pengeluaran riil per kapita yang disesuaikan).",
    reference: "Indikator IPM BPS",
  },
  {
    id: "reg-09",
    category: "regulasi-indikator",
    subtopic: "Rasio Gini (Gini Ratio)",
    difficulty: "mudah",
    question:
      "BPS menggunakan Rasio Gini untuk memantau tingkat ketimpangan pengeluaran penduduk. Apabila suatu provinsi mengalami kenaikan Rasio Gini dari 0,340 menjadi 0,410, hal tersebut mengindikasikan...",
    options: [
      "Pemerataan pengeluaran penduduk semakin membaik",
      "Tingkat ketimpangan pengeluaran penduduk semakin melebar/memburuk",
      "Seluruh penduduk mengalami penurunan pengeluaran nominal",
      "Angka kemiskinan absolut pasti turun menjadi nol",
      "Harga kebutuhan pokok mengalami deflasi",
    ],
    correctIndex: 1,
    explanation:
      "Nilai Rasio Gini berkisar antara 0 (kemerataan sempurna) sampai 1 (ketimpangan sempurna). Kenaikan nilai Rasio Gini dari 0,340 ke 0,410 berarti ketimpangan pengeluaran antar-kelompok penduduk meningkat.",
    reference: "Indikator Ketimpangan BPS",
  },
  {
    id: "reg-10",
    category: "regulasi-indikator",
    subtopic: "PDB / Pertumbuhan Ekonomi",
    difficulty: "sedang",
    question:
      "Untuk mengukur laju pertumbuhan ekonomi riil dari tahun ke tahun dengan menghilangkan pengaruh kenaikan harga (inflasi), penghitungan PDB/PDRB yang digunakan oleh BPS adalah...",
    options: [
      "PDB Atas Dasar Harga Berlaku (ADHB)",
      "PDB Atas Dasar Harga Konstan (ADHK)",
      "PDB Nominal Netto",
      "Neraca Pembayaran Berjalan",
      "Indeks Harga Produsen",
    ],
    correctIndex: 1,
    explanation:
      "Pertumbuhan ekonomi riil dihitung dari perubahan PDB/PDRB Atas Dasar Harga Konstan (ADHK) yang menilai barang dan jasa memakai harga pada satu tahun dasar tetap, sehingga faktor perubahan harga/inflasi sudah dikeluarkan. ADHB dipakai untuk melihat struktur dan besaran nilai nominal ekonomi.",
    reference: "Neraca Nasional & PDB BPS",
  },
  {
    id: "reg-11",
    category: "regulasi-indikator",
    subtopic: "Jenis Metadata dalam SDI / SIRuSa",
    difficulty: "sedang",
    question:
      "Di dalam sistem Metadata Statistik BPS (SIRuSa dan Satu Data Indonesia), informasi metadata statistik dikelompokkan menjadi tiga jenis utama yaitu...",
    options: [
      "Metadata Primer, Sekunder, dan Tersier",
      "Metadata Kegiatan, Metadata Variabel, dan Metadata Indikator",
      "Metadata Pusat, Provinsi, dan Kabupaten",
      "Metadata Kualitatif, Kuantitatif, dan Campuran",
      "Metadata Input, Proses, dan Output",
    ],
    correctIndex: 1,
    explanation:
      "Metadata Statistik BPS terbagi atas 3 struktur standar: Metadata Kegiatan (MS-Keg, menjelaskan penyelenggaraan kegiatan survei/kompromin), Metadata Variabel (MS-Var, menjelaskan konsep/definisi tiap variabel), dan Metadata Indikator (MS-Ind, menjelaskan formula dan interpretasi indikator).",
    reference: "SIRuSa & Metadata Statistik BPS",
  },
  {
    id: "reg-12",
    category: "regulasi-indikator",
    subtopic: "Penghitungan Laju Inflasi",
    difficulty: "mudah",
    question:
      "Apabila Indeks Harga Konsumen (IHK) suatu kota pada bulan ini tercatat sebesar 126,0 sementara IHK bulan sebelumnya adalah 120,0, maka laju inflasi bulanan (month-to-month) kota tersebut sebesar...",
    options: ["4,76%", "5,00%", "5,20%", "6,00%", "6,20%"],
    correctIndex: 1,
    explanation:
      "Inflasi month-to-month = [(IHK_t − IHK_{t-1}) / IHK_{t-1}] × 100% = [(126 − 120) / 120] × 100% = (6 / 120) × 100% = 5,00%.",
    reference: "Statistik Harga & Inflasi BPS",
  },
  {
    id: "reg-13",
    category: "regulasi-indikator",
    subtopic: "Sumber Data Sensus & Survei Utama BPS",
    difficulty: "mudah",
    question:
      "Survei rutin BPS yang menjadi sumber data utama untuk penghitungan angka kemiskinan dan pola pengeluaran konsumsi rumah tangga di Indonesia adalah...",
    options: [
      "SAKERNAS (Survei Angkatan Kerja Nasional)",
      "SUSENAS (Survei Sosial Ekonomi Nasional)",
      "PODES (Pendataan Potensi Desa)",
      "SURKER (Survei Industri Besar Sedang)",
      "SUPAS (Survei Penduduk Antar Sensus)",
    ],
    correctIndex: 1,
    explanation:
      "SUSENAS mengumpulkan data sosial ekonomi dan pengeluaran konsumsi rumah tangga (makanan/non-makanan) yang dipakai untuk menghitung angka kemiskinan, Gini rasio, serta indikator pendidikan/kesehatan. SAKERNAS fokus pada ketenagakerjaan; PODES mendata infrastruktur/potensi desa.",
    reference: "Survei Inti BPS",
  },
  {
    id: "reg-14",
    category: "regulasi-indikator",
    subtopic: "Sensus Nasional Berkala (UU 16/1997)",
    difficulty: "mudah",
    question:
      "Sesuai amanat UU No. 16 Tahun 1997 tentang Statistik, tiga sensus besar yang diselenggarakan oleh BPS secara berkala sekurang-kurangnya sekali dalam 10 tahun adalah...",
    options: [
      "Sensus Penduduk, Sensus Pendidikan, dan Sensus Kesehatan",
      "Sensus Penduduk, Sensus Pertanian, dan Sensus Ekonomi",
      "Sensus Penduduk, Sensus Industri, dan Sensus Perdagangan",
      "Sensus Rumah Tangga, Sensus Desa, dan Sensus Pajak",
      "Sensus Demografi, Sensus Energi, dan Sensus Keuangan",
    ],
    correctIndex: 1,
    explanation:
      "Pasal 8 UU No. 16 Tahun 1997 menetapkan sensus dilaksanakan sekurang-kurangnya sekali dalam 10 tahun meliputi Sensus Penduduk (tahun berakhiran 0), Sensus Pertanian (tahun berakhiran 3), dan Sensus Ekonomi (tahun berakhiran 6).",
    reference: "UU No. 16 Tahun 1997 Pasal 8",
  },
  {
    id: "samp-15",
    category: "sampling",
    subtopic: "Ukuran Sampel Proporsi Maksimum",
    difficulty: "sedang",
    question:
      "Dalam menghitung ukuran sampel untuk mengestimasi proporsi populasi n₀ = z²·p(1 − p) / e², apabila nilai proporsi p populasi sama sekali belum diketahui, pendekatan konservatif yang memberikan ukuran sampel paling aman/maksimum adalah menetapkan p sebesar...",
    options: ["0,10", "0,25", "0,50", "0,75", "0,90"],
    correctIndex: 2,
    explanation:
      "Hasil kali p(1 − p) mencapai nilai maksimum sebesar 0,25 tepat saat p = 0,50, sehingga menghasilkan ukuran sampel terbesar dan paling aman ketika tidak ada informasi awal tentang proporsi populasi.",
    reference: "Estimasi Proporsi & Ukuran Sampel",
  },
  {
    id: "samp-16",
    category: "sampling",
    subtopic: "Penyesuaian Non-Respons Ukuran Sampel",
    difficulty: "sedang",
    question:
      "Hasil perhitungan ukuran sampel efektif menghasilkan kebutuhan bersih n = 360 responden. Jika pengalaman lapangan memperkirakan tingkat respons (response rate) hanya 90%, jumlah responden yang harus ditarik sebagai sampel awal adalah...",
    options: ["324", "360", "396", "400", "450"],
    correctIndex: 3,
    explanation:
      "Untuk menjaga jumlah akhir tetap memenuhi 360 responden dengan response rate r = 0,90, ukuran sampel awal disesuaikan menjadi n_awal = 360 / 0,90 = 400 responden.",
    reference: "Perencanaan Lapangan Survei",
  },
  {
    id: "samp-17",
    category: "sampling",
    subtopic: "Snowball Sampling",
    difficulty: "mudah",
    question:
      "Ketika meneliti populasi tersembunyi (hidden population) yang tidak tercatat dalam kerangka sampel manapun, peneliti memulai wawancara dari beberapa informan awal lalu meminta rekomendasi responden lain yang memiliki karakteristik sama. Teknik ini disebut...",
    options: [
      "Systematic Sampling",
      "Snowball Sampling",
      "Cluster Sampling",
      "Stratified Sampling",
      "PPS Sampling",
    ],
    correctIndex: 1,
    explanation:
      "Snowball Sampling adalah metode non-probabilitas berantai di mana responden awal merekomendasikan kenalan dengan karakteristik serupa hingga jumlah sampel tercukupi, umum dipakai pada populasi yang tidak memiliki sampling frame.",
    reference: "Metode Sampling Non-Probabilitas",
  },
  {
    id: "gsbpm-15",
    category: "gsbpm",
    subtopic: "Perbedaan KBLI dan KBJI",
    difficulty: "mudah",
    question:
      "Dalam proses pengkodean (coding) hasil pencacahan SAKERNAS atau Sensus Ekonomi, perbedaan fungsi antara KBLI dan KBJI di BPS adalah...",
    options: [
      "KBLI untuk jenis pekerjaan/jabatan individu, KBJI untuk sektor usaha",
      "KBLI untuk klasifikasi lapangan usaha/industri, KBJI untuk klasifikasi jenis pekerjaan/okupasi",
      "KBLI hanya dipakai untuk pertanian, KBJI hanya untuk pegawai negeri",
      "KBLI dan KBJI merupakan nama lain dari kode pos wilayah",
      "KBLI dipakai pada fase Disseminate, KBJI pada fase Evaluate",
    ],
    correctIndex: 1,
    explanation:
      "KBLI (Klasifikasi Baku Lapangan Usaha Indonesia) mengklasifikasikan aktivitas ekonomi/unit usaha (misal pertanian, industri makanan, perdagangan), sedangkan KBJI (Klasifikasi Baku Jabatan Indonesia) mengklasifikasikan jenis pekerjaan individu (misal guru, statistisi, akuntan).",
    reference: "Standar Klasifikasi Statistik BPS",
  },
  {
    id: "gsbpm-16",
    category: "gsbpm",
    subtopic: "Moda CATI",
    difficulty: "mudah",
    question:
      "Metode pengumpulan data survei di mana pewawancara menghubungi responden melalui sambungan telepon dari pusat wawancara sambil langsung memasukkan jawaban ke sistem komputer disebut...",
    options: ["PAPI", "CAPI", "CATI", "CAWI", "Kompromin"],
    correctIndex: 2,
    explanation:
      "CATI (Computer-Assisted Telephone Interviewing) adalah wawancara jarak jauh via telepon yang dipandu dan langsung direkam ke sistem komputer.",
    reference: "GSBPM Fase 4: Collect",
  },
  {
    id: "gsbpm-17",
    category: "gsbpm",
    subtopic: "Cek Ketersediaan Data Eksisting",
    difficulty: "sedang",
    question:
      "Sebelum memutuskan melakukan survei lapangan yang berbiaya besar, tim statistisi terlebih dahulu menelusuri apakah data yang dibutuhkan sudah tersedia dari survei sebelumnya atau catatan administrasi instansi lain. Pada GSBPM, langkah ini berada pada fase...",
    options: [
      "Specify Needs",
      "Design",
      "Build",
      "Process",
      "Disseminate",
    ],
    correctIndex: 0,
    explanation:
      "Pada fase ke-1 GSBPM (Specify Needs), terdapat sub-proses Check data availability untuk memeriksa apakah kebutuhan informasi sudah dapat dipenuhi oleh data eksisting sebelum masuk ke tahap perancangan survei baru.",
    reference: "GSBPM Fase 1: Check Data Availability",
  },
  {
    id: "reg-15",
    category: "regulasi-indikator",
    subtopic: "Pendataan Potensi Desa (PODES)",
    difficulty: "mudah",
    question:
      "Kegiatan pendataan rutin BPS yang unit pencacahannya adalah wilayah administrasi setingkat desa/kelurahan untuk memotret keberadaan infrastruktur jalan, fasilitas pendidikan, kesehatan, dan kerawanan bencana adalah...",
    options: ["SAKERNAS", "SUSENAS", "PODES", "SUPAS", "IHK"],
    correctIndex: 2,
    explanation:
      "PODES (Pendataan Potensi Desa) mengumpulkan data kewilayahan hingga tingkat desa/kelurahan di seluruh Indonesia mengenai ketersediaan infrastruktur, pelayanan dasar, sosial ekonomi, serta potensi desa.",
    reference: "Kegiatan Statistik Utama BPS",
  },
  {
    id: "reg-16",
    category: "regulasi-indikator",
    subtopic: "PDRB ADHB untuk Struktur Ekonomi",
    difficulty: "sedang",
    question:
      "Apabila pemerintah daerah ingin mengetahui seberapa besar persentase kontribusi (pangsa/struktur) sektor industri pengolahan terhadap total ekonomi provinsi pada tahun berjalan, data yang tepat digunakan adalah...",
    options: [
      "PDRB Atas Dasar Harga Berlaku (ADHB)",
      "PDRB Atas Dasar Harga Konstan (ADHK)",
      "Indeks Harga Konsumen (IHK)",
      "Rasio Gini Daerah",
      "Tingkat Pengangguran Terbuka",
    ],
    correctIndex: 0,
    explanation:
      "Distribusi/struktur persentase antar-lapangan usaha pada tahun berjalan mencerminkan nilai ekonomi aktual saat ini sehingga dihitung dari PDRB Atas Dasar Harga Berlaku (ADHB). Sebaliknya, laju pertumbuhan ekonomi antar-waktu dihitung menggunakan PDRB ADHK.",
    reference: "Neraca Regional & PDRB BPS",
  },
  {
    id: "reg-17",
    category: "regulasi-indikator",
    subtopic: "Indeks Kedalaman Kemiskinan (P₁)",
    difficulty: "sulit",
    question:
      "Dalam keluarga indeks kemiskinan Foster-Greer-Thorbecke yang dipublikasikan BPS, ukuran yang menggambarkan rata-rata kesenjangan pengeluaran setiap penduduk miskin terhadap garis kemiskinan (bukan sekadar persentase jumlah orang miskin) adalah...",
    options: [
      "Headcount Index (P₀)",
      "Indeks Kedalaman Kemiskinan / Poverty Gap Index (P₁)",
      "Indeks Pembangunan Manusia (IPM)",
      "Rasio Ketergantungan",
      "Tingkat Partisipasi Angkatan Kerja (TPAK)",
    ],
    correctIndex: 1,
    explanation:
      "Pada ukuran kemiskinan BPS: P₀ (Headcount Index) mengukur persentase penduduk di bawah Garis Kemiskinan; P₁ (Indeks Kedalaman Kemiskinan / Poverty Gap) mengukur rata-rata jarak pengeluaran penduduk miskin dari Garis Kemiskinan; dan P₂ (Indeks Keparahan) mengukur ketimpangan antar-penduduk miskin.",
    reference: "Statistik Kemiskinan BPS",
  },
];

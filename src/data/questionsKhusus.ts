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
  // ================= TAMBAHAN FR SKB & KISI-KISI: SAMPLING (+13 = 30) =================
  {
    id: "samp-18",
    category: "sampling",
    subtopic: "Penanganan Non-Response Rate Tinggi di Lapangan",
    difficulty: "sedang",
    question:
      "Saat melakukan survei rumah tangga, petugas menghadapi tingkat non-response yang tinggi di suatu klaster elit karena responden sering tidak berada di rumah. Tindakan metodologis paling tepat yang dilakukan statistisi BPS adalah...",
    options: [
      "Langsung mengganti sampel dengan rumah tangga tetangga terdekat tanpa prosedur khusus agar kuota penuh",
      "Mengabaikan seluruh klaster tersebut agar rata-rata tidak bias",
      "Melakukan kunjungan ulang (revisit/callback) pada jam berbeda, lalu bila tetap non-response melakukan penyesuaian penimbang (non-response weight adjustment)",
      "Mengisi jawaban responden berdasarkan perkiraan pewawancara",
      "Menggandakan bobot sampel dari wilayah perdesaan saja",
    ],
    correctIndex: 2,
    explanation:
      "Penggantian sembarangan (arbitrary substitution) memicu bias seleksi karena responden yang sulit ditemui punya karakteristik berbeda (misal pekerja kantoran berpendapatan tinggi). Prosedur standar adalah revisit maksimal beberapa kali, lalu mengoreksi penimbang untuk unit non-response (w_adj = wᵢ / RR_kelas).",
    reference: "FR SKB BPS 2024: Penanganan Non-Response",
  },
  {
    id: "samp-19",
    category: "sampling",
    subtopic: "Self-Weighting Design pada Survei Dua Tahap",
    difficulty: "sulit",
    question:
      "Dalam survei rumah tangga dua tahap BPS, tahap pertama memilih Blok Sensus (PSU) secara Probability Proportional to Size (PPS) dengan ukuran muatan rumah tangga Mᵢ, dan tahap kedua memilih tepat sejumlah tetap m rumah tangga di setiap Blok Sensus terpilih secara sistematik. Desain ini menghasilkan sifat...",
    options: [
      "Non-probability convenience design",
      "Self-weighting design (setiap rumah tangga memiliki peluang terpilih akhir yang sama)",
      "Design effect (Deff) wajib bernilai nol",
      "Sensus penuh tanpa sampling error",
      "Kerangka sampel ganda otomatis",
    ],
    correctIndex: 1,
    explanation:
      "Peluang tahap 1 = (a · Mᵢ / M₀) dan peluang tahap 2 = (m / Mᵢ). Ketika dikalikan, Mᵢ saling mencoret sehingga πᵢⱼ = (a · m / M₀) konstan untuk semua rumah tangga — inilah yang disebut Self-Weighting Design.",
    reference: "Sampling Dua Tahap & PPS",
  },
  {
    id: "samp-20",
    category: "sampling",
    subtopic: "Alokasi Proporsional Stratified Sampling",
    difficulty: "mudah",
    question:
      "Sebuah populasi usaha berjumlah N = 1.000 terbagi ke dalam 3 strata: Mikro (N₁ = 600), Kecil (N₂ = 300), dan Menengah-Besar (N₃ = 100). Jika diambil total n = 100 sampel menggunakan Alokasi Proporsional, jumlah sampel untuk masing-masing strata berturut-turut adalah...",
    options: [
      "34, 33, 33",
      "50, 30, 20",
      "60, 30, 10",
      "70, 20, 10",
      "40, 40, 20",
    ],
    correctIndex: 2,
    explanation:
      "Alokasi proporsional: nₕ = (Nₕ / N) × n. Maka n₁ = (600/1000)×100 = 60; n₂ = (300/1000)×100 = 30; n₃ = (100/1000)×100 = 10.",
    reference: "Stratified Random Sampling",
  },
  {
    id: "samp-21",
    category: "sampling",
    subtopic: "Hitungan Alokasi Neyman (Optimum)",
    difficulty: "sulit",
    question:
      "Terdapat dua strata populasi: Strata A (N₁ = 200, simpangan baku S₁ = 10) dan Strata B (N₂ = 100, simpangan baku S₂ = 40). Jika total sampel yang diambil n = 60 memakai Alokasi Neyman, jumlah sampel untuk Strata B adalah...",
    options: ["15", "20", "30", "40", "45"],
    correctIndex: 3,
    explanation:
      "Bobot Neyman: N₁·S₁ = 200 × 10 = 2.000; N₂·S₂ = 100 × 40 = 4.000; Total = 6.000. Maka n_B = 60 × (4.000 / 6.000) = 40 sampel (meski populasinya separuh Strata A, keragamannya jauh lebih besar).",
    reference: "Teori Sampling Neyman",
  },
  {
    id: "samp-22",
    category: "sampling",
    subtopic: "Kerangka Sampel Area (Area Frame) vs List Frame",
    difficulty: "sedang",
    question:
      "Dalam pengumpulan data luas panen padi melalui metode Kerangka Sampel Area (KSA), BPS menggunakan segmen petak lahan berbasis koordinat citra satelit alih-alih daftar nama petani (list frame). Keunggulan utama Area Frame pada kasus pertanian adalah...",
    options: [
      "Tidak membutuhkan pelatihan pengawas lapangan",
      "Batas geografis segmen lahan relatif permanen sehingga tahan terhadap perubahan pengelola/pemilik lahan dan tidak mudah kedaluwarsa",
      "Menghasilkan estimasi tanpa adanya varians sampling",
      "Dapat dikerjakan sepenuhnya lewat telepon (CATI)",
      "Menghilangkan kebutuhan koordinat GPS sama sekali",
    ],
    correctIndex: 1,
    explanation:
      "List frame nama petani cepat kedaluwarsa (pindah garapan, ganti penyewa), sedangkan Area Frame membagi wilayah geografis menjadi segmen area tetap sehingga cakupan lahan tetap utuh dan objektif.",
    reference: "Metodologi Kerangka Sampel Area (KSA) BPS",
  },
  {
    id: "samp-23",
    category: "sampling",
    subtopic: "Overcoverage & Duplikasi Kerangka Sampel",
    difficulty: "mudah",
    question:
      "Dalam direktori survei perusahaan industri, ditemukan beberapa pabrik yang sebenarnya sudah tutup permanen sejak 2 tahun lalu masih tercatat dalam daftar kerangka sampel, serta ada 1 perusahaan tercatat dua kali dengan nama berbeda. Masalah kerangka sampel tersebut berturut-turut disebut...",
    options: [
      "Undercoverage dan Non-response",
      "Overcoverage dan Duplikasi",
      "Sampling error dan Bias instrumen",
      "Recall bias dan Measurement error",
      "Stratifikasi dan Clustering",
    ],
    correctIndex: 1,
    explanation:
      "Unit di luar populasi target (tutup/bukan sasaran) yang masih ada dalam frame adalah Overcoverage (cakupan berlebih). Pencatatan ganda unit yang sama adalah Duplikasi (menggandakan peluang terpilih unit tersebut).",
    reference: "Evaluasi Kerangka Sampel",
  },
  {
    id: "samp-24",
    category: "sampling",
    subtopic: "Mean Square Error (MSE = Varians + Bias²)",
    difficulty: "sulit",
    question:
      "Jika estimator θ̂ memiliki Bias = 3 dan Varians = 16, berapakah nilai Mean Square Error (MSE) estimator tersebut?",
    options: ["19", "25", "7", "13", "265"],
    correctIndex: 1,
    explanation:
      "Hubungan akurasi estimator: MSE(θ̂) = Var(θ̂) + [Bias(θ̂)]² = 16 + 3² = 16 + 9 = 25.",
    reference: "Teori Estimasi Survei",
  },
  {
    id: "samp-25",
    category: "sampling",
    subtopic: "Small Area Estimation (SAE)",
    difficulty: "sedang",
    question:
      "Suatu survei nasional dirancang untuk presisi level kabupaten/kota, namun pemerintah daerah meminta estimasi angka kemiskinan hingga level kecamatan yang ukuran sampel langsungnya sangat kecil (atau nol di beberapa kecamatan). Pendekatan statistik yang digunakan BPS untuk menghasilkan estimasi level kecamatan yang andal tanpa memperbesar sampel lapangan adalah...",
    options: [
      "Simple Random Sampling ulang dari awal",
      "Convenience Sampling pada kantor kecamatan",
      "Small Area Estimation (SAE) dengan meminjam kekuatan (borrowing strength) dari variabel penyerta Sensus/Podes/registrasi",
      "Cold-deck Imputation seluruh populasi",
      "Mengabaikan kecamatan berpenduduk sedikit",
    ],
    correctIndex: 2,
    explanation:
      "Small Area Estimation (SAE) adalah metode estimasi tidak langsung (indirect estimation) yang menggabungkan data survei sampel terbatas dengan variabel bantu (auxiliary data) dari sensus/Podes/data administrasi agar menghasilkan varians estimasi area kecil yang jauh lebih rendah.",
    reference: "Metodologi Disagregasi Data BPS",
  },
  {
    id: "samp-26",
    category: "sampling",
    subtopic: "Survei Panel Berputar (Rotating Panel)",
    difficulty: "sedang",
    question:
      "Mengapa survei ketenagakerjaan atau harga berkala sering menggunakan desain Panel Berputar (Rotating Panel — sebagian blok sensus dipertahankan antar-periode dan sebagian diganti bertahap) daripada menarik sampel baru 100% setiap periode?",
    options: [
      "Agar kuesioner tidak perlu diedit lagi",
      "Untuk menekan varians pengukuran PERUBAHAN antar-periode sekaligus menghindari kelelahan responden (respondent burden) jangka panjang",
      "Supaya tidak perlu menghitung penimbang (weight)",
      "Karena responden dilarang diwawancarai lebih dari satu pertanyaan",
      "Agar non-sampling error sama persis dengan nol",
    ],
    correctIndex: 1,
    explanation:
      "Mempertahankan irisan sampel antar-waktu menimbulkan korelasi positif sehingga memperkecil standar galat estimasi selisih (perubahan antar-periode), sementara rotasi berkala mencegah responden jenuh atau drop-out.",
    reference: "Desain Survei Longitudinal & Panel",
  },
  {
    id: "samp-27",
    category: "sampling",
    subtopic: "Bias Pertanyaan Kuesioner (Double-Barreled & Leading)",
    difficulty: "mudah",
    question:
      "Perhatikan butir pertanyaan kuesioner berikut: 'Apakah menurut Anda sistem pendataan digital baru cepat dan sangat membantu pekerjaan Anda?' Kesalahan desain utama pada pertanyaan tersebut adalah...",
    options: [
      "Terlalu pendek sehingga kurang informasi",
      "Menggabungkan dua hal sekaligus (double-barreled) dan bersifat mengarahkan (leading question)",
      "Hanya cocok untuk pertanyaan demografi",
      "Menggunakan skala rasio secara keliru",
      "Periode rujukan waktu terlalu panjang",
    ],
    correctIndex: 1,
    explanation:
      "Pertanyaan menanyakan dua konsep berbeda sekaligus ('cepat' DAN 'membantu' — responden bisa merasa cepat tapi tidak membantu) serta memakai kata bernada mengarahkan ('sangat membantu') sehingga berpotensi memicu bias respons.",
    reference: "Desain Instrumen Kuesioner Survei",
  },
  {
    id: "samp-28",
    category: "sampling",
    subtopic: "Recall Bias (Telescoping vs Memory Decay)",
    difficulty: "sedang",
    question:
      "Dalam Susenas, konsumsi bahan makanan ditanyakan dengan periode rujukan (recall period) 1 minggu terakhir, sedangkan pembelian barang tahan lama (elektronik/kendaraan) ditanyakan 1 tahun terakhir. Alasan perbedaan periode rujukan tersebut adalah...",
    options: [
      "Pembelian makanan harian mudah lupa jika ditanyakan setahun (memory decay), sedangkan pembelian barang tahan lama jarang terjadi sehingga sebulan terlalu pendek",
      "Barang tahan lama selalu dikonsumsi setiap hari",
      "Makanan memiliki harga tetap sepanjang tahun",
      "Untuk memaksa responden menebak pengeluaran tetangga",
      "Karena aturan UU 16/1997 menetapkan 1 minggu untuk seluruh variabel",
    ],
    correctIndex: 0,
    explanation:
      "Kejadian rutin berfrekuensi tinggi rentan terlupa (memory decay) bila recall period panjang, sedangkan kejadian besar dan langka membutuhkan periode panjang agar tertangkap dan responden cenderung masih mengingatnya (diwaspadai telescoping error).",
    reference: "Pengukuran Konsumsi Rumah Tangga (Susenas)",
  },
  {
    id: "samp-29",
    category: "sampling",
    subtopic: "Validitas vs Reliabilitas Instrumen",
    difficulty: "mudah",
    question:
      "Sebuah kuesioner uji coba selalu menghasilkan nilai yang sangat konsisten ketika diujikan berulang kali (Cronbach's Alpha = 0,91), namun setelah diperiksa ternyata pertanyaan-pertanyaannya mengukur konsep yang keliru dari definisi resmi survei. Instrumen tersebut bersifat...",
    options: [
      "Valid tetapi tidak reliabel",
      "Reliabel tetapi tidak valid",
      "Valid dan reliabel sekaligus",
      "Tidak valid dan tidak reliabel",
      "Bebas dari measurement error",
    ],
    correctIndex: 1,
    explanation:
      "Reliabilitas mengukur konsistensi/keajegan hasil pengukuran ulang, sedangkan Validitas mengukur ketepatan dalam mengukur konsep yang seharusnya diukur. Alat ukur dapat konsisten (reliabel) namun meleset dari sasaran (tidak valid).",
    reference: "Pengujian Instrumen Survei",
  },
  {
    id: "samp-30",
    category: "sampling",
    subtopic: "Unit Sampling vs Unit Observasi vs Unit Analisis",
    difficulty: "sedang",
    question:
      "Dalam suatu survei ketenagakerjaan, peneliti menarik Blok Sensus pada tahap awal, mewawancarai kepala/anggota rumah tangga di rumah terpilih, lalu menghitung tingkat pengangguran menurut kelompok umur individu. Pada skenario ini, yang berperan sebagai Primary Sampling Unit (PSU) dan Unit Analisis secara berturut-turut adalah...",
    options: [
      "Individu dan Blok Sensus",
      "Rumah Tangga dan Blok Sensus",
      "Blok Sensus dan Individu",
      "Kecamatan dan Rumah Tangga",
      "Rumah Tangga dan Individu",
    ],
    correctIndex: 2,
    explanation:
      "Blok Sensus adalah unit yang dipilih pada tahap penarikan sampel pertama (PSU). Data dikumpulkan dari rumah tangga/ART, lalu indikator pengangguran dianalisis pada tingkat individu (anggota rumah tangga usia 15+ tahun).",
    reference: "Konsep Dasar Metodologi Survei",
  },
  // ================= TAMBAHAN FR SKB & KISI-KISI: GSBPM (+13 = 30) =================
  {
    id: "gsbpm-18",
    category: "gsbpm",
    subtopic: "Overarching Processes GSBPM",
    difficulty: "mudah",
    question:
      "Dalam arsitektur GSBPM versi 5.1, terdapat dua proses payung menyeluruh (Overarching Processes) yang berjalan terus-menerus di atas seluruh 8 fase dari Specify Needs hingga Evaluate, yaitu...",
    options: [
      "Coding dan Imputasi",
      "Quality Management dan Metadata Management",
      "Sampling dan Wawancara Lapangan",
      "Diseminasi dan Publikasi BRS",
      "Budgeting dan Pengadaan Tablet",
    ],
    correctIndex: 1,
    explanation:
      "GSBPM menempatkan Quality Management (manajemen mutu) dan Metadata Management (manajemen metadata) sebagai proses payung lintas-fase agar standar kualitas dan dokumentasi terjaga dari hulu ke hilir.",
    reference: "UNECE / BPS GSBPM v5.1",
  },
  {
    id: "gsbpm-19",
    category: "gsbpm",
    subtopic: "Subproses Design vs Collect (Kerangka & Sampel)",
    difficulty: "sedang",
    question:
      "Di antara pasangan kegiatan berikut, pemetaan fase GSBPM yang PALING tepat untuk 'Merancang metodologi penarikan sampel & aturan pembobotan' dibanding 'Membentuk frame periode jalan dan memilih daftar sampel riil lapangan' adalah...",
    options: [
      "Keduanya berada di Fase 2 (Design)",
      "Merancang metodologi di Fase 2 (Design); memilih daftar sampel riil di Fase 4 (Collect)",
      "Merancang metodologi di Fase 1 (Specify Needs); memilih daftar sampel riil di Fase 3 (Build)",
      "Merancang metodologi di Fase 3 (Build); memilih daftar sampel riil di Fase 5 (Process)",
      "Keduanya berada di Fase 5 (Process)",
    ],
    correctIndex: 1,
    explanation:
      "Subproses 2.4 (Design frame and sample) merancang metode dan kerangka secara konseptual di Fase Design, sedangkan Subproses 4.1 (Create frame and select sample) mengeksekusi penarikan sampel aktual pada periode jalan di awal Fase Collect.",
    reference: "Rincian Subproses GSBPM",
  },
  {
    id: "gsbpm-20",
    category: "gsbpm",
    subtopic: "EPSS & Indeks Pembangunan Statistik (IPS)",
    difficulty: "sedang",
    question:
      "Instrumen resmi BPS untuk menilai tingkat kematangan penyelenggaraan statistik sektoral di Kementerian/Lembaga dan Pemerintah Daerah guna menghasilkan Indeks Pembangunan Statistik (IPS) adalah...",
    options: [
      "FASIH (Flexible Authentically Synchronized Input Harmonic)",
      "EPSS (Evaluasi Penyelenggaraan Statistik Sektoral)",
      "KSA (Kerangka Sampel Area)",
      "SBH (Survei Biaya Hidup)",
      "SUPAS (Survei Penduduk Antar Sensus)",
    ],
    correctIndex: 1,
    explanation:
      "EPSS (diatur melalui Peraturan BPS No. 3 Tahun 2022) adalah proses penilaian sistematis oleh BPS terhadap tingkat kematangan penyelenggaraan statistik sektoral pada K/L/Pemda dengan keluaran berupa Indeks Pembangunan Statistik (IPS).",
    reference: "Peraturan BPS No. 3 Tahun 2022 (EPSS)",
  },
  {
    id: "gsbpm-21",
    category: "gsbpm",
    subtopic: "Fase Process: Integrate Data & Record Linkage",
    difficulty: "sedang",
    question:
      "Menggabungkan microdata hasil survei dengan data registrasi kependudukan/administrasi menggunakan kunci unik (seperti NIK atau ID perusahaan) dalam siklus GSBPM termasuk aktivitas pada Fase...",
    options: [
      "Fase 2: Design",
      "Fase 3: Build",
      "Fase 5: Process (Subproses 5.1 Integrate data)",
      "Fase 7: Disseminate",
      "Fase 8: Evaluate",
    ],
    correctIndex: 2,
    explanation:
      "Subproses 5.1 (Integrate data) pada Fase Process bertanggung jawab menggabungkan data dari satu atau lebih sumber (survei dan/atau data administratif) melalui record linkage dan matching.",
    reference: "GSBPM Fase 5 (Process)",
  },
  {
    id: "gsbpm-22",
    category: "gsbpm",
    subtopic: "Fase Process: Derive New Variables & Units",
    difficulty: "mudah",
    question:
      "Setelah seluruh isian kuesioner Sakernas bersih, petugas pengolahan menghitung variabel baru 'Status Pengangguran Terbuka' dengan mengombinasikan beberapa pertanyaan (bekerja, mencari kerja, mempersiapkan usaha, dan ketersediaan bekerja). Langkah ini dalam GSBPM berada pada fase...",
    options: [
      "Fase 1: Specify Needs",
      "Fase 4: Collect",
      "Fase 5: Process (Subproses 5.5 Derive new variables and units)",
      "Fase 7: Disseminate",
      "Fase 8: Evaluate",
    ],
    correctIndex: 2,
    explanation:
      "Pembentukan variabel turunan (derived variables) seperti pengeluaran per kapita, status miskin, atau status ketenagakerjaan dari variabel mentah terjadi pada Fase 5: Process (Subproses 5.5).",
    reference: "GSBPM Fase 5 (Process)",
  },
  {
    id: "gsbpm-23",
    category: "gsbpm",
    subtopic: "Aturan Validasi: Range, Skip & Consistency Check",
    difficulty: "mudah",
    question:
      "Dalam validasi data sensus/survei ditemukan baris data responden berumur 6 tahun tetapi berstatus 'Cerai Hidup' dan tercatat 'Lulus S-2'. Pemeriksaan silang antar-variabel yang menangkap anomali logis ini disebut...",
    options: [
      "Range check tunggal",
      "Consistency check (uji konsistensi antar-variabel)",
      "Statistical Disclosure Control",
      "Post-stratification check",
      "Coverage adjustment",
    ],
    correctIndex: 1,
    explanation:
      "Range check memeriksa kewajaran batas satu variabel (misal umur > 150), Skip check memeriksa alur lompatan pertanyaan, sedangkan Consistency check memeriksa keselarasan logis antara dua atau lebih variabel (umur vs status kawin & pendidikan).",
    reference: "Pengolahan & Validasi Data BPS",
  },
  {
    id: "gsbpm-24",
    category: "gsbpm",
    subtopic: "Dampak Mean Imputation terhadap Varians Data",
    difficulty: "sulit",
    question:
      "Mengisi seluruh nilai pendapatan yang hilang (missing value) menggunakan satu nilai rata-rata subkelompok (Mean Imputation) memiliki kelemahan utama secara statistik, yaitu...",
    options: [
      "Membuat ukuran sampel n menjadi nol",
      "Memperkecil varians/simpangan baku data secara semu (artifisial) dan melemahkan korelasi antar-variabel",
      "Selalu menaikkan rata-rata keseluruhan secara ekstrem",
      "Mengubah skala rasio menjadi nominal",
      "Menyebabkan autokorelasi positif pada seluruh baris",
    ],
    correctIndex: 1,
    explanation:
      "Karena banyak observasi hilang diisi dengan nilai yang sama persis (rata-rata), sebaran menyempit secara semu (underestimate varians) dan koefisien korelasi terdistorsi. Metode seperti Hot-Deck atau Multiple Imputation lebih menjaga struktur keragaman data.",
    reference: "Metode Imputasi Data Survei",
  },
  {
    id: "gsbpm-25",
    category: "gsbpm",
    subtopic: "Klasifikasi KBKI (CPC)",
    difficulty: "mudah",
    question:
      "Jika KBLI digunakan untuk mengklasifikasikan lapangan usaha (ISIC) dan KBJI untuk jenis pekerjaan/jabatan (ISCO), maka klasifikasi baku BPS yang digunakan untuk menyandikan jenis barang dan jasa komoditas (mengacu pada Central Product Classification / CPC) adalah...",
    options: ["KBLI", "KBJI", "KBKI", "KIP", "KSA"],
    correctIndex: 2,
    explanation:
      "KBKI (Klasifikasi Baku Komoditas Indonesia) adalah klasifikasi standar untuk produk berupa barang dan jasa hasil kegiatan ekonomi, mengacu pada CPC PBB.",
    reference: "Standar Klasifikasi Statistik BPS",
  },
  {
    id: "gsbpm-26",
    category: "gsbpm",
    subtopic: "Teknik Statistical Disclosure Control (SDC)",
    difficulty: "sedang",
    question:
      "Dalam tabulasi statistik industri menurut kabupaten dan jenis KBLI, terdapat satu sel yang hanya berisi 2 perusahaan manufaktur besar sehingga nilai produksinya berisiko membocorkan data rahasia masing-masing perusahaan. Tindakan SDC paling umum pada tabel publikasi tersebut adalah...",
    options: [
      "Membagi dua rata-rata produksi lalu menuliskan nama kedua perusahaannya di catatan kaki",
      "Menyembunyikan sel sensitif tersebut beserta sel pasangannya agar tidak dapat dihitung balik dari total baris/kolom (Primary & Secondary Cell Suppression)",
      "Mengubah nilai produksi menjadi angka negatif",
      "Menghapus seluruh kabupaten tersebut dari peta Indonesia",
      "Menunggu 10 tahun sebelum menghitung ulang",
    ],
    correctIndex: 1,
    explanation:
      "Menyembunyikan hanya sel sensitif (Primary Suppression) tidak cukup jika pembaca bisa mengurangkan Total Baris/Kolom dengan sel lain. Oleh sebab itu diterapkan Secondary Suppression pada sel pasangan agar angka sel sensitif tidak bisa direkonstruksi.",
    reference: "GSBPM 6.4 Statistical Disclosure Control",
  },
  {
    id: "gsbpm-27",
    category: "gsbpm",
    subtopic: "Advance Release Calendar (ARC) & BRS BPS",
    difficulty: "mudah",
    question:
      "Dalam Fase 7 GSBPM (Disseminate), prinsip transparansi dan integritas statistik resmi BPS dalam mengumumkan tanggal rilis indikator strategis (seperti Inflasi, NTP, Ekspor-Impor, dan Pariwisata) sebelum data dirilis diwujudkan melalui publikasi jadwal baku bernama...",
    options: [
      "Sampling Frame Directory",
      "Advance Release Calendar (ARC)",
      "Imputation Logbook",
      "Pilot Test Report",
      "Internal Draft Memo",
    ],
    correctIndex: 1,
    explanation:
      "Advance Release Calendar (ARC) menetapkan tanggal dan jam rilis Berita Resmi Statistik (BRS) jauh sebelumnya (misal tiap tanggal 1 atau hari kerja pertama pukul 11.00 WIB) guna menjamin kesetaraan akses dan independensi dari intervensi pihak mana pun.",
    reference: "Prinsip Fundamental Statistik Resmi & Diseminasi BPS",
  },
  {
    id: "gsbpm-28",
    category: "gsbpm",
    subtopic: "Tugas PPL vs PML pada Pencacahan Lapangan",
    difficulty: "mudah",
    question:
      "Dalam struktur organisasi lapangan survei berbasis CAPI (FASIH BPS), perbedaan peran mendasar antara PPL dan PML adalah...",
    options: [
      "PPL menyusun regulasi UU Statistik; PML menyusun APBN",
      "PPL bertugas melakukan pendataan/wawancara langsung ke responden; PML bertugas mengawasi, memeriksa kualitas/konsistensi isian, spot-check, dan menyetujui (approve) hasil pendataan",
      "PPL memeriksa dan menghapus data; PML melakukan wawancara ulang seluruh responden",
      "PML hanya bekerja setelah BRS dirilis",
      "Tidak ada pembedaan tugas; keduanya sama-sama hanya melakukan entri dokumen kertas",
    ],
    correctIndex: 1,
    explanation:
      "PPL (Petugas Pendataan Lapangan) adalah ujung tombak wawancara responden, sedangkan PML (Petugas Pemeriksa Lapangan) mengawal kualitas di lapangan termasuk pemeriksaan isian di FASIH, revisit bila ada error, dan approval.",
    reference: "SOP Pengawasan Lapangan BPS",
  },
  {
    id: "gsbpm-29",
    category: "gsbpm",
    subtopic: "Subproses Fase 3 (Build): Pilot / Uji Alur End-to-End",
    difficulty: "sedang",
    question:
      "Sebelum survei berskala nasional diluncurkan, tim pengembang menguji apakah aplikasi kuesioner FASIH, sinkronisasi server, hingga skrip pengolahan awal dapat berjalan mulus dari awal hingga akhir melalui gladi bersih (pilot test). Dalam GSBPM, uji coba alur bisnis statistik ini termasuk fase...",
    options: [
      "Fase 1: Specify Needs",
      "Fase 2: Design",
      "Fase 3: Build (Subproses 3.5 & 3.6)",
      "Fase 6: Analyse",
      "Fase 8: Evaluate",
    ],
    correctIndex: 2,
    explanation:
      "Pada Fase Build, selain membangun instrumen (3.1) dan komponen proses (3.2), dilakukan pengujian komponen (3.4), uji alur proses bisnis statistik end-to-end termasuk pilot lapangan (3.5), dan finalisasi sistem produksi (3.6).",
    reference: "GSBPM Fase 3 (Build)",
  },
  {
    id: "gsbpm-30",
    category: "gsbpm",
    subtopic: "Sifat Fleksibel & Iteratif GSBPM",
    difficulty: "mudah",
    question:
      "Pernyataan yang paling akurat mengenai cara kerja 8 fase dalam kerangka GSBPM adalah...",
    options: [
      "Merupakan alur air terjun (waterfall) kaku yang haram mengulang fase sebelumnya",
      "Merupakan kerangka kerja matriks fleksibel yang memungkinkan iterasi (kembali ke fase sebelumnya bila ditemukan kendala) serta subproses dapat berjalan paralel",
      "Hanya berlaku untuk sensus penduduk 10 tahunan dan tidak berlaku untuk survei bulanan",
      "Mengharuskan fase Evaluate diselesaikan sebelum fase Collect",
      "Diterbitkan secara eksklusif oleh Kementerian Keuangan",
    ],
    correctIndex: 1,
    explanation:
      "GSBPM menegaskan bahwa model ini bukan urutan linier kaku; apabila dalam tahap Process atau Build ditemukan kelemahan desain/kuesioner, tim dapat melakukan iterasi ke Design atau Collect sesuai kebutuhan proyek statistik.",
    reference: "Prinsip Arsitektur GSBPM",
  },
  // ================= TAMBAHAN FR SKB & KISI-KISI: REGULASI & INDIKATOR (+13 = 30) =================
  {
    id: "reg-18",
    category: "regulasi-indikator",
    subtopic: "Standar Data Statistik Nasional (Peraturan BPS 10/2023)",
    difficulty: "sedang",
    question:
      "Berdasarkan Peraturan BPS tentang Standar Data Statistik Nasional (Perban BPS No. 4/2021 yang diperbarui menjadi Peraturan BPS No. 10 Tahun 2023), lima komponen wajib pembentuk suatu Standar Data Statistik adalah...",
    options: [
      "Nama Survei, Anggaran, Petugas, Kuesioner, dan Publikasi",
      "Konsep, Definisi, Klasifikasi, Ukuran, dan Satuan",
      "Populasi, Sampel, Varians, Margin of Error, dan Bobot",
      "Hardware, Software, Server, Jaringan, dan API",
      "Judul, Abstrak, Metodologi, Tabel, dan Kesimpulan",
    ],
    correctIndex: 1,
    explanation:
      "Setiap Standar Data Statistik terdiri atas 5 unsur baku: (1) Konsep, (2) Definisi, (3) Klasifikasi, (4) Ukuran, dan (5) Satuan — sehingga istilah yang sama di dua kementerian berbeda memiliki makna yang persis seragam dalam Satu Data Indonesia.",
    reference: "Peraturan BPS No. 10 Tahun 2023 tentang SDSN",
  },
  {
    id: "reg-19",
    category: "regulasi-indikator",
    subtopic: "Petunjuk Teknis Metadata Statistik (Peraturan BPS 5/2020)",
    difficulty: "sedang",
    question:
      "Regulasi teknis BPS yang menjadi pedoman baku penyusunan Metadata Kegiatan (MS-Keg), Metadata Variabel (MS-Var), dan Metadata Indikator (MS-Ind) dalam mendukung Sistem Statistik Nasional dan Satu Data Indonesia adalah...",
    options: [
      "Peraturan BPS No. 5 Tahun 2020",
      "Peraturan Pemerintah No. 51 Tahun 1999",
      "UU No. 23 Tahun 2014",
      "Perpres No. 16 Tahun 2018",
      "Peraturan BPS No. 1 Tahun 2000",
    ],
    correctIndex: 0,
    explanation:
      "Peraturan BPS No. 5 Tahun 2020 mengatur Petunjuk Teknis Metadata Statistik yang membakukan tiga instrumen metadata (MS-Keg, MS-Var, dan MS-Ind) bagi seluruh penyelenggara statistik nasional.",
    reference: "Peraturan BPS No. 5 Tahun 2020",
  },
  {
    id: "reg-20",
    category: "regulasi-indikator",
    subtopic: "Forum Masyarakat Statistik (UU No. 16/1997)",
    difficulty: "sedang",
    question:
      "Menurut UU No. 16 Tahun 1997, wadah non-struktural dan independen yang beranggotakan para pakar, praktisi, dan wakil masyarakat untuk memberikan saran serta pertimbangan kepada Kepala BPS dalam pengembangan perstatistikan nasional adalah...",
    options: [
      "Dewan Statistik Nasional",
      "Forum Masyarakat Statistik (FMS)",
      "Komite Satu Data Daerah",
      "Badan Pengawas Sensus Nasional",
      "Asosiasi Survei Independen",
    ],
    correctIndex: 1,
    explanation:
      "UU No. 16 Tahun 1997 Pasal 28–30 mengamanatkan pembentukan Forum Masyarakat Statistik (FMS) untuk memberi masukan strategis kepada Kepala BPS terkait arah dan kebijakan Sistem Statistik Nasional.",
    reference: "UU No. 16 Tahun 1997 Pasal 28",
  },
  {
    id: "reg-21",
    category: "regulasi-indikator",
    subtopic: "Statistik Khusus & Penyampaian Sinopsis (PP 51/1999)",
    difficulty: "sedang",
    question:
      "Jika sebuah lembaga riset swasta atau perguruan tinggi menyelenggarakan survei opini/ekonomi secara mandiri (Statistik Khusus) dan memublikasikan hasilnya kepada masyarakat, kewajiban utamanya menurut UU No. 16/1997 dan PP No. 51/1999 adalah...",
    options: [
      "Wajib meminta izin tertulis terlebih dahulu kepada Presiden",
      "Wajib menyerahkan sinopsis kegiatan statistik tersebut kepada BPS setelah selesai",
      "Dilarang memublikasikan angka persentase apa pun",
      "Wajib memakai petugas pencacah ASN BPS",
      "Wajib mengubah surveinya menjadi Statistik Dasar",
    ],
    correctIndex: 1,
    explanation:
      "Berbeda dengan Statistik Sektoral instansi pemerintah yang wajib memberitahukan rancangan untuk mendapat Rekomendasi sebelum berjalan (Romantik), penyelenggara Statistik Khusus yang memublikasikan hasilnya wajib menyerahkan sinopsis kepada BPS.",
    reference: "UU 16/1997 & PP 51/1999",
  },
  {
    id: "reg-22",
    category: "regulasi-indikator",
    subtopic: "Definisi Bekerja & TPAK dalam Sakernas",
    difficulty: "mudah",
    question:
      "Berdasarkan konsep standar ILO yang digunakan BPS dalam Sakernas, penduduk usia kerja (15 tahun ke atas) dikategorikan 'Bekerja' apabila melakukan pekerjaan dengan maksud memperoleh/membantu memperoleh penghasilan atau keuntungan paling sedikit selama...",
    options: [
      "35 jam per minggu tanpa terputus",
      "20 jam dalam sebulan terakhir",
      "1 jam berturut-turut (atau tidak terputus) dalam seminggu terakhir",
      "8 jam per hari selama 5 hari kerja",
      "3 bulan berturut-turut dalam setahun",
    ],
    correctIndex: 2,
    explanation:
      "Definisi baku BPS/ILO mengklasifikasikan seseorang usia 15+ tahun sebagai Bekerja apabila ia bekerja paling sedikit 1 jam secara berturut-turut dalam seminggu terakhir (rujukan waktu seminggu yang lalu) untuk memperoleh penghasilan atau keuntungan.",
    reference: "Konsep & Definisi Sakernas BPS",
  },
  {
    id: "reg-23",
    category: "regulasi-indikator",
    subtopic: "Penghitungan TPAK & Angkatan Kerja",
    difficulty: "sedang",
    question:
      "Diketahui di suatu wilayah terdapat 10 juta penduduk usia 15 tahun ke atas: 6,2 juta orang bekerja, 0,8 juta orang menganggur terbuka, dan 3 juta orang bersekolah/mengurus rumah tangga. Berapakah nilai Tingkat Partisipasi Angkatan Kerja (TPAK) wilayah tersebut?",
    options: ["62%", "68%", "70%", "78%", "88%"],
    correctIndex: 2,
    explanation:
      "Angkatan Kerja (AK) = Bekerja + Menganggur = 6,2 + 0,8 = 7,0 juta. TPAK = (AK / Penduduk Usia Kerja 15+) × 100% = (7,0 / 10,0) × 100% = 70%.",
    reference: "Indikator Ketenagakerjaan (Sakernas)",
  },
  {
    id: "reg-24",
    category: "regulasi-indikator",
    subtopic: "Nilai Tukar Petani (NTP)",
    difficulty: "mudah",
    question:
      "Suatu provinsi mencatat Indeks Harga yang Diterima Petani (It) sebesar 120 dan Indeks Harga yang Dibayar Petani (Ib) sebesar 100 pada bulan berjalan. Berapakah Nilai Tukar Petani (NTP) dan maknanya?",
    options: [
      "NTP = 83,33; petani mengalami defisit daya beli",
      "NTP = 120,00; petani mengalami surplus karena kenaikan harga jual hasil pertanian lebih cepat daripada kenaikan biaya konsumsi & produksi",
      "NTP = 20,00; tingkat inflasi pedesaan sebesar 20%",
      "NTP = 100,00; produksi padi naik 20%",
      "NTP = 110,00; nilai tukar rupiah menguat terhadap dolar",
    ],
    correctIndex: 1,
    explanation:
      "NTP = (It / Ib) × 100 = (120 / 100) × 100 = 120. Nilai NTP > 100 menunjukkan petani mengalami surplus (daya beli hasil panen relatif meningkat dibanding barang/jasa yang dibeli petani).",
    reference: "Statistik Nilai Tukar Petani BPS",
  },
  {
    id: "reg-25",
    category: "regulasi-indikator",
    subtopic: "Kriteria Ketimpangan Bank Dunia",
    difficulty: "sedang",
    question:
      "Selain Rasio Gini, BPS sering menyajikan ukuran ketimpangan Bank Dunia yang melihat persentase total pengeluaran yang dinikmati oleh 40% penduduk berpenghasilan terendah. Suatu wilayah dikategorikan memiliki tingkat ketimpangan 'Tinggi' apabila porsi pengeluaran kelompok 40% terbawah tersebut sebesar...",
    options: [
      "Lebih dari 25%",
      "Antara 17% hingga 25%",
      "Antara 12% hingga 17%",
      "Kurang dari 12%",
      "Tepat sama dengan 40%",
    ],
    correctIndex: 3,
    explanation:
      "Kriteria ketimpangan Bank Dunia atas porsi pengeluaran 40% penduduk terbawah: < 12% = Ketimpangan Tinggi; 12%–17% = Ketimpangan Sedang; > 17% = Ketimpangan Rendah.",
    reference: "Statistik Ketimpangan Pengeluaran BPS",
  },
  {
    id: "reg-26",
    category: "regulasi-indikator",
    subtopic: "Indeks Keparahan Kemiskinan (P₂)",
    difficulty: "sedang",
    question:
      "Keunggulan Indeks Keparahan Kemiskinan (Poverty Severity Index / P₂) dibandingkan Headcount Index (P₀) dan Poverty Gap (P₁) adalah...",
    options: [
      "P₂ lebih mudah dihitung tanpa mengetahui Garis Kemiskinan",
      "P₂ memberi bobot kuadrat pada jurang pengeluaran sehingga peka terhadap ketimpangan di antara sesama penduduk miskin (transfer dari sangat miskin ke agak miskin menaikkan P₂)",
      "P₂ selalu bernilai lebih besar daripada P₀",
      "P₂ hanya mengukur kemiskinan di perkotaan",
      "P₂ menggunakan data pendapatan pajak perusahaan",
    ],
    correctIndex: 1,
    explanation:
      "Dalam indeks FGT P_α = (1/n)Σ[(z − yᵢ)/z]^α, ketika α = 2 (P₂), penduduk yang jatuh jauh di bawah garis kemiskinan mendapat bobot jauh lebih besar, sehingga P₂ sensitif menangkap ketimpangan internal antar-penduduk miskin.",
    reference: "Analisis Kemiskinan FGT BPS",
  },
  {
    id: "reg-27",
    category: "regulasi-indikator",
    subtopic: "Survei Biaya Hidup (SBH) & IHK",
    difficulty: "mudah",
    question:
      "Survei khusus BPS yang diselenggarakan sekitar 5 tahun sekali untuk memperbarui paket komoditas konsumsi dan diagram timbang (bobot) dalam penghitungan Indeks Harga Konsumen (IHK) serta angka inflasi nasional adalah...",
    options: [
      "Survei Angkatan Kerja Nasional (Sakernas)",
      "Survei Penduduk Antar Sensus (Supas)",
      "Survei Biaya Hidup (SBH)",
      "Pendataan Potensi Desa (Podes)",
      "Kerangka Sampel Area (KSA)",
    ],
    correctIndex: 2,
    explanation:
      "SBH memotret pola konsumsi rinci rumah tangga di kota-kota sampel guna menentukan komoditas apa saja yang masuk keranjang IHK beserta bobot terbarunya (saat ini memakai dasar SBH 2022 = 100).",
    reference: "Statistik Harga Konsumen & Inflasi BPS",
  },
  {
    id: "reg-28",
    category: "regulasi-indikator",
    subtopic: "PDB 3 Pendekatan (Produksi — Nilai Tambah Bruto)",
    difficulty: "sedang",
    question:
      "Dalam menghitung PDB melalui Pendekatan Produksi, BPS tidak menjumlahkan seluruh nilai output bruto setiap pabrik melainkan hanya Nilai Tambah Bruto (NTB = Output − Input Antara). Tujuan pengurangan Input Antara tersebut adalah...",
    options: [
      "Agar angka PDB terlihat lebih kecil setiap tahun",
      "Mencegah penghitungan ganda (double counting) atas nilai bahan baku yang sudah dihitung pada sektor hulu",
      "Karena Input Antara tidak dibeli dengan rupiah",
      "Menghilangkan seluruh sektor jasa dari perhitungan PDB",
      "Menyamakan nilai PDB ADHB dengan ADHK",
    ],
    correctIndex: 1,
    explanation:
      "Jika harga gandum di petani dan harga penuh roti di toko roti dijumlahkan mentah-mentah, nilai gandum terhitung dua kali. Dengan hanya menjumlahkan NTB (Output − Input Antara), hanya nilai tambah murni tiap tahap produksi yang dihitung.",
    reference: "Neraca Produksi & PDB BPS",
  },
  {
    id: "reg-29",
    category: "regulasi-indikator",
    subtopic: "Deflator PDB & Hubungannya dengan ADHB/ADHK",
    difficulty: "sedang",
    question:
      "Jika nilai PDB Atas Dasar Harga Berlaku (ADHB) suatu tahun tercatat Rp22.000 triliun dan PDB Atas Dasar Harga Konstan (ADHK) pada tahun yang sama tercatat Rp12.500 triliun, berapakah nilai Deflator PDB tahun tersebut?",
    options: ["56,8", "125,0", "176,0", "180,0", "220,0"],
    correctIndex: 2,
    explanation:
      "Deflator PDB = (PDB ADHB / PDB ADHK) × 100 = (22.000 / 12.500) × 100 = 1,76 × 100 = 176,0 (mengukur perubahan tingkat harga seluruh barang dan jasa dalam PDB terhadap tahun dasar).",
    reference: "Indikator Ekonomi Makro & Neraca Nasional",
  },
  {
    id: "reg-30",
    category: "regulasi-indikator",
    subtopic: "Cakupan Sensus Ekonomi 2026 (SE2026)",
    difficulty: "mudah",
    question:
      "Berdasarkan UU No. 16 Tahun 1997, Sensus Ekonomi yang dilaksanakan pada tahun berakhiran angka 6 (termasuk SE2026) mencakup pendataan lengkap atas seluruh unit usaha/perusahaan di Indonesia KECUALI...",
    options: [
      "Sektor perdagangan besar, eceran, dan e-commerce",
      "Sektor industri pengolahan (manufaktur) dan konstruksi",
      "Sektor pertanian (tanaman pangan, hortikultura, perkebunan, peternakan, kehutanan, perikanan) yang sudah dicakup Sensus Pertanian",
      "Sektor akomodasi, penyediaan makan minum, dan transportasi",
      "Sektor jasa informasi, komunikasi, keuangan, dan jasa pendidikan swasta",
    ],
    correctIndex: 2,
    explanation:
      "Sensus Ekonomi mendata seluruh kegiatan ekonomi non-pertanian (industri, perdagangan, jasa, UMKM, perusahaan besar, ekonomi digital/e-commerce), sedangkan sektor pertanian menjadi cakupan Sensus Pertanian (ST, tahun berakhiran 3).",
    reference: "Penyelenggaraan Sensus Ekonomi BPS",
  },
];

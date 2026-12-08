import type { StudyNote } from "./studyTypes";

export const STUDY_NOTES_KHUSUS: StudyNote[] = [
  {
    category: "sampling",
    title: "Teknik Sampling & Metodologi Survei BPS",
    summary:
      "Perbedaan sensus vs survei, kerangka sampel, teknik probability & non-probability sampling, desain kuesioner, hingga perhitungan ukuran sampel dan penimbang (weight).",
    modules: [
      {
        id: "sm-1",
        title: "1. Sensus vs Survei, Populasi & Kerangka Sampel",
        summary:
          "Fondasi metodologi pengumpulan data BPS: perbedaan populasi target vs populasi survei serta sumber bias cakupan pada kerangka sampel.",
        concepts: [
          {
            heading: "Populasi Target vs Populasi Survei & Unit Sampling",
            body: "Populasi target adalah keseluruhan unit yang ingin disimpulkan. Populasi survei adalah bagian yang benar-benar tercakup dalam kerangka sampel (sampling frame). Unit sampling (mis. Blok Sensus) bisa berbeda dengan unit observasi/analisis (rumah tangga atau individu).",
          },
          {
            heading: "Kualitas Kerangka Sampel (Sampling Frame)",
            body: "Kerangka sampel ideal bersifat lengkap, mutakhir, tidak ganda, dan memuat informasi bantu (auxiliary variable). Masalah klasik kerangka: Undercoverage (unit target tidak masuk frame -> bias negatif cakupan), Overcoverage (unit luar target/tutup masuk frame), dan Duplikasi (peluang terpilih membesar).",
          },
          {
            heading: "Sampling Error vs Non-Sampling Error",
            body: "Sampling error terjadi karena hanya meneliti sebagian populasi (bisa diukur via Standard Error dan diperkecil dengan memperbesar n atau stratifikasi). Non-sampling error muncul di sensus maupun survei (kesalahan wawancara, non-response, salah entry, bias kuesioner) dan justru sering lebih berbahaya.",
          },
        ],
        table: {
          title: "Perbandingan Sensus vs Survei Sampel",
          headers: ["Aspek", "Sensus (Pencacahan Lengkap)", "Survei Sampel"],
          rows: [
            ["Cakupan Unit", "Seluruh unit populasi (100%)", "Sebagian unit representatif"],
            ["Sampling Error", "0 (tidak ada kesalahan sampling)", "Ada, dapat diestimasi secara statistik"],
            ["Non-Sampling Error", "Cenderung besar karena petugas masif", "Lebih terkendali (pelatihan lebih intensif)"],
            ["Disagregasi Data", "Hingga level terkecil (desa/blok)", "Terbatas level agregasi desain (kab/provinsi)"],
            ["Biaya & Waktu", "Sangat mahal, siklus 10 tahunan", "Efisien, bisa bulanan/triwulanan/tahunan"],
          ],
        },
        tips: [
          "Non-sampling error tidak otomatis hilang dengan memperbesar ukuran sampel n; malah bisa membesar jika pengawasan melemah.",
        ],
      },
      {
        id: "sm-2",
        title: "2. Probability Sampling (SRS, Systematic, Stratified, Cluster)",
        summary:
          "Setiap unit populasi memiliki peluang terpilih yang diketahui dan lebih besar dari nol sehingga estimator bersifat tak bias dan margin of error dapat dihitung.",
        concepts: [
          {
            heading: "Simple Random Sampling (SRS)",
            body: "Setiap unit punya peluang sama (n/N). Bisa tanpa pengembalian (WOR, lazim di survei) atau dengan pengembalian (WR). Cocok bila populasi homogen dan kerangka sampel lengkap tersedia.",
          },
          {
            heading: "Systematic Sampling",
            body: "Memilih titik awal acak r ∈ [1, k] lalu mengambil tiap kelipatan k = N/n. Praktis di lapangan (listing rumah tangga), tetapi berisiko bias periodik bila daftar berpola siklik sesuai interval k.",
          },
          {
            heading: "Stratified Random Sampling (Alokasi Proporsional vs Neyman)",
            body: "Populasi dibagi menjadi strata yang homogen di dalam (within) dan heterogen antar-strata (between), lalu tiap strata disampel acak. Menurunkan varians estimasi! Alokasi Proporsional (nₕ ∝ Nₕ) vs Alokasi Optimum/Neyman (nₕ ∝ Nₕ · Sₕ).",
          },
          {
            heading: "Cluster Sampling",
            body: "Populasi dibagi menjadi kelompok/klaster yang heterogen di dalam dan mirip antar-klaster (misal desa/RT). Sebagian klaster dipilih acak, lalu seluruh unit di klaster terpilih dicacah (one-stage). Hemat biaya transportasi tetapi varians naik dibanding SRS.",
          },
        ],
        formulas: [
          {
            name: "Alokasi Proporsional Stratified",
            formula: "nₕ = (Nₕ / N) × n",
            note: "Ukuran sampel tiap strata sebanding dengan ukuran populasi strata",
          },
          {
            name: "Alokasi Neyman (Varians Optimum)",
            formula: "nₕ = n × (Nₕ · Sₕ) / Σ(Nᵢ · Sᵢ)",
            note: "Strata dengan populasi besar dan simpangan baku Sₕ besar mendapat porsi nₕ lebih banyak",
          },
          {
            name: "Varians Estimator Mean SRS (WOR)",
            formula: "Var(ȳ) = ((N − n) / N) · (s² / n)",
            note: "(N − n)/N = 1 − f adalah Finite Population Correction (FPC)",
          },
        ],
        table: {
          title: "Ringkasan Desain Probability Sampling",
          headers: ["Metode", "Karakteristik Kelompok", "Dampak ke Presisi & Biaya"],
          rows: [
            ["SRS", "Tanpa pengelompokan", "Presisi dasar baik, biaya tersebar mahal"],
            ["Systematic", "Urutan daftar + interval k", "Sangat praktis di listing, waspada tren/periodik"],
            ["Stratified", "Homogen di dalam, heterogen antar", "Varians TURUN drastis (presisi naik), butuh info strata"],
            ["Cluster", "Heterogen di dalam, homogen antar", "Biaya turun tajam, varians NAIK (Deff > 1)"],
          ],
        },
        tips: [
          "Prinsip emas ujian SKB: Stratified = homogen WITHIN, heterogen BETWEEN -> varians TURUN. Cluster = heterogen WITHIN, homogen BETWEEN -> biaya TURUN.",
        ],
      },
      {
        id: "sm-3",
        title: "3. Multistage, PPS, Blok Sensus & Design Effect (Deff)",
        summary:
          "Desain survei rumah tangga nasional BPS (Susenas, Sakernas) yang memadukan stratifikasi, penarikan bertahap, dan Probability Proportional to Size.",
        concepts: [
          {
            heading: "Multistage & Two-Stage Sampling di BPS",
            body: "Karena kerangka sampel individu/rumah tangga nasional terlalu mahal diperbarui tiap tahun, BPS memakai Blok Sensus (BS) sebagai Primary Sampling Unit (PSU) pada tahap pertama, melakukan pemutakhiran (listing) di BS terpilih, lalu memilih rumah tangga (SSU) secara sistematik pada tahap kedua.",
          },
          {
            heading: "Probability Proportional to Size (PPS)",
            body: "Pada tahap pertama pemilihan klaster/BS, desa atau BS yang berpenduduk/bermuatan rumah tangga lebih besar diberi peluang terpilih lebih besar: Pᵢ = Mᵢ / M₀. Saat dikombinasikan dengan mengambil jumlah SSU tetap m di setiap PSU terpilih, desain menghasilkan Self-Weighting.",
          },
          {
            heading: "Design Effect (Deff) & Intraclass Correlation (ρ)",
            body: "Deff adalah rasio varians estimator pada desain kompleks terhadap varians SRS dengan ukuran sampel sama. Deff = 1 + (m̄ − 1)ρ. Semakin mirip rumah tangga dalam satu BS (ρ besar) dan makin banyak rumah tangga dicacah per BS (m̄ besar), Deff makin besar sehingga sampel perlu diperbesar oleh faktor Deff.",
          },
        ],
        formulas: [
          {
            name: "Design Effect (Deff)",
            formula: "Deff = Var_desain(θ̂) / Var_SRS(θ̂) ≈ 1 + (m̄ − 1)·ρ",
            note: "m̄ = rata-rata sampel per klaster, ρ = koefisien korelasi intraklaster",
          },
          {
            name: "Ukuran Sampel Disesuaikan Deff",
            formula: "n_kompleks = n_SRS × Deff",
            note: "Digunakan saat merancang survei klaster/multistage (biasanya Deff ≈ 1,5 – 2,5)",
          },
        ],
        tips: [
          "Jika soal menyebut PSU = Blok Sensus dipilih dengan ukuran muatan rumah tangga -> jawabannya PPS (Probability Proportional to Size).",
        ],
      },
      {
        id: "sm-4",
        title: "4. Non-Probability Sampling & Desain Kuesioner",
        summary:
          "Kapan teknik non-peluang dipakai dan bagaimana menyusun instrumen kuesioner yang meminimalkan bias respons.",
        concepts: [
          {
            heading: "4 Teknik Non-Probability Utama",
            body: "(1) Purposive/Judgment: dipilih berdasarkan kriteria ahli (studi kasus khusus). (2) Quota: memenuhi kuota kategori tertentu tanpa acak (rawan bias seleksi pewawancara). (3) Convenience/Accidental: yang paling mudah dijumpai. (4) Snowball: rujukan berantai untuk populasi tersembunyi/langka.",
          },
          {
            heading: "Kuesioner yang Baik: Struktur & Bias Pertanyaan",
            body: "Hindari pertanyaan ganda (double-barreled, mis. 'Apakah gaji dan tunjangan memuaskan?'), pertanyaan mengarahkan (leading question), jargon teknis, dan recall period terlalu panjang untuk konsumsi harian (Susenas memakai rujukan seminggu untuk makanan dan sebulan/setahun untuk non-makanan).",
          },
          {
            heading: "Validitas vs Reliabilitas Instrumen",
            body: "Validitas: apakah instrumen benar-benar mengukur konsep yang dimaksud (Pearson item-total / construct validity). Reliabilitas: kekonsistenan hasil jika diukur ulang (Cronbach's Alpha > 0,6 atau > 0,7; Test-Retest). Reliabel belum tentu valid!",
          },
        ],
        table: {
          title: "Ringkasan Teknik Non-Probability",
          headers: ["Teknik", "Cara Pemilihan", "Penggunaan Khas"],
          rows: [
            ["Purposive", "Pertimbangan kepakaran peneliti", "Studi kualitatif, informan kunci"],
            ["Quota", "Mengisi kuota subgrup secara non-acak", "Survei cepat pasar/opini dengan target kuota"],
            ["Snowball", "Responden merekomendasikan responden lain", "Populasi sulit dijangkau (mis. komunitas spesifik)"],
            ["Convenience", "Siapa saja yang tersedia & bersedia", "Uji coba awal / penelitian eksploratif non-generalisasi"],
          ],
        },
        tips: [
          "Non-probability sampling TIDAK BOLEH dipakai untuk menghitung Margin of Error resmi atau menggeneralisasi parameter populasi secara inferensial probabilistik.",
        ],
      },
      {
        id: "sm-5",
        title: "5. Ukuran Sampel, Penimbang (Weight) & Non-Response",
        summary:
          "Menentukan jumlah sampel minimum dan melakukan penyesuaian weight agar estimasi survei merepresentasikan populasi nasional.",
        concepts: [
          {
            heading: "Penentuan Ukuran Sampel (Cochran & Slovin)",
            body: "Untuk estimasi proporsi tanpa informasi p awal, pakai p = 0,5 karena menghasilkan varians maksimum p(1−p) = 0,25 sehingga ukuran sampel paling aman (konservatif). Jika N diketahui dan kecil relatif terhadap n, koreksi dengan Finite Population Correction (FPC).",
          },
          {
            heading: "Penyesuaian Response Rate (RR)",
            body: "Bila target sampel bersih adalah n_efektif dan perkiraan response rate adalah RR (misal 85%), maka sampel awal yang harus ditarik ke lapangan adalah n_tarik = n_efektif / RR.",
          },
          {
            heading: "Design Weight & Non-Response / Calibration Adjustment",
            body: "Design weight (base weight) adalah kebalikan peluang terpilih: wᵢ = 1 / πᵢ. Penimbang dikoreksi lagi untuk unit non-response (w_adj = wᵢ / RR_kelas) dan dikalibrasi terhadap proyeksi penduduk resmi BPS (raking/post-stratification) agar total bobot sama dengan populasi proyeksi.",
          },
        ],
        formulas: [
          {
            name: "Ukuran Sampel Proporsi (Populasi Besar)",
            formula: "n₀ = Z²_(α/2) · p(1−p) / e²",
            note: "Pada selang 95% (Z=1,96), p=0,5, margin error e=0,05 -> n₀ ≈ 384,16 ≈ 385",
          },
          {
            name: "Rumus Slovin & Koreksi Populasi Hingga",
            formula: "n_Slovin = N / (1 + N·e²)  |  n_FPC = n₀ / (1 + (n₀−1)/N)",
            note: "Slovin setara ekuivalen p=0,5 dan Z≈2 secara pendekatan cepat",
          },
          {
            name: "Base Design Weight",
            formula: "wᵢ = 1 / P(unit i terpilih)",
            note: "Satu unit sampel dengan wᵢ = 250 mewakili 250 unit populasi",
          },
        ],
        example: {
          problem: "Dengan α = 5% (Z = 1,96), p tidak diketahui, margin error e = 5%, dan perkiraan response rate 80%, berapa sampel awal minimal?",
          steps: [
            "Ambil p = 0,5 agar maksimum -> n₀ = (1,96² × 0,5 × 0,5) / 0,05² = 384,16 -> 385 responden bersih.",
            "Sesuaikan terhadap response rate 80% -> n_tarik = 385 / 0,80 = 481,25 -> 482 responden.",
          ],
          answer: "Minimal 385 sampel bersih atau 482 unit sampel awal yang harus didatangi.",
        },
      },
    ],
    flashcards: [
      {
        id: "fc-sm-1",
        front: "Perbedaan utama Stratified Sampling dan Cluster Sampling dilihat dari homogenitas kelompoknya adalah...",
        options: [
          "Stratified: heterogen di dalam strata; Cluster: homogen di dalam klaster.",
          "Stratified: homogen di dalam strata (within); Cluster: heterogen di dalam klaster.",
          "Keduanya mengharuskan setiap kelompok homogen di dalam dan antar-kelompok.",
          "Stratified hanya memilih sebagian strata secara acak, sedangkan Cluster mencacah semua klaster.",
        ],
        correctIndex: 1,
        back: "Stratified: homogen di dalam strata (within), heterogen antar-strata.\nCluster: heterogen di dalam klaster, homogen antar-klaster.",
        explanation: "Stratified memecah populasi menjadi kelompok seragam lalu mengambil sampel dari SETIAP strata sehingga varians estimasi turun tajam. Cluster sebaliknya: kelompok dibuat menyerupai miniatur populasi yang heterogen lalu hanya SEBAGIAN klaster yang dipilih untuk menghemat ongkos lapangan, dengan konsekuensi varians naik (Deff > 1).",
        priority: true,
      },
      {
        id: "fc-sm-2",
        front: "Jika sebuah usaha baru berdiri setelah kerangka sampel dibuat sehingga tidak tercakup dalam daftar sampel, kesalahan ini disebut...",
        options: [
          "Overcoverage",
          "Undercoverage",
          "Duplication error",
          "Sampling variance",
        ],
        correctIndex: 1,
        back: "Undercoverage (cakupan kurang).",
        explanation: "Undercoverage terjadi ketika frame tidak mutakhir (misal usaha baru berdiri atau rumah tangga baru pindah belum terdata), sehingga unit tersebut berpeluang 0 terpilih dan memicu bias negatif. Sebaliknya, jika unit yang sudah tutup/bukan target masuk frame disebut Overcoverage.",
        priority: true,
      },
      {
        id: "fc-sm-3",
        front: "Ukuran sampel minimum Cochran pada selang kepercayaan 95% (Z = 1,96), margin error e = 5%, dan proporsi p tidak diketahui (sebelum koreksi FPC) adalah...",
        options: [
          "100 responden",
          "267 responden",
          "385 responden",
          "400 responden",
        ],
        correctIndex: 2,
        back: "n₀ = 385 responden (hasil 384,16 dibulatkan ke atas).",
        formula: "n₀ = Z² · p(1−p) / e² = (1,96² × 0,25) / 0,05² = 384,16",
        explanation: "Saat proporsi p belum diketahui, selalu gunakan p = 0,5 karena perkalian p(1−p) mencapai nilai maksimum 0,25 sehingga ukuran sampel paling aman (konservatif). Pembulatan wajib ke atas (ceiling) agar batas galat e tidak terlampaui.",
        priority: true,
      },
      {
        id: "fc-sm-4",
        front: "Fungsi utama Design Weight (wᵢ = 1/πᵢ) dan Kalibrasi/Post-Stratification dalam survei rumah tangga BPS adalah...",
        options: [
          "Design weight mengoreksi ketaksamaan peluang terpilih; Kalibrasi menyelaraskan total estimasi ke proyeksi penduduk resmi.",
          "Design weight menghapus responden non-response; Kalibrasi menaikkan margin of error.",
          "Design weight digunakan untuk menyortir kuesioner kertas; Kalibrasi menggantikan fungsi sensus.",
          "Keduanya hanya dipakai pada teknik non-probability sampling.",
        ],
        correctIndex: 0,
        back: "Design weight mengoreksi ketaksamaan peluang terpilih; Kalibrasi menyelaraskan total estimasi ke proyeksi penduduk resmi.",
        formula: "wᵢ = 1 / πᵢ   |   n_tarik disesuaikan = n_efektif / Response Rate",
        explanation: "Dalam desain kompleks (seperti PPS dua tahap), tiap rumah tangga bisa punya peluang terpilih berbeda. Membobot dengan 1/πᵢ membuat estimator tak bias. Setelah ditambah penyesuaian non-response, kalibrasi menyamakan jumlah penduduk per kelompok umur/kabupaten dengan angka proyeksi resmi BPS.",
        priority: true,
      },
      {
        id: "fc-sm-5",
        front: "Jika korelasi intraklaster (ρ) antar-rumah tangga dalam satu Blok Sensus meningkat, dampaknya terhadap Design Effect (Deff) adalah...",
        options: [
          "Deff mengecil mendekati 0 sehingga presisi meningkat.",
          "Deff tetap 1 dan tidak terpengaruh oleh ρ.",
          "Deff membesar sehingga varians meningkat dan sampel yang dibutuhkan lebih banyak.",
          "Deff berubah menjadi negatif.",
        ],
        correctIndex: 2,
        back: "Deff membesar, yang berarti varians meningkat dan sampel yang dibutuhkan lebih banyak.",
        formula: "Deff ≈ 1 + (m̄ − 1)·ρ   |   n_kompleks = n_SRS × Deff",
        explanation: "Dalam satu Blok Sensus, rumah tangga bertetangga cenderung punya tingkat ekonomi mirip (ρ > 0). Semakin besar kemiripan itu atau semakin banyak unit m̄ dicacah per klaster, informasi tambahan tiap responden berkurang sehingga butuh sampel Deff kali lebih besar dari SRS.",
        priority: true,
      },
      {
        id: "fc-sm-6",
        front: "Alasan Alokasi Neyman (optimum) sering memberi jatah sampel lebih besar pada strata perusahaan besar dibanding Alokasi Proporsional adalah...",
        options: [
          "Jumlah perusahaan besar jauh lebih banyak daripada usaha mikro.",
          "Perusahaan besar lebih mudah diwawancarai lewat telepon.",
          "Neyman memperhitungkan ukuran populasi sekaligus simpangan baku variabelnya (Nₕ · Sₕ).",
          "Alokasi Neyman meniadakan kebutuhan akan kerangka sampel.",
        ],
        correctIndex: 2,
        back: "Karena Neyman mengalokasikan nₕ sebanding dengan ukuran strata sekaligus simpangan baku variabelnya (Nₕ · Sₕ).",
        formula: "nₕ = n × (Nₕ · Sₕ) / Σ(Nᵢ · Sᵢ)",
        explanation: "Berbeda dengan alokasi proporsional yang hanya melihat jumlah populasi (Nₕ), perusahaan besar memiliki keragaman nilai produksi/omzet (Sₕ) yang jauh lebih lebar dibanding usaha mikro, sehingga menaruh lebih banyak sampel di sana paling efektif menekan total varians.",
      },
      {
        id: "fc-sm-7",
        front: "Pernyataan yang paling tepat mengenai hubungan ukuran sampel (n) dan Non-Sampling Error adalah...",
        options: [
          "Memperbesar n otomatis membuat Non-Sampling Error menjadi nol.",
          "Non-Sampling Error hanya muncul pada survei sampel, tidak pada sensus.",
          "Non-Sampling Error tidak hilang meski n diperbesar, bahkan bisa membesar jika pengawasan melemah.",
          "Non-Sampling Error selalu lebih kecil daripada Sampling Error.",
        ],
        correctIndex: 2,
        back: "Karena Non-Sampling Error berasal dari kesalahan wawancara, kuesioner bias, non-response, atau salah input — bahkan pada Sensus sekalipun.",
        explanation: "Memperbesar n hanya menekan Sampling Error (SE ∝ 1/√n). Jika sampel terlalu besar tanpa kendali mutu dan pelatihan petugas memadai, pengawasan melemah dan Non-Sampling Error justru bisa meningkat.",
        priority: true,
      },
      {
        id: "fc-sm-8",
        front: "Untuk meneliti populasi tersembunyi/langka yang tidak memiliki kerangka sampel (memakai rujukan berantai dari responden awal), teknik non-probability yang tepat adalah...",
        options: [
          "Stratified Random Sampling",
          "Systematic Sampling",
          "Quota Sampling",
          "Snowball Sampling",
        ],
        correctIndex: 3,
        back: "Snowball Sampling (penarikan sampel bola salju).",
        explanation: "Snowball adalah teknik non-probability di mana responden awal merekomendasikan kenalan yang memiliki karakteristik serupa. Karena tidak acak, hasilnya tidak boleh dipakai menghitung margin of error untuk generalisasi populasi nasional.",
      },
    ],
    quickTraps: [
      "Sampling error hanya ada di survei; non-sampling error ada di sensus maupun survei dan tidak hilang meski n diperbesar.",
      "Untuk PPS, peluang terpilih sebanding dengan ukuran bantu (Mᵢ), tetapi unit di dalamnya tetap diberi weight balik 1/πᵢ agar tak bias.",
      "Selalu bulatkan ukuran sampel minimum KE ATAS (ceiling) agar batas galat e tidak terlampaui.",
    ],
  },
  {
    category: "gsbpm",
    title: "GSBPM & Manajemen Penyelenggaraan Statistik",
    summary:
      "Standar proses bisnis statistik resmi versi UNECE/BPS: 8 fase terstruktur dari identifikasi kebutuhan hingga evaluasi dan pengelolaan metadata/kualitas.",
    modules: [
      {
        id: "gs-1",
        title: "1. Konsep Umum & Urutan 8 Fase GSBPM",
        summary:
          "Generic Statistical Business Process Model (GSBPM v5.1) sebagai kerangka kerja standar proses produksi statistik resmi (Official Statistics).",
        concepts: [
          {
            heading: "Tujuan & Karakteristik GSBPM",
            body: "GSBPM dikembangkan oleh UNECE untuk menyediakan bahasa dan kerangka proses standar antar-instansi statistik. Prosesnya BUKAN garis lurus kaku, melainkan matriks fleksibel yang memungkinkan iterasi (pengulangan) dan proses lintas-fase seperti manajemen kualitas & metadata.",
          },
          {
            heading: "Hafalan Wajib 8 Fase GSBPM Berurutan",
            body: "1. Specify Needs (Identifikasi Kebutuhan) -> 2. Design (Perancangan) -> 3. Build (Pembangunan/Implementasi) -> 4. Collect (Pengumpulan Data) -> 5. Process (Pengolahan) -> 6. Analyse (Analisis) -> 7. Disseminate (Diseminasi) -> 8. Evaluate (Evaluasi).",
          },
          {
            heading: "Proses Menyeluruh (Overarching Processes)",
            body: "Terdapat dua payung besar yang berjalan paralel di sepanjang 8 fase: (a) Quality Management (Manajemen Kualitas) dan (b) Metadata Management (Pengelolaan Metadata), plus manajemen data dan kerangka kelembagaan.",
          },
        ],
        table: {
          title: "Peta 8 Fase GSBPM dan Aktivitas Inti di BPS",
          headers: ["Fase", "Nama Inggris", "Fokus Kegiatan Utama"],
          rows: [
            ["1", "Specify Needs", "Konsultasi pengguna data, identifikasi konsep, cek ketersediaan data, business case"],
            ["2", "Design", "Desain output/variabel, desain kerangka & metode sampling, desain pengumpulan & sistem"],
            ["3", "Build", "Bangun aplikasi FASIH/kuesioner, uji alur proses, uji coba lapangan (pilot), finalisasi sistem"],
            ["4", "Collect", "Rekrutmen/pelatihan petugas, setup lapangan/kerangka sampel, pencacahan, finalisasi raw data"],
            ["5", "Process", "Integrasi, klasifikasi & coding (KBLI/KBJI), review/validasi, editing & imputasi, pembobotan"],
            ["6", "Analyse", "Draft tabulasi/indikator, validasi output terhadap sumber lain, interpretasi, SDC/kerahasiaan"],
            ["7", "Disseminate", "Update gudang data, rilis BRS/publikasi, promosi & layanan konsultasi pengguna"],
            ["8", "Evaluate", "Kumpulkan masukan evaluasi tiap fase, laporan evaluasi akhir, rencana perbaikan siklus berikut"],
          ],
        },
        tips: [
          "Jebakan umum soal SKB: 'Statistical Disclosure Control (penyembunyian sel sensitif)' masuk di Fase 6 (Analyse), BUKAN Fase 7 (Disseminate)!",
        ],
      },
      {
        id: "gs-2",
        title: "2. Fase 1–3: Specify Needs, Design, Build & Ekosistem FASIH",
        summary:
          "Perencanaan sebelum terjun ke lapangan: perumusan konsep, desain kuesioner & sampling, hingga pembangunan instrumen digital dan pilot survey.",
        concepts: [
          {
            heading: "Fase 1: Specify Needs (Subproses 1.1 – 1.6)",
            body: "Dimulai dari mengidentifikasi kebutuhan pemangku kepentingan (K/L/Pemda/masyarakat), berkonsultasi dan mengonfirmasi kebutuhan, menetapkan tujuan output, mendefinisikan konsep/definisi operasional, memeriksa apakah data yang dibutuhkan sudah tersedia (prinsip efisiensi agar tidak duplikasi survei), dan menyusun proposal/business case.",
          },
          {
            heading: "Fase 2: Design (Subproses 2.1 – 2.6)",
            body: "Merancang keluaran (tabel/indikator), mendefinisikan variabel beserta klasifikasinya, merancang metodologi pengumpulan (PAPI/CAPI/CAWI/CATI), merancang kerangka dan desain sampel (frame & sample design), merancang aturan validasi/editing/imputasi, dan merancang alur kerja produksi.",
          },
          {
            heading: "Fase 3: Build (Subproses 3.1 – 3.7)",
            body: "Membangun instrumen pengumpulan (template kuesioner digital di FASIH BPS / CSPro / Survey Solutions), menyiapkan perangkat pengolahan dan integrasi, menguji komponen sistem, menguji alur bisnis lewat pilot/gladi bersih (uji coba instrumen), lalu menetapkan sistem siap operasional.",
          },
        ],
        tips: [
          "Ingat bedanya Design vs Build: di Design baru berupa RANCANGAN/konsep/aturan di atas kertas; di Build alat/aplikasi/kuesionernya BENAR-BENAR DIBANGUN dan DIUJI COBA.",
        ],
      },
      {
        id: "gs-3",
        title: "3. Fase 4: Collect (Moda Pencacahan & Pengendalian Lapangan)",
        summary:
          "Eksekusi pengumpulan data di lapangan beserta moda wawancara modern BPS dan sistem pengawasan PPL–PML.",
        concepts: [
          {
            heading: "4 Subproses Collect (4.1 – 4.4)",
            body: "4.1 Create frame and select sample (membentuk frame & memilih sampel di periode jalan); 4.2 Set up collection (rekrutmen, pelatihan petugas/indekos, distribusi beban tugas); 4.3 Run collection (pelaksanaan pencacahan & monitoring progres); 4.4 Finalise collection (memastikan seluruh sampel terinput & menutup periode collect).",
          },
          {
            heading: "Moda Pengumpulan Data BPS (PAPI, CAPI, CATI, CAWI)",
            body: "PAPI (Paper and Pencil Interviewing): kuesioner kertas, butuh tahap data entry manual. CAPI (Computer-Assisted Personal Interviewing): wawancara tatap muka memakai aplikasi android/tablet (FASIH BPS) dengan validasi otomatis on-the-spot. CATI (Telephone): wawancara via telepon. CAWI (Web): responden mengisi mandiri lewat tautan web (misal Sensus Penduduk Online / survei perusahaan).",
          },
          {
            heading: "Peran PPL, PML & Monitoring Lapangan",
            body: "PPL (Petugas Pendataan Lapangan) bertugas mencacah langsung. PML (Petugas Pemeriksa Lapangan) memeriksa kelengkapan/konsistensi jawaban, melakukan spot-check/revisit, dan melakukan approval di dashboard FASIH sebelum data masuk tahap Process.",
          },
        ],
        table: {
          title: "Perbandingan 4 Moda Pengumpulan Data",
          headers: ["Moda", "Media", "Kelebihan Utama", "Keterbatasan"],
          rows: [
            ["PAPI", "Kuesioner kertas + tatap muka", "Tahan tanpa listrik/internet penuh", "Rawan salah alur skip, perlu entry ulang, waktu lama"],
            ["CAPI", "Aplikasi tablet/HP (FASIH)", "Validasi otomatis, geotagging GPS, cepat", "Butuh perangkat & sinkronisasi internet berkala"],
            ["CATI", "Wawancara telepon terpusat", "Murah & cepat tanpa biaya perjalanan", "Durasi singkat, butuh nomor aktif responden"],
            ["CAWI", "Web self-enumeration", "Biaya per responden termurah untuk skala luas", "Response rate rendah, bias akses digital"],
          ],
        },
        tips: [
          "Memilih sampel (Create frame and select sample) ada di Fase 4 (Collect 4.1), sedangkan merancang metode/rumus samplingnya ada di Fase 2 (Design 2.4)!",
        ],
      },
      {
        id: "gs-4",
        title: "4. Fase 5: Process (Coding, Editing, Cleaning & Imputasi)",
        summary:
          "Mengolah data mentah menjadi microdata yang bersih, terklasifikasi baku, terimputasi bila ada missing item, dan memiliki weight valid.",
        concepts: [
          {
            heading: "Integrasi, Klasifikasi & Coding Baku BPS",
            body: "Menggabungkan data dari berbagai sumber lalu menyandikan teks menjadi kode standar internasional/nasional: KBLI (Klasifikasi Baku Lapangan Usaha Indonesia, mengacu ISIC), KBJI (Klasifikasi Baku Jabatan Indonesia, mengacu ISCO), dan KBKI (Klasifikasi Baku Komoditas Indonesia, mengacu CPC).",
          },
          {
            heading: "Editing & Validasi (Range, Skip & Consistency Check)",
            body: "Memeriksa anomali: (1) Range check (umur 250 tahun -> tidak wajar), (2) Skip pattern check (jika tidak bekerja, pertanyaan jam kerja harus kosong), (3) Konsistensi antar-variabel (usia 5 tahun tapi status kawin cerai hidup -> error). Data anomali dikonfirmasi ulang atau dikoreksi via imputasi.",
          },
          {
            heading: "Metode Imputasi (Menangani Item Non-Response / Missing)",
            body: "Cold-deck: mengambil nilai donor dari survei/periode sebelumnya. Hot-deck: mengambil nilai donor dari responden lain yang mirip karakteristiknya pada survei yang sama (donor terdekat). Mean/Median imputation: mengisi rata-rata subkelompok (mengecilkan varians secara semu). Regression imputation: memprediksi nilai hilang lewat regresi variabel bantu.",
          },
          {
            heading: "Penghitungan Weight & Turunan Variabel Baru",
            body: "Membuat variabel turunan (misal pengeluaran per kapita, status pengangguran TPT dari kombinasi bekerja/mencari kerja) serta menghitung design weight dan kalibrasi weight final.",
          },
        ],
        tips: [
          "Hafalkan pasangan klasifikasi BPS: KBLI = Lapangan Usaha/Sektor (ISIC), KBJI = Jenis Pekerjaan/Jabatan (ISCO), KBKI = Komoditas Barang/Jasa (CPC).",
        ],
      },
      {
        id: "gs-5",
        title: "5. Fase 6–8: Analyse, Disseminate, Evaluate & SDC",
        summary:
          "Tahap akhir siklus produksi: menjaga kerahasiaan data sebelum rilis (SDC), merilis Berita Resmi Statistik (BRS), hingga evaluasi menyeluruh.",
        concepts: [
          {
            heading: "Fase 6: Analyse & Statistical Disclosure Control (SDC)",
            body: "Menghasilkan tabel/indikator awal, memvalidasi kesesuaiannya dengan data historis atau sumber makro lain, menulis interpretasi naratif, lalu menerapkan SDC (seperti cell suppression, rounding, atau top-coding) agar identitas individu/perusahaan tidak dapat dilacak balik dari sel tabel berfrekuensi sangat kecil (mis. kurang dari 3 usaha).",
          },
          {
            heading: "Fase 7: Disseminate & Berita Resmi Statistik (BRS)",
            body: "Memperbarui sistem penyimpanan publikasi (website BPS, tabel dinamis), merilis data tepat waktu sesuai jadwal Advance Release Calendar (BRS rutin bulanan tgl 1 pukul 11.00 WIB atau hari kerja pertama untuk Inflasi, NTP, Ekspor-Impor, Pariwisata), serta melayani permintaan microdata/konsultasi.",
          },
          {
            heading: "Fase 8: Evaluate",
            body: "Mengumpulkan umpan balik kualitas dan kendala dari tiap fase 1 sampai 7, menyusun laporan evaluasi, dan menetapkan action plan perbaikan untuk pelaksanaan survei berikutnya.",
          },
        ],
        tips: [
          "Jika sel tabel industri hanya berisi 1 atau 2 perusahaan dominan, angka wajib disembunyikan (primary/secondary suppression) pada fase Analyse (SDC) demi kepatuhan UU 16/1997 Pasal 21.",
        ],
      },
    ],
    flashcards: [
      {
        id: "fc-gs-1",
        front: "Urutan baku 8 fase dalam kerangka GSBPM (Generic Statistical Business Process Model) yang benar adalah...",
        options: [
          "Specify Needs → Design → Build → Collect → Process → Analyse → Disseminate → Evaluate",
          "Design → Specify Needs → Build → Collect → Process → Analyse → Evaluate → Disseminate",
          "Specify Needs → Build → Design → Collect → Analyse → Process → Disseminate → Evaluate",
          "Specify Needs → Design → Collect → Build → Process → Analyse → Disseminate → Evaluate",
        ],
        correctIndex: 0,
        back: "1. Specify Needs → 2. Design → 3. Build → 4. Collect → 5. Process → 6. Analyse → 7. Disseminate → 8. Evaluate",
        explanation: "GSBPM bukan alur kaku searah melainkan matriks yang fleksibel untuk iterasi. Tiga fase awal (1–3) adalah persiapan sebelum lapangan, fase 4–5 pengumpulan & pembersihan data, fase 6–8 analisis, rilis BRS, dan evaluasi.",
        priority: true,
      },
      {
        id: "fc-gs-2",
        front: "Di fase GSBPM manakah pembangunan kuesioner digital FASIH dan uji coba lapangan (pilot survey) dilakukan?",
        options: [
          "Fase 1: Specify Needs",
          "Fase 2: Design",
          "Fase 3: Build",
          "Fase 4: Collect",
        ],
        correctIndex: 2,
        back: "Fase 3: Build.",
        explanation: "Di Fase 2 (Design) baru sebatas merancang konsep, variabel, dan aturan validasi di atas kertas; di Fase 3 (Build) aplikasi dibangun lalu diuji lapangan (pilot/gladi bersih) sampai siap operasional.",
        priority: true,
      },
      {
        id: "fc-gs-3",
        front: "Perbedaan metode Hot-Deck Imputation dengan Cold-Deck Imputation pada Fase Process adalah...",
        options: [
          "Hot-Deck memakai nilai rata-rata seluruh sampel; Cold-Deck menghapus baris data kosong.",
          "Hot-Deck mengambil donor dari responden mirip di survei berjalan; Cold-Deck mengambil donor dari survei/data historis sebelumnya.",
          "Hot-Deck hanya dipakai pada data kategorik; Cold-Deck hanya untuk data kontinu.",
          "Hot-Deck dilakukan saat Collect; Cold-Deck dilakukan saat Disseminate.",
        ],
        correctIndex: 1,
        back: "Hot-Deck mengambil donor dari responden mirip di survei yang sama (berjalan); Cold-Deck mengambil nilai dari survei sebelumnya/historis.",
        explanation: "Imputasi mengisi item data yang hilang atau gagal lolos validasi konsistensi. Hot-Deck mempertahankan keragaman alami lebih baik daripada mengisi rata-rata subkelompok (Mean Imputation) yang secara semu mengecilkan varians.",
      },
      {
        id: "fc-gs-4",
        front: "Pasangan fungsi klasifikasi baku BPS: KBLI, KBJI, dan KBKI secara berurutan mengkodekan...",
        options: [
          "Jabatan, Lapangan Usaha, Komoditas",
          "Komoditas, Lapangan Usaha, Jabatan",
          "Lapangan Usaha, Jenis Pekerjaan/Jabatan, Komoditas Barang/Jasa",
          "Wilayah Administrasi, Lapangan Usaha, Pendidikan",
        ],
        correctIndex: 2,
        back: "KBLI: Lapangan Usaha (ISIC) | KBJI: Jenis Pekerjaan/Jabatan (ISCO) | KBKI: Komoditas Barang/Jasa (CPC)",
        explanation: "Di Fase 5 (Process), jawaban teks terbuka dari responden disandikan ke klasifikasi standar agar konsisten secara nasional maupun internasional. Contoh: 'toko kelontong' masuk kode KBLI perdagangan eceran, sedangkan 'kasir' masuk KBJI.",
        priority: true,
      },
      {
        id: "fc-gs-5",
        front: "Pada fase GSBPM manakah Statistical Disclosure Control (SDC / penyembunyian sel tabel sensitif) diterapkan?",
        options: [
          "Fase 4: Collect",
          "Fase 5: Process",
          "Fase 6: Analyse",
          "Fase 7: Disseminate",
        ],
        correctIndex: 2,
        back: "Fase 6: Analyse (Subproses 6.4 Apply disclosure control).",
        explanation: "Jebakan umum mengira SDC masuk Fase Disseminate. Padahal pemeriksaan kerahasiaan (misal menyembunyikan sel tabel industri jika hanya berisi 1–2 perusahaan dominan) harus tuntas di Fase Analyse sebelum disetujui rilis ke publik sesuai UU 16/1997 Pasal 21.",
        priority: true,
      },
      {
        id: "fc-gs-6",
        front: "Dua proses payung (Overarching Processes) yang berjalan terus-menerus di sepanjang seluruh 8 fase GSBPM adalah...",
        options: [
          "Sampling dan Diseminasi",
          "Penganggaran dan Pengawasan Lapangan",
          "Quality Management dan Metadata Management",
          "Coding dan Imputasi",
        ],
        correctIndex: 2,
        back: "Quality Management (Manajemen Kualitas) dan Metadata Management (Manajemen Metadata).",
        explanation: "Mutu dan dokumentasi metadata tidak dikerjakan belakangan di akhir survei, melainkan mengawal setiap fase mulai dari Specify Needs sampai Evaluate.",
      },
      {
        id: "fc-gs-7",
        front: "Perbedaan fase antara kegiatan 'merancang metode sampling' dengan 'eksekusi penarikan sampel dari kerangka periode jalan' adalah...",
        options: [
          "Merancang = Fase 2 (Design); Eksekusi memilih sampel = Fase 4 (Collect).",
          "Merancang = Fase 1 (Specify Needs); Eksekusi memilih sampel = Fase 3 (Build).",
          "Merancang = Fase 2 (Design); Eksekusi memilih sampel = Fase 5 (Process).",
          "Keduanya dilakukan di Fase 4 (Collect).",
        ],
        correctIndex: 0,
        back: "Merancang metode/rumus sampling = Fase 2 (Design); mengeksekusi penarikan sampel dari kerangka periode jalan = Fase 4 (Collect 4.1).",
        explanation: "Aturan desain (metode stratifikasi/PPS, rumus alokasi) dibuat di Fase Design 2.4, sedangkan daftar sampel riil yang akan didatangi petugas dibentuk pada awal periode pencacahan di Fase Collect 4.1.",
        priority: true,
      },
      {
        id: "fc-gs-8",
        front: "Keunggulan utama moda pencacahan CAPI (seperti aplikasi FASIH BPS) dibandingkan PAPI serta peran PPL–PML adalah...",
        options: [
          "CAPI memakai telepon terpusat; PML bertugas meng-entry kuesioner kertas.",
          "CAPI memakai perangkat digital dengan validasi otomatis & GPS; PPL mencacah, PML memeriksa dan meng-approve.",
          "CAPI diisi mandiri oleh responden lewat tautan web tanpa petugas lapangan.",
          "CAPI tidak memerlukan pengawasan PML sama sekali.",
        ],
        correctIndex: 1,
        back: "CAPI memakai tablet/HP dengan validasi & GPS langsung di lapangan; PAPI memakai kertas. PPL mencacah, PML memeriksa & meng-approve.",
        explanation: "CAPI memangkas tahapan data entry manual dan mencegah kesalahan alur skip question secara otomatis saat wawancara berlangsung, lalu PML melakukan pengawasan kualitas serta revisit bila ada anomali.",
      },
    ],
    quickTraps: [
      "Merancang metode sampling = Fase 2 (Design); mengeksekusi penarikan sampel periode jalan = Fase 4 (Collect).",
      "Membuat variabel turunan dan pembobot (weight) = Fase 5 (Process); menyusun tabulasi & SDC = Fase 6 (Analyse).",
      "Dalam CAPI (FASIH BPS), rule validasi sudah aktif saat Collect, tetapi validasi makro/imputasi lintas responden tetap ada di Process.",
    ],
  },
  {
    category: "regulasi-indikator",
    title: "Regulasi Statistik, Sensus & Indikator BPS",
    summary:
      "UU 16/1997, PP 51/1999, Perpres 39/2019 (SDI), Romantik & Metadata SIRuSa, 3 Sensus & Survei Utama BPS, serta indikator sosial (Kemiskinan, Gini, TPT, IPM) dan ekonomi makro (IHK, Inflasi, PDB).",
    modules: [
      {
        id: "ri-1",
        title: "1. UU No. 16 Tahun 1997 tentang Statistik",
        summary:
          "Payung hukum tertinggi perstatistikan nasional Indonesia: klasifikasi 3 jenis statistik, mandat 3 sensus berkala, kerahasiaan data, dan kelembagaan.",
        concepts: [
          {
            heading: "3 Jenis Statistik (Pasal 5–10)",
            body: "(1) Statistik Dasar: untuk keperluan luas lintas sektor/nasional, diselenggarakan oleh BPS (termasuk 3 sensus & survei utama). (2) Statistik Sektoral: untuk keperluan instansi pemerintah tertentu, diselenggarakan instansi tersebut secara mandiri atau bersama BPS. (3) Statistik Khusus: untuk keperluan spesifik dunia usaha/masyarakat, diselenggarakan oleh masyarakat (lembaga riset/swasta/perorangan).",
          },
          {
            heading: "Mandat Tiga Sensus Nasional (Pasal 8)",
            body: "BPS wajib menyelenggarakan 3 sensus sekurang-kurangnya 10 tahun sekali pada tahun berakhiran angka khas: Sensus Penduduk (SP, akhiran 0 -> 2010, 2020), Sensus Pertanian (ST, akhiran 3 -> 2013, 2023), dan Sensus Ekonomi (SE, akhiran 6 -> 2016, 2026).",
          },
          {
            heading: "Kerahasiaan Data Individu & Hak Responden (Pasal 21–24)",
            body: "Pasal 21 menjamin bahwa keterangan individu/perusahaan yang dikumpulkan dalam kegiatan statistik wajib DIRAHASIAKAN dan TIDAK BOLEH digunakan untuk keperluan perpajakan, penyidikan hukum, atau merugikan responden. Pelanggaran kerahasiaan diancam sanksi pidana!",
          },
          {
            heading: "Forum Masyarakat Statistik (FMS)",
            body: "Wadah non-struktural yang beranggotakan pakar, akademisi, swasta, dan instansi untuk memberi saran dan pertimbangan kepada Kepala BPS dalam rangka pengembangan Sistem Statistik Nasional (SSN).",
          },
        ],
        table: {
          title: "Klasifikasi Statistik Menurut UU No. 16/1997",
          headers: ["Jenis Statistik", "Penyelenggara", "Kegunaan & Mekanisme"],
          rows: [
            ["Statistik Dasar", "BPS", "Skala nasional/makro lintas sektor; hasil diseminasi terbuka untuk umum"],
            ["Statistik Sektoral", "Kementerian / Lembaga / Pemda", "Kebutuhan tugas instansi tertentu; wajib rekomendasi BPS (jika terbuka)"],
            ["Statistik Khusus", "Masyarakat / Swasta / Perguruan Tinggi", "Kebutuhan spesifik lembaga; cukup menyerahkan sinopsis ke BPS jika dipublikasi"],
          ],
        },
        tips: [
          "Tahun sensus mudah diingat pola '0-3-6': SP = akhiran 0 (2020), ST = akhiran 3 (2023), SE = akhiran 6 (2026).",
        ],
      },
      {
        id: "ri-2",
        title: "2. PP 51/1999, Satu Data Indonesia (Perpres 39/2019), Romantik & SIRuSa",
        summary:
          "Tata kelola koordinasi statistik sektoral, pembinaan Satu Data Indonesia, proses rekomendasi survei (Romantik), dan sistem metadata nasional (SIRuSa).",
        concepts: [
          {
            heading: "PP No. 51 Tahun 1999 tentang Penyelenggaraan Statistik",
            body: "Aturan pelaksana UU 16/1997: mengatur kewajiban instansi pemerintah yang akan menyelenggarakan survei statistik sektoral yang hasilnya dipublikasikan untuk memberitahukan rancangannya ke BPS guna mendapatkan REKOMENDASI statistik demi mencegah duplikasi dan menjaga standar metodologi (dijalankan melalui layanan Romantik Online BPS).",
          },
          {
            heading: "Perpres No. 39 Tahun 2019: Satu Data Indonesia (SDI)",
            body: "Kebijakan tata kelola data pemerintah agar akurat, mutakhir, terpadu, dapat dipertanggungjawabkan, serta mudah diakses dan dibagi-pakaikan antarinstansi. 4 Prinsip SDI: (1) Standar Data, (2) Metadata Baku, (3) Interoperabilitas Data, dan (4) Kode Referensi & Data Induk.",
          },
          {
            heading: "Peran Kelembagaan dalam SDI",
            body: "BPS berperan sebagai PEMBINA DATA STATISTIK (menetapkan standar data dan struktur metadata statistik, serta memeriksa kesesuaian data sektoral). Kemenkominfo/Kementerian terkait untuk geospasial (BIG) dan keuangan negara (Kemenkeu). Bappenas sebagai Koordinator Sekretariat SDI tingkat pusat. Walidata (Diskominfo/Pusdatin) mengompilasi & menyebarluaskan data; Produsen Data menghasilkan data sesuai standar.",
          },
          {
            heading: "3 Jenis Metadata Baku BPS (SIRuSa / INDAH)",
            body: "(1) Metadata Kegiatan (MS-Keg): siapa penyelenggara, tujuan, wilayah, metode pengumpulan. (2) Metadata Variabel (MS-Var): nama, konsep, definisi, tipe data, pertanyaan di kuesioner. (3) Metadata Indikator (MS-Ind): rumus penghitungan, interpretasi, tingkat penyajian, ukuran.",
          },
        ],
        table: {
          title: "Pembagian Peran dalam Ekosistem Satu Data Indonesia (Perpres 39/2019)",
          headers: ["Aktor SDI", "Siapa yang Menjabat", "Tugas Kunci"],
          rows: [
            ["Pembina Data Statistik", "BPS (Pusat & Daerah)", "Menetapkan standar data & metadata statistik, melakukan pembinaan produsen data"],
            ["Pembina Data Geospasial", "BIG (Badan Informasi Geospasial)", "Menetapkan standar data & metadata geospasial"],
            ["Walidata", "Unit pengelola data di K/L atau Diskominfo Pemda", "Memeriksa kesesuaian prinsip SDI, menyebarluaskan data di portal"],
            ["Produsen Data", "Unit/OPD penghasil data", "Menghasilkan data sesuai standar, melampirkan metadata & kode referensi"],
          ],
        },
        tips: [
          "Jebakan umum: Di SDI, BPS bukan sekadar produsen, melainkan PEMBINA DATA STATISTIK; Diskominfo daerah adalah WALIDATA; Bappeda menjadi koordinator forum SDI daerah.",
        ],
      },
      {
        id: "ri-3",
        title: "3. Sensus & Survei Utama BPS (Susenas, Sakernas, Podes, KSA, SBH)",
        summary:
          "Mengenal fungsi dan indikator kunci yang dihasilkan oleh survei-survei unggulan BPS.",
        concepts: [
          {
            heading: "SUSENAS (Survei Sosial Ekonomi Nasional)",
            body: "Dilakukan dua kali setahun (Maret untuk estimasi kabupaten/kota & September untuk estimasi provinsi/nasional). Menghasilkan data pengeluaran konsumsi rumah tangga, kemiskinan, Gini Ratio, angka partisipasi sekolah, sanitasi, air bersih, dan perumahan.",
          },
          {
            heading: "SAKERNAS (Survei Angkatan Kerja Nasional)",
            body: "Dilakukan semesteran (Februari dan Agustus). Menghasilkan indikator ketenagakerjaan resmi: TPT (Tingkat Pengangguran Terbuka), TPAK (Tingkat Partisipasi Angkatan Kerja), pekerja formal vs informal, lapangan pekerjaan utama (KBLI), dan jam kerja.",
          },
          {
            heading: "PODES, SUPAS, SBH & KSA",
            body: "PODES (Potensi Desa): sensus/pendataan seluruh desa/kelurahan menjelang sensus besar (infrastruktur, lembaga, kerawanan bencana). SUPAS (Survei Penduduk Antar Sensus): dilakukan pertengahan periode dua SP (tahun akhiran 5, mis. 2015, 2025) untuk mengevaluasi mortalitas/fertilitas/migrasi. SBH (Survei Biaya Hidup): memperbarui diagram timbang dan paket komoditas IHK. KSA (Kerangka Sampel Area): metode objektif berbasis citra satelit + pengamatan titik koordinat untuk menghitung luas panen padi secara modern.",
          },
        ],
        table: {
          title: "Matriks Survei Utama BPS & Output Andalannya",
          headers: ["Survei", "Frekuensi", "Output Utama yang Sering Ditanyakan di Soal"],
          rows: [
            ["Susenas", "Maret (340rb+ RT) & Sept", "Garis Kemiskinan, P0/P1/P2, Rasio Gini, Pengeluaran per Kapita, Pendidikan/Kesehatan"],
            ["Sakernas", "Februari & Agustus", "Angkatan Kerja, TPAK, TPT, Setengah Pengangguran, Sektor Formal/Informal"],
            ["Podes", "Tiga kali per dekade (jelang SP/ST/SE)", "Karakteristik wilayah desa/kelurahan, Indeks Pembangunan Desa, fasilitas umum"],
            ["SBH", "Tiap ~5 tahun", "Paket komoditas & bobot penimbang IHK terbaru (mis. dasar 2022=100)"],
            ["KSA", "Bulanan (titik sampel koordinat)", "Luas panen padi & jagung objektif berbasis pengamatan fase tumbuh"],
          ],
        },
      },
      {
        id: "ri-4",
        title: "4. Indikator Sosial & Kesejahteraan (Kemiskinan, Gini, TPT, IPM)",
        summary:
          "Konsep, batas usia/metodologi, serta rumus indikator sosial strategis yang hampir selalu keluar dalam soal hitungan & konsep SKB BPS.",
        concepts: [
          {
            heading: "Kemiskinan: Basic Needs Approach (Susenas)",
            body: "Garis Kemiskinan (GK) = GKM (Makanan, setara minimum 2.100 kilokalori per orang per hari dari 52 komoditas) + GKNM (Non-Makanan: perumahan, sandang, pendidikan, kesehatan). Penduduk miskin = pengeluaran per kapita sebulan < GK. Indeks FGT: P₀ (Headcount Index = % penduduk miskin), P₁ (Poverty Gap / Kedalaman), P₂ (Poverty Severity / Keparahan, peka ketimpangan antar-penduduk miskin).",
          },
          {
            heading: "Ketimpangan: Rasio Gini & Ukuran Bank Dunia",
            body: "Rasio Gini bernilai 0 (pemerataan sempurna) hingga 1 (ketimpangan sempurna), dihitung dari Kurva Lorenz pengeluaran (Luas antara garis diagonal dan Kurva Lorenz dibagi total luas segitiga di bawah diagonal). Kriteria ketimpangan Bank Dunia melihat porsi pengeluaran 40% penduduk terbawah: <12% = Ketimpangan Tinggi, 12%–17% = Sedang, >17% = Rendah.",
          },
          {
            heading: "Ketenagakerjaan (Sakernas, Penduduk Usia Kerja ≥ 15 Tahun)",
            body: "Penduduk Usia Kerja (15+ th) terbagi menjadi Angkatan Kerja (AK = Bekerja + Pengangguran Terbuka) dan Bukan Angkatan Kerja (sekolah, mengurus RT, lainnya). Bekerja = minimal 1 jam berturut-turut dalam seminggu terakhir untuk memperoleh penghasilan. Menganggur = tidak bekerja + aktif mencari pekerjaan/mempersiapkan usaha/sudah punya janji kerja.",
          },
          {
            heading: "IPM (Indeks Pembangunan Manusia) — 3 Dimensi, 4 Indikator",
            body: "Menggunakan rata-rata geometrik (bukan aritmetika!) sejak metodologi baru: (1) Umur Panjang & Hidup Sehat: UHH (Umur Harapan Hidup saat lahir); (2) Pengetahuan: HLS (Harapan Lama Sekolah usia 7+ th) & RLS (Rata-rata Lama Sekolah usia 25+ th); (3) Standar Hidup Layak: Pengeluaran Riil per Kapita disesuaikan (PPP).",
          },
        ],
        formulas: [
          {
            name: "Indeks FGT Kemiskinan (Foster-Greer-Thorbecke)",
            formula: "P_α = (1/n) · Σ_{i=1}^q [(z − yᵢ) / z]^α",
            note: "α=0 -> P₀ (Headcount), α=1 -> P₁ (Kedalaman), α=2 -> P₂ (Keparahan); z = Garis Kemiskinan",
          },
          {
            name: "TPAK & TPT",
            formula: "TPAK = (AK / Penduduk 15+) × 100%  |  TPT = (Penganggur / AK) × 100%",
            note: "Hati-hati penyebut! TPAK pakai penyebut Penduduk 15+, sedangkan TPT pakai penyebut Angkatan Kerja (AK)",
          },
          {
            name: "Indeks Pembangunan Manusia (IPM)",
            formula: "IPM = ³√(I_kesehatan × I_pendidikan × I_pengeluaran) × 100",
            note: "Kategori: <60 Rendah, 60–69,99 Sedang, 70–79,99 Tinggi, ≥80 Sangat Tinggi",
          },
        ],
        example: {
          problem: "Dari 10 juta penduduk usia 15+ tahun di suatu provinsi: 6,6 juta bekerja, 0,4 juta mencari kerja, dan 3 juta bersekolah/mengurus RT. Hitung TPAK dan TPT!",
          steps: [
            "Angkatan Kerja (AK) = Bekerja + Menganggur = 6,6 + 0,4 = 7,0 juta.",
            "TPAK = (AK / Penduduk 15+) × 100% = (7,0 / 10,0) × 100% = 70%.",
            "TPT = (Menganggur / AK) × 100% = (0,4 / 7,0) × 100% ≈ 5,71%.",
          ],
          answer: "TPAK = 70% dan TPT ≈ 5,71%.",
        },
      },
      {
        id: "ri-5",
        title: "5. Indikator Ekonomi Makro (IHK, Inflasi, NTP & PDB)",
        summary:
          "Rumus dan interpretasi angka inflasi, nilai tukar petani, serta penghitungan Produk Domestik Bruto menurut 3 pendekatan dan tahun konstan.",
        concepts: [
          {
            heading: "IHK & 3 Jenis Laju Inflasi (Laspeyres Termodifikasi)",
            body: "IHK mengukur perubahan harga sekeranjang paket komoditas konsumsi rumah tangga (dihitung pakai modifikasi indeks Laspeyres dengan diagram timbang dari SBH). Tiga jenis pelaporan inflasi BPS: (1) Month-to-Month (m-to-m): IHK bulan t dibanding bulan t−1; (2) Year-to-Date (y-to-d): IHK bulan t dibanding Desember tahun t−1; (3) Year-on-Year (y-on-y): IHK bulan t dibanding bulan sama tahun t−1.",
          },
          {
            heading: "NTP (Nilai Tukar Petani)",
            body: "Rasio antara Indeks Harga yang Diterima Petani (It) dengan Indeks Harga yang Dibayar Petani (Ib) dikali 100. Jika NTP > 100, daya beli petani mengalami surplus (kenaikan harga jual hasil tani lebih besar daripada kenaikan harga konsumsi & biaya produksi).",
          },
          {
            heading: "PDB (Produk Domestik Bruto) — 3 Pendekatan Resmi",
            body: "Nilai tambah seluruh barang dan jasa akhir yang dihasilkan di wilayah domestik (termasuk warga asing di dalam negeri; beda dengan PNB yang berdasar kewarganegaraan): (1) Pendekatan Produksi = jumlah Nilai Tambah Bruto (NTB = Output − Input Antara) seluruh lapangan usaha; (2) Pendekatan Pengeluaran: Y = C + I + G + (X − M); (3) Pendekatan Pendapatan = upah/gaji + sewa + bunga + laba + penyusutan + pajak tak langsung neto.",
          },
          {
            heading: "PDB ADHB vs ADHK & Pertumbuhan Ekonomi",
            body: "PDB Atas Dasar Harga Berlaku (ADHB / Nominal) memakai harga tahun berjalan (dipengaruhi volume + inflasi). PDB Atas Dasar Harga Konstan (ADHK / Riil) memakai harga tahun dasar (misal 2010=100) sehingga murni mengukur perubahan volume. Pertumbuhan Ekonomi wajib dihitung dari PDB ADHK! Rasio (PDB ADHB / PDB ADHK) × 100 disebut Deflator PDB.",
          },
        ],
        formulas: [
          {
            name: "Laju Inflasi & Nilai Tukar Petani",
            formula: "Inflasi = [(IHK_t − IHK_ref) / IHK_ref] × 100%  |  NTP = (It / Ib) × 100",
            note: "Deflasi terjadi jika perubahan IHK bernilai negatif",
          },
          {
            name: "Pertumbuhan Ekonomi & Deflator PDB",
            formula: "g_t = [(PDB_ADHK_t − PDB_ADHK_(t-1)) / PDB_ADHK_(t-1)] × 100%  |  Deflator = (ADHB / ADHK) × 100",
            note: "q-to-q membandingkan triwulan dengan triwulan sebelumnya; y-on-y dengan triwulan sama tahun lalu; c-to-c kumulatif",
          },
        ],
        tips: [
          "Jebakan klasik: Pertumbuhan ekonomi riil selalu memakai PDB ADHK, BUKAN ADHB. Sementara struktur ekonomi (% kontribusi sektor) memakai PDB ADHB.",
          "Dalam PDB Produksi, jangan sampai double-counting nilai bahan baku (Input Antara) — yang dijumlahkan hanya Nilai Tambah Bruto (NTB = Output − Input Antara).",
        ],
      },
    ],
    flashcards: [
      {
        id: "fc-ri-1",
        front: "Menurut Pasal 8 UU No. 16 Tahun 1997, pola tahun pelaksanaan Sensus Penduduk (SP), Sensus Pertanian (ST), dan Sensus Ekonomi (SE) adalah tahun berakhiran...",
        options: [
          "SP akhiran 0, ST akhiran 5, SE akhiran 8",
          "SP akhiran 0, ST akhiran 3, SE akhiran 6",
          "SP akhiran 1, ST akhiran 4, SE akhiran 7",
          "SP akhiran 0, ST akhiran 6, SE akhiran 3",
        ],
        correctIndex: 1,
        back: "Pola akhiran 0–3–6 setiap dekade: SP (0: 2010, 2020), ST (3: 2013, 2023), SE (6: 2016, 2026).",
        explanation: "Pasal 8 UU 16/1997 mewajibkan BPS menyelenggarakan tiga sensus sekurang-kurangnya sekali dalam 10 tahun. Antara dua Sensus Penduduk juga digelar SUPAS pada tahun berakhiran 5 (misal 2015, 2025).",
        priority: true,
      },
      {
        id: "fc-ri-2",
        front: "Ketentuan utama yang diatur dalam Pasal 21 UU No. 16 Tahun 1997 tentang Statistik adalah...",
        options: [
          "Kewajiban responden membayar retribusi saat dicacah sensus",
          "Pembentukan Forum Masyarakat Statistik di tiap provinsi",
          "Jaminan kerahasiaan keterangan individu/perusahaan responden oleh penyelenggara statistik",
          "Kewajiban pemerintah daerah memublikasikan data bulanan",
        ],
        correctIndex: 2,
        back: "Penyelenggara kegiatan statistik wajib menjamin kerahasiaan keterangan individu/perusahaan responden.",
        explanation: "Data individu tidak boleh dibuka ke publik maupun digunakan untuk kepentingan perpajakan, penyidikan hukum, atau hal yang merugikan responden, dan pelanggarannya diancam sanksi pidana. Ini alasan responden bersedia jujur saat dicacah BPS.",
        priority: true,
      },
      {
        id: "fc-ri-3",
        front: "Dalam tata kelola Satu Data Indonesia (Perpres No. 39 Tahun 2019), peran utama BPS dan Diskominfo daerah secara berurutan adalah...",
        options: [
          "Produsen Data Statistik dan Pembina Data Geospasial",
          "Walidata Nasional dan Produsen Data",
          "Pembina Data Statistik dan Walidata Daerah",
          "Koordinator Sekretariat SDI dan Pembina Data Keuangan",
        ],
        correctIndex: 2,
        back: "BPS: Pembina Data Statistik | BIG: Pembina Data Geospasial | Diskominfo/Pusdatin: Walidata | Bappenas: Koordinator Pusat.",
        explanation: "Prinsip SDI meliputi Standar Data, Metadata Baku, Interoperabilitas, serta Kode Referensi & Data Induk. Produsen Data (OPD/unit teknis) membuat data sesuai standar, Walidata memeriksa & memublikasikan, sedangkan BPS membina standar & metadata statistiknya.",
        priority: true,
      },
      {
        id: "fc-ri-4",
        front: "Perbedaan penyebut dalam perhitungan TPAK dan Tingkat Pengangguran Terbuka (TPT) pada Sakernas adalah...",
        options: [
          "TPAK dibagi Angkatan Kerja; TPT dibagi Penduduk Usia Kerja (15+ th).",
          "TPAK dibagi Penduduk Usia Kerja (15+ th); TPT dibagi Angkatan Kerja (AK).",
          "Keduanya sama-sama menggunakan penyebut total seluruh penduduk usia 0+ tahun.",
          "TPAK dibagi jumlah penduduk bekerja; TPT dibagi Bukan Angkatan Kerja.",
        ],
        correctIndex: 1,
        back: "TPAK dibagi Penduduk Usia Kerja (15+ th); TPT dibagi Angkatan Kerja (AK).",
        formula: "TPAK = (AK / Penduduk 15+) × 100%  |  TPT = (Penganggur / AK) × 100%",
        explanation: "Angkatan Kerja (AK) hanya terdiri dari penduduk 15+ yang Bekerja + Pengangguran Terbuka. Pelajar/mahasiswa dan ibu rumah tangga masuk Bukan Angkatan Kerja sehingga ikut terhitung dalam penyebut TPAK, tetapi TIDAK masuk penyebut TPT.",
        priority: true,
      },
      {
        id: "fc-ri-5",
        front: "Keempat indikator pembentuk Indeks Pembangunan Manusia (IPM) metode baru yang digabung dengan rata-rata geometrik adalah...",
        options: [
          "Angka Kematian Bayi, Angka Melek Huruf, HLS, dan PDB per Kapita",
          "UHH, Angka Melek Huruf, Rata-rata Lama Sekolah, dan Upah Minimum",
          "UHH, Harapan Lama Sekolah (HLS), Rata-rata Lama Sekolah (RLS), dan Pengeluaran Riil per Kapita Disesuaikan",
          "Rasio Gini, Garis Kemiskinan, TPT, dan Inflasi Tahunan",
        ],
        correctIndex: 2,
        back: "UHH (Kesehatan), HLS & RLS (Pengetahuan), serta Pengeluaran Riil per Kapita Disesuaikan (Hidup Layak).",
        formula: "IPM = ³√(I_kesehatan × I_pendidikan × I_pengeluaran) × 100",
        explanation: "Metode baru menggantikan indeks melek huruf & PDB per kapita menjadi HLS (usia 7+ th), RLS (usia 25+ th), dan pengeluaran per kapita PPP, serta memakai rata-rata geometrik agar ketertinggalan satu dimensi tidak tertutup penuh oleh lonjakan dimensi lain.",
        priority: true,
      },
      {
        id: "fc-ri-6",
        front: "Untuk menghitung laju pertumbuhan ekonomi riil triwulanan maupun tahunan tanpa bias inflasi, data yang wajib digunakan adalah...",
        options: [
          "PDB Atas Dasar Harga Berlaku (ADHB)",
          "PDB Atas Dasar Harga Konstan (ADHK)",
          "Nilai Tukar Petani (NTP)",
          "Deflator PDB",
        ],
        correctIndex: 1,
        back: "PDB ADHK (Riil) untuk PERTUMBUHAN EKONOMI; PDB ADHB (Nominal) untuk struktur/share ekonomi.",
        formula: "g_t = [(ADHK_t − ADHK_(t-1)) / ADHK_(t-1)] × 100%  |  Deflator = (ADHB / ADHK) × 100",
        explanation: "ADHB dipengaruhi perubahan volume sekaligus inflasi harga tahun berjalan, sehingga bisa naik hanya karena barang makin mahal. ADHK menilai output memakai harga tahun dasar konstan sehingga murni mencerminkan kenaikan produksi riil.",
        priority: true,
      },
      {
        id: "fc-ri-7",
        front: "BPS mengukur garis kemiskinan memakai pendekatan kebutuhan dasar berdasarkan pengeluaran (Susenas) dan indeks FGT. Makna P₀, P₁, dan P₂ berturut-turut adalah...",
        options: [
          "Persentase penduduk miskin, Indeks Kedalaman Kemiskinan, dan Indeks Keparahan Kemiskinan",
          "Jumlah orang kaya, Rasio Gini, dan Pengeluaran makanan",
          "Kedalaman kemiskinan, Persentase miskin, dan Tingkat inflasi pangan",
          "Garis kemiskinan kota, Garis kemiskinan desa, dan Rata-rata kalori",
        ],
        correctIndex: 0,
        back: "P₀ = Persentase miskin (Headcount), P₁ = Kedalaman (Poverty Gap), P₂ = Keparahan (Poverty Severity).",
        formula: "P_α = (1/n) · Σ[(z − yᵢ)/z]^α  (α=0, 1, 2)",
        explanation: "BPS mengukur kemiskinan dari PENGELUARAN (min. 2.100 kkal + non-makanan). P₀ hanya menghitung berapa banyak orang di bawah garis z; P₁ mengukur jarak rata-rata ke garis z; P₂ memberi bobot kuadrat sehingga peka terhadap ketimpangan antar-penduduk miskin.",
        priority: true,
      },
      {
        id: "fc-ri-8",
        front: "Menurut UU 16/1997 dan PP 51/1999, jika instansi pemerintah (K/L/Pemda) ingin mengadakan survei statistik sektoral yang hasilnya dipublikasikan terbuka, kewajibannya ke BPS adalah...",
        options: [
          "Menyerahkan seluruh hasil kuesioner asli untuk diisi ulang oleh BPS",
          "Memberitahukan rancangan survei guna mendapat Rekomendasi Statistik dari BPS (via Romantik)",
          "Tidak perlu melapor apa pun ke BPS karena otonomi daerah",
          "Mengubah kategori survei menjadi Statistik Khusus",
        ],
        correctIndex: 1,
        back: "Dasar = BPS; Sektoral = K/L/Pemda (wajib Rekomendasi BPS via Romantik bila terbuka); Khusus = Swasta/Masyarakat (sinopsis).",
        explanation: "Berdasarkan PP 51/1999, survei statistik sektoral oleh instansi pemerintah yang hasilnya dipublikasikan wajib diberitahukan ke BPS lewat layanan Romantik untuk mencegah duplikasi survei dan menjaga standar metodologi.",
        priority: true,
      },
    ],
    quickTraps: [
      "BPS menghitung kemiskinan dari PENGELUARAN (bukan pendapatan) rumah tangga via Susenas, dengan batas minimal 2.100 kkal makanan + non-makanan.",
      "Standar Internasional BPS mendefinisikan 'bekerja' minimal 1 jam berturut-turut dalam seminggu terakhir untuk memperoleh penghasilan/keuntungan.",
      "Inflasi YoY Desember sama nilainya dengan Inflasi YtD Desember (karena sama-sama dibandingkan dengan Desember tahun sebelumnya).",
    ],
  },
];

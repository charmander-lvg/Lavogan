export const trainingsData = [
    {
        id: 'admin-perkantoran',
        title: 'Pengelolaan Administrasi Perkantoran',
        duration: '2 Bulan',
        description: 'Pelatihan administrasi perkantoran yang membekali peserta dengan kemampuan pengelolaan dokumen, komunikasi bisnis, pengarsipan, penggunaan aplikasi perkantoran, serta pelayanan pelanggan sesuai kebutuhan dunia kerja modern.',
        learningPath: [
            {
                title: 'Menangani Penerimaan dan Pengiriman Dokumen',
                modules: [
                    { id: 'ap-1-1', title: 'Pengenalan Prosedur Dokumen Masuk', type: 'video', contentUrl: 'cFknhEPt1r4', instructor: 'Siti Aminah, S.A.B.', duration: '15 min', status: 'completed' },
                    { id: 'ap-1-2', title: 'Standar Pengiriman Dokumen Dinas', type: 'pdf', contentUrl: '/assets/pdf/modul-pengiriman-dokumen.pdf', instructor: 'Siti Aminah, S.A.B.', duration: '10 min', status: 'active' }
                ]
            },
            {
                title: 'Menciptakan Dokumen dan Lembar Kerja Sederhana',
                modules: [
                    { id: 'ap-2-1', title: 'Praktik Pembuatan Surat Resmi', type: 'video', contentUrl: 'dQw4w9WgXcQ', instructor: 'Budi Santoso, M.M.', duration: '20 min', status: 'locked' }
                ]
            }
        ]
    },
    {
        id: 'junior-secretary',
        title: 'Junior Secretary',
        duration: '3 Bulan',
        description: 'Program pelatihan sekretaris profesional yang mencakup administrasi perkantoran, pengelolaan jadwal pimpinan, komunikasi bisnis, bahasa Inggris operasional, pelayanan pelanggan, dan teknologi perkantoran.',
        learningPath: [
            {
                title: 'Administrasi dan Dokumen Perkantoran',
                modules: [
                    { id: 'js-1-1', title: 'Manajemen Dokumen Perjalanan Dinas', type: 'video', contentUrl: 'cFknhEPt1r4', instructor: 'Diana Putri, M.Si.', duration: '18 min', status: 'completed' },
                    { id: 'js-1-2', title: 'Checklist Persiapan Rapat Pimpinan', type: 'pdf', contentUrl: '/assets/pdf/checklist-rapat.pdf', instructor: 'Diana Putri, M.Si.', duration: '10 min', status: 'active' }
                ]
            },
            {
                title: 'Sekretarial dan Manajemen Pimpinan',
                modules: [
                    { id: 'js-2-1', title: 'Teknik Penjadwalan Eksekutif', type: 'video', contentUrl: 'dQw4w9WgXcQ', instructor: 'Ahmad Reza, MBA', duration: '22 min', status: 'locked' }
                ]
            }
        ]
    },
    {
        id: 'assistant-web-developer',
        title: 'Asisten Pengembang Web',
        duration: '2 Bulan',
        description: 'Pelatihan dasar pengembangan web yang membekali peserta dengan kemampuan membuat antarmuka web, menulis kode sesuai standar industri, menggunakan library, serta menerapkan pemrograman terstruktur.',
        learningPath: [
            {
                title: 'Implementasi User Interface (UI)',
                modules: [
                    { id: 'awd-1-1', title: 'Dasar HTML5 & Semantic Web', type: 'video', contentUrl: 'cFknhEPt1r4', instructor: 'Muhammad Zacky', duration: '25 min', status: 'completed' },
                    { id: 'awd-1-2', title: 'Styling dengan CSS Flexbox & Grid', type: 'video', contentUrl: 'dQw4w9WgXcQ', instructor: 'Muhammad Zacky', duration: '30 min', status: 'active' },
                    { id: 'awd-1-3', title: 'Cheat Sheet CSS Grid', type: 'pdf', contentUrl: '/assets/pdf/css-grid-cheatsheet.pdf', instructor: 'Muhammad Zacky', duration: '5 min', status: 'locked' }
                ]
            },
            {
                title: 'Dasar Pemrograman Web Terstruktur',
                modules: [
                    { id: 'awd-2-1', title: 'Logika Pemrograman JavaScript', type: 'video', contentUrl: 'tgbNymZ7vqY', instructor: 'Rizki Darmawan, S.Kom.', duration: '35 min', status: 'locked' }
                ]
            }
        ]
    },
    {
        id: 'digital-marketing',
        title: 'Digital Marketing',
        duration: '2.5 Bulan',
        description: 'Pelatihan merancang strategi pemasaran digital, mencakup SEO, pengelolaan media sosial, dan analisis kampanye periklanan.',
        learningPath: [
            {
                title: 'Social Media Management',
                modules: [
                    { id: 'dm-1-1', title: 'Merancang Content Calendar', type: 'video', contentUrl: 'cFknhEPt1r4', instructor: 'Sarah Nadira', duration: '20 min', status: 'completed' },
                    { id: 'dm-1-2', title: 'Template Content Calendar', type: 'pdf', contentUrl: '/assets/pdf/content-calendar.pdf', instructor: 'Sarah Nadira', duration: '10 min', status: 'active' }
                ]
            },
            {
                title: 'SEO Fundamentals',
                modules: [
                    { id: 'dm-2-1', title: 'Riset Keyword Dasar', type: 'video', contentUrl: 'dQw4w9WgXcQ', instructor: 'Bagas Kuncoro', duration: '25 min', status: 'locked' }
                ]
            }
        ]
    },
    {
        id: 'desain-grafis',
        title: 'Pembuatan Desain Grafis',
        duration: '2 Bulan',
        description: 'Eksplorasi kreativitas visual menggunakan alat desain standar industri untuk kebutuhan cetak maupun digital marketing.',
        learningPath: [
            {
                title: 'Prinsip Dasar Desain',
                modules: [
                    { id: 'dg-1-1', title: 'Teori Warna dan Tipografi', type: 'video', contentUrl: 'cFknhEPt1r4', instructor: 'Dian Sastro, S.Ds.', duration: '20 min', status: 'completed' },
                    { id: 'dg-1-2', title: 'Buku Panduan Layouting', type: 'pdf', contentUrl: '/assets/pdf/panduan-layout.pdf', instructor: 'Dian Sastro, S.Ds.', duration: '15 min', status: 'active' }
                ]
            },
            {
                title: 'Penguasaan Tools Desain',
                modules: [
                    { id: 'dg-2-1', title: 'Interface Adobe Illustrator', type: 'video', contentUrl: 'dQw4w9WgXcQ', instructor: 'Galih Purnama', duration: '28 min', status: 'locked' }
                ]
            }
        ]
    },
    {
        id: 'laporan-keuangan-tunggal',
        title: 'Menyusun Laporan Keuangan Entitas Tunggal',
        duration: '1.5 Bulan',
        description: 'Pelatihan teknis penyusunan siklus akuntansi lengkap untuk bisnis entitas tunggal sesuai standar akuntansi yang berlaku.',
        learningPath: [
            {
                title: 'Konsep Dasar Akuntansi',
                modules: [
                    { id: 'lk-1-1', title: 'Persamaan Dasar Akuntansi', type: 'video', contentUrl: 'cFknhEPt1r4', instructor: 'Hendra Wijaya, S.E., Ak.', duration: '25 min', status: 'completed' }
                ]
            },
            {
                title: 'Siklus Akuntansi',
                modules: [
                    { id: 'lk-2-1', title: 'Penyusunan Jurnal Umum', type: 'video', contentUrl: 'dQw4w9WgXcQ', instructor: 'Hendra Wijaya, S.E., Ak.', duration: '30 min', status: 'active' },
                    { id: 'lk-2-2', title: 'Latihan Soal Jurnal Umum', type: 'pdf', contentUrl: '/assets/pdf/latihan-jurnal.pdf', instructor: 'Hendra Wijaya, S.E., Ak.', duration: '20 min', status: 'locked' }
                ]
            }
        ]
    },
    {
        id: 'spv-sdm',
        title: 'Supervisor Sumber Daya Manusia',
        duration: '2 Bulan',
        description: 'Membekali peserta dengan keterampilan manajerial SDM, mulai dari rekrutmen, pelatihan, hingga penilaian kinerja karyawan.',
        learningPath: [
            {
                title: 'Manajemen Rekrutmen',
                modules: [
                    { id: 'sdm-1-1', title: 'Proses Screening CV', type: 'video', contentUrl: 'cFknhEPt1r4', instructor: 'Andi Pratama, M.Psi.', duration: '20 min', status: 'completed' },
                    { id: 'sdm-1-2', title: 'Teknik Wawancara Perilaku', type: 'video', contentUrl: 'dQw4w9WgXcQ', instructor: 'Andi Pratama, M.Psi.', duration: '25 min', status: 'active' }
                ]
            },
            {
                title: 'Pengembangan Karyawan',
                modules: [
                    { id: 'sdm-2-1', title: 'Penyusunan KPI Dasar', type: 'pdf', contentUrl: '/assets/pdf/kpi-dasar.pdf', instructor: 'Linda Kusuma', duration: '15 min', status: 'locked' }
                ]
            }
        ]
    },
    {
        id: 'pelayanan-pelanggan',
        title: 'Pelayanan Pelanggan',
        duration: '1 Bulan',
        description: 'Fokus pada peningkatan service excellence, menangani komplain, dan membangun hubungan baik dengan pelanggan (Customer Relationship).',
        learningPath: [
            {
                title: 'Dasar Service Excellence',
                modules: [
                    { id: 'pp-1-1', title: 'Mindset Pelayanan Prima', type: 'video', contentUrl: 'cFknhEPt1r4', instructor: 'Rina Marlina', duration: '15 min', status: 'completed' }
                ]
            },
            {
                title: 'Handling Complaint',
                modules: [
                    { id: 'pp-2-1', title: 'Teknik L.E.A.R.N', type: 'video', contentUrl: 'dQw4w9WgXcQ', instructor: 'Rina Marlina', duration: '20 min', status: 'active' }
                ]
            }
        ]
    },
    {
        id: 'front-office',
        title: 'Menyediakan Layanan Front Office',
        duration: '1.5 Bulan',
        description: 'Mempersiapkan tenaga profesional di garda terdepan perusahaan dengan standar pelayanan resepsionis dan operasional telepon.',
        learningPath: [
            {
                title: 'Grooming & Etika',
                modules: [
                    { id: 'fo-1-1', title: 'Standar Penampilan Resepsionis', type: 'video', contentUrl: 'cFknhEPt1r4', instructor: 'Bella Saputri', duration: '20 min', status: 'completed' },
                    { id: 'fo-1-2', title: 'Buku Panduan Grooming', type: 'pdf', contentUrl: '/assets/pdf/grooming-guide.pdf', instructor: 'Bella Saputri', duration: '10 min', status: 'active' }
                ]
            },
            {
                title: 'Telephone Operator',
                modules: [
                    { id: 'fo-2-1', title: 'Menyapa dan Mentransfer Panggilan', type: 'video', contentUrl: 'dQw4w9WgXcQ', instructor: 'Bella Saputri', duration: '15 min', status: 'locked' }
                ]
            }
        ]
    },
    {
        id: 'operator-komputer',
        title: 'Operator Komputer (Komputer Operator)',
        duration: '1.5 Bulan',
        description: 'Pelatihan dasar pengoperasian komputer dan aplikasi perkantoran (Word, Excel, PowerPoint) untuk meningkatkan produktivitas kerja.',
        learningPath: [
            {
                title: 'Sistem Operasi & Internet',
                modules: [
                    { id: 'ok-1-1', title: 'Manajemen File di Windows', type: 'video', contentUrl: 'cFknhEPt1r4', instructor: 'Teguh Prakoso', duration: '15 min', status: 'completed' }
                ]
            },
            {
                title: 'Pengolahan Kata & Angka',
                modules: [
                    { id: 'ok-2-1', title: 'Pemformatan Teks Microsoft Word', type: 'video', contentUrl: 'dQw4w9WgXcQ', instructor: 'Teguh Prakoso', duration: '25 min', status: 'active' },
                    { id: 'ok-2-2', title: 'Rumus Dasar Excel', type: 'pdf', contentUrl: '/assets/pdf/excel-formulas.pdf', instructor: 'Teguh Prakoso', duration: '15 min', status: 'locked' }
                ]
            }
        ]
    },
    {
        id: 'digital-filling',
        title: 'Digital Filling',
        duration: '1 Bulan',
        description: 'Transformasi dari arsip fisik ke digital. Mempelajari sistem penamaan, penyimpanan cloud, dan keamanan dokumen elektronik.',
        learningPath: [
            {
                title: 'Pengenalan Arsip Digital',
                modules: [
                    { id: 'df-1-1', title: 'Pentingnya Digitalisasi Dokumen', type: 'video', contentUrl: 'cFknhEPt1r4', instructor: 'Rina Amelia', duration: '15 min', status: 'completed' }
                ]
            },
            {
                title: 'Sistem Penyimpanan Cloud',
                modules: [
                    { id: 'df-2-1', title: 'Manajemen Google Drive Workspace', type: 'video', contentUrl: 'dQw4w9WgXcQ', instructor: 'Rina Amelia', duration: '20 min', status: 'active' },
                    { id: 'df-2-2', title: 'Standar Naming Convention', type: 'pdf', contentUrl: '/assets/pdf/naming-convention.pdf', instructor: 'Rina Amelia', duration: '10 min', status: 'locked' }
                ]
            }
        ]
    },
    {
        id: 'audio-visual',
        title: 'Memproduksi Karya Audio Visual',
        duration: '3 Bulan',
        description: 'Pelatihan teknis videografi dan pengeditan video. Mempelajari pra-produksi, produksi, hingga post-production menggunakan CapCut/Premiere.',
        learningPath: [
            {
                title: 'Pra-Produksi & Konsep',
                modules: [
                    { id: 'av-1-1', title: 'Pembuatan Naskah & Storyboard', type: 'video', contentUrl: 'cFknhEPt1r4', instructor: 'Dimas Aditya', duration: '25 min', status: 'completed' },
                    { id: 'av-1-2', title: 'Template Storyboard', type: 'pdf', contentUrl: '/assets/pdf/storyboard-template.pdf', instructor: 'Dimas Aditya', duration: '5 min', status: 'active' }
                ]
            },
            {
                title: 'Editing & Post-Production',
                modules: [
                    { id: 'av-2-1', title: 'Dasar Cutting dan Transisi Premiere Pro', type: 'video', contentUrl: 'dQw4w9WgXcQ', instructor: 'Dimas Aditya', duration: '35 min', status: 'locked' }
                ]
            }
        ]
    },
    {
        id: 'data-analyst',
        title: 'Analis Data (Data Analyst)',
        duration: '3 Bulan',
        description: 'Mempelajari cara mengolah, menganalisis, dan memvisualisasikan data mentah menjadi informasi strategis menggunakan tools seperti SQL dan Tableau.',
        learningPath: [
            {
                title: 'SQL & Database Dasar',
                modules: [
                    { id: 'da-1-1', title: 'Konsep Relational Database', type: 'video', contentUrl: 'cFknhEPt1r4', instructor: 'Fauzi Rahman', duration: '20 min', status: 'completed' },
                    { id: 'da-1-2', title: 'Perintah SELECT, WHERE, dan JOIN', type: 'video', contentUrl: 'dQw4w9WgXcQ', instructor: 'Fauzi Rahman', duration: '30 min', status: 'active' }
                ]
            },
            {
                title: 'Visualisasi Data (Tableau)',
                modules: [
                    { id: 'da-2-1', title: 'Membuat Dashboard Interaktif', type: 'video', contentUrl: 'tgbNymZ7vqY', instructor: 'Anita Larasati', duration: '35 min', status: 'locked' }
                ]
            }
        ]
    },
    {
        id: 'k3',
        title: 'Petugas Keselamatan dan Kesehatan Kerja',
        duration: '2 Bulan',
        description: 'Sertifikasi K3 Umum untuk mengidentifikasi bahaya, menilai risiko, dan menerapkan standar keselamatan di lingkungan kerja.',
        learningPath: [
            {
                title: 'Dasar Peraturan K3',
                modules: [
                    { id: 'k3-1-1', title: 'Undang-Undang Keselamatan Kerja', type: 'video', contentUrl: 'cFknhEPt1r4', instructor: 'Ir. Wahyu Hidayat', duration: '25 min', status: 'completed' },
                    { id: 'k3-1-2', title: 'Buku Saku UU K3', type: 'pdf', contentUrl: '/assets/pdf/buku-saku-k3.pdf', instructor: 'Ir. Wahyu Hidayat', duration: '15 min', status: 'active' }
                ]
            },
            {
                title: 'Identifikasi Risiko',
                modules: [
                    { id: 'k3-2-1', title: 'Metode HIRARC', type: 'video', contentUrl: 'dQw4w9WgXcQ', instructor: 'Ir. Wahyu Hidayat', duration: '30 min', status: 'locked' }
                ]
            }
        ]
    },
    {
        id: 'laporan-keuangan-pemula',
        title: 'Penyusunan Laporan Keuangan Untuk Pemula',
        duration: '1 Bulan',
        description: 'Pengenalan praktis pembukuan untuk usaha kecil. Cocok bagi pemula yang tidak memiliki latar belakang akuntansi.',
        learningPath: [
            {
                title: 'Pengantar Pembukuan',
                modules: [
                    { id: 'lkp-1-1', title: 'Konsep Debet dan Kredit', type: 'video', contentUrl: 'cFknhEPt1r4', instructor: 'Nisa Rahmawati, S.Ak.', duration: '20 min', status: 'completed' },
                    { id: 'lkp-1-2', title: 'Buku Kas Sederhana', type: 'pdf', contentUrl: '/assets/pdf/buku-kas.pdf', instructor: 'Nisa Rahmawati, S.Ak.', duration: '10 min', status: 'active' }
                ]
            },
            {
                title: 'Membaca Laporan Dasar',
                modules: [
                    { id: 'lkp-2-1', title: 'Cara Membaca Laba Rugi UMKM', type: 'video', contentUrl: 'dQw4w9WgXcQ', instructor: 'Nisa Rahmawati, S.Ak.', duration: '20 min', status: 'locked' }
                ]
            }
        ]
    },
    {
        id: 'soft-skills',
        title: 'Keterampilan Diri (Soft Skills)',
        duration: '1 Bulan',
        description: 'Pelatihan pengembangan diri untuk meningkatkan kecerdasan emosional, komunikasi interpersonal, dan kemampuan adaptasi di lingkungan profesional.',
        learningPath: [
            {
                title: 'Emotional Intelligence',
                modules: [
                    {
                        id: 'ss-1-1',
                        title: 'Pengenalan Emotional Intelligence',
                        type: 'video',
                        contentUrl: 'ei-001',
                        instructor: 'Veldi Mahjedi',
                        duration: '15 min',
                        status: 'completed'
                    },
                    {
                        id: 'ss-1-2',
                        title: 'Mengenali Emosi Diri',
                        type: 'video',
                        contentUrl: 'ei-002',
                        instructor: 'Veldi Mahjedi',
                        duration: '20 min',
                        status: 'active'
                    },
                    {
                        id: 'ss-1-3',
                        title: 'Mengelola Emosi dalam Pekerjaan',
                        type: 'pdf',
                        contentUrl: '/assets/pdf/emotional-management.pdf',
                        instructor: 'Veldi Mahjedi',
                        duration: '15 min',
                        status: 'active'
                    },
                    {
                        id: 'ss-1-4',
                        title: 'Quiz Emotional Intelligence',
                        type: 'quiz',
                        contentUrl: 'quiz-ei-001',
                        instructor: 'Veldi Mahjedi',
                        duration: '10 min',
                        status: 'locked'
                    }
                ]
            },
            {
                title: 'Self Efficacy',
                modules: [
                    {
                        id: 'ss-2-1',
                        title: 'Membangun Kepercayaan Diri dalam Bekerja',
                        type: 'video',
                        contentUrl: 'self-efficacy-001',
                        instructor: 'Retno Diyanti',
                        duration: '20 min',
                        status: 'locked'
                    }
                ]
            },
            {
                title: 'Cross-Cultural Collaboration',
                modules: [
                    {
                        id: 'ss-3-1',
                        title: 'Kolaborasi Efektif dalam Tim Multikultural',
                        type: 'video',
                        contentUrl: 'cross-cultural-001',
                        instructor: 'Nadi Kospriani',
                        duration: '25 min',
                        status: 'locked'
                    }
                ]
            },
            {
                title: 'Design Thinking',
                modules: [
                    {
                        id: 'ss-4-1',
                        title: 'Pengenalan Design Thinking',
                        type: 'video',
                        contentUrl: 'design-thinking-001',
                        instructor: 'Bambang Yopri',
                        duration: '30 min',
                        status: 'locked'
                    }
                ]
            },
            {
                title: 'Digital Disruption & Transformation',
                modules: [
                    {
                        id: 'ss-5-1',
                        title: 'Menghadapi Transformasi Digital',
                        type: 'video',
                        contentUrl: 'digital-transform-001',
                        instructor: 'Yunus Tynggana',
                        duration: '25 min',
                        status: 'locked'
                    }
                ]
            },
            {
                title: 'Service Orientation',
                modules: [
                    {
                        id: 'ss-6-1',
                        title: 'Membangun Service Mindset',
                        type: 'video',
                        contentUrl: 'service-orientation-001',
                        instructor: 'Maria T. Kurniawati',
                        duration: '22 min',
                        status: 'locked'
                    }
                ]
            },
            {
                title: 'Social Influence',
                modules: [
                    {
                        id: 'ss-7-1',
                        title: 'Pengenalan Social Influence',
                        type: 'video',
                        contentUrl: 'mz-gP-kibSQ',
                        instructor: 'Dr. Dasep Suryanto',
                        duration: '15 min',
                        status: 'completed'
                    },
                    {
                        id: 'ss-7-2',
                        title: 'Komunikasi Persuasif dan Pengaruh Sosial',
                        type: 'video',
                        contentUrl: 'mz-gP-kibSQ',
                        instructor: 'Dr. Dasep Suryanto',
                        duration: '20 min',
                        status: 'active'
                    },
                    {
                        id: 'ss-7-3',
                        title: 'Membangun Kredibilitas dan Kepercayaan',
                        type: 'pdf',
                        contentUrl: '/assets/pdf/social-influence.pdf',
                        instructor: 'Dr. Dasep Suryanto',
                        duration: '15 min',
                        status: 'locked'
                    },
                    {
                        id: 'ss-7-4',
                        title: 'Assessment Social Influence',
                        type: 'quiz',
                        contentUrl: 'quiz-si-001',
                        instructor: 'Dr. Dasep Suryanto',
                        duration: '10 min',
                        status: 'locked'
                    }
                ]
            },
            {
                title: 'Emotional Resilience',
                modules: [
                    {
                        id: 'ss-8-1',
                        title: 'Mengelola Tekanan dan Bangkit dari Tantangan',
                        type: 'video',
                        contentUrl: 'resilience-001',
                        instructor: 'Mentor Program',
                        duration: '25 min',
                        status: 'locked'
                    }
                ]
            },
            {
                title: 'Adaptability',
                modules: [
                    {
                        id: 'ss-9-1',
                        title: 'Beradaptasi dengan Perubahan',
                        type: 'video',
                        contentUrl: 'adaptability-001',
                        instructor: 'Wustari L. Mogindayo',
                        duration: '20 min',
                        status: 'locked'
                    }
                ]
            },
            {
                title: 'Digital Literacy',
                modules: [
                    {
                        id: 'ss-10-1',
                        title: 'Literasi Digital untuk Profesional',
                        type: 'video',
                        contentUrl: 'digital-literacy-001',
                        instructor: 'Indriati Rahayu',
                        duration: '25 min',
                        status: 'locked'
                    }
                ]
            },
            {
                title: 'Critical & Creative Thinking',
                modules: [
                    {
                        id: 'ss-11-1',
                        title: 'Berpikir Kritis dan Inovatif',
                        type: 'video',
                        contentUrl: 'critical-thinking-001',
                        instructor: 'Devi Tampubolon',
                        duration: '30 min',
                        status: 'locked'
                    }
                ]
            },
            {
                title: 'Complex Problem Solving',
                modules: [
                    {
                        id: 'ss-12-1',
                        title: 'Strategi Menyelesaikan Masalah Kompleks',
                        type: 'video',
                        contentUrl: 'problem-solving-001',
                        instructor: 'Ary Gemini',
                        duration: '30 min',
                        status: 'locked'
                    }
                ]
            }
        ]
    }
];
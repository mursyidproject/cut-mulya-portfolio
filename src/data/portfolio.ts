export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  highlights: string[];
}

export interface ProjectItem {
  category: string;
  title: string;
  description: string;
  impact: string;
  tools: string[];
  repoUrl: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface SupportingCertificateItem {
  id: string;
  title: string;
  shortLabel: string;
  category: string;
  issuer: string;
  year: string;
  summary: string;
  keyTakeaway: string;
  fileUrl: string;
}

export const PROFILE = {
  name: "Cut Mulya Tarisa, S.Kom.",
  shortName: "Cut Mulya",
  role: "Data Scientist, Administration & Web Developer",
  location: "Lhokseumawe, Aceh",
  availability: "Terbuka untuk kerja penuh waktu & proyek",
  bio: "Lulusan terbaik Teknik Informatika Universitas Malikussaleh (IPK 3,68/4,00) dan pemegang sertifikasi Associate Data Scientist dari BNSP. Terbiasa mengolah data, menyusun visualisasi yang mudah dipahami, merapikan alur administrasi, serta membangun aplikasi web yang praktis untuk mendukung kebutuhan operasional.",
  photoSrc: "/pasfoto.png",
  cvSrc: "/CV.pdf",
  aboutParagraphs: [
    "Lulusan terbaik Program Studi Teknik Informatika Universitas Malikussaleh dengan IPK 3,68/4,00 yang memiliki ketertarikan dan kompetensi di bidang administrasi, analisis data, serta visualisasi data. Berpengalaman mengerjakan beberapa proyek terkait pengolahan data dan administrasi, mulai dari penyiapan serta analisis data hingga penyajian informasi yang jelas untuk mendukung kebutuhan operasional dan pengambilan keputusan.",
    "Memiliki sertifikasi Associate Data Scientist dari BNSP serta kemampuan dalam memanfaatkan teknologi digital untuk meningkatkan efektivitas pengelolaan data dan pekerjaan administratif sehari-hari, termasuk merancang antarmuka web yang tertata agar informasi lebih mudah diakses.",
  ],
  education: {
    degree: "Sarjana Komputer (S.Kom.), Teknik Informatika",
    institution: "Universitas Malikussaleh",
    graduationAndGpa: "Lulusan Terbaik · IPK 3,68/4,00",
  },
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Associate Data Scientist",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    year: "Tersertifikasi",
  },
  {
    title: "Analisis Data, Visualisasi & Administrasi Digital",
    issuer: "Proyek Akademik & Praktik Mandiri",
    year: "2025–2026",
  },
];

export const SUPPORTING_CERTIFICATES: SupportingCertificateItem[] = [
  {
    id: "associate-data-scientist",
    title: "Sertifikat Kompetensi Associate Data Scientist",
    shortLabel: "Associate Data Scientist",
    category: "Sertifikasi Profesi",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    year: "2026",
    summary:
      "Bukti kompetensi resmi dalam tahapan pengolahan data, pembersihan dan penyiapan dataset, eksplorasi pola, serta penyusunan hasil analisis data yang terukur.",
    keyTakeaway:
      "Menjadi rujukan utama dalam menjaga kualitas data dan akurasi analisis untuk kebutuhan operasional maupun pelaporan.",
    fileUrl: "/certificates/Associate Data Scientist.pdf",
  },
  {
    id: "aws",
    title: "Sertifikat Pelatihan Cloud & Teknologi AWS",
    shortLabel: "Pelatihan AWS",
    category: "Sertifikat Pelatihan",
    issuer: "Program Pelatihan AWS",
    year: "2026",
    summary:
      "Sertifikat pelatihan yang membahas konsep dasar infrastruktur cloud, arsitektur layanan, serta pemanfaatan teknologi digital modern secara efisien.",
    keyTakeaway:
      "Membantu memahami pengelolaan sistem, keamanan dasar, dan skalabilitas layanan berbasis cloud.",
    fileUrl: "/certificates/aws.pdf",
  },
  {
    id: "karirnex",
    title: "Sertifikat Pelatihan & Pengembangan Karier Karirnex",
    shortLabel: "Pelatihan Karirnex",
    category: "Sertifikat Pelatihan",
    issuer: "Karirnex",
    year: "2026",
    summary:
      "Sertifikat keikutsertaan pelatihan pengembangan kompetensi profesional, kesiapan kerja, serta penerapan keterampilan praktis di lingkungan kerja.",
    keyTakeaway:
      "Memperkuat pola kerja terstruktur, komunikasi profesional, dan adaptasi terhadap kebutuhan industri.",
    fileUrl: "/certificates/karirnex.pdf",
  },
  {
    id: "revou",
    title: "Sertifikat Kursus Data & Analitik RevoU",
    shortLabel: "Kursus RevoU",
    category: "Sertifikat Kursus",
    issuer: "RevoU",
    year: "2026",
    summary:
      "Sertifikat penyelesaian program kursus terkait analisis data, pengolahan informasi terstruktur, dan penyajian insight berbasis data.",
    keyTakeaway:
      "Melatih pembacaan metrik, penyusunan ringkasan data yang jelas, dan pengambilan keputusan berbasis bukti.",
    fileUrl: "/certificates/revou.pdf",
  },
];

export const WORK_EXPERIENCES: ExperienceItem[] = [
  {
    role: "Staf Tata Usaha / Admin Website (Magang)",
    organization: "MIN 4 Kota Lhokseumawe",
    period: "Oktober 2024 – Desember 2024",
    highlights: [
      "Mengelola entri data administrasi sekolah secara terstruktur, merapikan arsip digital, serta memperbarui basis data dan informasi publik pada portal website resmi sekolah.",
      "Membantu pengoperasian dan pengembangan sistem E-Administrasi untuk pemrosesan surat masuk dan surat keluar guna meningkatkan akurasi pencatatan serta efisiensi alur informasi.",
    ],
  },
  {
    role: "Staf Operasional & Manajemen Data Kedai (Freelance)",
    organization: "Usaha Keluarga",
    period: "Januari 2021 – Mei 2026",
    highlights: [
      "Melaksanakan pembukuan dan pencatatan transaksi harian secara konsisten serta mengelola ketersediaan stok inventaris produk secara teratur.",
      "Memantau pola kebutuhan dan kepuasan pelanggan guna mendukung kelancaran operasional toko dan ketepatan pelayanan pelanggan.",
    ],
  },
  {
    role: "Peserta Kerja Praktik / PKL (Magang)",
    organization: "Dinas Pertanian dan Perkebunan Aceh Tamiang",
    period: "Maret 2021 – Juni 2021",
    highlights: [
      "Melakukan pengumpulan, pembersihan data (data cleaning), dan pendataan penerima bantuan petani serta menyusun laporan hasil survei lahan bidang UPL secara akurat.",
      "Membangun aplikasi sederhana Aplikasi Pengelolaan Data Bantuan untuk membantu digitalisasi dan rekapitulasi data proposal bantuan petani pada operasional kantor.",
    ],
  },
];

export const ORGANIZATION_EXPERIENCES: ExperienceItem[] = [
  {
    role: "Kepala Bidang Agama (Mei 2025 – Januari 2026) & Anggota Divisi Administrasi & Kesekretariatan (September 2023 – Mei 2025)",
    organization: "Himpunan Mahasiswa Teknik Informatika (HIMATIF), Universitas Malikussaleh",
    period: "September 2023 – Januari 2026",
    highlights: [
      "Sebagai Kepala Bidang Agama: memimpin koordinasi program kerja tim, menganalisis kebutuhan anggota, menyusun laporan pertanggungjawaban (LPJ), serta mengevaluasi capaian kegiatan secara berkala.",
      "Sebagai Anggota Divisi Administrasi & Kesekretariatan: mengelola tata kelola korespondensi surat masuk dan surat keluar serta mencatat dan memelihara inventaris aset organisasi.",
    ],
  },
  {
    role: "Koordinator Mentor (September 2025), Kepala Divisi Acara (Agustus 2024) & Anggota Bidang Acara (Agustus 2023)",
    organization: "PKKMB Teknik Informatika, Universitas Malikussaleh",
    period: "Agustus 2023 – September 2025",
    highlights: [
      "Sebagai Koordinator Mentor: mengoordinasikan seluruh mentor, mengelola alur pendataan dan penyampaian informasi mahasiswa baru, serta menangani kendala operasional selama kegiatan.",
      "Sebagai Kepala Divisi Acara dan Anggota Bidang Acara: merancang rundown, dokumen teknis, dan estimasi alokasi waktu acara serta mengoordinasikan komunikasi lintas divisi.",
    ],
  },
  {
    role: "Anggota Bidang Administrasi",
    organization: "Informatic Study Camp VII",
    period: "November 2023",
    highlights: [
      "Menangani registrasi peserta serta bertugas sebagai kakak asuh yang mendampingi peserta sepanjang rangkaian kegiatan berlangsung.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    category: "Front-End Web · Program ISP (2023)",
    title: "Website Portofolio Pribadi",
    description:
      "Merancang dan membangun situs web portofolio menggunakan HTML, CSS, dan JavaScript sebagai proyek divisi Front-End Developer.",
    impact:
      "Menyajikan profil dan karya personal secara terstruktur melalui antarmuka web yang interaktif dan rapi.",
    tools: ["HTML", "CSS", "JavaScript", "Front-End"],
    repoUrl: "https://github.com/mulyacut15",
  },
  {
    category: "Web Application · Proyek Kelas (2022)",
    title: "Aplikasi Sederhana Pengaduan Masyarakat",
    description:
      "Mengembangkan aplikasi web sederhana untuk pencatatan dan pengelolaan laporan pengaduan masyarakat.",
    impact:
      "Membantu alur pencatatan laporan masuk agar lebih tertib dan mudah ditindaklanjuti.",
    tools: ["Web App", "Pencatatan Data", "Manajemen Laporan"],
    repoUrl: "https://github.com/mulyacut15",
  },
  {
    category: "Data & Information System · Proyek PKL Distanbunnak (2021)",
    title: "Aplikasi Pengelolaan Data Bantuan Petani",
    description:
      "Membuat sistem aplikasi sederhana untuk pencatatan dan rekapitulasi data proposal bantuan petani.",
    impact:
      "Mendukung digitalisasi pendataan dan rekapitulasi proposal bantuan petani pada operasional kantor.",
    tools: ["Pendataan", "Rekapitulasi", "Sistem Informasi"],
    repoUrl: "https://github.com/mulyacut15",
  },
  {
    category: "Visualisasi & Animasi · Proyek Kelas Delphi (2023)",
    title: "Animasi Tata Surya & Animasi Bergerak",
    description:
      "Mengimplementasikan program visualisasi animasi tata surya dan animasi gambar bergerak menggunakan Delphi.",
    impact:
      "Menampilkan pergerakan objek visual dan animasi secara dinamis dalam aplikasi desktop berbasis Delphi.",
    tools: ["Delphi", "Visualisasi", "Animasi"],
    repoUrl: "https://github.com/mulyacut15",
  },
];

export const HARD_SKILLS: string[] = [
  "Analisis data, pembersihan data (data cleaning), dan pemodelan dasar sesuai standar Associate Data Scientist BNSP",
  "Visualisasi data, rekapitulasi laporan, dan pengelolaan administrasi serta korespondensi surat masuk dan keluar",
  "Pengelolaan basis data, entri data terstruktur, pembukuan, dan inventaris pada spreadsheet maupun sistem E-Administrasi",
  "Pengembangan antarmuka dan aplikasi web menggunakan HTML, CSS, JavaScript, Next.js, TypeScript, Tailwind CSS, serta Delphi",
];

export const SOFT_SKILLS: string[] = [
  "Ketelitian tinggi dalam memeriksa data, angka, arsip digital, dan kelengkapan administrasi",
  "Kemampuan koordinasi tim, penyusunan rundown maupun LPJ, serta pengelolaan alur operasional kegiatan",
  "Manajemen waktu dan tanggung jawab kerja yang konsisten hingga tuntas",
  "Komunikasi yang lugas serta pendampingan peserta maupun pelayanan pelanggan yang ramah dan tepat",
];

export const CONTACT = {
  email: "mulyacut15@gmail.com",
  whatsappNumber: "6282267114220",
  whatsappDisplay: "0822-6711-4220",
  githubHandle: "github.com/mulyacut15",
  githubUrl: "https://github.com/mulyacut15",
  instagramHandle: "@cutmulyaaa",
  instagramUrl: "https://instagram.com/cutmulyaaa",
};
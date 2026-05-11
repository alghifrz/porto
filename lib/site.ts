export const site = {
  name: "Feby Rasyada Zola",
  shortName: "Feby.",
  tagline: "System Analyst · Business Digital Transformation",
  email: "feby.r.z08@gmail.com",
  /** WhatsApp tanpa + (628…) */
  phoneWa: "6285668395478",
  phoneDisplay: "+62 856-6839-5478",
  location: "South Jakarta, Indonesia",
  heroLead:
    "Portfolio",
  cvPath: "/Final_CV_Feby-Rasyada-Zola.pdf",
  /** Foto profil di folder `public` */
  photoPath: "/poto.jpg",
  linkedinUrl: "https://www.linkedin.com/in/febyrasyadazola",
  portfolioUrl: "https://bit.ly/Portfolio_Febyrz",
} as const;

/** Highlight numerik About — kolom kanan (kartu vertikal), selaras CV */
export const profileStats = [
  { value: "13+", label: "Projects & initiatives" },
  { value: "3+", label: "Years exp." },
  { value: "3.82", label: "GPA (UGM)" },
] as const;

/** Bio dengan bold selektif seperti referensi */
export type BioChunk = string | { bold: string };

export const profileBio: readonly BioChunk[][] = [
  [
    "A results-driven ",
    { bold: "System Analyst" },
    " with a strong academic background in ",
    { bold: "Electronics and Instrumentation" },
    " from ",
    { bold: "Universitas Gadjah Mada (GPA 3.82/4.00)" },
    ". Currently working as a System Analyst at a multinational company, with hands-on experience leading ",
    { bold: "end-to-end digitalization" },
    " of business processes across various operational areas, not limited to sales.",
  ],
  [
    "Adept at translating ",
    { bold: "business needs" },
    " and ",
    { bold: "field research" },
    " into ",
    { bold: "system blueprints" },
    ", ",
    { bold: "functional specifications" },
    ", and actionable development plans. Proven track record in leading cross-functional teams, ",
    { bold: "project timelines" },
    ", and ensuring successful implementation through structured communication.",
    " Areas of expertise include ",
    { bold: "Business Analysis" },
    ", ",
    { bold: "System Architecture" },
    ", ",
    { bold: "Project Management" },
    ", ",
    { bold: "Technical Documentation" },
    ", ",
    { bold: "Quality Assurance" },
    ", and ",
    { bold: "Database Administration" },
    ".",
  ],
] as const;

/** Kategori tool untuk blok Toolset di About */
export const skillCategories = [
  {
    title: "Analysis & modelling",
    items: ["draw.io", "Notion", "Jira", "Trello"],
  },
  {
    title: "Engineering stack",
    items: ["ASP.NET", "SQL Server", "JavaScript", "Postman"],
  },
  {
    title: "Design & docs",
    items: ["Figma", "Canva", "Google Workspace", "Microsoft Office"],
  },
  {
    title: "Delivery & QA",
    items: ["Visual Studio Code", "Katalon", "DevExpress", "Laravel"],
  },
] as const;

export const heroWords = ["Feby Rasyada Zola"] as const;

/** Highlight singkat untuk marquee hero — ringkas & bergulir */
export const marqueeSkills = [
  "System Analyst",
  "Project Manager",
  "Technical Writer",
] as const;

/** Blok Skills di About — lebih detail; tidak sama dengan `marqueeSkills` */
export const aboutSkills = [
  "Business Analysis",
  "System Architecture",
  "Project Management",
  "Technical Documentation",
  "Quality Assurance",
  "Database Administration",
] as const;

export const experiences = [
  {
    period: "Sep 2023 — Present",
    periodBadge: "2023 — Present",
    title: "System Analyst (Business Digital Transformation)",
    org: "PT. Amerta Indah Otsuka",
    location: "South Jakarta, Indonesia",
    bullets: [
      "Meriset dan merancang penyederhanaan operasi sistem penjualan melalui blueprint dan Functional Specification Design sebagai acuan tim developer.",
      "Berperan sebagai konsultan aktivitas digitasi sistem untuk kebutuhan operasional sales.",
      "Merancang UI/UX aplikasi dan website sebelum diserahkan ke tim pengembangan.",
      "Level 1 support di head office untuk isu sistem mobile dan website cabang serta distributor.",
      "Menyusun skenario dan melaksanakan User Acceptance Test untuk fitur/aplikasi baru sebelum GO Live.",
      "Implementasi aplikasi web dan fitur pasca GO Live dengan kunjungan ke cabang dan pelatihan pengguna.",
      "Mengelola pergerakan proyek: progress dan timeline tim Sales System.",
      "Mengelola basis data perusahaan menggunakan SQL.",
      "Membuat dokumentasi pengguna (user guide) untuk sistem operasi yang baru dirilis.",
      "Menyusun ringkasan progress tim untuk manajemen dan forum lintas divisi.",
    ],
    highlights: [
      "AI-based image recognition untuk aplikasi salesman",
      "AI-driven route optimization & delivery sequencing",
      "Transformasi digital operasi GT & MT terintegrasi SAP",
      "Monitoring kinerja penjualan real-time melalui LED Dashboard",
      "Integrasi API antara Otsuka DMS dan Distributor DMS",
    ],
  },
  {
    period: "Mar 2023 — Aug 2023",
    periodBadge: "2023",
    title: "Website Developer",
    org: "PT. Amerta Indah Otsuka",
    location: "South Jakarta, Indonesia",
    bullets: [
      "Dukungan sistem untuk isu aplikasi mobile penjualan dan website sales di head office atau cabang.",
      "Analisis sistem website dan mobile pada lingkungan PT Amerta Indah Otsuka dan PT Otsuka Distribution Indonesia.",
      "Perancangan tabel database sesuai hasil analisis.",
      "Pengembangan website dengan framework DevExpress; Back End ASP.NET dan Front End JavaScript.",
      "Evaluasi dan inovasi UI/UX, alur program, dan transaksi sistem di Head Office dan cabang.",
    ],
  },
  {
    period: "Feb 2021 — Jan 2023",
    periodBadge: "2021 — 2023",
    title: "Hardware Programmer",
    org: "Alfan · Gadjah Mada Robotic Team (GMRT)",
    location: "Yogyakarta, Indonesia",
    bullets: [
      "Merancang program inverse kinematics untuk menyederhanakan gerakan robot.",
      "Menghitung panjang/massa komponen robot dan derajat kebebasan servo untuk roll, pitch, yaw.",
      "Riset kontrol PID untuk keseimbangan berjalan, BNO untuk kontrol jalan lurus, serta program gerakan tangan.",
      "Riset harian di luar kelas untuk persiapan Kontes Robot Indonesia (KRI) tingkat regional dan nasional.",
      "Membimbing proses magang hingga seleksi kandidat baru GMRT.",
    ],
  },
  {
    period: "Feb 2022 — Jul 2022",
    periodBadge: "2022",
    title: "Cloud Computing Learning Path",
    org: "Bangkit Academy (Google, GoTo, Traveloka)",
    location: "Jakarta, Indonesia",
    bullets: [
      "Pembelajaran GCP, Skill Boost, Dicoding, Coursera, dan Qwiklabs (bahasa Inggris).",
      "Membuat basis data, deployment aplikasi, dan pengenalan lingkungan Google Cloud.",
      "Career mentoring kelompok dan konsultasi 1-on-1 untuk soft skill dan karier.",
      "Capstone: aplikasi \"Fruitology\" untuk mendeteksi kematangan dan kesegaran buah.",
      "Terpilih sebagai salah satu dari 2.000 awardee dari ±25.000 kandidat.",
    ],
  },
  {
    period: "Jul 2021 — Dec 2021",
    periodBadge: "2021",
    title: "Website Developer",
    org: "PGASCOM · PT PGAS Telekomunikasi Nusantara",
    location: "Yogyakarta, Indonesia",
    bullets: [
      "Riset perangkat deteksi banjir untuk instalasi di Sungai Gajah Wong, Yogyakarta.",
      "Basis data real-time pembacaan sensor (suhu air, kelembaban) menggunakan Laravel.",
      "Front end menampilkan pembacaan sensor real-time; back end menghubungkan database dengan tampilan melalui SQL.",
    ],
  },
] as const;

export type Project = {
  title: string;
  slug: string;
  description: string;
  detail?: string;
  period: string;
  stack?: string[];
  links?: {
    demo?: string;
    repo?: string;
  };
  photos?: string[];
};

export const projects: Project[] = [
  {
    title: "Tes Project",
    slug: "tesProject",
    description: "Contoh project dummy untuk menunjukkan card dan modal project.",
    detail:
      "Project ini digunakan sebagai contoh untuk menampilkan gambar, deskripsi, tool stack, dan tautan di modal detail.",
    period: "Apr 2026",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    links: {
      demo: "https://example.com",
      repo: "https://github.com/example/tesProject",
    },
    photos: [
      "/project/tesProject/1.png",
      "/project/tesProject/2.png",
      "/project/tesProject/3.png",
    ],
  },
  {
    title: "Tes Project2",
    slug: "tesProject",
    description: "Contoh project dummy untuk menunjukkan card dan modal project.",
    detail:
      "Project ini digunakan sebagai contoh untuk menampilkan gambar, deskripsi, tool stack, dan tautan di modal detail.",
    period: "Apr 2026",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    links: {},
    photos: [
      "/project/tesProject/1.png",
      "/project/tesProject/2.png",
      "/project/tesProject/3.png",
    ],
  },
];

export const activities = [
  {
    title: "Rumah Amal Salman",
    role: "Salman Activist Scholarship Awardee",
    period: "Apr 2021 — May 2022 · Bandung",
    summary:
      "Mengorganisasikan proyek kemanusiaan pengembangan bisnis anyaman bambu di Brajan, Sleman; pelatihan inovasi produk kepada pemuda.",
  },
  {
    title: "HMEI UGM · Electronics and Instrumentation Student Association",
    role: "Staff of Human Resource Management",
    period: "Jul 2020 — Dec 2020 · Yogyakarta",
    summary:
      "Kegiatan bonding organisasi (malam keakraban, open house, instrumental events); bendahara utama event keakraban.",
  },
] as const;

export const education = [
  {
    school: "Universitas Gadjah Mada",
    detail:
      "Sarjana Teknik Elektronika dan Instrumentasi · GPA 3.82/4.00",
    period: "Jul 2019 — Aug 2023 · Yogyakarta, Indonesia",
  },
] as const;

export const certifications = [
  {
    title: "Certificate of Completion — Bangkit Academy (Google, GoTo, Traveloka)",
    detail: "Cloud Computing",
    period: "Jul 2022",
    icon: "/certification/bangkit.png",
  },
  {
    title: "Architecting with Google Compute Engine",
    detail: "Google Cloud · Coursera",
    period: "Apr 2022",
    icon: "/certification/coursera.png",
  },
] as const;

export const honors = [
  {
    title: "Otsuka Group AI Award 2025 — Special Award",
    subtitle: "大塚グループ AIアワード 2025 特別賞",
    period: "Nov 2025",
    icon: "/certification/otsuka.png",
  },
  {
    title:
      "Juara 1 Kontes Robot Indonesia (KRI) — Nasional, Divisi Dance Robot",
    subtitle:
      "ITS · Pusat Prestasi Nasional, Kemendikbudristek Republik Indonesia",
    period: "Jul 2022",
    icon: "/certification/kri.png",
  },
  {
    title:
      "Runner-up Kontes Robot Indonesia (KRI) — Nasional, Divisi Dance Robot",
    subtitle:
      "Universitas Gadjah Mada · Pusat Prestasi Nasional, Kemendikbudristek Republik Indonesia",
    period: "Oct 2021",
    icon: "/certification/kri.png",
  },
] as const;

export const techStack = [
  "Microsoft Office Suite",
  "SQL Server",
  "Trello",
  "Jira",
  "Notion",
  "draw.io",
  "ASP.NET",
  "Google Workspace",
  "Figma",
  "Visual Studio Code",
  "Postman",
  "Canva",
  "Katalon",
] as const;

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/febyrasyadazola" },
  // { label: "Portfolio (Bit.ly)", href: "https://bit.ly/Portfolio_Febyrz" },
] as const;

export const seoCopy = {
  pageTitle: "Portfolio",
} as const;

export function getMetaDescription(): string {
  return `${site.name} — ${site.tagline}. ${site.heroLead}`;
}

/** Seluruh label/teks UI — komponen hanya mengikat ke objek ini */
export const uiCopy = {
  nav: {
    letsTalk: "Let's Talk",
    sections: {
      home: "Home",
      about: "About",
      experience: "Experience",
      educationOrg: "Education",
      certifications: "Certifications",
      projects: "Projects",
      contact: "Contact",
    },
  },
  footer: {
    tagline:
      "Feby Rasyada Zola",
    headings: {
      menu: "Menu",
      connect: "Connect",
      socials: "Socials",
    },
    links: {
      email: "Email",
      whatsapp: "WhatsApp",
    },
    copyrightTemplate: "© {year} {name}. All rights reserved.",
  },
  home: {
    intro: {
      nobold: "I am an alumnus of Universitas Gadjah Mada majoring in Electronics and Instrumentation with a grade of 3.82/4.00. Currently working as",
      bold: "a system analyst and project manager in the digital transformation division.",
    },
    buttons: {
      knowMore: "Know More",
      downloadCv: "Download CV",
    },
    quickContactAria: {
      linkedin: "Open LinkedIn profile",
      email: "Send email",
      phone: "Open WhatsApp chat",
    },
    focusEyebrow: "Focus",
    focusPillarCount: 6,
    cta: {
      title: "Ada ide kolaborasi?",
      body:
        "Diskusi digitalisasi proses, kebutuhan sistem, atau kolaborasi dokumentasi & UAT — saya membantu menyederhanakan kompleksitas menjadi langkah yang terukur.",
      button: "Hubungi saya",
    },
  },
  about: {
    eyebrow: "Who I Am",
    buttons: {
      downloadCv: "Download CV",
      careerPath: "Career path",
    },
    quickLinks: {
      linkedin: "LinkedIn",
      portfolio: "Portfolio",
    },
  },
  skills: {
    eyebrow: "Capabilities",
    title: "Skills",
    subtitle:
      "Domain keahlian yang dipakai sehari-hari — melengkapi ringkasan peran singkat di hero (marquee), dengan fokus lintas analisis, desain solusi, dokumentasi, QA, dan data.",
  },
  toolset: {
    title: "Toolsets",
  },
  experience: {
    eyebrow: "Career path",
    title: "Experience",
    intro:
      "Ringkasan peran profesional dan program intensif — dari transformasi digital sales hingga robotika dan cloud.",
    highlightsHeading: "Highlight initiatives",
    orgLocationSep: " · ",
  },
  projects: {
    eyebrow: "Selected work",
    title: "Projects",
    intro:
      "Koleksi project yang pernah saya kerjakan — fokus pada problem, solusi, dan impact. (Bisa ditambah/diupdate kapan saja.)",
    ctaDemo: "Live demo",
    ctaRepo: "Source code",
    emptyKicker: "Coming soon",
    emptyTitle: "Project akan ditampilkan di sini",
    emptyBody:
      "Tambah daftar project di `lib/site.ts` (export `projects`)—nanti section ini otomatis berubah jadi kartu-kartu project lengkap dengan stack dan link demo/repo.",
  },
  activities: {
    eyebrow: "Beyond work",
    title: "Aktivitas, pendidikan & prestasi",
    intro:
      "Organisasi sosial dan himpunan mahasiswa, gelar akademik UGM, sertifikasi cloud, serta penghargaan nasional dan grup Otsuka — selaras dengan dokumen CV.",
    headings: {
      organizational: "Organizational experience",
      education: "Education",
      certifications: "Licenses & certifications",
      honors: "Honors & awards",
      toolsetChips: "Toolset (skills chips)",
    },
  },
  educationOrg: {
    eyebrow: "Beyond work",
    title: "Edukasi & organisasi",
    intro:
      "Ringkasan latar akademik dan pengalaman organisasi — melengkapi bagian Experience.",
    headings: {
      educationKicker: "Education",
      education: "Pendidikan",
      organizationsKicker: "Organizations",
      organizations: "Pengalaman organisasi",
    },
  },
  certificationsSection: {
    eyebrow: "Credentials",
    title: "Lisensi & sertifikat",
    intro:
      "Sertifikasi dan program pembelajaran intensif yang relevan dengan cloud, delivery, dan fondasi engineering.",
    awardsKicker: "Awards",
    awardsTitle: "Prestasi & penghargaan",
    cardNote: "Detailed on CV",
  },
  contact: {
    eyebrow: "Let's connect",
    title: "Kontak",
    intro:
      "Untuk kolaborasi, magang, atau sekadar bertanya — kirim email atau hubungi melalui WhatsApp. Respons biasanya dalam 24 jam kerja.",
    formTitle: "Kirim pesan singkat",
    formHint:
      "Form ini membuka aplikasi email default kamu — tidak ada backend yang menyimpan pesan.",
    labels: {
      subject: "Subjek",
      message: "Pesan",
    },
    placeholders: {
      subject: "Misalnya: Diskusi kolaborasi",
      message: "Ceritakan konteksnya...",
    },
    submitButton: "Buka email client",
    sidebarHeadings: {
      email: "Email",
      location: "Lokasi",
      social: "Social",
    },
    copyEmailHint: "Klik untuk menyalin alamat",
    copiedEmail: "Disalin ke clipboard",
    whatsappCta: "Chat WhatsApp",
    mailtoDefaultSubject: "Hello from portfolio",
  },
} as const;

/** Navigasi — label dari `uiCopy.nav.sections` */
export const navItems = [
  { id: "home", label: uiCopy.nav.sections.home },
  { id: "about", label: uiCopy.nav.sections.about },
  { id: "experience", label: uiCopy.nav.sections.experience },
  { id: "education-org", label: uiCopy.nav.sections.educationOrg },
  { id: "certifications", label: uiCopy.nav.sections.certifications },
  { id: "projects", label: uiCopy.nav.sections.projects },
  { id: "contact", label: uiCopy.nav.sections.contact },
] as const;

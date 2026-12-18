import { useState, useEffect, useRef } from "react";

const createMockupPreview = (type) => {
  const svgs = {
    inventori: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" fill="none">
      <rect width="800" height="450" fill="#14181F"/>
      <rect x="20" y="20" width="760" height="410" rx="14" fill="#F7F6F2"/>
      <rect x="20" y="20" width="760" height="36" rx="14" fill="#EFECE6"/>
      <rect x="20" y="42" width="760" height="14" fill="#EFECE6"/>
      <circle cx="44" cy="38" r="5" fill="#E06C58"/>
      <circle cx="62" cy="38" r="5" fill="#E5B567"/>
      <circle cx="80" cy="38" r="5" fill="#77B87D"/>
      <rect x="240" y="30" width="320" height="16" rx="8" fill="#FFFFFF"/>
      <rect x="20" y="56" width="150" height="374" fill="#1C222D"/>
      <rect x="38" y="82" width="84" height="12" rx="4" fill="#C85A32"/>
      <rect x="38" y="114" width="110" height="10" rx="4" fill="#3B4557"/>
      <rect x="38" y="140" width="96" height="10" rx="4" fill="#3B4557"/>
      <rect x="38" y="166" width="102" height="10" rx="4" fill="#3B4557"/>
      <rect x="38" y="192" width="88" height="10" rx="4" fill="#3B4557"/>
      <rect x="192" y="76" width="175" height="74" rx="10" fill="#FFFFFF" stroke="#E2DFD7"/>
      <rect x="208" y="94" width="60" height="8" rx="4" fill="#8C95A6"/>
      <rect x="208" y="112" width="98" height="18" rx="4" fill="#14181F"/>
      <rect x="383" y="76" width="175" height="74" rx="10" fill="#FFFFFF" stroke="#E2DFD7"/>
      <rect x="399" y="94" width="68" height="8" rx="4" fill="#8C95A6"/>
      <rect x="399" y="112" width="88" height="18" rx="4" fill="#C85A32"/>
      <rect x="574" y="76" width="184" height="74" rx="10" fill="#FFFFFF" stroke="#E2DFD7"/>
      <rect x="590" y="94" width="76" height="8" rx="4" fill="#8C95A6"/>
      <rect x="590" y="112" width="106" height="18" rx="4" fill="#14181F"/>
      <rect x="192" y="168" width="566" height="240" rx="10" fill="#FFFFFF" stroke="#E2DFD7"/>
      <rect x="214" y="190" width="140" height="12" rx="4" fill="#14181F"/>
      <rect x="214" y="370" width="44" height="16" rx="4" fill="#EFECE6"/>
      <rect x="272" y="330" width="44" height="56" rx="4" fill="#C85A32" fill-opacity="0.35"/>
      <rect x="330" y="290" width="44" height="96" rx="4" fill="#C85A32" fill-opacity="0.6"/>
      <rect x="388" y="250" width="44" height="136" rx="4" fill="#C85A32"/>
      <rect x="446" y="310" width="44" height="76" rx="4" fill="#14181F" fill-opacity="0.25"/>
      <rect x="504" y="230" width="44" height="156" rx="4" fill="#C85A32"/>
      <rect x="562" y="268" width="44" height="118" rx="4" fill="#14181F" fill-opacity="0.5"/>
      <rect x="620" y="218" width="44" height="168" rx="4" fill="#14181F"/>
      <rect x="678" y="280" width="44" height="106" rx="4" fill="#C85A32" fill-opacity="0.8"/>
    </svg>`,
    api: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" fill="none">
      <rect width="800" height="450" fill="#14181F"/>
      <rect x="20" y="20" width="760" height="410" rx="14" fill="#1C222D"/>
      <rect x="20" y="20" width="760" height="36" rx="14" fill="#232A37"/>
      <rect x="20" y="42" width="760" height="14" fill="#232A37"/>
      <circle cx="44" cy="38" r="5" fill="#E06C58"/>
      <circle cx="62" cy="38" r="5" fill="#E5B567"/>
      <circle cx="80" cy="38" r="5" fill="#77B87D"/>
      <rect x="108" y="30" width="220" height="16" rx="8" fill="#14181F"/>
      <rect x="44" y="80" width="330" height="328" rx="10" fill="#14181F" stroke="#2D3646"/>
      <rect x="64" y="102" width="54" height="24" rx="6" fill="#2D6A4F"/>
      <rect x="128" y="108" width="160" height="12" rx="4" fill="#D5DCE6"/>
      <rect x="64" y="144" width="60" height="24" rx="6" fill="#C85A32"/>
      <rect x="134" y="150" width="185" height="12" rx="4" fill="#D5DCE6"/>
      <rect x="64" y="186" width="54" height="24" rx="6" fill="#3A6EA5"/>
      <rect x="128" y="192" width="142" height="12" rx="4" fill="#9BA4B5"/>
      <rect x="64" y="228" width="54" height="24" rx="6" fill="#2D6A4F"/>
      <rect x="128" y="234" width="196" height="12" rx="4" fill="#9BA4B5"/>
      <rect x="64" y="270" width="60" height="24" rx="6" fill="#9B2C2C"/>
      <rect x="134" y="276" width="150" height="12" rx="4" fill="#9BA4B5"/>
      <rect x="394" y="80" width="362" height="328" rx="10" fill="#14181F" stroke="#2D3646"/>
      <rect x="416" y="104" width="76" height="20" rx="10" fill="#2D6A4F" fill-opacity="0.35"/>
      <rect x="428" y="110" width="52" height="8" rx="4" fill="#77B87D"/>
      <rect x="416" y="148" width="120" height="10" rx="4" fill="#C85A32"/>
      <rect x="436" y="174" width="210" height="9" rx="4" fill="#637085"/>
      <rect x="436" y="198" width="175" height="9" rx="4" fill="#77B87D"/>
      <rect x="436" y="222" width="240" height="9" rx="4" fill="#E5B567"/>
      <rect x="436" y="246" width="190" height="9" rx="4" fill="#637085"/>
      <rect x="436" y="270" width="155" height="9" rx="4" fill="#D5DCE6"/>
      <rect x="436" y="294" width="220" height="9" rx="4" fill="#C85A32" fill-opacity="0.8"/>
      <rect x="416" y="322" width="90" height="10" rx="4" fill="#637085"/>
    </svg>`,
    akademik: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" fill="none">
      <rect width="800" height="450" fill="#14181F"/>
      <rect x="20" y="20" width="760" height="410" rx="14" fill="#F7F6F2"/>
      <rect x="20" y="20" width="760" height="36" rx="14" fill="#EFECE6"/>
      <rect x="20" y="42" width="760" height="14" fill="#EFECE6"/>
      <circle cx="44" cy="38" r="5" fill="#E06C58"/>
      <circle cx="62" cy="38" r="5" fill="#E5B567"/>
      <circle cx="80" cy="38" r="5" fill="#77B87D"/>
      <rect x="240" y="30" width="320" height="16" rx="8" fill="#FFFFFF"/>
      <rect x="48" y="80" width="704" height="58" rx="10" fill="#14181F"/>
      <rect x="70" y="102" width="160" height="14" rx="4" fill="#F7F6F2"/>
      <rect x="614" y="96" width="114" height="26" rx="7" fill="#C85A32"/>
      <rect x="48" y="158" width="704" height="250" rx="10" fill="#FFFFFF" stroke="#E2DFD7"/>
      <rect x="70" y="182" width="120" height="10" rx="4" fill="#8C95A6"/>
      <rect x="250" y="182" width="140" height="10" rx="4" fill="#8C95A6"/>
      <rect x="460" y="182" width="100" height="10" rx="4" fill="#8C95A6"/>
      <rect x="620" y="182" width="80" height="10" rx="4" fill="#8C95A6"/>
      <line x1="70" y1="208" x2="730" y2="208" stroke="#EFECE6" stroke-width="2"/>
      <rect x="70" y="226" width="110" height="11" rx="4" fill="#14181F"/>
      <rect x="250" y="226" width="160" height="11" rx="4" fill="#57606F"/>
      <rect x="460" y="222" width="74" height="20" rx="10" fill="#C85A32" fill-opacity="0.16"/>
      <rect x="620" y="226" width="60" height="11" rx="4" fill="#14181F"/>
      <line x1="70" y1="258" x2="730" y2="258" stroke="#EFECE6" stroke-width="2"/>
      <rect x="70" y="276" width="130" height="11" rx="4" fill="#14181F"/>
      <rect x="250" y="276" width="145" height="11" rx="4" fill="#57606F"/>
      <rect x="460" y="272" width="74" height="20" rx="10" fill="#77B87D" fill-opacity="0.22"/>
      <rect x="620" y="276" width="60" height="11" rx="4" fill="#14181F"/>
      <line x1="70" y1="308" x2="730" y2="308" stroke="#EFECE6" stroke-width="2"/>
      <rect x="70" y="326" width="118" height="11" rx="4" fill="#14181F"/>
      <rect x="250" y="326" width="168" height="11" rx="4" fill="#57606F"/>
      <rect x="460" y="322" width="74" height="20" rx="10" fill="#C85A32" fill-opacity="0.16"/>
      <rect x="620" y="326" width="60" height="11" rx="4" fill="#14181F"/>
      <line x1="70" y1="358" x2="730" y2="358" stroke="#EFECE6" stroke-width="2"/>
      <rect x="70" y="376" width="96" height="11" rx="4" fill="#14181F"/>
      <rect x="250" y="376" width="150" height="11" rx="4" fill="#57606F"/>
      <rect x="460" y="372" width="74" height="20" rx="10" fill="#77B87D" fill-opacity="0.22"/>
      <rect x="620" y="376" width="60" height="11" rx="4" fill="#14181F"/>
    </svg>`,
    kanban: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" fill="none">
      <rect width="800" height="450" fill="#14181F"/>
      <rect x="20" y="20" width="760" height="410" rx="14" fill="#F7F6F2"/>
      <rect x="20" y="20" width="760" height="36" rx="14" fill="#EFECE6"/>
      <rect x="20" y="42" width="760" height="14" fill="#EFECE6"/>
      <circle cx="44" cy="38" r="5" fill="#E06C58"/>
      <circle cx="62" cy="38" r="5" fill="#E5B567"/>
      <circle cx="80" cy="38" r="5" fill="#77B87D"/>
      <rect x="240" y="30" width="320" height="16" rx="8" fill="#FFFFFF"/>
      <rect x="46" y="78" width="222" height="330" rx="12" fill="#EFECE6"/>
      <rect x="64" y="98" width="76" height="12" rx="4" fill="#14181F"/>
      <rect x="64" y="128" width="186" height="78" rx="10" fill="#FFFFFF"/>
      <rect x="80" y="146" width="56" height="8" rx="4" fill="#C85A32"/>
      <rect x="80" y="164" width="144" height="10" rx="4" fill="#14181F"/>
      <rect x="80" y="182" width="110" height="8" rx="4" fill="#8C95A6"/>
      <rect x="64" y="220" width="186" height="78" rx="10" fill="#FFFFFF"/>
      <rect x="80" y="238" width="44" height="8" rx="4" fill="#57606F"/>
      <rect x="80" y="256" width="136" height="10" rx="4" fill="#14181F"/>
      <rect x="80" y="274" width="120" height="8" rx="4" fill="#8C95A6"/>
      <rect x="289" y="78" width="222" height="330" rx="12" fill="#EFECE6"/>
      <rect x="307" y="98" width="96" height="12" rx="4" fill="#C85A32"/>
      <rect x="307" y="128" width="186" height="92" rx="10" fill="#FFFFFF" stroke="#C85A32" stroke-width="2"/>
      <rect x="323" y="148" width="64" height="8" rx="4" fill="#C85A32"/>
      <rect x="323" y="166" width="150" height="10" rx="4" fill="#14181F"/>
      <rect x="323" y="186" width="118" height="8" rx="4" fill="#8C95A6"/>
      <rect x="307" y="234" width="186" height="78" rx="10" fill="#FFFFFF"/>
      <rect x="323" y="252" width="52" height="8" rx="4" fill="#E5B567"/>
      <rect x="323" y="270" width="142" height="10" rx="4" fill="#14181F"/>
      <rect x="323" y="288" width="102" height="8" rx="4" fill="#8C95A6"/>
      <rect x="532" y="78" width="222" height="330" rx="12" fill="#EFECE6"/>
      <rect x="550" y="98" width="62" height="12" rx="4" fill="#2D6A4F"/>
      <rect x="550" y="128" width="186" height="78" rx="10" fill="#FFFFFF"/>
      <rect x="566" y="146" width="50" height="8" rx="4" fill="#77B87D"/>
      <rect x="566" y="164" width="138" height="10" rx="4" fill="#14181F"/>
      <rect x="566" y="182" width="104" height="8" rx="4" fill="#8C95A6"/>
    </svg>`,
  };
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgs[type])}`;
};
const PROJECTS = [
  {
    id: "sistem-inventori",
    title: "Sistem Manajemen Inventori & Kasir",
    category: "fullstack",
    categoryLabel: "Fullstack",
    image: createMockupPreview("inventori"),
    desc: "Aplikasi web fullstack untuk pencatatan stok barang masuk/keluar, transaksi penjualan, dan cetak laporan bulanan.",
    highlights: [
      "Autentikasi berbasis JWT dengan pembagian peran Admin dan Kasir.",
      "CRUD produk, kategori, dan sinkronisasi stok otomatis saat transaksi selesai.",
    ],
    tags: ["React", "Node.js", "Express", "PostgreSQL"],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    id: "rest-api-ecommerce",
    title: "REST API E-Commerce & Payment Webhook",
    category: "backend",
    categoryLabel: "Backend",
    image: createMockupPreview("api"),
    desc: "Layanan API untuk katalog produk, keranjang belanja, manajemen pesanan, dan validasi callback pembayaran.",
    highlights: [
      "Validasi skema request, rate limiting, dan logging error terstruktur.",
      "Optimasi relasi database dan indeks query untuk daftar produk berpaginasi.",
    ],
    tags: ["Node.js", "Express", "Prisma", "MySQL"],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    id: "portal-akademik",
    title: "Portal Informasi & Jadwal Akademik",
    category: "fullstack",
    categoryLabel: "Fullstack",
    image: createMockupPreview("akademik"),
    desc: "Platform berbasis web untuk pengelolaan jadwal kelas, pengumuman, dan rekap nilai mahasiswa secara terpusat.",
    highlights: [
      "Integrasi Laravel backend dengan Blade & Tailwind CSS yang responsif.",
      "Ekspor rekap nilai ke format PDF dan CSV langsung dari dashboard admin.",
    ],
    tags: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    id: "dashboard-monitoring",
    title: "Dashboard Monitoring Tugas Tim",
    category: "frontend",
    categoryLabel: "Frontend",
    image: createMockupPreview("kanban"),
    desc: "Antarmuka web responsif untuk melacak status tugas harian dengan filter cepat, pencarian instan, dan mode gelap.",
    highlights: [
      "Arsitektur komponen React yang modular dengan state management ringan.",
      "Aksesibilitas keyboard dan performa rendering optimal di perangkat mobile.",
    ],
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
];

const CERTIFICATES = [
  {
    year: "2025",
    title:
      "Studi Independen Bersertifikat (SIB) Batch 7 : Full Stack Web Debelopment",
    issuer: "VOCASIA Tech Academy",
    logo: "/logo-vocasia.png",
    url: "https://drive.google.com/drive/folders/1zLUHzGA_-x046fy-QzelW-YP5H0KoCIO?usp=drive_link",
  },
  {
    year: "2023",
    title: "Basic Intensive English Program",
    issuer: "Language Center (Kampung Inggris Language Center)",
    logo: "/logo-lc.png",
    url: "https://drive.google.com/drive/folders/1pas5bNPSROH7mhXTsHpviIDwGztnSMn5?usp=drive_link",
  },
];

const FILTERS = [
  { key: "all", label: "All" },
  { key: "fullstack", label: "Fullstack" },
  { key: "backend", label: "Backend" },
  { key: "frontend", label: "Frontend" },
];

const EMAIL = "rasitizakiyah13@gmail.com";
const GITHUB_URL = "https://github.com/zakiyahhh";
const LINKEDIN_URL = "https://www.linkedin.com/in/ra-siti-zakiyah/";

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("zakiyah-theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch (_) { }

    if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      return "dark";
    }
    return "light";
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [heroEmailCopied, setHeroEmailCopied] = useState(false);
  const [contactEmailCopied, setContactEmailCopied] = useState(false);

  const toastTimerRef = useRef(null);

  // 1. useEffect khusus untuk mengatur Dark/Light Mode
  useEffect(() => {
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    try {
      localStorage.setItem("zakiyah-theme", theme);
    } catch (_) { }
  }, [theme]);

  // 2. useEffect untuk mengunci scroll saat modal terbuka
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  // 3. useEffect untuk menutup modal dengan tombol Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && selectedProject) {
        setSelectedProject(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  // 4. Fungsi Toast Notifikasi
  const showToast = (message) => {
    setToastMessage(message);
    setToastVisible(true);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2400);
  };

  // 5. Fungsi Salin Email
  const copyEmail = (source) => {
    const finish = () => {
      if (source === "hero") {
        setHeroEmailCopied(true);
        setTimeout(() => setHeroEmailCopied(false), 2000);
      } else {
        setContactEmailCopied(true);
        setTimeout(() => setContactEmailCopied(false), 2000);
      }
      showToast(`Email ${EMAIL} berhasil disalin`);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(EMAIL)
        .then(finish)
        .catch(() => {
          try {
            const temp = document.createElement("input");
            temp.value = EMAIL;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand("copy");
            document.body.removeChild(temp);
          } catch (_) { }
          finish();
        });
    } else {
      try {
        const temp = document.createElement("input");
        temp.value = EMAIL;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      } catch (_) { }
      finish();
    }
  };

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const isDark = theme === "dark";

  const SKILLS = [
    {
      name: "HTML5",
      percent: 90,
      color: "#E34F26",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    },
    {
      name: "CSS3",
      percent: 85,
      color: "#1572B6",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    },
    {
      name: "JavaScript",
      percent: 80,
      color: "#F7DF1E",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    },
    {
      name: "React.js",
      percent: 80,
      color: "#61DAFB",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      name: "TailwindCSS",
      percent: 90,
      color: "#38BDF8",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    },
    {
      name: "Node.js",
      percent: 75,
      color: "#339933",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    },
    {
      name: "Express",
      percent: 75,
      color: "#9CA3AF",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    },
    {
      name: "PHP",
      percent: 75,
      color: "#777BB4",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    },
    {
      name: "Laravel",
      percent: 80,
      color: "#FF2D20",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
    },
    {
      name: "Laragon",
      percent: 80,
      color: "#3178C6",
      icon: "https://cdn.simpleicons.org/laragon/0E83CD",
    },
    {
      name: "MySQL",
      percent: 80,
      color: "#F29111",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    },
    {
      name: "MongoDb",
      percent: 75,
      color: "#339933",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
    },
    {
      name: "Git / GitHub",
      percent: 80,
      color: "#F05032",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    },
    {
      name: "Postman",
      percent: 85,
      color: "#FF6C37",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
    },
  ];

  return (
    <div className="min-h-screen bg-stoneEditorial-light text-slateInk font-sans antialiased transition-colors duration-300 dark:bg-stoneEditorial-dark dark:text-slateInk-darkText">
      {/* HEADER / NAVIGASI RINGKAS */}
      <header className="sticky top-0 z-40 border-b border-slateInk/10 bg-stoneEditorial-light/90 backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-stoneEditorial-dark/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a
            href="#top"
            className="flex items-center gap-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta"
          >
            <span className="text-sm font-bold tracking-tight text-slateInk dark:text-slateInk-darkText">
              Portofolio
            </span>
          </a>

          <nav
            aria-label="Navigasi Utama"
            className="hidden items-center gap-6 md:flex"
          >
            <a
              href="#about"
              className="text-xs font-semibold text-slateInk-muted transition-colors hover:text-terracotta dark:text-slateInk-darkMuted dark:hover:text-terracotta"
            >
              About
            </a>
            <a
              href="#experience"
              className="text-xs font-semibold text-slateInk-muted transition-colors hover:text-terracotta dark:text-slateInk-darkMuted dark:hover:text-terracotta"
            >
              Experiences
            </a>
            <a
              href="#projects"
              className="text-xs font-semibold text-slateInk-muted transition-colors hover:text-terracotta dark:text-slateInk-darkMuted dark:hover:text-terracotta"
            >
              Projects
            </a>
            <a
              href="#skills"
              className="text-xs font-semibold text-slateInk-muted transition-colors hover:text-terracotta dark:text-slateInk-darkMuted dark:hover:text-terracotta"
            >
              Skills
            </a>
            <a
              href="#contact"
              className="text-xs font-semibold text-slateInk-muted transition-colors hover:text-terracotta dark:text-slateInk-darkMuted dark:hover:text-terracotta"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label="Toggle Dark/Light Mode"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slateInk/15 bg-white px-3 text-xs font-medium text-slateInk transition-colors hover:border-terracotta hover:text-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta dark:border-white/15 dark:bg-stoneEditorial-darkCard dark:text-slateInk-darkText"
            >
              {isDark ? (
                <svg
                  className="h-4 w-4 text-amber-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              ) : (
                <svg
                  className="h-4 w-4 text-slateInk"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
              <span className="hidden font-mono text-[11px] sm:inline">
                {isDark ? "Dark" : "Light"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobileMenu"
              aria-label="Buka menu navigasi"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slateInk/15 bg-white text-slateInk transition-colors hover:border-terracotta md:hidden dark:border-white/15 dark:bg-stoneEditorial-darkCard dark:text-slateInk-darkText"
            >
              {mobileMenuOpen ? (
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div
            id="mobileMenu"
            className="border-t border-slateInk/10 bg-stoneEditorial-light px-4 py-3 md:hidden dark:border-white/10 dark:bg-stoneEditorial-dark"
          >
            <div className="flex flex-col space-y-1">
              {["about", "experience", "projects", "skills", "contact"].map(
                (section) => (
                  <a
                    key={section}
                    href={`#${section}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium capitalize hover:bg-stoneEditorial-subtle dark:hover:bg-stoneEditorial-darkSubtle"
                  >
                    {section === "experience" ? "Experiences" : section}
                  </a>
                )
              )}
            </div>
          </div>
        )}
      </header>
      <main id="top" className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* 1. HERO SECTION */}
        <section
          id="about"
          className="scroll-mt-20 flex flex-col items-center gap-6 border-b border-slateInk/10 py-10 sm:py-14 md:flex-row md:items-start md:gap-9 dark:border-white/10"
        >
          {/* Kolom Kiri: Foto Bulat Lebih Ringkas + Badge Status Mini */}
          <div className="flex shrink-0 flex-col items-center gap-2.5">
            <div className="relative">
              {/* Efek glow halus */}
              <div className="pointer-events-none absolute -inset-1.5 rounded-full bg-terracotta/15 blur-lg dark:bg-terracotta/10" />

              {/* Cincin luar putus-putus mini */}
              <div className="relative rounded-full border border-dashed border-terracotta/50 p-1.5">
                <div className="h-28 w-28 overflow-hidden rounded-full border-2 border-white bg-stoneEditorial-subtle shadow-md sm:h-32 sm:w-32 dark:border-stoneEditorial-darkCard dark:bg-stoneEditorial-darkSubtle">
                  <img
                    src="/foto-zakiyah.jpeg"
                    alt="RA Siti Zakiyah"
                    className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-105"
                  />
                </div>
              </div>
            </div>

            {/* Badge Status Mini */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-green-200 dark:border-green-800 bg-green-500 dark:bg-green-950/50 px-3 py-1 text-[11px] font-semibold text-green-700 dark:text-green-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" />
              <span>Available for work</span>
            </div>
          </div>

          {/* Kolom Kanan: Nama, Role, Deskripsi, Lokasi + Email & Tombol Kompak */}
          <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-terracotta">
              Hi, my name is
            </p>

            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slateInk sm:text-3xl dark:text-slateInk-darkText">
              RA Siti Zakiyah
            </h1>

            <p className="mt-2 text-sm font-semibold text-terracotta sm:text-sm">
              Fullstack Web Developer
            </p>

            <p className="mt-2.5 w-full text-sm leading-relaxed text-slateInk-muted dark:text-slateInk-darkMuted">
              Informatics Engineering graduate from ITERA passionate about web
              development and UI/UX design, with internship experience as a
              UI/UX Designer. Skilled in HTML, CSS, JavaScript, React.js, and
              Laravel. Analytical, adaptable, and collaborative, driven to
              continuously learn and build impactful digital solutions.
            </p>

            {/* Info Lokasi & Email Ringkas */}
            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-sm text-slateInk-muted md:justify-start dark:text-slateInk-darkMuted">
              {/* Lokasi */}
              <div className="flex items-center gap-1">
                <svg
                  className="h-3.5 w-3.5 shrink-0 text-slateInk-muted/80 dark:text-slateInk-darkMuted/80"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                  />
                </svg>
                <span>Lampung, Indonesia</span>
              </div>

              {/* Email + Salin */}
              <button
                type="button"
                onClick={() => copyEmail("hero")}
                className="flex items-center gap-1 transition hover:text-terracotta"
              >
                <svg
                  className="h-3.5 w-3.5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                  />
                </svg>
                <span>{EMAIL}</span>
                {heroEmailCopied && (
                  <span className="rounded bg-terracotta/15 px-1 py-0.5 text-[9px] font-semibold text-terracotta">
                    Disalin!
                  </span>
                )}
              </button>
            </div>

            {/* Tombol Aksi Ringkas */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 md:justify-start">
              <a
                href="/cv-zakiyah.pdf"
                download
                className="inline-flex items-center gap-1.5 rounded-lg bg-terracotta px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-terracotta-hover"
              >
                <svg
                  className="h-3.5 w-3.5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                  />
                </svg>
                <span>Download CV</span>
              </a>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slateInk/15 bg-white px-3 py-1.5 text-xs font-medium text-slateInk transition hover:border-terracotta/50 hover:text-terracotta dark:border-white/15 dark:bg-stoneEditorial-darkCard dark:text-slateInk-darkText"
              >
                <svg
                  className="h-3.5 w-3.5 shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                  />
                </svg>
                <span>GitHub</span>
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slateInk/15 bg-white px-3 py-1.5 text-xs font-medium text-slateInk transition hover:border-terracotta/50 hover:text-terracotta dark:border-white/15 dark:bg-stoneEditorial-darkCard dark:text-slateInk-darkText"
              >
                <svg
                  className="h-3.5 w-3.5 shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </section>

        {/* 2. EXPERIENCES */}
        <section
          id="experience"
          className="border-b border-slateInk/10 py-14 sm:py-16 dark:border-white/10"
        >
          <div className="mb-8">
            <h2 className="text-xl font-bold tracking-tight text-slateInk sm:text-2xl dark:text-slateInk-darkText">
              Experiences
            </h2>
          </div>

          <div className="relative space-y-6 border-l-2 border-slateInk/10 pl-6 dark:border-white/10">
            <div className="relative rounded-2xl border border-slateInk/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-stoneEditorial-darkCard">
              <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-stoneEditorial-light dark:bg-white/40 dark:border-stoneEditorial-dark" />
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-base font-bold text-slateInk dark:text-slateInk-darkText">
                    Desainer UI/UX Intern
                  </h3>
                  <p className="text-xs font-medium text-terracotta sm:text-sm">
                    PT. Init Visual Experia
                  </p>
                </div>
                <span className="font-mono text-xs text-slateInk-muted dark:text-slateInk-darkMuted">
                  Jul 2024 – Sep 2024
                </span>
              </div>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slateInk-muted sm:text-sm dark:text-slateInk-darkMuted">
                <li>
                  Designed responsive desktop and mobile UI/UX for a school
                  attendance system in Figma (admin, teacher, and parent views).
                </li>
                <li>
                  Produced supporting visual assets using Canva and assisted
                  with design refinements.
                </li>
                <li>
                  Supported daily team operations and additional tasks to
                  improve overall workflow efficiency.
                </li>
              </ul>
            </div>

            <div className="relative rounded-2xl border border-slateInk/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-stoneEditorial-darkCard">
              <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-stoneEditorial-light bg-slateInk/40 dark:border-stoneEditorial-dark dark:bg-white/40" />
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-base font-bold text-slateInk dark:text-slateInk-darkText">
                    Teaching Assistant – IT Project Management
                  </h3>
                  <p className="text-xs font-medium text-terracotta sm:text-sm">
                    Institut Technology of Sumatera
                  </p>
                </div>
                <span className="font-mono text-xs text-slateInk-muted dark:text-slateInk-darkMuted">
                  Feb 2024 – Dec 2024
                </span>
              </div>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slateInk-muted sm:text-sm dark:text-slateInk-darkMuted">
                <li>
                  Assisted the lecturer with class coordination, material
                  management, and student scheduling.
                </li>
                <li>
                  Guided students in IT project planning, scheduling, and
                  management concepts.
                </li>
                <li>
                  Supported the preparation and evaluation of student
                  assignments and projects.
                </li>
                <li>
                  Advised students on using project management tools and
                  methodologies.
                </li>
                <li>
                  Ensured smooth learning operations and coordination throughout
                  the semester.
                </li>
              </ul>
            </div>

            <div className="relative rounded-2xl border border-slateInk/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-stoneEditorial-darkCard">
              <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-stoneEditorial-light bg-slateInk/40 dark:border-stoneEditorial-dark dark:bg-white/40" />
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-base font-bold text-slateInk dark:text-slateInk-darkText">
                    Lab Assistant – Object-Oriented Programming
                  </h3>
                  <p className="text-xs font-medium text-terracotta sm:text-sm">
                    Institut Technology of Sumatera
                  </p>
                </div>
                <span className="font-mono text-xs text-slateInk-muted dark:text-slateInk-darkMuted">
                  Feb 2024 – Jul 2024
                </span>
              </div>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slateInk-muted sm:text-sm dark:text-slateInk-darkMuted">
                <li>
                  Guided students in object-oriented programming concepts.
                </li>
                <li>
                  Assisted with lab assignments and code-writing practices.
                </li>
                <li>Evaluated lab work and delivered feedback.</li>
                <li>
                  Supported smooth operations throughout practicum sessions.
                </li>
              </ul>
            </div>

            <div className="relative rounded-2xl border border-slateInk/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-stoneEditorial-darkCard">
              <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-stoneEditorial-light bg-slateInk/40 dark:border-stoneEditorial-dark dark:bg-white/40" />
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-base font-bold text-slateInk dark:text-slateInk-darkText">
                    Teaching Assistant – Selected Topics in Informatics
                  </h3>
                  <p className="text-xs font-medium text-terracotta sm:text-sm">
                    Institut Technology of Sumatera
                  </p>
                </div>
                <span className="font-mono text-xs text-slateInk-muted dark:text-slateInk-darkMuted">
                  Feb 2024 – Jul 2024
                </span>
              </div>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slateInk-muted sm:text-sm dark:text-slateInk-darkMuted">
                <li>
                  Assisted the lecturer in conducting lab sessions for the
                  Object-Oriented Programming course.
                </li>
                <li>
                  Guided students during practicum activities and helped answer
                  questions related to the course material.
                </li>
                <li>
                  Provided mentorship and support in completing lab assignments.
                </li>
                <li>
                  Helped ensure practicum activities ran smoothly in the
                  laboratory.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 3. PROJECTS */}
        {/* <section
          id="projects"
          className="border-b border-slateInk/10 py-14 sm:py-16 dark:border-white/10"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="text-xl font-bold tracking-tight text-slateInk sm:text-2xl dark:text-slateInk-darkText">
              Projects
            </h2>

            <div
              role="tablist"
              aria-label="Filter proyek"
              className="inline-flex flex-wrap gap-1 rounded-xl border border-slateInk/10 bg-white p-1 dark:border-white/10 dark:bg-stoneEditorial-darkCard"
            >
              {FILTERS.map((f) => {
                const active = activeFilter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(f.key)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors \${
                      active
                        ? 'bg-slateInk text-white dark:bg-terracotta'
                        : 'text-slateInk-muted hover:text-slateInk dark:text-slateInk-darkMuted dark:hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((p) => (
              <article
                key={p.id}
                tabIndex={0}
                role="button"
                aria-label={`Lihat detail ${p.title}`}
                onClick={() => setSelectedProject(p)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(p);
                  }
                }}
                className="group animate-fade-up flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slateInk/10 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/50 hover:shadow-editorialHover focus:outline-none focus:ring-2 focus:ring-terracotta dark:border-white/10 dark:bg-stoneEditorial-darkCard"
              >
                {" "}
                <div className="relative aspect-video w-full overflow-hidden border-b border-slateInk/10 bg-stoneEditorial-subtle dark:border-white/10 dark:bg-stoneEditorial-darkSubtle">
                  {" "}
                  <img
                    src={p.image}
                    alt={`Preview ${p.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-terracotta">
                        {p.categoryLabel}
                      </span>
                      <div
                        className="flex items-center gap-3 font-mono text-[11px] text-slateInk-muted dark:text-slateInk-darkMuted"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-terracotta"
                        >
                          GitHub
                        </a>
                        <a
                          href={p.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-terracotta"
                        >
                          Demo ↗
                        </a>
                      </div>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-slateInk dark:text-slateInk-darkText">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slateInk-muted sm:text-sm dark:text-slateInk-darkMuted">
                      {p.desc}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slateInk/10 pt-3.5 dark:border-white/10">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-stoneEditorial-subtle px-2 py-0.5 font-mono text-[11px] font-medium text-slateInk-muted dark:bg-stoneEditorial-darkSubtle dark:text-slateInk-darkMuted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section> */}

        {/* 4. SKILLS */}
        <section
          id="skills"
          className="border-b border-slateInk/10 py-14 sm:py-16 dark:border-white/10"
        >
          <div className="mb-10">
            <h2 className="text-xl font-bold tracking-tight text-slateInk sm:text-2xl dark:text-slateInk-darkText">
              Skills
            </h2>
            <p className="mt-1.5 text-sm text-slateInk-muted dark:text-slateInk-darkMuted">
              A showcase of my technical expertise and proficiency in various
              technologies.
            </p>
            <div className="mt-3 h-0.5 w-10 rounded-full bg-terracotta" />
          </div>

          <div className="flex flex-wrap justify-center gap-2.5">
            {SKILLS.map((skill) => {
              const radius = 16;
              const circumference = 2 * Math.PI * radius;
              const strokeDashoffset =
                circumference - (skill.percent / 100) * circumference;

              return (
                <div
                  key={skill.name}
                  className="flex w-[calc(50%-0.35rem)] items-center gap-2 rounded-xl border border-slateInk/10 bg-white px-2.5 py-2 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/50 hover:shadow-editorialHover sm:w-[calc(25%-0.5rem)] lg:w-[calc(12.5%-0.55rem)] dark:border-white/10 dark:bg-stoneEditorial-darkCard"
                >
                  {/* Lingkaran Progress lebih kecil + Logo */}
                  <div className="relative flex h-9 w-9 shrink-0 items-center justify-center">
                    <svg className="h-9 w-9 -rotate-90" viewBox="0 0 40 40">
                      <circle
                        cx="20"
                        cy="20"
                        r={radius}
                        fill="none"
                        strokeWidth="3"
                        className="stroke-slateInk/10 dark:stroke-white/10"
                      />
                      <circle
                        cx="20"
                        cy="20"
                        r={radius}
                        fill="none"
                        stroke={skill.color}
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        className="transition-all duration-700 ease-out"
                      />
                    </svg>
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      className="absolute h-4 w-4 object-contain"
                      loading="lazy"
                    />
                  </div>

                  {/* Nama & Persentase lebih ringkas */}
                  <div className="min-w-0">
                    <h3 className="truncate text-[11px] font-bold leading-tight text-slateInk dark:text-slateInk-darkText">
                      {skill.name}
                    </h3>
                    <p className="font-mono text-[10px] text-slateInk-muted dark:text-slateInk-darkMuted">
                      {skill.percent}%
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CERTIFICATES SECTION */}
        <section
          id="certificates"
          className="border-b border-slateInk/10 py-10 sm:py-14 dark:border-white/10"
        >
          <div className="mb-6">
            <h2 className="text-xl font-bold tracking-tight text-slateInk sm:text-2xl dark:text-slateInk-darkText">
              Certificates
            </h2>
            <p className="mt-1 text-xs text-slateInk-muted dark:text-slateInk-darkMuted">
              Professional training and certifications I have completed.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATES.map((cert, index) => (
              <div
                key={index}
                className="flex flex-col justify-between rounded-xl border border-slateInk/10 bg-white p-5 transition hover:border-terracotta/40 dark:border-white/10 dark:bg-stoneEditorial-darkCard"
              >
                <div>
                  {/* Baris Atas: Logo di kiri & Tahun di kanan */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-transparent p-0.5">
                      <img
                        src={cert.logo}
                        alt={cert.issuer}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <span className="rounded-full border border-terracotta/40 bg-terracotta/10 px-2.5 py-0.5 text-[11px] font-semibold text-terracotta">
                      {cert.year}
                    </span>
                  </div>

                  {/* Judul & Lembaga */}
                  <h3 className="mt-4 text-sm font-semibold leading-snug text-slateInk dark:text-slateInk-darkText">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs text-slateInk-muted dark:text-slateInk-darkMuted">
                    {cert.issuer}
                  </p>
                </div>

                {/* Link di bagian bawah card */}
                <div className="mt-5 pt-3 border-t border-slateInk/5 dark:border-white/5">
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center text-xs font-semibold text-terracotta transition hover:underline"
                  >
                    Lihat ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. CONTACT */}
        <section id="contact" className="py-14 sm:py-16">
          <div className="rounded-2xl border border-slateInk/10 bg-white p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-stoneEditorial-darkCard">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="space-y-2">
                <h2 className="text-xl font-bold tracking-tight text-slateInk sm:text-2xl dark:text-slateInk-darkText">
                  Contact
                </h2>
                <p className="text-sm text-slateInk-muted dark:text-slateInk-darkMuted">
                  Lampung, Indonesia · Open to remote or on-site opportunities.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-terracotta/40 bg-terracotta/10 px-3.5 py-2 text-xs font-semibold text-terracotta transition-colors hover:border-terracotta hover:bg-terracotta/20"
                  >
                    <svg
                      className="h-4 w-4 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                      />
                    </svg>
                    <span>{EMAIL}</span>
                  </a>
                </div>

                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-slateInk/15 bg-white px-3.5 py-2 text-xs font-semibold text-slateInk transition-colors hover:border-terracotta hover:text-terracotta dark:border-white/15 dark:bg-stoneEditorial-darkCard dark:text-slateInk-darkText"
                >
                  GitHub ↗
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-slateInk/15 bg-white px-3.5 py-2 text-xs font-semibold text-slateInk transition-colors hover:border-terracotta hover:text-terracotta dark:border-white/15 dark:bg-stoneEditorial-darkCard dark:text-slateInk-darkText"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* FOOTER */}
      <footer className="border-t border-slateInk/10 py-6 dark:border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 text-xs text-slateInk-muted sm:px-6 dark:text-slateInk-darkMuted">
          <span>© {new Date().getFullYear()} RA Siti Zakiyah.</span>
          <span className="font-mono">Fullstack Web Developer</span>
        </div>
      </footer>
      {/* TOAST NOTIFICATION */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slateInk px-4 py-2.5 text-xs font-medium text-white shadow-lg transition-all duration-300 dark:bg-terracotta ${toastVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
      >
        {" "}
        <svg
          className="h-4 w-4 shrink-0 text-emerald-400 dark:text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2.2"
        >
          {" "}
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />{" "}
        </svg>{" "}
        <span>{toastMessage}</span>{" "}
      </div>{" "}
      {/* PROJECT DETAIL MODAL */}{" "}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modalTitle"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slateInk/60 p-4 backdrop-blur-sm"
        >
          {" "}
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-fade-up max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slateInk/10 bg-white shadow-2xl dark:border-white/10 dark:bg-stoneEditorial-darkCard"
          >
            {" "}
            <div className="relative aspect-video w-full overflow-hidden border-b border-slateInk/10 bg-stoneEditorial-subtle dark:border-white/10 dark:bg-stoneEditorial-darkSubtle">
              {" "}
              <img
                src={selectedProject.image}
                alt={`Preview ${selectedProject.title}`}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup detail proyek"
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-slateInk/15 bg-white/90 text-slateInk backdrop-blur-sm transition-colors hover:border-terracotta hover:text-terracotta dark:border-white/15 dark:bg-stoneEditorial-darkCard/90 dark:text-slateInk-darkText"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-terracotta">
                    {selectedProject.categoryLabel}
                  </span>
                  <h3
                    id="modalTitle"
                    className="mt-1 text-xl font-bold text-slateInk dark:text-slateInk-darkText"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slateInk-muted dark:text-slateInk-darkMuted">
                {selectedProject.desc}
              </p>

              <div className="mt-4">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-slateInk-muted dark:text-slateInk-darkMuted">
                  Highlights
                </span>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slateInk-muted sm:text-sm dark:text-slateInk-darkMuted">
                  {selectedProject.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {selectedProject.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-stoneEditorial-subtle px-2.5 py-1 font-mono text-[11px] font-medium dark:bg-stoneEditorial-darkSubtle"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-slateInk/10 pt-4 dark:border-white/10">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-slateInk/15 px-3.5 py-2 text-xs font-semibold text-slateInk hover:border-terracotta hover:text-terracotta dark:border-white/15 dark:text-slateInk-darkText"
                >
                  GitHub ↗
                </a>
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-terracotta px-3.5 py-2 text-xs font-semibold text-white hover:bg-terracotta-hover"
                >
                  Live Demo ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

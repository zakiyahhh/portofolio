import { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ExperiencesSection from "./components/ExperiencesSection";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import CertificatesSection from "./components/CertificatesSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import ProjectModal from "./components/ProjectModal";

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

  const isDark = theme === "dark";

  return (
    <div className="min-h-screen bg-stoneEditorial-light text-slateInk font-sans antialiased transition-colors duration-300 dark:bg-stoneEditorial-dark dark:text-slateInk-darkText">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme(isDark ? "light" : "dark")}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <main id="top" className="mx-auto max-w-6xl px-4 sm:px-6">
        <HeroSection
          email={EMAIL}
          githubUrl={GITHUB_URL}
          linkedinUrl={LINKEDIN_URL}
          heroEmailCopied={heroEmailCopied}
          onCopyEmail={copyEmail}
        />

        <ExperiencesSection />

        {/* 3. PROJECTS (uncomment bersama import di atas kalau sudah siap ditampilkan) */}
        <ProjectsSection
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          onSelectProject={setSelectedProject}
        />

        <SkillsSection />

        <CertificatesSection />

        <ContactSection
          email={EMAIL}
          githubUrl={GITHUB_URL}
          linkedinUrl={LINKEDIN_URL}
        />
      </main>

      <Footer />

      <Toast visible={toastVisible} message={toastMessage} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
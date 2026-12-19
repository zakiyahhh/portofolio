import { useState, useEffect } from "react";

const PROJECTS = [
    {
        id: "sistem-harmony",
        title: " Harmony Website, Faculty of Industrial Technology, ITERA",
        category: "fullstack",
        categoryLabel: "Fullstack",
        images: [
            "/projects/harmony-1.png",
            "/projects/harmony-2.png",
            "/projects/harmony-3.png",
            "/projects/harmony-4.png",
            "/projects/harmony-5.png",
        ],
        desc: "Integrated information system for ITERA's Faculty of Industrial Technology, enabling efficient and transparent academic and student service management.",
        highlights: [
            "Built responsive UI and integrated workflows using React.js, Inertia.js, and Laravel.",
            "Streamlined academic and student service submissions for students, lecturers, and staff.",
        ],
        tags: ["Laravel", "Inertia", "React.js", "TailwindCSS", "Laragon", "Google API", "Git Flow"],
        demoUrl: "https://harmony.fti.itera.ac.id/",
        githubUrl: null,
        accessLabel: "Private", // label kecil di card
        accessNote: "Source code is kept private due to institutional ownership.",
    },
    // // Kasus 2: Web perusahaan internal (link web & GitHub sama-sama tertutup)
    // {
    //     id: "sistem-presensi-sekolah",
    //     title: "School Attendance System",
    //     category: "frontend",
    //     categoryLabel: "Frontend",
    //     images: [
    //         "/projects/presensi-1.png",
    //         "/projects/presensi-2.png",
    //     ],
    //     desc: "Responsive desktop and mobile attendance platform designed for admin, teacher, and parent roles.",
    //     highlights: [
    //         "Designed multi-role dashboards covering attendance tracking and reporting.",
    //         "Built responsive views for both desktop and mobile screens.",
    //     ],
    //     tags: ["Figma", "UI/UX"],
    //     demoUrl: null,
    //     githubUrl: null,
    //     accessLabel: "Internal", // bisa diganti "Private" atau "NDA"
    //     accessNote: "Internal project — live site and source code cannot be shared publicly.",
    // },
    // {
    //     id: "portal-akademik",
    //     title: "Portal Informasi & Jadwal Akademik",
    //     category: "fullstack",
    //     categoryLabel: "Fullstack",
    //     images: [
    //         "/projects/akademik-1.png",
    //         "/projects/akademik-2.png",
    //         "/projects/akademik-3.png",
    //     ],
    //     desc: "Platform berbasis web untuk pengelolaan jadwal kelas, pengumuman, dan rekap nilai mahasiswa secara terpusat.",
    //     highlights: [
    //         "Integrasi Laravel backend dengan Blade & Tailwind CSS yang responsif.",
    //         "Ekspor rekap nilai ke format PDF dan CSV langsung dari dashboard admin.",
    //     ],
    //     tags: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    //     demoUrl: "https://example.com",
    //     githubUrl: "https://github.com",
    // },
];

const FILTERS = [
    { key: "all", label: "All" },
    { key: "fullstack", label: "Fullstack" },
    { key: "backend", label: "Backend" },
    { key: "frontend", label: "Frontend" },
];

function ProjectCard({ project, onSelectProject }) {
    const hasDemo = Boolean(project.demoUrl);
    const hasGithub = Boolean(project.githubUrl);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    const images = project.images ?? [];
    const hasMultiple = images.length > 1;

    // Auto-slide saat kursor berada di atas card (berhenti kalau user klik panah/titik)
    useEffect(() => {
        if (!hasMultiple || !isHovered || isPaused) return;

        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 2200);

        return () => clearInterval(timer);
    }, [hasMultiple, isHovered, isPaused, images.length]);

    const handleMouseEnter = () => {
        setIsHovered(true);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        setIsPaused(false);
        setCurrentIndex(0);
    };

    const handlePrev = (e) => {
        e.stopPropagation();
        setIsPaused(true);
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const handleNext = (e) => {
        e.stopPropagation();
        setIsPaused(true);
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const handleDotClick = (e, idx) => {
        e.stopPropagation();
        setIsPaused(true);
        setCurrentIndex(idx);
    };

    return (
        <article
            tabIndex={0}
            role="button"
            aria-label={`Lihat detail ${project.title}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={() => onSelectProject(project)}
            onKeyDown={(e) => {
                if (e.target !== e.currentTarget) return;
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectProject(project);
                }
            }}
            className="group animate-fade-up flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slateInk/10 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/50 hover:shadow-editorialHover focus:outline-none focus:ring-2 focus:ring-terracotta dark:border-white/10 dark:bg-stoneEditorial-darkCard"
        >
            {/* Area Slider Foto */}
            <div className="relative aspect-video w-full overflow-hidden border-b border-slateInk/10 bg-stoneEditorial-subtle dark:border-white/10 dark:bg-stoneEditorial-darkSubtle">
                {images.length > 0 ? (
                    <div
                        className="flex h-full w-full transition-transform duration-500 ease-out"
                        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                    >
                        {images.map((src, idx) => (
                            <img
                                key={`${project.id}-${idx}`}
                                src={src}
                                alt={`Preview ${project.title} (${idx + 1}/${images.length})`}
                                loading="lazy"
                                className="h-full w-full shrink-0 object-cover"
                            />
                        ))}
                    </div>
                ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs text-slateInk-muted dark:text-slateInk-darkMuted">
                        No preview image
                    </div>
                )}

                {/* Kontrol Slider (Muncul kalau foto lebih dari 1) */}
                {hasMultiple && (
                    <>
                        {/* Counter Slide (Pojok Kiri Atas saat hover) */}
                        <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-full bg-slateInk/65 px-2 py-0.5 font-mono text-[10px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                            {currentIndex + 1} / {images.length}
                        </span>

                        {/* Tombol Panah Kiri */}
                        <button
                            type="button"
                            onClick={handlePrev}
                            aria-label="Foto sebelumnya"
                            className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-slateInk opacity-0 shadow-sm backdrop-blur-sm transition hover:bg-white hover:text-terracotta focus:opacity-100 group-hover:opacity-100 dark:bg-stoneEditorial-darkCard/85 dark:text-slateInk-darkText dark:hover:bg-stoneEditorial-darkCard"
                        >
                            <svg
                                className="h-3.5 w-3.5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2.5"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M15 19l-7-7 7-7"
                                />
                            </svg>
                        </button>

                        {/* Tombol Panah Kanan */}
                        <button
                            type="button"
                            onClick={handleNext}
                            aria-label="Foto berikutnya"
                            className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-slateInk opacity-0 shadow-sm backdrop-blur-sm transition hover:bg-white hover:text-terracotta focus:opacity-100 group-hover:opacity-100 dark:bg-stoneEditorial-darkCard/85 dark:text-slateInk-darkText dark:hover:bg-stoneEditorial-darkCard"
                        >
                            <svg
                                className="h-3.5 w-3.5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2.5"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </button>

                        {/* Indikator Titik di Bawah */}
                        <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-slateInk/45 px-2 py-1 backdrop-blur-sm">
                            {images.map((_, idx) => (
                                <button
                                    key={`${project.id}-dot-${idx}`}
                                    type="button"
                                    onClick={(e) => handleDotClick(e, idx)}
                                    aria-label={`Lihat foto ${idx + 1}`}
                                    className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex
                                        ? "w-4 bg-white"
                                        : "w-1.5 bg-white/55 hover:bg-white/85"
                                        }`}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* Info Card */}
            <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                    <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-terracotta">
                            {project.categoryLabel}
                        </span>

                        <div
                            className="flex items-center gap-2.5 font-mono text-[11px] text-slateInk-muted dark:text-slateInk-darkMuted"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Kasus: Web bisa diakses, GitHub private */}
                            {hasDemo && !hasGithub && (
                                <span
                                    title="Source code is private"
                                    className="inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-slateInk/10 bg-stoneEditorial-subtle px-1.5 py-0.5 text-[10px] font-medium text-slateInk-muted dark:border-white/10 dark:bg-stoneEditorial-darkSubtle dark:text-slateInk-darkMuted"
                                >
                                    <svg
                                        className="h-2.5 w-2.5 shrink-0"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        aria-hidden="true"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
                                        />
                                    </svg>
                                    {project.accessLabel || "Private"}
                                </span>
                            )}

                            {/* Kasus: Web & GitHub sama-sama tidak bisa diakses */}
                            {!hasDemo && !hasGithub && (
                                <span
                                    title="Internal / private project"
                                    className="inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-slateInk/10 bg-stoneEditorial-subtle px-2 py-0.5 text-[10px] font-medium text-slateInk-muted dark:border-white/10 dark:bg-stoneEditorial-darkSubtle dark:text-slateInk-darkMuted"
                                >
                                    <svg
                                        className="h-2.5 w-2.5 shrink-0"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        aria-hidden="true"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
                                        />
                                    </svg>
                                    {project.accessLabel || "Internal"}
                                </span>
                            )}

                            {/* Link GitHub hanya muncul kalau ada URL-nya */}
                            {hasGithub && (
                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="whitespace-nowrap hover:text-terracotta"
                                >
                                    GitHub
                                </a>
                            )}

                            {/* Link Demo hanya muncul kalau ada URL-nya */}
                            {hasDemo && (
                                <a
                                    href={project.demoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="whitespace-nowrap hover:text-terracotta"
                                >
                                    Demo ↗
                                </a>
                            )}
                        </div>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-slateInk dark:text-slateInk-darkText">
                        {project.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slateInk-muted sm:text-sm dark:text-slateInk-darkMuted">
                        {project.desc}
                    </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slateInk/10 pt-3.5 dark:border-white/10">
                    {project.tags.map((tag) => (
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
    );
}

export default function ProjectsSection({
    activeFilter,
    setActiveFilter,
    onSelectProject,
}) {
    const filteredProjects =
        activeFilter === "all"
            ? PROJECTS
            : PROJECTS.filter((p) => p.category === activeFilter);

    return (
        <section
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
                                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${active
                                    ? "bg-slateInk text-white dark:bg-terracotta"
                                    : "text-slateInk-muted hover:text-slateInk dark:text-slateInk-darkMuted dark:hover:text-white"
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
                    <ProjectCard
                        key={p.id}
                        project={p}
                        onSelectProject={onSelectProject}
                    />
                ))}
            </div>
        </section>
    );
}
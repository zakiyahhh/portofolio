import { useState, useEffect } from "react";

export default function ProjectModal({ project, onClose }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    const images = project?.images?.length
        ? project.images
        : project?.image
            ? [project.image]
            : [];
    const hasMultiple = images.length > 1;

    // Reset ke foto pertama tiap kali ganti proyek
    useEffect(() => {
        setCurrentIndex(0);
    }, [project?.id]);

    // Navigasi slide pakai tombol panah keyboard
    useEffect(() => {
        if (!project || !hasMultiple) return;

        const handleKeyDown = (e) => {
            if (e.key === "ArrowLeft") {
                setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
            } else if (e.key === "ArrowRight") {
                setCurrentIndex((prev) => (prev + 1) % images.length);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [project, hasMultiple, images.length]);

    if (!project) return null;

    const hasDemo = Boolean(project.demoUrl);
    const hasGithub = Boolean(project.githubUrl);
    const defaultNote =
        !hasDemo && !hasGithub
            ? "Internal project — live site & source code are private."
            : !hasGithub
                ? "Source code is private."
                : "";
    const accessNote = project.accessNote || defaultNote;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modalTitle"
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slateInk/60 p-4 backdrop-blur-sm"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="animate-fade-up max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slateInk/10 bg-white shadow-2xl dark:border-white/10 dark:bg-stoneEditorial-darkCard"
            >
                {/* Slider Foto di Modal */}
                <div className="relative aspect-video w-full overflow-hidden border-b border-slateInk/10 bg-stoneEditorial-subtle dark:border-white/10 dark:bg-stoneEditorial-darkSubtle">
                    {images.length > 0 ? (
                        <div
                            className="flex h-full w-full transition-transform duration-500 ease-out"
                            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                        >
                            {images.map((src, idx) => (
                                <img
                                    key={`${project.id}-modal-${idx}`}
                                    src={src}
                                    alt={`Preview ${project.title} (${idx + 1}/${images.length})`}
                                    className="h-full w-full shrink-0 object-cover"
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs text-slateInk-muted dark:text-slateInk-darkMuted">
                            No preview image
                        </div>
                    )}

                    {/* Counter Slide (Pojok Kiri Atas) */}
                    {hasMultiple && (
                        <span className="absolute left-3 top-3 rounded-full bg-slateInk/65 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white backdrop-blur-sm">
                            {currentIndex + 1} / {images.length}
                        </span>
                    )}

                    {/* Tombol Close (Pojok Kanan Atas) */}
                    <button
                        type="button"
                        onClick={onClose}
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

                    {/* Panah & Indikator Titik di Modal */}
                    {hasMultiple && (
                        <>
                            <button
                                type="button"
                                onClick={() =>
                                    setCurrentIndex(
                                        (prev) => (prev - 1 + images.length) % images.length
                                    )
                                }
                                aria-label="Foto sebelumnya"
                                className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-slateInk shadow-sm backdrop-blur-sm transition hover:bg-white hover:text-terracotta dark:bg-stoneEditorial-darkCard/85 dark:text-slateInk-darkText dark:hover:bg-stoneEditorial-darkCard"
                            >
                                <svg
                                    className="h-4 w-4"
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

                            <button
                                type="button"
                                onClick={() =>
                                    setCurrentIndex((prev) => (prev + 1) % images.length)
                                }
                                aria-label="Foto berikutnya"
                                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-slateInk shadow-sm backdrop-blur-sm transition hover:bg-white hover:text-terracotta dark:bg-stoneEditorial-darkCard/85 dark:text-slateInk-darkText dark:hover:bg-stoneEditorial-darkCard"
                            >
                                <svg
                                    className="h-4 w-4"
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

                            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-slateInk/45 px-2.5 py-1 backdrop-blur-sm">
                                {images.map((_, idx) => (
                                    <button
                                        key={`${project.id}-modal-dot-${idx}`}
                                        type="button"
                                        onClick={() => setCurrentIndex(idx)}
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

                {/* Info Detail Proyek */}
                <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-terracotta">
                                {project.categoryLabel}
                            </span>
                            <h3
                                id="modalTitle"
                                className="mt-1 text-xl font-bold text-slateInk dark:text-slateInk-darkText"
                            >
                                {project.title}
                            </h3>
                        </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slateInk-muted dark:text-slateInk-darkMuted">
                        {project.desc}
                    </p>

                    <div className="mt-4">
                        <span className="block font-mono text-[11px] uppercase tracking-wider text-slateInk-muted dark:text-slateInk-darkMuted">
                            Highlights
                        </span>
                        <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slateInk-muted sm:text-sm dark:text-slateInk-darkMuted">
                            {project.highlights.map((h) => (
                                <li key={h}>{h}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.tags.map((t) => (
                            <span
                                key={t}
                                className="rounded-md bg-stoneEditorial-subtle px-2.5 py-1 font-mono text-[11px] font-medium dark:bg-stoneEditorial-darkSubtle"
                            >
                                {t}
                            </span>
                        ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slateInk/10 pt-4 dark:border-white/10">
                        {/* Keterangan akses tertutup */}
                        {(!hasDemo || !hasGithub) ? (
                            <span className="inline-flex items-center gap-1.5 text-xs italic text-slateInk-muted dark:text-slateInk-darkMuted">
                                <svg
                                    className="h-3.5 w-3.5 shrink-0"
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
                                <span>{accessNote}</span>
                            </span>
                        ) : (
                            <span />
                        )}

                        {/* Tombol Aksi */}
                        {(hasGithub || hasDemo) && (
                            <div className="ml-auto flex items-center gap-2.5">
                                {hasGithub && (
                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="rounded-xl border border-slateInk/15 px-3.5 py-2 text-xs font-semibold text-slateInk hover:border-terracotta hover:text-terracotta dark:border-white/15 dark:text-slateInk-darkText"
                                    >
                                        GitHub ↗
                                    </a>
                                )}
                                {hasDemo && (
                                    <a
                                        href={project.demoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="rounded-xl bg-terracotta px-3.5 py-2 text-xs font-semibold text-white hover:bg-terracotta-hover"
                                    >
                                        Live Demo ↗
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
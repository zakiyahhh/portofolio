export default function HeroSection({
    email,
    githubUrl,
    linkedinUrl,
    heroEmailCopied,
    onCopyEmail,
}) {
    return (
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
                    development and UI/UX design, with internship experience as a UI/UX
                    Designer. Skilled in HTML, CSS, JavaScript, React.js, and Laravel.
                    Analytical, adaptable, and collaborative, driven to continuously learn
                    and build impactful digital solutions.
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
                        onClick={() => onCopyEmail("hero")}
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
                        <span>{email}</span>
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
                        href={githubUrl}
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
                        href={linkedinUrl}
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
    );
}
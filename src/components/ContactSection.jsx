export default function ContactSection({ email, githubUrl, linkedinUrl }) {
    return (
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
                                href={`mailto:${email}`}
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
                                <span>{email}</span>
                            </a>
                        </div>

                        <a
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-xl border border-slateInk/15 bg-white px-3.5 py-2 text-xs font-semibold text-slateInk transition-colors hover:border-terracotta hover:text-terracotta dark:border-white/15 dark:bg-stoneEditorial-darkCard dark:text-slateInk-darkText"
                        >
                            GitHub ↗
                        </a>
                        <a
                            href={linkedinUrl}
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
    );
}
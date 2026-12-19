export default function Navbar({
    theme,
    onToggleTheme,
    mobileMenuOpen,
    setMobileMenuOpen,
}) {
    const isDark = theme === "dark";

    return (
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
                        onClick={onToggleTheme}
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
    );
}
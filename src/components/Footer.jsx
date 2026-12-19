export default function Footer() {
    return (
        <footer className="border-t border-slateInk/10 py-6 dark:border-white/10">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-4 text-xs text-slateInk-muted sm:px-6 dark:text-slateInk-darkMuted">
                <span>© {new Date().getFullYear()} RA Siti Zakiyah.</span>
                <span className="font-mono">Fullstack Web Developer</span>
            </div>
        </footer>
    );
}
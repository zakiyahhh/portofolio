export default function Toast({ visible, message }) {
    return (
        <div
            role="status"
            aria-live="polite"
            className={`pointer-events-none fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slateInk px-4 py-2.5 text-xs font-medium text-white shadow-lg transition-all duration-300 dark:bg-terracotta ${visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
        >
            <svg
                className="h-4 w-4 shrink-0 text-emerald-400 dark:text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.2"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                />
            </svg>
            <span>{message}</span>
        </div>
    );
}
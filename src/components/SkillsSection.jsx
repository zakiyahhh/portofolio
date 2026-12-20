const TIER_STYLES = {
    Expert: "text-terracotta",
    Intermediate: "text-sky-600 dark:text-sky-400",
    Beginner: "text-slateInk-muted dark:text-slateInk-darkMuted",
};

const SKILLS = [
    {
        name: "HTML5",
        level: "Intermediate",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    },
    {
        name: "CSS3",
        level: "Intermediate",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    },
    {
        name: "JavaScript",
        level: "Intermediate",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    },
    {
        name: "React.js",
        level: "Intermediate",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
        name: "TailwindCSS",
        level: "Intermediate",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    },
    {
        name: "Node.js",
        level: "Beginner",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    },
    {
        name: "Express",
        level: "Beginner",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    },
    {
        name: "Phyton",
        level: "Beginner",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    },
    {
        name: "PHP",
        level: "Intermediate",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    },
    {
        name: "Laravel",
        level: "Intermediate",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
    },
    {
        name: "Laragon",
        level: "Intermediate",
        icon: "https://cdn.simpleicons.org/laragon/0E83CD",
    },
    {
        name: "MySQL",
        level: "Intermediate",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    },
    {
        name: "MongoDb",
        level: "Beginner",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
    },
    {
        name: "Git / GitHub",
        level: "Intermediate",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    },
    {
        name: "Postman",
        level: "Intermediate",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
    },
];

export default function SkillsSection() {
    return (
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
                {SKILLS.map((skill) => (
                    <div
                        key={skill.name}
                        className="flex w-[calc(50%-0.35rem)] items-center gap-2.5 rounded-xl border border-slateInk/10 bg-white px-2.5 py-2 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/50 hover:shadow-editorialHover sm:w-[calc(33.333%-0.5rem)] lg:w-[calc(20%-0.55rem)] dark:border-white/10 dark:bg-stoneEditorial-darkCard"
                    >
                        {/* Kotak Logo */}
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-stoneEditorial-subtle dark:bg-stoneEditorial-darkSubtle">
                            <img
                                src={skill.icon}
                                alt={skill.name}
                                className="h-5 w-5 object-contain"
                                loading="lazy"
                            />
                        </div>

                        {/* Nama & Tier */}
                        <div className="min-w-0">
                            <h3 className="truncate text-[11px] font-bold leading-tight text-slateInk dark:text-slateInk-darkText">
                                {skill.name}
                            </h3>
                            <p
                                className={`font-mono text-[10px] font-medium ${TIER_STYLES[skill.level] ?? TIER_STYLES.Beginner
                                    }`}
                            >
                                {skill.level}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
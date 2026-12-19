const CERTIFICATES = [
    {
        year: "2025-2028",
        title: " Certified Web Developer",
        issuer: "BNSP (via LSP Digital Teknologi Informasi Indonesia)",
        logo: "/logo-bnsp.webp",
        url: "https://drive.google.com/file/d/1K7PS4Q1jM1dcVNh6BA4LXVEyC8XEH6Pp/view?usp=drive_link",
    },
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

export default function CertificatesSection() {
    return (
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
                                href={cert.url}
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
    );
}
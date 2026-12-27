import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, FileDown } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";
import { LogoLockup } from "@/components/Logo";
import { scrollToId } from "@/lib/scroll";
import { EASE } from "@/components/Reveal";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState("home");
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) setActive(e.target.id);
                });
            },
            { rootMargin: "-38% 0px -55% 0px" }
        );
        NAV_LINKS.forEach(({ id }) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, []);

    const go = (id) => {
        setOpen(false);
        setTimeout(() => scrollToId(id), open ? 120 : 0);
    };

    return (
        <>
            <header
                data-testid="portfolio-navbar"
                className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
                    scrolled
                        ? "bg-bone/85 backdrop-blur-xl border-b border-ink/[0.07]"
                        : "bg-transparent border-b border-transparent"
                }`}
            >
                <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between">
                    <LogoLockup onClick={() => go("home")} />

                    <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
                        {NAV_LINKS.map(({ id, label }) => (
                            <button
                                key={id}
                                type="button"
                                data-testid={`nav-link-${id}`}
                                onClick={() => go(id)}
                                className={`relative px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors duration-300 rounded-full ${
                                    active === id ? "text-ink" : "text-[#6E6A61] hover:text-ink"
                                }`}
                            >
                                {label}
                                {active === id && (
                                    <motion.span
                                        layoutId="nav-pill"
                                        className="absolute inset-0 -z-10 rounded-full bg-ink/[0.06]"
                                        transition={{ duration: 0.4, ease: EASE }}
                                    />
                                )}
                            </button>
                        ))}
                        <a
                            href={PROFILE.resumeUrl}
                            download="Ishika_Bhagat_Resume.pdf"
                            data-testid="nav-resume-cta"
                            className="ml-3 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-bone transition-all duration-300 hover:bg-electric hover:shadow-[0_8px_24px_rgba(0,102,255,0.35)]"
                        >
                            <FileDown className="h-3.5 w-3.5" />
                            Resume
                        </a>
                    </nav>

                    <button
                        type="button"
                        data-testid="nav-mobile-menu-toggle"
                        className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-bone/70 backdrop-blur"
                        onClick={() => setOpen((v) => !v)}
                        aria-label={open ? "Close menu" : "Open menu"}
                        aria-expanded={open}
                    >
                        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </header>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="fixed inset-0 z-40 lg:hidden bg-bone/95 backdrop-blur-xl pt-24 px-6"
                        data-testid="nav-mobile-menu"
                    >
                        <nav className="flex flex-col gap-1" aria-label="Mobile">
                            {NAV_LINKS.map(({ id, label }, i) => (
                                <motion.button
                                    key={id}
                                    type="button"
                                    initial={{ opacity: 0, x: -16 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.05 * i, duration: 0.35, ease: EASE }}
                                    onClick={() => go(id)}
                                    data-testid={`nav-mobile-link-${id}`}
                                    className={`text-left font-display text-3xl font-bold py-3 border-b border-ink/[0.06] transition-colors ${
                                        active === id ? "text-electric" : "text-ink"
                                    }`}
                                >
                                    <span className="font-mono text-xs text-muted-foreground mr-3 align-middle">
                                        0{i + 1}
                                    </span>
                                    {label}
                                </motion.button>
                            ))}
                            <a
                                href={PROFILE.resumeUrl}
                                download="Ishika_Bhagat_Resume.pdf"
                                data-testid="nav-mobile-resume-cta"
                                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-bone"
                            >
                                <FileDown className="h-4 w-4" />
                                Download Resume
                            </a>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

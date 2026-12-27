import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { ArrowDownRight, FileDown, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { scrollToId } from "@/lib/scroll";
import { EASE } from "@/components/Reveal";

const KineticLine = ({ children, delay, className = "" }) => (
    <span className="mask-line">
        <motion.span
            className={`block ${className}`}
            initial={{ y: "112%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay, ease: EASE }}
        >
            {children}
        </motion.span>
    </span>
);

const TERMINAL_LINES = [
    { text: "$ herder status --tree", tone: "cmd" },
    { text: "MASTER      decomposing · context isolation", model: "opus" },
    { text: "SUPERVISOR  dispatch · qa gate", model: "sonnet" },
    { text: "├─ frontend   worktree/fe", model: "sonnet" },
    { text: "├─ backend    worktree/be", model: "sonnet" },
    { text: "├─ infra      worktree/infra", model: "fable" },
    { text: "├─ testing    worktree/e2e", model: "haiku" },
    { text: "└─ review     worktree/review", model: "opus" },
];

const Terminal = () => (
    <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.1, ease: EASE }}
        data-testid="hero-agent-status-badge"
        className="w-full rounded-xl border border-bone/10 bg-ink text-bone shadow-[0_24px_60px_rgba(20,19,17,0.35)] overflow-hidden"
    >
        <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-bone/10">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
            <span className="ml-3 font-mono text-[10px] tracking-[0.18em] text-bone/50">HERDER — MULTI-AGENT RUNTIME</span>
        </div>
        <div className="px-4 py-3.5 font-mono text-[10.5px] sm:text-[11px] leading-[1.75]">
            {TERMINAL_LINES.map((l, i) => (
                <motion.p
                    key={l.text}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.3 + i * 0.22, duration: 0.3 }}
                    className={l.tone === "cmd" ? "text-bone/90" : "text-bone/60"}
                >
                    {l.model ? <span className="text-electric mr-2">[{l.model}]</span> : null}
                    {l.text}
                </motion.p>
            ))}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3 + TERMINAL_LINES.length * 0.22 }}
                className="text-bone/60"
            >
                $ <span className="inline-block h-3 w-[7px] bg-electric align-middle animate-blink-caret" />
            </motion.p>
        </div>
    </motion.div>
);

export default function Hero() {
    const ref = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const imgY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);
    const gridY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);

    return (
        <section id="home" ref={ref} data-testid="hero-section" className="relative overflow-hidden">
            <motion.div style={{ y: gridY }} className="absolute inset-0 bg-blueprint [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)]" />
            <div className="absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full border border-ink/[0.06]" />
            <div className="absolute top-40 right-[24%] h-2 w-2 rounded-full bg-electric" />

            <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-32 lg:pt-40 pb-16 lg:pb-24 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                <div className="lg:col-span-7">
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
                        className="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-white/60 backdrop-blur px-4 py-1.5"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 animate-ping" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                        </span>
                        <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] text-[#55524D]">
                            SDE I @ CodeWinglet · Surat, India
                        </span>
                    </motion.div>

                    <h1
                        data-testid="hero-name-heading"
                        className="mt-7 font-display font-extrabold tracking-[-0.03em] leading-[0.94] text-[clamp(3.1rem,8vw,7rem)] text-ink"
                    >
                        <KineticLine delay={0.25}>Ishika</KineticLine>
                        <KineticLine delay={0.38} className="flex items-baseline gap-4">
                            Bhagat
                            <span className="hidden sm:inline-block h-[0.14em] w-[1.6em] bg-electric rounded-full translate-y-[-0.1em]" />
                        </KineticLine>
                    </h1>

                    <div data-testid="hero-positioning-line" className="mt-6">
                        <KineticLine delay={0.55}>
                            <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-electric font-semibold">
                                {PROFILE.positioning} <span className="text-ink/30">|</span> {PROFILE.positioningDetail}
                            </p>
                        </KineticLine>
                    </div>

                    <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
                        className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#4A4742]"
                    >
                        I build intelligent applications, scalable backend systems and automated workflows — from
                        LLM-powered applications to reusable workflow engines and multi-agent development systems.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.85, ease: EASE }}
                        className="mt-9 flex flex-wrap items-center gap-3.5"
                    >
                        <a
                            href={PROFILE.resumeUrl}
                            download="Ishika_Bhagat_Resume.pdf"
                            data-testid="hero-download-resume-button"
                            className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-bone transition-all duration-300 hover:bg-electric hover:shadow-[0_10px_30px_rgba(0,102,255,0.4)]"
                        >
                            <FileDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                            Download Resume
                        </a>
                        <button
                            type="button"
                            data-testid="hero-view-projects-button"
                            onClick={() => scrollToId("projects")}
                            className="group inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-white/50 backdrop-blur px-7 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:border-electric hover:text-electric"
                        >
                            View Projects
                            <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                        </button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 1, ease: EASE }}
                        className="mt-9 flex items-center gap-2"
                    >
                        {[
                            { id: "hero-github-link", href: PROFILE.github, icon: Github, label: "GitHub" },
                            { id: "hero-linkedin-link", href: PROFILE.linkedin, icon: Linkedin, label: "LinkedIn" },
                            { id: "hero-email-link", href: `mailto:${PROFILE.email}`, icon: Mail, label: "Email" },
                        ].map(({ id, href, icon: Icon, label }) => (
                            <a
                                key={id}
                                href={href}
                                target={href.startsWith("mailto") ? undefined : "_blank"}
                                rel="noopener noreferrer"
                                aria-label={label}
                                data-testid={id}
                                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-white/50 backdrop-blur text-ink transition-all duration-300 hover:-translate-y-1 hover:border-electric hover:text-electric hover:shadow-[0_8px_20px_rgba(0,102,255,0.18)]"
                            >
                                <Icon className="h-[18px] w-[18px]" />
                            </a>
                        ))}
                        <span className="ml-3 hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-[#736E65]">
                            <MapPin className="h-3 w-3" /> {PROFILE.location}
                        </span>
                    </motion.div>
                </div>

                <div className="lg:col-span-5 relative mt-6 lg:mt-0">
                    <motion.div style={{ y: imgY }} className="relative max-w-md mx-auto lg:ml-auto">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1, delay: 0.5, ease: EASE }}
                            className="relative"
                        >
                            <div className="absolute -inset-3 rounded-[26px] border border-ink/10" />
                            <div className="absolute -top-3 -left-3 h-5 w-5 border-t-2 border-l-2 border-electric rounded-tl-md" />
                            <div className="absolute -bottom-3 -right-3 h-5 w-5 border-b-2 border-r-2 border-electric rounded-br-md" />
                            <div className="relative overflow-hidden rounded-[20px] aspect-[4/5] bg-clay">
                                <img
                                    src={PROFILE.photoUrl}
                                    alt="Ishika Bhagat — Software Development Engineer"
                                    data-testid="hero-portrait-image"
                                    className="h-full w-full object-cover object-top saturate-[0.88] contrast-[1.02]"
                                    loading="eager"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
                                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                                    <p className="font-mono text-[10px] tracking-[0.16em] text-bone/90 bg-ink/55 backdrop-blur px-3 py-1.5 rounded-md">
                                        ISHIKA_BHAGAT · SDE
                                    </p>
                                    <p className="font-mono text-[10px] text-bone/70">21.17°N 72.83°E</p>
                                </div>
                            </div>
                        </motion.div>
                        <div className="mt-6">
                            <Terminal />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

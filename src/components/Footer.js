import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { LogoMark } from "@/components/Logo";
import { NAV_LINKS, PROFILE, CASE_STUDIES } from "@/data/portfolio";
import { scrollToId } from "@/lib/scroll";

export default function Footer() {
    return (
        <footer data-testid="portfolio-footer" className="relative bg-ink text-bone overflow-hidden">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-10">
                <div className="grid md:grid-cols-12 gap-10">
                    <div className="md:col-span-5">
                        <LogoMark className="h-8 w-8" />
                        <p className="mt-5 max-w-sm text-sm leading-relaxed text-bone/60">
                            Software Development Engineer — backend & full-stack systems, LLM-powered features and
                            hierarchical multi-agent orchestration.
                        </p>
                        <div className="mt-6 flex items-center gap-2">
                            {[
                                { href: PROFILE.github, icon: Github, label: "GitHub", tid: "footer-github-link" },
                                { href: PROFILE.linkedin, icon: Linkedin, label: "LinkedIn", tid: "footer-linkedin-link" },
                                { href: `mailto:${PROFILE.email}`, icon: Mail, label: "Email", tid: "footer-email-link" },
                            ].map(({ href, icon: Icon, label, tid }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target={href.startsWith("mailto") ? undefined : "_blank"}
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    data-testid={tid}
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-bone/15 text-bone/80 transition-all duration-300 hover:border-electric hover:text-electric"
                                >
                                    <Icon className="h-4 w-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="md:col-span-3">
                        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/40">Navigate</p>
                        <ul className="mt-4 space-y-2.5">
                            {NAV_LINKS.map(({ id, label }) => (
                                <li key={id}>
                                    <button
                                        type="button"
                                        data-testid={`footer-nav-${id}`}
                                        onClick={() => scrollToId(id)}
                                        className="text-sm text-bone/70 hover:text-electric transition-colors duration-200"
                                    >
                                        {label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/40">Featured systems</p>
                        <ul className="mt-4 space-y-2.5">
                            {CASE_STUDIES.map((c) => (
                                <li key={c.id}>
                                    <button
                                        type="button"
                                        data-testid={`footer-system-${c.id}`}
                                        onClick={() => scrollToId("projects")}
                                        className="text-sm text-left text-bone/70 hover:text-electric transition-colors duration-200"
                                    >
                                        {c.title}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-16 select-none" aria-hidden="true">
                    <p className="font-display font-extrabold tracking-[-0.03em] leading-none text-outline text-[clamp(3.5rem,11vw,10rem)] whitespace-nowrap">
                        ISHIKA BHAGAT
                    </p>
                </div>

                <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-bone/10 pt-7">
                    <p className="font-mono text-[11px] text-bone/45">
                        © {new Date().getFullYear()} Ishika Bhagat · Built with React, Tailwind, Framer Motion & Lenis
                    </p>
                    <button
                        type="button"
                        data-testid="footer-back-to-top-button"
                        onClick={() => scrollToId("home")}
                        className="group inline-flex items-center gap-2 rounded-full border border-bone/15 px-5 py-2.5 text-[12px] font-semibold text-bone/80 transition-all duration-300 hover:border-electric hover:text-electric"
                    >
                        Back to top
                        <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
                    </button>
                </div>
            </div>
        </footer>
    );
}

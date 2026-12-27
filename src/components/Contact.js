import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, FileDown, Github, Linkedin, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/Reveal";
import { PROFILE } from "@/data/portfolio";

export default function Contact() {
    const [copied, setCopied] = useState(false);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopied(true);
            toast.success("Email copied to clipboard");
            setTimeout(() => setCopied(false), 2000);
        } catch {
            toast.error("Couldn't copy — the email is ishikabhagat746@gmail.com");
        }
    };

    return (
        <section id="contact" data-testid="contact-section" className="relative py-20 sm:py-28 lg:py-32 bg-clay/50 border-t border-ink/[0.06]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                <div className="max-w-4xl">
                    <Reveal>
                        <div className="flex items-center gap-3">
                            <span className="font-mono text-xs tracking-[0.22em] text-electric">08</span>
                            <span className="h-px w-10 bg-ink/20" />
                            <span className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">Contact</span>
                        </div>
                    </Reveal>
                    <Reveal delay={0.08}>
                        <h2 className="mt-6 font-display font-extrabold tracking-[-0.02em] text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-ink">
                            Have an interesting engineering challenge?{" "}
                            <span className="font-serif italic font-medium text-electric">Let's connect.</span>
                        </h2>
                    </Reveal>
                    <Reveal delay={0.16}>
                        <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#4A4742]">
                            Backend systems, workflow engines, LLM-powered features or multi-agent orchestration — if
                            it's an interesting problem, I'd like to hear about it.
                        </p>
                    </Reveal>
                </div>

                <div className="mt-14 grid lg:grid-cols-12 gap-5">
                    <Reveal className="lg:col-span-6">
                        <div className="h-full rounded-3xl bg-ink text-bone p-8 sm:p-10 relative overflow-hidden">
                            <div className="absolute inset-0 bg-blueprint-fine" />
                            <div className="relative">
                                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-electric font-semibold">
                                    Direct line
                                </p>
                                <a
                                    href={`mailto:${PROFILE.email}`}
                                    data-testid="contact-email-link"
                                    className="group mt-4 block font-display font-bold tracking-tight text-xl sm:text-2xl lg:text-[1.7rem] break-all hover:text-[#7FB0FF] transition-colors duration-300"
                                >
                                    {PROFILE.email}
                                    <ArrowUpRight className="inline ml-2 h-5 w-5 text-electric transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </a>
                                <div className="mt-8 flex flex-wrap gap-3">
                                    <button
                                        type="button"
                                        onClick={copyEmail}
                                        data-testid="contact-copy-email-button"
                                        className="inline-flex items-center gap-2 rounded-full bg-bone text-ink px-5 py-2.5 text-[13px] font-semibold transition-all duration-300 hover:shadow-[0_8px_24px_rgba(248,247,244,0.25)]"
                                    >
                                        {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                                        {copied ? "Copied" : "Copy email"}
                                    </button>
                                    <a
                                        href={`mailto:${PROFILE.email}?subject=Engineering%20opportunity`}
                                        data-testid="contact-write-email-button"
                                        className="inline-flex items-center gap-2 rounded-full border border-bone/20 px-5 py-2.5 text-[13px] font-semibold text-bone transition-all duration-300 hover:border-electric hover:text-[#7FB0FF]"
                                    >
                                        <Mail className="h-4 w-4" />
                                        Write an email
                                    </a>
                                </div>
                            </div>
                        </div>
                    </Reveal>

                    <Reveal delay={0.1} className="lg:col-span-6">
                        <div className="h-full rounded-3xl border border-ink/10 bg-white p-8 sm:p-10">
                            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-electric font-semibold">
                                Elsewhere
                            </p>
                            <div className="mt-5 grid sm:grid-cols-2 gap-3">
                                <a
                                    href={PROFILE.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-testid="contact-linkedin-link"
                                    className="group flex items-center justify-between rounded-2xl border border-ink/10 bg-bone px-5 py-4 transition-all duration-300 hover:border-electric/50 hover:shadow-[0_10px_30px_rgba(0,102,255,0.1)]"
                                >
                                    <span className="flex items-center gap-3 font-semibold text-ink text-sm">
                                        <Linkedin className="h-5 w-5 text-electric" /> LinkedIn
                                    </span>
                                    <ArrowUpRight className="h-4 w-4 text-[#B8B3A8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric" />
                                </a>
                                <a
                                    href={PROFILE.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-testid="contact-github-link"
                                    className="group flex items-center justify-between rounded-2xl border border-ink/10 bg-bone px-5 py-4 transition-all duration-300 hover:border-electric/50 hover:shadow-[0_10px_30px_rgba(0,102,255,0.1)]"
                                >
                                    <span className="flex items-center gap-3 font-semibold text-ink text-sm">
                                        <Github className="h-5 w-5 text-electric" /> GitHub
                                    </span>
                                    <ArrowUpRight className="h-4 w-4 text-[#B8B3A8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric" />
                                </a>
                                <a
                                    href={PROFILE.resumeUrl}
                                    download="Ishika_Bhagat_Resume.pdf"
                                    data-testid="contact-resume-download-btn"
                                    className="group flex items-center justify-between rounded-2xl border border-ink/10 bg-bone px-5 py-4 transition-all duration-300 hover:border-electric/50 hover:shadow-[0_10px_30px_rgba(0,102,255,0.1)]"
                                >
                                    <span className="flex items-center gap-3 font-semibold text-ink text-sm">
                                        <FileDown className="h-5 w-5 text-electric" /> Resume PDF
                                    </span>
                                    <ArrowUpRight className="h-4 w-4 text-[#B8B3A8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric" />
                                </a>
                                <div className="flex items-center gap-3 rounded-2xl border border-ink/10 bg-bone px-5 py-4">
                                    <Phone className="h-5 w-5 text-electric" />
                                    <span className="font-semibold text-ink text-sm">{PROFILE.phone}</span>
                                </div>
                            </div>
                            <div className="mt-7 flex items-center gap-2 font-mono text-[11px] text-[#736E65]">
                                <MapPin className="h-3.5 w-3.5" />
                                {PROFILE.location} · responds within 24 hours
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

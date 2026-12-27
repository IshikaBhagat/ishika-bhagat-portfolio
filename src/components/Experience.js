import { motion } from "framer-motion";
import { Briefcase, MapPin, ArrowRight, GitBranch } from "lucide-react";
import { Reveal, SectionHeading, EASE } from "@/components/Reveal";
import { EXPERIENCE } from "@/data/portfolio";
import { scrollToId } from "@/lib/scroll";

const ExpCard = ({ job, index }) => (
    <Reveal>
        <article
            data-testid={`exp-card-${job.id}`}
            className="relative rounded-3xl border border-ink/10 bg-white overflow-hidden transition-shadow duration-300 hover:shadow-[0_24px_60px_rgba(20,19,17,0.08)]"
        >
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-electric to-electric/20" />
            <div className="p-7 sm:p-10 lg:p-12">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div>
                        <p className="font-mono text-[11px] tracking-[0.2em] text-electric font-semibold">
                            {String(index + 1).padStart(2, "0")} · {job.period.toUpperCase()}
                        </p>
                        <h3 className="mt-3 font-display font-extrabold tracking-tight text-2xl sm:text-3xl text-ink">
                            {job.role}
                        </h3>
                        <p className="mt-1.5 text-base text-[#55524D]">{job.company}</p>
                    </div>
                    <div className="flex flex-col md:items-end gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#736E65]">
                            <MapPin className="h-3.5 w-3.5" /> {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5 self-start md:self-auto rounded-full bg-emerald-50 border border-emerald-200/70 px-3 py-1 font-mono text-[10.5px] tracking-[0.12em] text-emerald-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            {job.id === "codewinglet" ? "CURRENT ROLE" : "PREVIOUS ROLE"}
                        </span>
                    </div>
                </div>

                <p className="mt-6 max-w-3xl text-[15px] sm:text-base leading-relaxed text-[#4A4742]">{job.summary}</p>

                <div className="mt-8 flex flex-wrap gap-2">
                    {job.stack.map((t) => (
                        <span
                            key={t}
                            className="rounded-full border border-ink/10 bg-bone px-3 py-1 font-mono text-[11px] text-[#55524D]"
                        >
                            {t}
                        </span>
                    ))}
                </div>

                <div className="mt-9 space-y-0">
                    {job.highlights.map((h, i) => (
                        <Reveal key={h.title} delay={0.04 * i}>
                            {h.featured ? (
                                <div className="my-6 rounded-2xl bg-ink text-bone p-7 sm:p-9 relative overflow-hidden" data-testid={`exp-featured-${job.id}`}>
                                    <div className="absolute inset-0 bg-blueprint-fine" />
                                    <div className="relative">
                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-electric font-semibold">
                                                Multi-Agent Development System — Technical Highlight
                                            </p>
                                            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-bone/50">
                                                <GitBranch className="h-3 w-3" /> ISOLATED WORKTREES
                                            </span>
                                        </div>
                                        <h4 className="mt-4 font-display font-bold text-xl sm:text-2xl tracking-tight">{h.title}</h4>
                                        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-bone/75">{h.body}</p>
                                        <button
                                            type="button"
                                            data-testid="exp-architecture-link"
                                            onClick={() => scrollToId("architecture")}
                                            className="group mt-6 inline-flex items-center gap-2 rounded-full bg-electric px-5 py-2.5 text-[13px] font-semibold text-white transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,102,255,0.45)]"
                                        >
                                            See the orchestration architecture
                                            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="group/grid flex gap-5 py-5 border-t border-ink/[0.07]" data-testid={`exp-highlight-${index}-${i}`}>
                                    <span className="mt-0.5 font-mono text-[11px] text-electric pt-1">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <div>
                                        <h4 className="font-display font-bold text-ink tracking-tight text-lg">{h.title}</h4>
                                        <p className="mt-2 text-[14.5px] leading-relaxed text-[#4A4742]">{h.body}</p>
                                    </div>
                                </div>
                            )}
                        </Reveal>
                    ))}
                </div>

                {job.onEngineModules && (
                    <Reveal>
                        <div className="mt-4 rounded-2xl border border-electric/25 bg-electric/[0.05] p-6">
                            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-electric font-semibold">
                                On the engine — config, not code
                            </p>
                            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4A4742]">{job.onEngineModules}</p>
                        </div>
                    </Reveal>
                )}
            </div>
        </article>
    </Reveal>
);

export default function Experience() {
    return (
        <section id="experience" data-testid="experience-section" className="relative py-20 sm:py-28 lg:py-32">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                <SectionHeading
                    index="03"
                    eyebrow="Professional Experience"
                    title={
                        <>
                            Where I've built — and <span className="font-serif italic font-medium text-electric">what it took</span>
                        </>
                    }
                    lede="Two roles, one thread: workflow engines, LLM-powered product features, and the systems that let software build itself."
                />
                <div className="mt-14 space-y-8">
                    {EXPERIENCE.map((job, i) => (
                        <ExpCard key={job.id} job={job} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}

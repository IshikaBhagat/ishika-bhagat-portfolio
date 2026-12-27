import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ArrowRight, Target, Wrench, User, TrendingUp } from "lucide-react";
import { Reveal, SectionHeading, EASE } from "@/components/Reveal";
import { CASE_STUDIES } from "@/data/portfolio";

const FlowChain = ({ flow, dark = false }) => (
    <div className="flex flex-wrap items-center gap-y-2">
        {flow.map((step, i) => (
            <span key={i} className="flex items-center">
                <span
                    className={`rounded-full px-3 py-1.5 font-mono text-[10.5px] tracking-wide ${
                        dark ? "bg-bone/[0.07] text-bone/80 border border-bone/10" : "bg-clay text-[#4A4742] border border-ink/[0.07]"
                    }`}
                >
                    {step}
                </span>
                {i < flow.length - 1 && <ArrowRight className="mx-1.5 h-3 w-3 text-electric shrink-0" />}
            </span>
        ))}
    </div>
);

const CaseCard = ({ study, open, onToggle }) => (
    <Reveal>
        <article
            data-testid={`project-card-${study.id}`}
            className={`rounded-3xl border overflow-hidden transition-all duration-300 ${
                open ? "border-ink/20 bg-white shadow-[0_24px_60px_rgba(20,19,17,0.09)]" : "border-ink/10 bg-white hover:border-electric/40"
            }`}
        >
            <button
                type="button"
                data-testid={`project-inspect-trigger-${study.id}`}
                onClick={onToggle}
                aria-expanded={open}
                className="w-full text-left p-7 sm:p-10"
            >
                <div className="flex items-start justify-between gap-6">
                    <div className="flex items-start gap-5 sm:gap-7">
                        <span className={`font-display font-extrabold text-3xl sm:text-5xl tracking-tight transition-colors duration-300 ${open ? "text-electric" : "text-ink/15"}`}>
                            {study.index}
                        </span>
                        <div>
                            <h3 className="font-display font-extrabold tracking-tight text-xl sm:text-3xl text-ink">
                                {study.title}
                            </h3>
                            <p className="mt-1.5 text-sm sm:text-base text-[#55524D]">{study.subtitle}</p>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {study.tech.map((t) => (
                                    <span key={t} className="rounded-full border border-ink/10 bg-bone px-3 py-1 font-mono text-[10.5px] text-[#55524D]">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                    <span
                        className={`shrink-0 inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 ${
                            open ? "bg-ink border-ink text-bone rotate-180" : "border-ink/15 text-ink"
                        }`}
                    >
                        <ChevronDown className="h-5 w-5" />
                    </span>
                </div>
            </button>

            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="overflow-hidden"
                    >
                        <div className="px-7 sm:px-10 pb-9 sm:pb-11 space-y-8">
                            <div className="grid lg:grid-cols-2 gap-7">
                                <div className="rounded-2xl bg-clay/70 border border-ink/[0.06] p-6">
                                    <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-electric font-semibold">
                                        <Target className="h-3.5 w-3.5" /> Problem
                                    </p>
                                    <p className="mt-3 text-[14.5px] leading-relaxed text-[#4A4742]">{study.problem}</p>
                                </div>
                                <div className="rounded-2xl bg-clay/70 border border-ink/[0.06] p-6">
                                    <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-electric font-semibold">
                                        <Wrench className="h-3.5 w-3.5" /> Engineering approach
                                    </p>
                                    <p className="mt-3 text-[14.5px] leading-relaxed text-[#4A4742]">{study.approach}</p>
                                </div>
                            </div>

                            <div className="rounded-2xl bg-ink p-6 sm:p-7 overflow-hidden" data-testid={`project-flow-${study.id}`}>
                                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-electric font-semibold mb-4">
                                    Architecture / workflow
                                </p>
                                <FlowChain flow={study.flow} dark />
                            </div>

                            <div className="grid lg:grid-cols-2 gap-7">
                                <div className="flex gap-4">
                                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-electric/10 text-electric">
                                        <User className="h-4 w-4" />
                                    </span>
                                    <div>
                                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#736E65] font-semibold">
                                            My contribution
                                        </p>
                                        <p className="mt-2 text-[14.5px] leading-relaxed text-[#4A4742]">{study.contribution}</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200/60">
                                        <TrendingUp className="h-4 w-4" />
                                    </span>
                                    <div>
                                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#736E65] font-semibold">
                                            Outcome
                                        </p>
                                        <p className="mt-2 text-[14.5px] leading-relaxed text-[#4A4742]">{study.outcome}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </article>
    </Reveal>
);

export default function CaseStudies() {
    const [open, setOpen] = useState(CASE_STUDIES[0].id);

    return (
        <section id="projects" data-testid="projects-section" className="relative py-20 sm:py-28 lg:py-32 bg-clay/50 border-y border-ink/[0.06]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                <SectionHeading
                    index="04"
                    eyebrow="Featured Engineering Work"
                    title={
                        <>
                            Case studies, not <span className="font-serif italic font-medium text-electric">screenshots</span>
                        </>
                    }
                    lede="Five systems from production — the problem, the engineering approach, the workflow, and what they made possible. No external links, no invented metrics: this is the work as it happened."
                />
                <div className="mt-14 space-y-5">
                    {CASE_STUDIES.map((study) => (
                        <CaseCard
                            key={study.id}
                            study={study}
                            open={open === study.id}
                            onToggle={() => setOpen(open === study.id ? null : study.id)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

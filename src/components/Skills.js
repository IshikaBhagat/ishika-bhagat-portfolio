import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Server, Database, Sparkles, Cloud, Wrench, Compass } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { SKILL_GROUPS } from "@/data/portfolio";

const ICONS = {
    code: Code2,
    server: Server,
    database: Database,
    sparkles: Sparkles,
    cloud: Cloud,
    wrench: Wrench,
    compass: Compass,
};

export default function Skills() {
    const [hovered, setHovered] = useState(null);

    return (
        <section id="skills" data-testid="skills-section" className="relative py-20 sm:py-28 lg:py-32 bg-clay/50 border-y border-ink/[0.06]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
                    <SectionHeading
                        index="02"
                        eyebrow="Technical Skills"
                        title={
                            <>
                                The stack I build with — <span className="font-serif italic font-medium text-electric">no percentages, just proof</span>
                            </>
                        }
                    />
                    <Reveal delay={0.1}>
                        <p className="max-w-sm text-sm leading-relaxed text-[#55524D] lg:text-right">
                            Grouped exactly as I use them day to day — from REST APIs and PostgreSQL to Claude skills
                            and multi-agent orchestration.
                        </p>
                    </Reveal>
                </div>

                <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {SKILL_GROUPS.map((group, i) => {
                        const Icon = ICONS[group.icon];
                        const featured = group.id === "ai";
                        return (
                            <Reveal
                                key={group.id}
                                delay={0.05 * i}
                                className={featured ? "md:col-span-2 lg:col-span-2" : ""}
                            >
                                <div
                                    data-testid={`skills-card-${group.id}`}
                                    onMouseEnter={() => setHovered(group.id)}
                                    onMouseLeave={() => setHovered(null)}
                                    className={`h-full rounded-2xl p-7 border transition-all duration-300 ${
                                        featured
                                            ? "bg-ink border-ink text-bone"
                                            : "bg-white border-ink/10 hover:border-electric/40 hover:shadow-[0_14px_40px_rgba(0,102,255,0.08)]"
                                    }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <span
                                                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${
                                                    featured ? "bg-electric/20 text-electric" : "bg-electric/10 text-electric"
                                                }`}
                                            >
                                                <Icon className="h-5 w-5" />
                                            </span>
                                            <h3 className={`font-display font-bold tracking-tight text-lg ${featured ? "text-bone" : "text-ink"}`}>
                                                {group.label}
                                            </h3>
                                        </div>
                                        <span className={`font-mono text-[10px] tracking-[0.18em] ${featured ? "text-bone/40" : "text-[#B8B3A8]"}`}>
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                    </div>
                                    <div className="mt-5 flex flex-wrap gap-2">
                                        {group.skills.map((skill) => (
                                            <span
                                                key={skill}
                                                data-testid="skill-badge-item"
                                                className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors duration-200 ${
                                                    featured
                                                        ? "bg-bone/[0.07] text-bone/85 border border-bone/10"
                                                        : "bg-bone text-ink border border-ink/10"
                                                } ${hovered === group.id ? (featured ? "border-electric/50 text-bone" : "border-electric/40") : ""}`}
                                            >
                                                <span className={`h-1 w-1 rounded-full mr-2 ${featured ? "bg-electric" : "bg-electric"}`} />
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </Reveal>
                        );
                    })}

                    <Reveal delay={0.3}>
                        <div className="h-full rounded-2xl border border-dashed border-ink/15 p-7 flex flex-col justify-center bg-transparent">
                            <p className="font-serif italic text-2xl text-ink leading-snug">
                                "New modules integrate through configuration, not custom code."
                            </p>
                            <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-[#736E65]">
                                — DESIGN PRINCIPLE, ESCALATION ENGINE
                            </p>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

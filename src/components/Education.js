import { GraduationCap, MapPin } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { EDUCATION } from "@/data/portfolio";

export default function Education() {
    return (
        <section id="education" data-testid="education-section" className="relative py-20 sm:py-28 lg:py-32">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                <SectionHeading
                    index="06"
                    eyebrow="Education"
                    title={
                        <>
                            Foundations, <span className="font-serif italic font-medium text-electric">formalised</span>
                        </>
                    }
                />
                <div className="mt-12 grid md:grid-cols-2 gap-5 max-w-4xl">
                    {EDUCATION.map((edu, i) => (
                        <Reveal key={edu.id} delay={0.08 * i}>
                            <div
                                data-testid={`edu-card-${edu.id}`}
                                className="group h-full rounded-3xl border border-ink/10 bg-white p-8 transition-all duration-300 hover:border-electric/40 hover:shadow-[0_16px_44px_rgba(0,102,255,0.08)]"
                            >
                                <div className="flex items-start justify-between">
                                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-electric/10 text-electric">
                                        <GraduationCap className="h-5 w-5" />
                                    </span>
                                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#736E65]">{edu.period}</span>
                                </div>
                                <h3 className="mt-6 font-display font-bold text-xl tracking-tight text-ink leading-snug">
                                    {edu.degree}
                                </h3>
                                <p className="mt-2 text-[15px] text-[#55524D]">{edu.school}</p>
                                <div className="mt-6 flex items-center justify-between border-t border-ink/[0.07] pt-5">
                                    <span className="font-mono text-sm font-semibold text-electric">{edu.grade}</span>
                                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#736E65]">
                                        <MapPin className="h-3 w-3" /> {edu.location}
                                    </span>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

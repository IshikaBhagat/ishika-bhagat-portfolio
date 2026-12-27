import { Reveal, SectionHeading } from "@/components/Reveal";
import { ABOUT_PARAGRAPHS, ABOUT_PILLARS, PROFILE } from "@/data/portfolio";
import { GraduationCap } from "lucide-react";

export default function About() {
    return (
        <section id="about" data-testid="about-section" className="relative py-20 sm:py-28 lg:py-32">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                <SectionHeading
                    index="01"
                    eyebrow="About"
                    title={
                        <>
                            Backend depth, shipped with{" "}
                            <span className="font-serif italic font-medium text-electric">AI leverage</span>
                        </>
                    }
                />

                <div className="mt-14 lg:mt-16 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    <div className="lg:col-span-4">
                        <Reveal>
                            <div className="group relative" data-testid="about-portrait">
                                <div className="absolute -inset-2.5 rounded-[22px] border border-ink/10" />
                                <div className="relative overflow-hidden rounded-[18px] aspect-[4/5] bg-clay">
                                    <img
                                        src={PROFILE.photoUrl}
                                        alt="Portrait of Ishika Bhagat"
                                        data-testid="about-portrait-image"
                                        loading="lazy"
                                        className="h-full w-full object-cover object-top grayscale-[35%] contrast-[1.03] transition-all duration-700 group-hover:grayscale-0"
                                    />
                                </div>
                                <div className="mt-5 flex items-center justify-between">
                                    <p className="font-mono text-[11px] tracking-[0.14em] text-[#736E65]">
                                        FIG. 01 — THE ENGINEER
                                    </p>
                                    <p className="font-mono text-[11px] text-[#736E65]">SURAT · IN</p>
                                </div>
                            </div>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <div className="mt-8 rounded-2xl border border-ink/10 bg-white p-6">
                                <div className="flex items-center gap-3">
                                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-electric/10 text-electric">
                                        <GraduationCap className="h-5 w-5" />
                                    </span>
                                    <p className="font-display font-bold text-ink">MCA · VIT Vellore</p>
                                </div>
                                <p className="mt-3 text-sm leading-relaxed text-[#55524D]">
                                    Master of Computer Applications, 2024—2026 · CGPA 9.13
                                </p>
                            </div>
                        </Reveal>
                    </div>

                    <div className="lg:col-span-8">
                        <div className="space-y-6">
                            {ABOUT_PARAGRAPHS.map((p, i) => (
                                <Reveal key={i} delay={0.06 * i}>
                                    <p className={`leading-[1.85] text-[#4A4742] ${i === 0 ? "text-lg sm:text-xl" : "text-base sm:text-lg"}`}>
                                        {i === 0 ? (
                                            <>
                                                <span className="font-serif italic text-2xl sm:text-3xl text-ink mr-1">
                                                    {p.slice(0, 2)}
                                                </span>
                                                {p.slice(2)}
                                            </>
                                        ) : (
                                            p
                                        )}
                                    </p>
                                </Reveal>
                            ))}
                        </div>

                        <div className="mt-12 grid sm:grid-cols-2 gap-4">
                            {ABOUT_PILLARS.map((pillar, i) => (
                                <Reveal key={pillar.title} delay={0.08 * i}>
                                    <div
                                        data-testid={`about-pillar-${i}`}
                                        className="group h-full rounded-2xl border border-ink/10 bg-white p-6 transition-all duration-300 hover:border-electric/40 hover:shadow-[0_14px_40px_rgba(0,102,255,0.08)]"
                                    >
                                        <p className="font-mono text-[10px] tracking-[0.2em] text-electric">
                                            {String(i + 1).padStart(2, "0")}
                                        </p>
                                        <h3 className="mt-3 font-display font-bold text-ink text-lg tracking-tight">
                                            {pillar.title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-relaxed text-[#55524D]">{pillar.body}</p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

import { motion } from "framer-motion";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { JOURNEY_STOPS } from "@/data/portfolio";

const SKIN = "#E5B07E";
const HAIR = "#2A2118";

const SchoolGirl = ({ x, y }) => (
    <g transform={`translate(${x}, ${y})`}>
        <rect x="-10" y="16" width="8" height="17" rx="3.5" fill="#0066FF" />
        <rect x="-7" y="14" width="14" height="21" rx="7" fill="#3D3A34" />
        <circle cx="0" cy="6" r="8" fill={SKIN} />
        <path d="M-8 6 a8 8 0 0 1 16 0 l-1.2 -5.2 a7.2 7.2 0 0 0 -13.6 0 z" fill={HAIR} />
        <rect x="-8.4" y="4" width="2.6" height="9" rx="1.3" fill={HAIR} />
        <rect x="5.8" y="4" width="2.6" height="9" rx="1.3" fill={HAIR} />
        <rect x="-5" y="35" width="4" height="10" rx="1.8" fill="#2A2118" />
        <rect x="1.5" y="35" width="4" height="10" rx="1.8" fill="#2A2118" />
    </g>
);

const Student = ({ x, y }) => (
    <g transform={`translate(${x}, ${y})`}>
        <circle cx="0" cy="-3.5" r="3.4" fill={HAIR} />
        <rect x="-8" y="15" width="16" height="21" rx="7" fill="#57534E" />
        <circle cx="0" cy="6" r="8" fill={SKIN} />
        <path d="M-8 6 a8 8 0 0 1 16 0 l-1.2 -5.2 a7.2 7.2 0 0 0 -13.6 0 z" fill={HAIR} />
        <rect x="-8.4" y="4" width="2.6" height="10" rx="1.3" fill={HAIR} />
        <rect x="5.8" y="4" width="2.6" height="10" rx="1.3" fill={HAIR} />
        <rect x="-9" y="18" width="9" height="7" rx="1.6" fill="#0066FF" />
        <rect x="-8.4" y="19.5" width="7.8" height="1.4" fill="#F8F7F4" opacity="0.85" />
        <rect x="-2" y="18" width="9" height="7" rx="1.6" fill="#F0EDE6" />
        <rect x="-1.4" y="19.5" width="7.8" height="1.4" fill="#0066FF" opacity="0.7" />
        <rect x="-5" y="36" width="4" height="9" rx="1.8" fill="#2A2118" />
        <rect x="1.5" y="36" width="4" height="9" rx="1.8" fill="#2A2118" />
    </g>
);

const Professional = ({ x, y }) => (
    <g transform={`translate(${x}, ${y})`}>
        <rect x="-8.5" y="14" width="17" height="23" rx="7.5" fill="#141311" />
        <path d="M-3 14 L0 19 L3 14" stroke="#F8F7F4" strokeWidth="1.4" fill="none" />
        <circle cx="0" cy="6" r="8" fill={SKIN} />
        <path d="M-8 6 a8 8 0 0 1 16 0 l-1.2 -5.2 a7.2 7.2 0 0 0 -13.6 0 z" fill={HAIR} />
        <rect x="-8.4" y="4" width="2.6" height="13" rx="1.3" fill={HAIR} />
        <rect x="5.8" y="4" width="2.6" height="13" rx="1.3" fill={HAIR} />
        <path d="M8.5 17 L8.5 30" stroke="#2A2118" strokeWidth="1.4" />
        <rect x="6" y="29" width="9.5" height="8" rx="2.4" fill="#0066FF" />
        <rect x="7.4" y="26.5" width="6.7" height="4" rx="1.8" fill="none" stroke="#2A2118" strokeWidth="1.3" />
        <rect x="-5" y="37" width="4" height="9" rx="1.8" fill="#2A2118" />
        <rect x="1.5" y="37" width="4" height="9" rx="1.8" fill="#2A2118" />
    </g>
);

const Pin = ({ x, y, active }) => (
    <g transform={`translate(${x}, ${y})`}>
        <path d="M0 0 C -6 -8 -9 -11 -9 -16 a9 9 0 1 1 18 0 C 9 -11 6 -8 0 0 Z" fill={active ? "#0066FF" : "#141311"} />
        <circle cx="0" cy="-16" r="3.4" fill="#F8F7F4" />
    </g>
);

export default function TravelJourney() {
    const W = 1240;
    const H = 348;
    const stopsX = [70, 245, 420, 595, 775, 955, 1145];
    const stopsY = [232, 138, 226, 128, 214, 118, 202];
    const road = `M 18 252 C 40 248, 50 234, 70 232 S 200 145, 245 138 S 380 232, 420 226 S 560 133, 595 128 S 740 220, 775 214 S 920 122, 955 118 S 1110 206, 1145 202`;

    return (
        <section id="journey" data-testid="travel-journey-section" className="relative py-16 sm:py-20">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                <Reveal>
                    <div className="flex items-center gap-3">
                        <span className="font-mono text-xs tracking-[0.22em] text-electric">07</span>
                        <span className="h-px w-10 bg-ink/20" />
                        <span className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">
                            The route so far
                        </span>
                    </div>
                    <h2 className="mt-4 font-display font-bold tracking-tight text-2xl sm:text-3xl text-ink">
                        One engineer, <span className="font-serif italic font-medium text-electric">seven stops</span>
                    </h2>
                </Reveal>

                <Reveal delay={0.1}>
                    <div className="mt-8 overflow-x-auto rounded-3xl border border-ink/[0.08] bg-clay/40" data-testid="journey-dashed-road-svg">
                        <svg viewBox={`0 0 ${W} ${H}`} className="min-w-[980px] w-full" role="img" aria-label="Winding road route from Bhagalpur to Surat">
                            <path d={road} fill="none" stroke="#141311" strokeWidth="2.4" strokeDasharray="7 9" strokeLinecap="round" opacity="0.75" />
                            <path d={road} fill="none" stroke="#0066FF" strokeWidth="2.4" strokeDasharray="2 46" strokeLinecap="round" className="animate-dash-flow" opacity="0.9" />

                            {JOURNEY_STOPS.map((stop, i) => {
                                const active = i === JOURNEY_STOPS.length - 1;
                                const below = stopsY[i] < 180;
                                return (
                                    <g key={stop.id} data-testid={`journey-milestone-${stop.id}`}>
                                        <Pin x={stopsX[i]} y={stopsY[i] - 14} active={active} />
                                        <circle cx={stopsX[i]} cy={stopsY[i]} r="4" fill={active ? "#0066FF" : "#141311"} />
                                        <text
                                            x={stopsX[i]}
                                            y={below ? stopsY[i] + 34 : stopsY[i] - 52}
                                            textAnchor="middle"
                                            fontSize="13.5"
                                            fontWeight="700"
                                            fill="#141311"
                                            fontFamily="Syne, sans-serif"
                                        >
                                            {stop.city}
                                        </text>
                                        <text
                                            x={stopsX[i]}
                                            y={below ? stopsY[i] + 50 : stopsY[i] - 37}
                                            textAnchor="middle"
                                            fontSize="10"
                                            fill="#736E65"
                                            fontFamily="'IBM Plex Mono', monospace"
                                        >
                                            {stop.label}
                                        </text>
                                    </g>
                                );
                            })}

                            <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}>
                                <SchoolGirl x={42} y={258} />
                            </motion.g>
                            <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}>
                                <Student x={505} y={266} />
                            </motion.g>
                            <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}>
                                <Professional x={1202} y={238} />
                            </motion.g>
                            <text x={96} y={330} fontSize="10" fill="#8A847A" fontFamily="'IBM Plex Mono', monospace" textAnchor="middle">
                                SCHOOL BACKPACK
                            </text>
                            <text x={505} y={330} fontSize="10" fill="#8A847A" fontFamily="'IBM Plex Mono', monospace" textAnchor="middle">
                                BOOKS & MCA
                            </text>
                            <text x={1152} y={330} fontSize="10" fill="#0066FF" fontFamily="'IBM Plex Mono', monospace" textAnchor="middle">
                                LAPTOP BAG · SDE I
                            </text>
                        </svg>
                    </div>
                    <p className="mt-4 font-mono text-[11px] text-[#8A847A] text-center" data-testid="journey-character-avatar">
                        Bhagalpur → Bokaro → Dehradun → Vellore → Jaipur → Surat — same person, progressively more
                        compile errors survived.
                    </p>
                </Reveal>
            </div>
        </section>
    );
}

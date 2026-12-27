import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { AGENT_TREE } from "@/data/portfolio";

const W = 860;
const MASTER = { x: W / 2, y: 52 };
const SUP = { x: W / 2, y: 190 };
const WORKER_Y = 372;
const workerXs = [92, 254, 416, 578, 740];

const supPath = `M ${MASTER.x} ${MASTER.y + 62} C ${MASTER.x} ${SUP.y - 55}, ${SUP.x} ${SUP.y - 50}, ${SUP.x} ${SUP.y}`;
const workerPaths = workerXs.map(
    (x, i) => `M ${SUP.x} ${SUP.y + 62} C ${SUP.x} ${SUP.y + 90}, ${x} ${WORKER_Y - 80}, ${x} ${WORKER_Y}`
);

const NodeCard = ({ x, y, w, node, selected, onSelect, testid, accent = false }) => {
    const isWorker = w <= 160;
    return (
        <g
            transform={`translate(${x - w / 2}, ${y})`}
            onClick={() => onSelect(node.id)}
            className="cursor-pointer"
            data-testid={testid}
        >
            <rect
                width={w}
                height={68}
                rx={14}
                fill={accent ? "#0066FF" : "#1D1C19"}
                stroke={selected ? "#0066FF" : "rgba(248,247,244,0.18)"}
                strokeWidth={selected ? 2 : 1}
                className="transition-all duration-300"
            />
            {isWorker ? (
                <>
                    <text x={14} y={28} fill="#F8F7F4" fontSize="11" fontWeight="700" fontFamily="Syne, sans-serif">
                        {node.name}
                    </text>
                    <rect x={14} y={38} width={44} height={17} rx={8.5} fill="rgba(0,102,255,0.16)" />
                    <text x={36} y={50} fill="#4D94FF" fontSize="9" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace">
                        {node.model}
                    </text>
                    <circle cx={w - 20} cy={46} r="4" fill={selected ? "#0066FF" : "rgba(248,247,244,0.25)"} className="transition-all duration-300" />
                </>
            ) : (
                <>
                    <text x={18} y={30} fill={accent ? "#FFFFFF" : "#F8F7F4"} fontSize="14.5" fontWeight="700" fontFamily="Syne, sans-serif">
                        {node.name}
                    </text>
                    <text x={18} y={50} fill={accent ? "rgba(255,255,255,0.8)" : "rgba(248,247,244,0.55)"} fontSize="10" fontFamily="'IBM Plex Mono', monospace">
                        {node.role ? node.role.split("·")[0].trim() : node.detail}
                    </text>
                    <rect x={w - 62} y={16} width={44} height={20} rx={10} fill={accent ? "rgba(255,255,255,0.2)" : "rgba(0,102,255,0.16)"} />
                    <text x={w - 40} y={30} fill={accent ? "#FFFFFF" : "#4D94FF"} fontSize="10" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace">
                        {node.model}
                    </text>
                </>
            )}
        </g>
    );
};

export default function MultiAgentArchitecture() {
    const [selected, setSelected] = useState("master");
    const all = [AGENT_TREE.master, AGENT_TREE.supervisor, ...AGENT_TREE.workers];
    const current = all.find((a) => a.id === selected) || AGENT_TREE.master;

    return (
        <section id="architecture" data-testid="architecture-section" className="relative py-20 sm:py-28 lg:py-32 bg-ink text-bone overflow-hidden">
            <div className="absolute inset-0 bg-blueprint-fine" />
            <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[700px] rounded-full bg-electric/[0.07] blur-[120px]" />

            <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                <SectionHeading
                    index="05"
                    eyebrow="AI Engineering — Special Section"
                    dark
                    title={
                        <>
                            Hierarchical multi-agent <span className="font-serif italic font-medium text-electric">orchestration</span>
                        </>
                    }
                    lede="Not AI-assisted coding — an orchestration layer. A Master Agent decomposes work, a Supervisor Agent dispatches and gates it, and five specialised agents develop in parallel across isolated Git worktrees. Click any node to inspect it."
                />

                <div className="mt-14 grid lg:grid-cols-12 gap-8 items-start">
                    <Reveal className="lg:col-span-8">
                        <div className="rounded-3xl border border-bone/10 bg-[#181714]/80 backdrop-blur p-4 sm:p-8 overflow-x-auto" data-testid="multi-agent-diagram-svg">
                            <svg viewBox={`0 0 ${W} 470`} className="min-w-[640px] w-full" role="img" aria-label="Multi-agent orchestration architecture diagram">
                                <defs>
                                    <marker id="arrowhead" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
                                        <path d="M0,0 L7,3.5 L0,7" fill="none" stroke="rgba(0,102,255,0.7)" strokeWidth="1.4" />
                                    </marker>
                                </defs>

                                {workerPaths.map((p, i) => (
                                    <path
                                        key={i}
                                        d={p}
                                        fill="none"
                                        stroke={current.id === AGENT_TREE.workers[i].id ? "#0066FF" : "rgba(248,247,244,0.22)"}
                                        strokeWidth={current.id === AGENT_TREE.workers[i].id ? 1.8 : 1.2}
                                        strokeDasharray="5 7"
                                        markerEnd="url(#arrowhead)"
                                        className="transition-all duration-300"
                                    />
                                ))}
                                {workerPaths.map((p, i) => (
                                    <circle key={`pulse-${i}`} r="3" fill="#0066FF" opacity="0.9">
                                        <animateMotion dur="2.6s" begin={`${i * 0.42}s`} repeatCount="indefinite" path={p} />
                                    </circle>
                                ))}

                                <path d={supPath} fill="none" stroke="rgba(248,247,244,0.35)" strokeWidth="1.4" strokeDasharray="5 7" markerEnd="url(#arrowhead)" />
                                <circle r="3.4" fill="#0066FF">
                                    <animateMotion dur="2s" repeatCount="indefinite" path={supPath} />
                                </circle>

                                <NodeCard x={MASTER.x} y={MASTER.y} w={230} node={AGENT_TREE.master} selected={current.id === "master"} onSelect={setSelected} testid="arch-node-master-agent" accent />
                                <NodeCard x={SUP.x} y={SUP.y} w={230} node={AGENT_TREE.supervisor} selected={current.id === "supervisor"} onSelect={setSelected} testid="arch-node-supervisor-agent" />

                                <text x={MASTER.x + 130} y={MASTER.y + 34} fill="rgba(248,247,244,0.45)" fontSize="10" fontFamily="'IBM Plex Mono', monospace">
                                    decompose · isolate context
                                </text>
                                <text x={SUP.x + 130} y={SUP.y + 34} fill="rgba(248,247,244,0.45)" fontSize="10" fontFamily="'IBM Plex Mono', monospace">
                                    dispatch · verify · gate
                                </text>

                                {AGENT_TREE.workers.map((w, i) => (
                                    <NodeCard key={w.id} x={workerXs[i]} y={WORKER_Y} w={150} node={w} selected={current.id === w.id} onSelect={setSelected} testid={`arch-node-worker-${w.id}`} />
                                ))}

                                <text x={W / 2} y={WORKER_Y + 96} fill="rgba(248,247,244,0.5)" fontSize="11" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace">
                                    5 specialised agents · parallel execution · isolated Git worktrees · independent context windows
                                </text>
                            </svg>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-2.5">
                            {["Isolated Git worktrees", "Independent context windows", "Inter-agent communication", "Parallel development", "Token-efficient routing"].map((chip) => (
                                <span key={chip} className="rounded-full border border-bone/15 bg-bone/[0.04] px-4 py-2 font-mono text-[11px] text-bone/75">
                                    {chip}
                                </span>
                            ))}
                        </div>
                    </Reveal>

                    <Reveal delay={0.12} className="lg:col-span-4">
                        <div className="rounded-3xl border border-bone/10 bg-[#181714]/80 backdrop-blur p-7" data-testid="arch-inspector-panel">
                            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-electric font-semibold">Node inspector</p>
                            <motion.div key={current.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
                                <h3 className="mt-4 font-display font-bold text-2xl tracking-tight">{current.name}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-bone/70">{current.detail}</p>
                                <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-electric/15 border border-electric/30 px-4 py-1.5">
                                    <span className="h-1.5 w-1.5 rounded-full bg-electric animate-pulse" />
                                    <span className="font-mono text-[11px] text-[#7FB0FF]">ROUTED MODEL · {current.model}</span>
                                </div>
                            </motion.div>

                            <div className="mt-8 border-t border-bone/10 pt-6">
                                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/50">Task-based model routing</p>
                                <div className="mt-4 space-y-3.5">
                                    {AGENT_TREE.routing.map((r) => (
                                        <div key={r.model} className="flex items-start gap-3">
                                            <span className="shrink-0 rounded-md bg-bone/[0.07] px-2.5 py-1 font-mono text-[11px] text-bone w-[72px] text-center">
                                                {r.model}
                                            </span>
                                            <p className="text-[12.5px] leading-relaxed text-bone/65">{r.use}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

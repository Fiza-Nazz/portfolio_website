'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import {
    Terminal,
    Briefcase,
    Activity,
    Layers,
    Zap,
    Fingerprint,
    Command,
    ArrowUpRight,
    Shield,
    Box,
    Clock,
    User,
    Workflow,
    Database,
    Cpu,
    ChevronRight,
    Search
} from 'lucide-react';

const experiences = [
    {
        id: "ARCH-01",
        role: "Full-Stack Developer",
        company: "FREELANCE / REMOTE",
        period: "2023 — PRESENT",
        intel: "Developed and deployed 15+ production-ready web applications using Next.js, React.js, Node.js, TypeScript, and Python with scalable architecture.",
        tech: ["Next.js", "Node.js", "Python", "TS"],
        code: "0xDE_PROD_15",
        status: "LIVE_SYNC",
        icon: Database
    },
    {
        id: "ARCH-02",
        role: "Agentic AI Developer",
        company: "PROJECTS & GOVERNOR IT",
        period: "2024 — PRESENT",
        intel: "Architecting and deploying AI-driven solutions using OpenAI Agents SDK, LLM models, and n8n automation workflows for high-complexity systems.",
        tech: ["OpenAI", "n8n", "AI Agents", "LLMs"],
        code: "1x1A_AGENT_AI",
        status: "ACTIVE_NODE",
        icon: Cpu
    },
    {
        id: "ARCH-03",
        role: "Student Leader",
        company: "GOVERNOR HOUSE, KARACHI",
        period: "2023 — PRESENT",
        intel: "Leading technical clusters in Full-Stack Development and AI initiatives. Orchestrating research and deployment protocols for scaling emerging tech nodes.",
        tech: ["Leadership", "Cloud", "Agentic AI"],
        code: "0x4F_CLUSTER_V5",
        status: "OPERATIONAL",
        icon: Shield
    },
    {
        id: "ARCH-04",
        role: "Frontend Intern",
        company: "QBS CO. PVT. LTD.",
        period: " 2025",
        intel: "Completed intensive 6-week frontend internship, delivering 10+ UI/UX components with responsive design and modern optimized practices.",
        tech: ["React", "React-Native", "Nextjs"],
        code: "0x88_UI_NODE",
        status: "COMPLETED",
        icon: Workflow
    }
];

export default function Experience() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section id="experience" className="py-24 relative bg-black min-h-screen overflow-hidden px-6 lg:px-12">
            {/* Ambient Background Layer */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_0%,transparent_70%)]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-white/[0.01] uppercase italic tracking-[1em] select-none whitespace-nowrap">
                    HISTORY
                </div>
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }}
                />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header HUD */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8 pb-12 border-b border-white/5">
                    <div className="space-y-4">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-3 text-white/30 font-mono text-[8px] tracking-[0.8em] uppercase px-4 py-1.5 bg-white/[0.02] border border-white/5 rounded-full"
                        >
                            <Fingerprint size={12} className="text-white/40" /> Career_Data_Sync
                        </motion.div>
                        <h2 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter leading-tight">
                            Experience <span className="text-white/20">Modules.</span>
                        </h2>
                    </div>
                    <div className="hidden lg:flex flex-col items-end gap-2 opacity-20">
                        <div className="flex gap-1 items-end h-6">
                            {[2, 5, 3, 8, 4].map((h, i) => (
                                <motion.div
                                    key={i}
                                    animate={{ height: [h * 2, h * 4, h * 2] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                                    className="w-1 bg-white"
                                />
                            ))}
                        </div>
                        <span className="text-[7px] font-mono text-white/40 uppercase tracking-[0.4em] font-black">Archive_v15.0</span>
                    </div>
                </div>

                {/* Main Interface Core */}
                <div className="grid lg:grid-cols-12 gap-px bg-white/5 border border-white/5 rounded-[3rem] overflow-hidden shadow-2xl">

                    {/* Index Panel (Left) */}
                    <div className="lg:col-span-4 bg-[#030303] flex flex-col">
                        <div className="p-8 border-b border-white/5 flex items-center justify-between">
                            <span className="text-[10px] font-mono text-white/20 uppercase tracking-[0.3em] font-black">Memory_Index</span>
                            <Layers size={14} className="text-white/10" />
                        </div>
                        <div className="flex-1">
                            {experiences.map((exp, i) => (
                                <button
                                    key={exp.id}
                                    onClick={() => setActiveIndex(i)}
                                    className={`w-full group relative text-left p-8 border-b border-white/5 transition-all duration-500 ${activeIndex === i ? 'bg-white/[0.03]' : 'hover:bg-white/[0.01]'}`}
                                >
                                    {activeIndex === i && (
                                        <motion.div
                                            layoutId="active_indicator"
                                            className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-3/4 bg-white shadow-[0_0_15px_white]"
                                        />
                                    )}
                                    <div className="flex items-center gap-6">
                                        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-500 ${activeIndex === i ? 'bg-white text-black border-white' : 'bg-white/5 border-white/10 text-white/20 group-hover:text-white/40'}`}>
                                            <exp.icon size={18} />
                                        </div>
                                        <div className="space-y-1">
                                            <p className={`text-[10px] font-mono uppercase tracking-widest font-black transition-colors ${activeIndex === i ? 'text-white' : 'text-white/20'}`}>[{exp.id}]</p>
                                            <h3 className={`text-sm font-black italic uppercase tracking-widest transition-colors ${activeIndex === i ? 'text-white' : 'text-white/40 group-hover:text-white/60'}`}>{exp.company}</h3>
                                        </div>
                                    </div>
                                    <ChevronRight size={14} className={`absolute right-8 top-1/2 -translate-y-1/2 transition-all duration-500 ${activeIndex === i ? 'opacity-100 translate-x-0 text-white' : 'opacity-0 -translate-x-4'}`} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Data Detail Core (Right) */}
                    <div className="lg:col-span-8 bg-[#050505] relative min-h-[500px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                className="absolute inset-0 p-8 lg:p-16 flex flex-col justify-between"
                            >
                                <div className="space-y-12">
                                    <div className="space-y-6">
                                        <div className="flex items-center gap-4">
                                            <div className="h-[1px] w-8 bg-white" />
                                            <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.5em] font-black">Metadata_Stream</span>
                                        </div>
                                        <div className="space-y-2">
                                            <h4 className="text-4xl lg:text-6xl font-black text-white italic uppercase tracking-tighter leading-none">
                                                {experiences[activeIndex].role}
                                            </h4>
                                            <p className="text-xl font-black text-white/20 italic uppercase tracking-[0.1em]">{experiences[activeIndex].period}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="flex items-center gap-3">
                                            <Terminal size={14} className="text-white/20" />
                                            <span className="text-[8px] font-mono text-white/20 uppercase tracking-[0.4em] font-black">Process_Intelligence_Log</span>
                                        </div>
                                        <p className="text-lg lg:text-2xl font-medium text-white/40 leading-relaxed italic border-l border-white/5 pl-8 max-w-2xl group-hover:text-white/60 transition-colors">
                                            &quot;{experiences[activeIndex].intel}&quot;
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-3">
                                        {experiences[activeIndex].tech.map((t) => (
                                            <span key={t} className="px-5 py-2 rounded-full bg-white/5 border border-white/5 text-[9px] font-mono text-white/40 uppercase tracking-widest font-black flex items-center gap-3 hover:bg-white hover:text-black hover:border-white transition-all cursor-crosshair">
                                                <div className="w-1 h-1 rounded-full bg-current" />
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 opacity-20">
                                    <div className="flex items-center gap-8">
                                        <div className="space-y-1">
                                            <p className="text-[6px] font-mono text-white uppercase font-black tracking-widest leading-none">Access_Code</p>
                                            <p className="text-[10px] font-mono text-white italic uppercase font-black">{experiences[activeIndex].code}</p>
                                        </div>
                                        <div className="h-8 w-px bg-white/10" />
                                        <div className="space-y-1">
                                            <p className="text-[6px] font-mono text-white uppercase font-black tracking-widest leading-none">Link_Status</p>
                                            <p className="text-[10px] font-mono text-white italic uppercase font-black">{experiences[activeIndex].status}</p>
                                        </div>
                                    </div>
                                    <motion.button
                                        whileHover={{ scale: 1.05, x: 5 }}
                                        className="px-8 py-3 rounded-xl bg-white text-black text-[10px] font-black uppercase tracking-[0.4em] flex items-center gap-3 transition-all"
                                    >
                                        Sync_Node <ArrowUpRight size={14} />
                                    </motion.button>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Visual Decorative Overlay */}
                        <div className="absolute inset-0 pointer-events-none">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.01] blur-[80px] rounded-full" />
                            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_2px,3px_100%]" />
                        </div>
                    </div>
                </div>

                {/* Footer Technical HUD */}
                <div className="mt-12 pt-8 border-t border-white/5 flex items-center justify-between opacity-10">
                    <div className="flex items-center gap-6">
                        <Activity size={12} className="text-white animate-pulse" />
                        <span className="text-[8px] font-mono text-white uppercase tracking-[0.6em] font-black">History_Buffer_Overflow_Prevented // Mode_Standby</span>
                    </div>
                    <div className="flex gap-2">
                        {[1, 1, 0.4].map((x, i) => <div key={i} className="w-10 h-[1px] bg-white" style={{ opacity: x }} />)}
                    </div>
                </div>
            </div>
        </section>
    );
}

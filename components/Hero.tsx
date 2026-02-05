'use client';

import { motion } from 'framer-motion';
import {
    ChevronRight,
    Terminal,
    Zap,
    Command,
    ArrowUpRight,
    Activity,
    Shield,
    Box,
    Cpu,
    Globe,
    Code2,
    Fingerprint,
    Workflow,
    Search
} from 'lucide-react';
import Scene3D from '@/components/Scene3D';

export default function Hero() {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative bg-black overflow-hidden pt-20">
            {/* Background Architecture */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_0%,transparent_80%)]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-black text-white/[0.01] uppercase italic tracking-tighter select-none whitespace-nowrap">
                    FN.OS
                </div>
                {/* Thin HUD Scanlines */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '100% 4px' }}
                />
            </div>

            <div className="max-w-7xl mx-auto px-8 relative z-10 w-full grid lg:grid-cols-12 gap-16 items-center">

                {/* Content Side */}
                <div className="lg:col-span-7 space-y-12">
                    <div className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-4 px-3 py-1 rounded-full border border-white/5 bg-white/[0.02] backdrop-blur-xl"
                        >
                            <div className="h-1 w-1 rounded-full bg-white animate-pulse shadow-[0_0_8px_white]" />
                            <span className="text-[7px] font-mono font-black text-white/40 tracking-[0.6em] uppercase">Status: Core_Online_v15.0.2</span>
                        </motion.div>

                        <div className="space-y-4">
                            <motion.h1
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight uppercase italic"
                            >
                                Fiza <br />
                                <span className="text-white/20">Nazz.</span>
                            </motion.h1>
                            <div className="h-[1px] w-16 bg-gradient-to-r from-white/40 to-transparent" />
                        </div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-lg md:text-xl text-white/40 font-medium max-w-xl leading-tight italic uppercase tracking-tighter"
                        >
                            Architecting <span className="text-white">autonomous</span> AI ecosystems & <span className="text-white">high-fidelity</span> full-stack solutions. Engineering the boundary of intelligence.
                        </motion.p>
                    </div>

                    {/* Compact Metadata HUD */}
                    <div className="grid grid-cols-3 gap-12 py-10 border-y border-white/5">
                        {[
                            { label: 'Latency', val: '0.04ms' },
                            { label: 'Uptime', val: '99.9%' },
                            { label: 'Nodes', val: '15_PROD' }
                        ].map((stat, i) => (
                            <div key={i} className="space-y-2">
                                <p className="text-[7px] font-mono font-black text-white/10 uppercase tracking-[0.4em] leading-none">[{stat.label}]</p>
                                <p className="text-sm font-black text-white italic tracking-tighter uppercase leading-none">{stat.val}</p>
                            </div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-wrap items-center gap-6"
                    >
                        <motion.button
                            whileHover={{ scale: 1.05, x: 5 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                            className="px-6 py-3.5 rounded-xl bg-white text-black font-black text-[8px] uppercase tracking-[0.4em] flex items-center gap-4 transition-all shadow-[0_0_40px_rgba(255,255,255,0.1)]"
                        >
                            Initiate_Sequence <ChevronRight size={12} />
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.05)' }}
                            onClick={() => window.open('https://www.linkedin.com/in/fiza-nazz-765241355/', '_blank')}
                            className="px-6 py-3.5 rounded-xl border border-white/10 text-white/40 font-black text-[8px] uppercase tracking-[0.4em] flex items-center gap-4 hover:text-white transition-all"
                        >
                            Connect_Auth <Fingerprint size={14} />
                        </motion.button>
                    </motion.div>
                </div>

                {/* 3D Visual Side */}
                <div className="lg:col-span-5 relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        className="relative aspect-square w-full"
                    >
                        {/* Decorative Cycles */}
                        <div className="absolute inset-0 border border-white/5 rounded-full animate-pulse" />
                        <div className="absolute inset-12 border border-white/5 rounded-full animate-[spin_30s_linear_infinite]"
                            style={{ borderStyle: 'dotted' }}
                        />

                        <div className="relative w-full h-full z-10 scale-100 opacity-80">
                            <Scene3D />
                        </div>

                        {/* HUD Elements */}
                        <div className="absolute -top-4 -right-4 p-4 opacity-20">
                            <Activity size={16} className="text-white animate-pulse" />
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Float HUD Element */}
            <div className="absolute left-8 bottom-8 flex items-center gap-8 opacity-10 hidden md:flex">
                <div className="flex gap-1">
                    {[2, 6, 4, 1, 5].map((h, i) => (
                        <div key={i} className="w-1 bg-white rounded-full" style={{ height: h * 2 }} />
                    ))}
                </div>
                <span className="text-[7px] font-mono text-white uppercase tracking-[0.5em] font-black">Link_Layer_Active</span>
            </div>
        </section>
    );
}

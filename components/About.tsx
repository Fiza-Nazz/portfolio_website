'use client';

import { motion } from 'framer-motion';
import {
    Cpu,
    Globe,
    Activity,
    Shapes,
    Code2,
    BookOpen,
    Award,
    Fingerprint,
    Search,
    User,
    Command,
    Terminal,
    GraduationCap,
    Lightbulb,
    Target
} from 'lucide-react';

export default function About() {
    return (
        <section id="about" className="py-24 relative bg-black overflow-hidden">
            {/* Background Architecture */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-white/[0.01] uppercase italic tracking-[1em] select-none whitespace-nowrap">
                    IDENTITY
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-8 relative z-10 w-full">
                {/* Header HUD */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8 pb-8 border-b border-white/5">
                    <div className="space-y-4">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-3 text-white/30 font-mono text-[7px] tracking-[0.8em] uppercase"
                        >
                            <Fingerprint size={12} className="text-white/40" /> Profile_Archive_v15
                        </motion.div>
                        <h2 className="text-4xl md:text-5xl font-black text-white italic uppercase tracking-tighter leading-none">
                            Identity <span className="text-white/20">Protocols.</span>
                        </h2>
                    </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-16 items-start">
                    {/* Visual Asset: Ultra-Sharp Identity Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="lg:col-span-4 relative group w-full"
                    >
                        <div className="relative aspect-[3/4.5] rounded-[2rem] border border-white/10 bg-[#050505] overflow-hidden flex flex-col p-8 justify-between shadow-2xl">
                            {/* HUD Grid Overlay */}
                            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                                style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)', backgroundSize: '15px 15px' }}
                            />

                            <div className="flex justify-between items-start relative z-10">
                                <div className="space-y-1">
                                    <div className="w-8 h-[1px] bg-white shadow-[0_0_8px_white]" />
                                    <p className="text-[6px] font-mono text-white/40 uppercase tracking-widest font-black">Subject_ARC_001</p>
                                </div>
                                <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                                    <Target size={14} className="text-white/40" />
                                </div>
                            </div>

                            <div className="space-y-8 relative z-10">
                                <div className="space-y-1">
                                    <h3 className="text-3xl lg:text-4xl font-black text-white italic tracking-tighter uppercase leading-none">
                                        Fiza <br /> <span className="text-white/20">Nazz.</span>
                                    </h3>
                                    <p className="text-[7px] font-mono text-white/40 uppercase tracking-[0.3em] font-black border-l border-white/20 pl-4 mt-2">Full-Stack & AI Engineer</p>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                                        <p className="text-[6px] font-mono text-white/20 uppercase font-black tracking-widest">Experience</p>
                                        <p className="text-xs font-black text-white italic font-mono uppercase tracking-tighter">3.0YRS+</p>
                                    </div>
                                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                                        <p className="text-[6px] font-mono text-white/20 uppercase font-black tracking-widest">Base_Node</p>
                                        <p className="text-xs font-black text-white italic font-mono uppercase tracking-tighter">KARACHI.PK</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Content Aspect: High-Standard Intelligence */}
                    <div className="lg:col-span-8 flex flex-col gap-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="space-y-6"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-1 h-1 rounded-full bg-white shadow-[0_0_8px_white]" />
                                <h4 className="text-[7px] font-mono text-white/20 uppercase tracking-[0.6em] font-black">Executive_Protocol</h4>
                            </div>
                            <p className="text-xl lg:text-3xl font-black text-white italic tracking-tighter leading-tight uppercase">
                                Engineering <span className="text-white/40">autonomous</span> intelligence where <span className="text-white/40">logic</span> meets cinematic <span className="text-white">experience</span>.
                            </p>
                            <p className="text-base text-white/40 font-medium leading-relaxed max-w-2xl border-l border-white/10 pl-6 italic">
                                Results-driven Full-Stack Developer and AI/Agentic AI specialist with 3+ years of experience building scalable, modern web applications and AI-driven solutions. Currently pursuing M.A. in Islamic Studies while actively developing advanced AI solutions and serving as Student Leader at Governor IT Initiative.
                            </p>
                        </motion.div>

                        {/* Education & Values Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                { icon: GraduationCap, label: 'Academia', val: 'MA Islamic Studies', sub: 'Darus Salam Uni' },
                                { icon: Award, label: 'Leadership', val: 'Gov.IT Lead', sub: 'Governor House' },
                                { icon: Cpu, label: 'Specialty', val: 'Agentic AI', sub: 'LLM & n8n Sync' },
                                { icon: Code2, label: 'Stack', val: 'Full-Stack', sub: 'React / Node / TS' }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ x: 5, backgroundColor: 'rgba(255,255,255,0.02)' }}
                                    className="p-4 rounded-xl border border-white/5 flex items-center gap-4 transition-all duration-500"
                                >
                                    <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/20">
                                        <item.icon size={16} strokeWidth={1.5} />
                                    </div>
                                    <div className="space-y-0.5">
                                        <p className="text-[6px] font-mono text-white/20 uppercase tracking-widest font-black leading-none">[{item.label}]</p>
                                        <p className="text-sm font-black text-white italic tracking-tighter uppercase leading-none">{item.val}</p>
                                        <p className="text-[7px] font-mono text-white/10 uppercase tracking-widest leading-none">{item.sub}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Technical Metadata Bar */}
                        <div className="pt-8 border-t border-white/5 flex items-center justify-between opacity-20">
                            <div className="flex items-center gap-4">
                                <Terminal size={12} className="text-white" />
                                <span className="text-[7px] font-mono text-white uppercase tracking-[0.4em] font-black">ID_Sync_Checked // v15.0</span>
                            </div>
                            <div className="flex gap-4">
                                <Globe size={12} className="text-white" />
                                <Command size={12} className="text-white" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

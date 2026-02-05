'use client';

import { motion } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import {
    Github,
    Linkedin,
    Twitter,
    ArrowUpRight,
    Mail,
    Terminal,
    Cpu,
    Zap,
    Globe,
    Activity,
    Fingerprint,
    Command,
    ArrowUp,
    Shield,
    Box,
    Layers,
    Search,
    ChevronRight,
    CircleDot,
    Compass,
    Code2,
    Database,
    Workflow
} from 'lucide-react';

export default function Footer() {
    const [mounted, setMounted] = useState(false);
    const currentYear = new Date().getFullYear();

    useEffect(() => {
        setMounted(true);
    }, []);

    const socialLinks = [
        { icon: Linkedin, label: "LINKEDIN", url: "https://www.linkedin.com/in/fiza-nazz-765241355/", handle: "@fiza-nazz" },
        { icon: Github, label: "GITHUB", url: "https://github.com/Fiza-Nazz", handle: "@Fiza-Nazz" },
        { icon: Twitter, label: "X_TWITTER", url: "https://x.com/FizaNazzx", handle: "@FizaNazzx" },
        { icon: Mail, label: "EMAIL", url: "mailto:FizaNaazz321@gmail.com", handle: "fizanaazz321@gmail.com" }
    ];

    const navSections = [
        {
            title: "Navigation",
            links: [
                { name: "Home_Protocol", href: "#home" },
                { name: "Architecture", href: "#about" },
                { name: "Tech_Stack", href: "#skills" },
                { name: "Projects_Archive", href: "#projects" }
            ]
        },
        {
            title: "Development",
            links: [
                { name: "Full-Stack_Node", href: "#experience" },
                { name: "Agentic_AI_Core", href: "#experience" },
                { name: "System_Design", href: "#experience" },
                { name: "Custom_Solutions", href: "#contact" }
            ]
        }
    ];

    return (
        <footer className="relative bg-[#020202] pt-32 pb-12 px-6 lg:px-16 overflow-hidden border-t border-white/5">
            {/* --- Ambient Background Architecture --- */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-white/[0.02] blur-[120px] rounded-full" />
                <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-white/[0.01] blur-[150px] rounded-full" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,rgba(255,255,255,0.02)_1px,transparent_0)] bg-[size:32px_32px]" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* --- EXEC CTA SECTION --- */}
                <div className="grid lg:grid-cols-2 gap-16 mb-32 items-end">
                    <div className="space-y-8">
                        <div className="flex items-center gap-3">
                            <span className="w-8 h-[1px] bg-white/20" />
                            <span className="text-[10px] font-mono font-black text-white/30 uppercase tracking-[0.5em]">Ready_For_Deployment?</span>
                        </div>
                        <h2 className="text-5xl md:text-8xl font-black text-white italic uppercase tracking-tighter leading-[0.85]">
                            Let's Build <br />
                            <span className="text-white/20">The Future.</span>
                        </h2>
                    </div>
                    <div className="flex flex-col items-start lg:items-end gap-10">
                        <p className="text-lg md:text-2xl text-white/30 font-medium italic leading-tight max-w-md lg:text-right">
                            &quot;Engineering high-demand digital experiences through the lens of Agentic AI and precision architecture.&quot;
                        </p>
                        <motion.button
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            whileHover={{ scale: 1.02, x: 5 }}
                            whileTap={{ scale: 0.98 }}
                            className="group h-20 px-12 rounded-2xl bg-white text-black text-[10px] font-black uppercase tracking-[0.5em] flex items-center gap-8 transition-all shadow-[0_0_50px_rgba(255,255,255,0.1)] hover:shadow-[0_0_80px_rgba(255,255,255,0.2)]"
                        >
                            Initiate_Collaboration <ArrowUpRight size={20} className="group-hover:rotate-45 transition-transform duration-500" />
                        </motion.button>
                    </div>
                </div>

                {/* --- SYSTEM NODES GRID --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 py-16 border-y border-white/5">
                    {/* Brand Meta */}
                    <div className="lg:col-span-2 space-y-10">
                        <div className="space-y-4">
                            <p className="text-2xl font-black text-white tracking-widest uppercase italic">
                                Fiza_<span className="text-white/20">Nazz</span>
                            </p>
                            <div className="flex items-center gap-4 text-[9px] font-mono font-black text-white/20 uppercase tracking-[0.6em]">
                                <Fingerprint size={16} /> Identity_Verified // FN2025
                            </div>
                        </div>
                        <div className="flex gap-4">
                            {socialLinks.map((soc, i) => (
                                <motion.a
                                    key={i}
                                    href={soc.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ y: -5, backgroundColor: 'rgba(255,255,255,0.1)' }}
                                    className="w-12 h-12 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-center text-white/40 hover:text-white transition-all"
                                >
                                    <soc.icon size={18} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Columns */}
                    {navSections.map((section, idx) => (
                        <div key={idx} className="space-y-8">
                            <p className="text-[10px] font-mono font-black text-white/20 uppercase tracking-[0.4em]">[{section.title}]</p>
                            <ul className="space-y-4">
                                {section.links.map((link, lIdx) => (
                                    <li key={lIdx}>
                                        <a
                                            href={link.href}
                                            className="group flex items-center gap-3 text-[11px] font-black text-white/40 hover:text-white transition-colors uppercase tracking-widest italic"
                                        >
                                            <div className="w-1 h-1 rounded-full bg-white/10 group-hover:bg-white transition-colors" />
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* --- LOWER HORIZON: INFO & LEGAL --- */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-12 pt-16">
                    <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
                        <div className="flex flex-col gap-1.5">
                            <span className="text-[7px] font-mono font-black text-white/20 uppercase tracking-[0.4em]">System_Version</span>
                            <span className="text-[10px] font-mono font-black text-white tracking-[0.2em]">APEX_v15.0.2</span>
                        </div>
                        <div className="w-px h-8 bg-white/5 hidden md:block" />
                        <div className="flex flex-col gap-1.5">
                            <span className="text-[7px] font-mono font-black text-white/20 uppercase tracking-[0.4em]">Uptime_Status</span>
                            <div className="flex items-center gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shadow-[0_0_8px_white]" />
                                <span className="text-[10px] font-mono font-black text-white tracking-[0.2em] uppercase">Operational</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-12 text-[9px] font-mono font-black text-white/20 tracking-[0.4em] uppercase">
                        <span>© {currentYear} ALL_RIGHTS_RESERVED</span>
                        <motion.button
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            whileHover={{ y: -5 }}
                            className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-all group"
                        >
                            <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform" />
                        </motion.button>
                    </div>
                </div>
            </div>

            {/* Scanline Decal */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.02] bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:100%_4px]" />
        </footer>
    );
}

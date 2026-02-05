'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
    Cpu,
    Menu,
    X,
    Zap,
    Circle,
    Command,
    Terminal,
    Shapes,
    Activity
} from 'lucide-react';
import Link from 'next/link';

const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Experience', id: 'experience' },
    { name: 'Blog', id: 'blog' },
    { name: 'Contact', id: 'contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [activeLink, setActiveLink] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            // Simplified scroll spy
            const sections = navLinks.map(link => document.getElementById(link.id));
            const scrollPosition = window.scrollY + 100;

            sections.forEach((section, i) => {
                if (section && scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight) {
                    setActiveLink(navLinks[i].id);
                }
            });
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            setIsOpen(false);
        }
    };

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ${scrolled ? 'py-4' : 'py-8'
                }`}
        >
            <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
                <div className="relative group/nav">
                    {/* --- Obsidian Glass Container --- */}
                    <div className={`relative flex items-center justify-between p-2 md:p-3 rounded-[2rem] border transition-all duration-1000 overflow-hidden ${scrolled
                        ? 'bg-[#0a0a0a]/80 backdrop-blur-[30px] border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.5)]'
                        : 'bg-transparent border-transparent'
                        }`}>

                        {/* Interactive Background Glow (Mouse Tracking Placeholder Style) */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -translate-x-full group-hover/nav:translate-x-full transition-transform duration-[3s] pointer-events-none" />

                        {/* --- Logo Section --- */}
                        <div
                            onClick={() => scrollTo('home')}
                            className="flex items-center gap-6 cursor-pointer pl-6 group/logo"
                        >
                            <div className="relative h-12 w-12 flex items-center justify-center">
                                <div className="absolute inset-0 bg-white/5 rounded-xl rotate-45 group-hover/logo:rotate-90 transition-transform duration-700" />
                                <div className="absolute inset-0 border border-white/10 rounded-xl group-hover/logo:scale-110 transition-transform duration-700" />
                                <Command size={22} className="text-white relative z-10 group-hover/logo:rotate-[-45deg] transition-transform duration-700" />

                                {/* 3D Effect Decor */}
                                <div className="absolute -right-1 -bottom-1 w-3 h-3 bg-white/20 rounded-full blur-[2px] animate-pulse" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-black text-white tracking-[0.2em] uppercase leading-none">
                                    Fiza_<span className="text-gray-500 italic">Nazz</span>
                                </span>
                                <div className="flex items-center gap-2 mt-1.5 overflow-hidden h-3">
                                    <motion.span
                                        animate={{ y: [15, 0, -15] }}
                                        transition={{ duration: 3, repeat: Infinity, times: [0, 0.5, 1] }}
                                        className="text-[8px] font-mono text-gray-600 font-bold tracking-widest uppercase"
                                    >
                                        VERIFIED_IDENTITY
                                    </motion.span>
                                </div>
                            </div>
                        </div>

                        {/* --- Desktop Intelligence Navigation --- */}
                        <div className="hidden lg:flex items-center bg-white/[0.03] rounded-2xl border border-white/5 p-1 gap-1">
                            {navLinks.map((link) => (
                                <button
                                    key={link.id}
                                    onClick={() => scrollTo(link.id)}
                                    className="relative group px-6 py-2.5 rounded-xl transition-all duration-500"
                                >
                                    {activeLink === link.id && (
                                        <motion.div
                                            layoutId="nav_pill"
                                            className="absolute inset-0 bg-white shadow-[0_0_20px_rgba(255,255,255,0.2)] rounded-xl"
                                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                        />
                                    )}
                                    <span className={`relative z-10 text-[10px] font-mono font-black uppercase tracking-[0.2em] transition-colors duration-500 ${activeLink === link.id ? 'text-black' : 'text-gray-500 group-hover:text-white'
                                        }`}>
                                        {link.name}
                                    </span>

                                    {/* Link Hover Decor */}
                                    <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-gray-400 transition-all duration-500 group-hover:w-1/2 ${activeLink === link.id ? 'hidden' : 'block'}`} />
                                </button>
                            ))}
                        </div>

                        {/* --- Professional Command Actions --- */}
                        <div className="flex items-center gap-3 pr-4 md:pr-6">
                            <motion.button
                                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,1)', color: '#000' }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => scrollTo('contact')}
                                className="hidden md:flex h-12 px-10 rounded-2xl bg-white/5 border border-white/10 text-white text-[10px] font-mono font-black uppercase tracking-[0.3em] items-center gap-4 transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] group/btn"
                            >
                                <Terminal size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                                Execute_Sync
                            </motion.button>

                            {/* Mobile Toggle Button */}
                            <button
                                className="lg:hidden h-12 w-12 rounded-2xl border border-white/10 flex items-center justify-center text-white bg-white/5 hover:bg-white/10 transition-all"
                                onClick={() => setIsOpen(!isOpen)}
                            >
                                <AnimatePresence mode="wait">
                                    {isOpen ? (
                                        <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                                            <X size={20} />
                                        </motion.div>
                                    ) : (
                                        <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                                            <Menu size={20} />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </button>
                        </div>

                        {/* --- Dynamic Status Indicator --- */}
                        <div className="absolute right-0 top-0 h-full w-[2px] flex flex-col justify-around py-4 opacity-20 group-hover/nav:opacity-100 transition-opacity">
                            {[...Array(4)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    animate={{ opacity: [0.2, 1, 0.2] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                                    className="w-full h-1 bg-white"
                                />
                            ))}
                        </div>
                    </div>

                    {/* HUD Visual Decor (Floating Grid Lines) */}
                    <div className="absolute -bottom-[2px] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent scale-x-0 group-hover/nav:scale-x-100 transition-transform duration-1000" />
                </div>
            </div>

            {/* --- Mobile Phantom Menu --- */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:hidden absolute top-[calc(100%+1rem)] left-6 right-6 p-8 bg-[#0a0a0a]/95 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.8)] z-[-1]"
                    >
                        <div className="flex flex-col gap-4">
                            {navLinks.map((link, i) => (
                                <motion.button
                                    key={link.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    onClick={() => scrollTo(link.id)}
                                    className="flex items-center justify-between p-6 rounded-2xl hover:bg-white/[0.03] transition-all group/mlink"
                                >
                                    <span className={`text-2xl font-black uppercase italic tracking-tighter ${activeLink === link.id ? 'text-white' : 'text-gray-600'
                                        }`}>
                                        {link.name}
                                    </span>
                                    <Activity size={16} className={`transition-all duration-500 ${activeLink === link.id ? 'text-white scale-125' : 'text-gray-800 group-hover/mlink:text-gray-500'
                                        }`} />
                                </motion.button>
                            ))}
                        </div>

                        {/* Mobile Footer Info */}
                        <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between px-4">
                            <div className="flex items-center gap-3">
                                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                                <span className="text-[10px] font-mono text-gray-600 uppercase tracking-widest font-black">Link_Stable</span>
                            </div>
                            <span className="text-[10px] font-mono text-gray-800 font-black">SYTEM_ARCH_V_15.0</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}

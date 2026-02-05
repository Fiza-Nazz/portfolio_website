'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import Image from 'next/image';
import {
    Github,
    ArrowUpRight,
    Terminal,
    ShoppingBag,
    Briefcase,
    Plane,
    Package,
    Car,
    Utensils,
    Fingerprint,
    Search,
    Command,
    Activity,
    Box
} from 'lucide-react';

const projects = [
    {
        id: "MOD-01",
        title: "SoleVibe",
        category: "E-COMMERCE",
        desc: "E-commerce platform with modern UI/UX, product management, and shopping cart functionality.",
        tech: ["Next.js", "Redux", "Tailwind"],
        link: "https://solevibe-store.vercel.app/",
        github: "https://github.com/Fiza-Nazz",
        icon: ShoppingBag,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1600"
    },
    {
        id: "MOD-02",
        title: "Wings Exp",
        category: "B2B TRADING",
        desc: "B2B textile trading marketplace with product catalogs, supplier management, and transaction processing.",
        tech: ["Next.js", "PostgreSQL", "Auth"],
        link: "https://wings-exp-taxtile-trading.vercel.app/",
        github: "https://github.com/Fiza-Nazz",
        icon: Briefcase,
        image: "/taxs.png"
    },
    {
        id: "MOD-03",
        title: "Tripora",
        category: "TRAVEL ARCH",
        desc: "Travel booking application with destination management and trip planning features.",
        tech: ["Next.js", "Framer", "API"],
        link: "https://tripora-sigma.vercel.app/",
        github: "https://github.com/Fiza-Nazz",
        icon: Plane,
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=1600"
    },
    {
        id: "MOD-04",
        title: "Inventory OS",
        category: "LOGISTICS",
        desc: "Comprehensive inventory management platform with real-time tracking, stock updates, and detailed reporting.",
        tech: ["Sanity", "Next.js", "Firebase"],
        link: "https://stationary-inventory-system-brown.vercel.app/",
        github: "https://github.com/Fiza-Nazz",
        icon: Package,
        image: "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&q=80&w=1600"
    },
    {
        id: "MOD-05",
        title: "MoRenT",
        category: "AUTO RENTAL",
        desc: "Car rental platform with advanced search, filtering, and booking system for high-end users.",
        tech: ["React.js", "Node.js", "SQL"],
        link: "https://morent-marketplace-jade.vercel.app/",
        github: "https://github.com/Fiza-Nazz",
        icon: Car,
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1600"
    },
    {
        id: "MOD-06",
        title: "Feastera",
        category: "HOSPITALITY",
        desc: "Dynamic food ordering web app with responsive design, menu management, and order tracking.",
        tech: ["Next.js", "React Native", "Tailwind"],
        link: "https://feastera-fusion.vercel.app/",
        github: "https://github.com/Fiza-Nazz",
        icon: Utensils,
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1600"
    },
    {
        id: "MOD-07",
        title: "Professional Portfolio",
        category: "PERSONAL ARCH",
        desc: "Next.js-powered portfolio website showcasing projects, skills, and professional achievements with 3D visuals.",
        tech: ["Next.js 15", "Framer", "Three.js"],
        link: "https://fiza-portfolio-six.vercel.app/",
        github: "https://github.com/Fiza-Nazz",
        icon: Activity,
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1600"
    }
];

export default function Projects() {
    return (
        <section id="projects" className="py-24 relative bg-black overflow-hidden px-8">
            {/* Ambient Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.01)_0%,transparent_50%)]" />
                <div className="absolute inset-0 opacity-[0.02]"
                    style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '100px 100px' }}
                />
            </div>

            <div className="max-w-[1400px] mx-auto relative z-10">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8 pb-12 border-b border-white/5">
                    <div className="space-y-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="flex items-center gap-3 text-white/30 font-mono text-[7px] tracking-[1em] uppercase bg-white/[0.02] border border-white/5 px-4 py-1 rounded-full w-fit"
                        >
                            <Terminal size={10} className="text-white/40" /> SYSTEM ARCHIVE // v15.0.2
                        </motion.div>
                        <h2 className="text-4xl md:text-5xl font-black text-white italic uppercase tracking-tighter leading-none">
                            High_Stakes <span className="text-white/20">Protocols.</span>
                        </h2>
                    </div>

                    <div className="hidden lg:flex items-center gap-12 opacity-20">
                        <div className="space-y-1">
                            <p className="text-[7px] font-mono text-white/40 uppercase tracking-widest font-black">Sync_Status</p>
                            <div className="flex gap-1 items-end h-4">
                                {[3, 7, 5, 8, 4].map((h, i) => (
                                    <div key={i} className="w-1 bg-white" style={{ height: h * 2 }} />
                                ))}
                            </div>
                        </div>
                        <div className="h-10 w-px bg-white/10" />
                        <div className="space-y-1">
                            <p className="text-[7px] font-mono text-white/40 uppercase tracking-widest font-black">Active_Nodes</p>
                            <p className="text-xl font-black text-white italic tracking-tighter uppercase whitespace-nowrap">07_UNITS</p>
                        </div>
                    </div>
                </div>

                {/* The "Module" Matrix - High Demand Structure */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, i) => (
                        <ProjectModule key={project.id} project={project} index={i} />
                    ))}
                </div>

                {/* Footer Technical Metadata */}
                <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-12 text-[7px] font-mono font-black tracking-[0.6em] text-white/20 uppercase">
                    <div className="flex items-center gap-8">
                        <span className="flex items-center gap-3">
                            <Fingerprint size={14} /> AUTHORIZED_DEPLOYMENT
                        </span>
                        <div className="h-4 w-px bg-white/10" />
                        <span className="flex items-center gap-3">
                            <Activity size={14} /> SYSTEM_STABLE_V15
                        </span>
                    </div>
                    <div className="flex gap-2">
                        {[1, 1, 1, 0.4, 0.2].map((x, i) => <div key={i} className="w-8 h-[1px] bg-white" style={{ opacity: x }} />)}
                    </div>
                </div>
            </div>
        </section>
    );
}

interface Project {
    id: string;
    title: string;
    category: string;
    desc: string;
    tech: string[];
    link: string;
    github: string;
    icon: any;
    image: string;
}

function ProjectModule({ project, index }: { project: Project, index: number }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Dynamic 3D Spring
    const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
    const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

    const rotateX = useTransform(springY, [-0.5, 0.5], ["5deg", "-5deg"]);
    const rotateY = useTransform(springX, [-0.5, 0.5], ["-5deg", "5deg"]);
    const brightness = useTransform(springY, [-0.5, 0.5], [1.2, 0.8]);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        mouseX.set(x);
        mouseY.set(y);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            style={{ rotateX, rotateY, filter: `brightness(${brightness})` }}
            className="group relative h-[500px] perspective-[1500px]"
        >
            {/* Glass Container */}
            <div className="absolute inset-0 rounded-[2.5rem] border border-white/10 bg-[#050505] overflow-hidden transition-all duration-700 group-hover:border-white/30 group-hover:shadow-[0_0_80px_rgba(255,255,255,0.05)]">

                {/* Background Parallax Layer */}
                <div className="absolute inset-0 z-0">
                    <motion.div
                        style={{
                            x: useTransform(springX, [-0.5, 0.5], ["10px", "-10px"]),
                            y: useTransform(springY, [-0.5, 0.5], ["10px", "-10px"]),
                            scale: 1.2
                        }}
                        className="w-full h-full relative"
                    >
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover opacity-20 grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:opacity-40"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                </div>

                {/* The "Blueprint" Grid HUD */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)', backgroundSize: '24px 24px' }}
                />

                {/* Content Overlay */}
                <div className="relative h-full w-full p-10 flex flex-col justify-between z-10">
                    <div className="flex justify-between items-start">
                        <div className="space-y-2">
                            <span className="text-[6px] font-mono text-white/20 uppercase tracking-widest font-black leading-none block">DEPLOYMENT_LOG</span>
                            <span className="text-[9px] font-mono text-white/60 uppercase tracking-widest font-black leading-none">[{project.id}]</span>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 group-hover:bg-white group-hover:text-black transition-all">
                            <project.icon size={18} />
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="space-y-3">
                            <p className="text-[7px] font-mono text-white/20 uppercase tracking-[0.5em] font-black">{project.category}</p>
                            <h3 className="text-2xl lg:text-3xl font-black text-white italic uppercase tracking-tighter leading-none group-hover:translate-x-2 transition-transform duration-700">
                                {project.title}
                            </h3>
                            <div className="h-[1px] w-12 bg-white/20 group-hover:w-full transition-all duration-1000" />
                        </div>

                        <p className="text-[12px] text-white/30 font-medium leading-relaxed italic line-clamp-2 max-w-[90%]">
                            &quot;{project.desc}&quot;
                        </p>

                        <div className="flex flex-wrap gap-2 pt-2">
                            {project.tech.map((t: string) => (
                                <span key={t} className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[6px] font-mono text-white/40 uppercase tracking-widest font-black">
                                    {t}
                                </span>
                            ))}
                        </div>

                        <div className="flex items-center gap-4 pt-4">
                            <motion.a
                                whileHover={{ scale: 1.05, backgroundColor: 'white', color: 'black' }}
                                href={project.github}
                                className="h-10 px-6 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3 text-[8px] font-black text-white uppercase tracking-[0.4em] transition-all"
                            >
                                SRC <Github size={12} />
                            </motion.a>
                            <motion.a
                                whileHover={{ scale: 1.05, x: 5 }}
                                href={project.link}
                                className="h-10 px-6 rounded-xl bg-white text-black flex items-center gap-3 text-[8px] font-black uppercase tracking-[0.4em] transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)]"
                            >
                                LIVE <ArrowUpRight size={12} />
                            </motion.a>
                        </div>
                    </div>
                </div>

                {/* HUD Corner Decor */}
                <div className="absolute top-4 right-4 w-4 h-4 border-r border-t border-white/10 group-hover:border-white/40 transition-colors" />
                <div className="absolute bottom-4 left-4 w-4 h-4 border-l border-b border-white/10 group-hover:border-white/40 transition-colors" />

                {/* Scanline Effect */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.03] group-hover:opacity-[0.07] transition-opacity bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_2px,3px_100%]" />
            </div>

            {/* Depth Shadow Layer */}
            <div className="absolute -inset-4 bg-white/[0.01] rounded-[3rem] blur-[60px] z-[-1] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        </motion.div>
    );
}

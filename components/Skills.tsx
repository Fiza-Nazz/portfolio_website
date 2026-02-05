'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import {
    Cpu,
    Monitor,
    BrainCircuit,
    Cloud,
    Shapes,
    Search,
    Command,
    Fingerprint
} from 'lucide-react';

const skillCategories = [
    {
        name: "Frontend Arch",
        id: "F-0X",
        skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", "React Native", "Tailwind CSS"],
        icon: Monitor
    },
    {
        name: "Backend Logic",
        id: "B-0X",
        skills: ["Node.js", "Python", "RESTful APIs", "API Design", "Auth", "PostgreSQL", "System Design"],
        icon: Cpu
    },
    {
        name: "Agentic AI",
        id: "A-0X",
        skills: ["OpenAI Agents", "n8n Automation", "RAG systems", "LLM Integration", "Prompt Eng", "SpecifiyPlus"],
        icon: BrainCircuit
    },
    {
        name: "Cloud & Ops",
        id: "C-0X",
        skills: ["Vercel", "Netlify", "Docker", "Kubernetes", "MongoDB", "Sanity CMS", "Firebase", "Git/GitHub"],
        icon: Cloud
    }
];

export default function Skills() {
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <section
            id="skills"
            ref={containerRef}
            className="py-24 relative bg-black overflow-hidden select-none"
        >
            {/* Background Architecture */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.01)_0%,transparent_70%)]" />
                <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}
                />
            </div>

            <div className="max-w-7xl mx-auto px-8 relative z-10">
                {/* Header HUD */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8 pb-8 border-b border-white/5">
                    <div className="space-y-4">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-3 text-white/30 font-mono text-[7px] tracking-[0.8em] uppercase"
                        >
                            <Fingerprint size={12} className="text-white/40" /> Neural_Skill_Matrix
                        </motion.div>
                        <h2 className="text-4xl md:text-5xl font-black text-white italic uppercase tracking-tighter leading-none">
                            Technical <span className="text-white/20">Skillset.</span>
                        </h2>
                    </div>

                    <div className="hidden lg:flex flex-col items-end gap-2 opacity-10">
                        <div className="flex gap-1">
                            {[1, 0.4, 0.2].map((op, i) => (
                                <div key={i} className="w-6 h-[1px] bg-white" style={{ opacity: op }} />
                            ))}
                        </div>
                        <span className="text-[7px] font-mono text-white/40 uppercase tracking-widest font-black">Optimization_v15</span>
                    </div>
                </div>

                {/* Skills Grid - Ultra Sharp */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5 rounded-[2rem] overflow-hidden">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={category.name}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: idx * 0.05 }}
                            className="bg-[#030303] p-10 group relative hover:bg-white/[0.01] transition-all duration-700"
                        >
                            <div className="space-y-8 relative z-10">
                                <div className="flex items-center justify-between">
                                    <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:border-white/30 transition-colors">
                                        <category.icon size={18} className="text-white/40 group-hover:text-white transition-colors" />
                                    </div>
                                    <span className="text-[6px] font-mono text-white/20 font-black tracking-widest">[{category.id}]</span>
                                </div>

                                <div className="space-y-5">
                                    <h3 className="text-lg font-black text-white italic tracking-tight uppercase group-hover:translate-x-1 transition-transform">
                                        {category.name}
                                    </h3>
                                    <ul className="grid grid-cols-1 gap-3">
                                        {category.skills.map((skill) => (
                                            <li key={skill} className="flex items-center gap-3 group/item">
                                                <div className="w-0.5 h-0.5 rounded-full bg-white/10 group-hover/item:bg-white transition-colors" />
                                                <span className="text-[9px] font-mono text-white/30 group-hover/item:text-white transition-all uppercase tracking-widest font-black leading-none">
                                                    {skill}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Simulation HUD */}
                                <div className="pt-4 space-y-1.5 opacity-10 group-hover:opacity-40 transition-opacity">
                                    <div className="h-[1px] w-full bg-white/10 overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: '85%' }}
                                            transition={{ duration: 1, delay: idx * 0.1 }}
                                            className="h-full bg-white"
                                        />
                                    </div>
                                    <div className="flex justify-between text-[6px] font-mono text-white font-black">
                                        <span>CLUSTER_READY</span>
                                        <span>92.4%</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Sync Bar */}
                <div className="mt-12 flex items-center justify-between opacity-10 border-t border-white/5 pt-8">
                    <div className="flex items-center gap-8">
                        <span className="text-[7px] font-mono text-white uppercase tracking-[0.5em] font-black leading-none">Global_Intelligence_Distribution</span>
                        <div className="h-4 w-px bg-white/10" />
                        <span className="text-[7px] font-mono text-white uppercase tracking-[0.5em] font-black leading-none">Fiza // Node_01</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

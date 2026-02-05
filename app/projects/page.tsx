'use client';
import ScrollAnimation from '@/components/ScrollAnimation';
import ThreeDCard from '@/components/ThreeDCard';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        title: "AI Chatbot Assistant",
        desc: "A smart conversational agent built with Python, FastAPI and OpenAI. Features context awareness and multilingual support.",
        tech: ["Python", "FastAPI", "OpenAI", "React"],
        color: "from-blue-500/20 to-purple-500/20"
    },
    {
        title: "Full Stack Task Manager",
        desc: "A comprehensive todo application with real-time updates, authentication, and task synchronization.",
        tech: ["Next.js", "Supabase", "Tailwind"],
        color: "from-green-500/20 to-emerald-500/20"
    },
    {
        title: "Portfolio 2026",
        desc: "A high-performance, dark-themed portfolio website with 3D animations and smooth scrolling.",
        tech: ["Next.js 16", "Framer Motion", "Three.js"],
        color: "from-orange-500/20 to-red-500/20"
    }
];

export default function ProjectsPage() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-20 min-h-screen">
            <ScrollAnimation>
                <h2 className="text-4xl font-bold text-white mb-4">Featured Projects</h2>
                <p className="text-gray-400 mb-16 max-w-2xl">A collection of applications demonstrating expertise in Full Stack Development and AI.</p>
            </ScrollAnimation>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, i) => (
                    <ScrollAnimation key={i} delay={i * 0.1}>
                        <ThreeDCard className="h-full">
                            <div className={`h-full bg-gray-900/40 rounded-2xl border border-gray-800 overflow-hidden group hover:border-gray-600 transition-all duration-300 flex flex-col`}>
                                <div className={`aspect-video w-full bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                                    <span className="text-4xl">🚀</span>
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                                    <p className="text-gray-400 text-sm mb-6 flex-grow">{project.desc}</p>

                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {project.tech.map(t => (
                                            <span key={t} className="text-xs px-2 py-1 bg-gray-800 rounded text-gray-300">{t}</span>
                                        ))}
                                    </div>

                                    <div className="flex gap-4">
                                        <button className="flex items-center gap-2 text-sm font-medium text-white hover:text-gray-300 transition-colors">
                                            <Github size={16} /> Code
                                        </button>
                                        <button className="flex items-center gap-2 text-sm font-medium text-white hover:text-gray-300 transition-colors">
                                            <ExternalLink size={16} /> Live Demo
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </ThreeDCard>
                    </ScrollAnimation>
                ))}
            </div>
        </div>
    );
}

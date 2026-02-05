'use client';

import ScrollAnimation from '@/components/ScrollAnimation';
import ThreeDCard from '@/components/ThreeDCard';

const skills = [
    { category: "Frontend", items: ["Next.js 16", "React", "Tailwind CSS", "Framer Motion", "TypeScript"] },
    { category: "Backend", items: ["Node.js", "Python", "FastAPI", "PostgreSQL", "Supabase"] },
    { category: "AI & Tools", items: ["OpenAI API", "Hugging Face", "Git", "Docker", "Vercel"] },
];

export default function SkillsPage() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-20 min-h-screen">
            <ScrollAnimation>
                <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500 mb-16 inline-block">
                    Technical Arsenal
                </h2>
            </ScrollAnimation>

            <div className="grid md:grid-cols-3 gap-8">
                {skills.map((skillGroup, idx) => (
                    <ScrollAnimation key={idx} delay={idx * 0.1} className="h-full">
                        <div className="h-full p-6 bg-gray-900/40 backdrop-blur-md rounded-2xl border border-gray-800 hover:border-gray-600 transition-colors duration-300">
                            <h3 className="text-2xl font-semibold text-white mb-6">{skillGroup.category}</h3>
                            <div className="flex flex-wrap gap-3">
                                {skillGroup.items.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-4 py-2 bg-gray-800/80 text-gray-300 text-sm rounded-lg border border-gray-700 hover:bg-white hover:text-black transition-all cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </ScrollAnimation>
                ))}
            </div>

            {/* 3D Visual Element */}
            <div className="mt-20">
                <ScrollAnimation>
                    <ThreeDCard className="mx-auto max-w-4xl h-64 bg-gradient-to-r from-gray-900 to-black rounded-3xl border border-gray-800 flex items-center justify-center p-8 text-center">
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-2">Always Learning</h3>
                            <p className="text-gray-400">Exploring the frontiers of Generative AI and Agents.</p>
                        </div>
                    </ThreeDCard>
                </ScrollAnimation>
            </div>
        </div>
    );
}

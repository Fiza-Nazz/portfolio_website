'use client';

import ScrollAnimation from '@/components/ScrollAnimation';

const experience = [
    {
        role: "Full Stack Developer",
        company: "Freelance",
        period: "2024 - Present",
        desc: "Developing custom web solutions for clients using Next.js and Tailwind CSS. Integrated AI features into existing applications."
    },
    {
        role: "AI Application Developer",
        company: "Personal Projects",
        period: "2023 - 2024",
        desc: "Built and deployed multiple AI-powered applications including a Chatbot and a Task Manager with NLP capabilities."
    },
    {
        role: "Frontend Developer Intern",
        company: "Tech Startups",
        period: "2022 - 2023",
        desc: "Collaborated with senior developers to build responsive user interfaces. Optimized website performance and improved SEO scores."
    }
];

export default function ExperiencePage() {
    return (
        <div className="max-w-3xl mx-auto px-6 py-20 min-h-screen">
            <ScrollAnimation>
                <h2 className="text-4xl font-bold text-white mb-16 border-l-4 border-white pl-6">Professional Journey</h2>
            </ScrollAnimation>

            <div className="space-y-12">
                {experience.map((item, i) => (
                    <ScrollAnimation key={i} className="relative pl-8 border-l border-gray-800 last:border-0 pb-12 last:pb-0">
                        <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-white shadow-[0_0_10px_white] rounded-full" />

                        <div className="bg-gray-900/30 p-8 rounded-2xl border border-gray-800/50 hover:border-gray-600 hover:bg-gray-900/50 transition-all duration-300 group">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-2">
                                <div>
                                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">{item.role}</h3>
                                    <div className="text-gray-400 font-medium">{item.company}</div>
                                </div>
                                <div className="text-sm font-mono text-gray-500 bg-gray-900 px-3 py-1 rounded-full border border-gray-800 whitespace-nowrap">
                                    {item.period}
                                </div>
                            </div>
                            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                                {item.desc}
                            </p>
                        </div>
                    </ScrollAnimation>
                ))}
            </div>
        </div>
    );
}

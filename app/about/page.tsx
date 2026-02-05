'use client';
import ScrollAnimation from '@/components/ScrollAnimation';

export default function AboutPage() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-20 min-h-screen flex items-center">

            <div className="grid md:grid-cols-2 gap-16 items-center">
                <ScrollAnimation className="relative aspect-[4/5] md:aspect-square bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black" />
                    <div className="absolute inset-0 flex items-center justify-center text-gray-700 font-mono text-8xl opacity-20 select-none">FN</div>
                </ScrollAnimation>

                <div className="space-y-8">
                    <ScrollAnimation>
                        <h2 className="text-4xl font-bold text-white">About Me</h2>
                        <div className="h-1 w-20 bg-white mt-4 rounded-full" />
                    </ScrollAnimation>

                    <ScrollAnimation delay={0.2} className="space-y-6 text-lg text-gray-400 leading-relaxed">
                        <p>
                            Hello! I'm <span className="text-white font-semibold">Fiza Nazz</span>, a dedicated Full Stack Developer with a keen interest in Artificial Intelligence. I specialize in building scalable web applications using modern technologies like Next.js and Python.
                        </p>
                        <p>
                            My journey involves a deep dive into the intersection of intuitive UI/UX design and powerful backend logic. I enjoy solving complex problems and turning innovative ideas into reality.
                        </p>
                        <p>
                            When I'm not coding, I'm exploring the latest in Generative AI, contributing to open source, or refining my design skills.
                        </p>
                    </ScrollAnimation>

                    <ScrollAnimation delay={0.4} className="grid grid-cols-3 gap-6 pt-4">
                        <div className="text-center p-4 bg-gray-900/50 rounded-xl border border-gray-800">
                            <div className="text-3xl font-bold text-white mb-1">02+</div>
                            <div className="text-xs text-gray-500 uppercase tracking-widest">Years Exp.</div>
                        </div>
                        <div className="text-center p-4 bg-gray-900/50 rounded-xl border border-gray-800">
                            <div className="text-3xl font-bold text-white mb-1">10+</div>
                            <div className="text-xs text-gray-500 uppercase tracking-widest">Projects</div>
                        </div>
                        <div className="text-center p-4 bg-gray-900/50 rounded-xl border border-gray-800">
                            <div className="text-3xl font-bold text-white mb-1">24/7</div>
                            <div className="text-xs text-gray-500 uppercase tracking-widest">Dedication</div>
                        </div>
                    </ScrollAnimation>
                </div>
            </div>
        </div>
    );
}

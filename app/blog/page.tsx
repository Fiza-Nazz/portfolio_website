'use client';

import ScrollAnimation from '@/components/ScrollAnimation';
import ThreeDCard from '@/components/ThreeDCard';

const posts = [
    {
        title: "The Future of AI Agents in Web Development",
        excerpt: "Exploring how autonomous agents are reshaping the way we build and interact with web applications.",
        date: "Feb 2, 2026",
        readTime: "5 min read",
        tag: "AI & Future"
    },
    {
        title: "Mastering Next.js 16 Server Components",
        excerpt: "A deep dive into the new features of Next.js 16 and how to leverage server components for maximum performance.",
        date: "Jan 28, 2026",
        readTime: "8 min read",
        tag: "Engineering"
    },
    {
        title: "Building Scalable UIs with Tailwind v4",
        excerpt: "Tailwind CSS v4 brings a new engine and features. Here's how to migrate and optimize your workflow.",
        date: "Jan 15, 2026",
        readTime: "6 min read",
        tag: "Design System"
    }
];

export default function BlogPage() {
    return (
        <div className="max-w-4xl mx-auto px-6 py-20 min-h-screen">
            <ScrollAnimation>
                <h2 className="text-4xl font-bold text-white mb-12">Latest Thoughts</h2>
            </ScrollAnimation>

            <div className="grid gap-8">
                {posts.map((post, i) => (
                    <ScrollAnimation key={i} delay={i * 0.1}>
                        <ThreeDCard className="w-full">
                            <div className="bg-gray-900/40 p-8 rounded-2xl border border-gray-800 hover:border-gray-600 transition-all duration-300 group cursor-pointer">
                                <div className="flex justify-between items-start mb-4">
                                    <span className="px-3 py-1 bg-gray-800 text-xs font-bold text-white rounded-full uppercase tracking-wider">{post.tag}</span>
                                    <span className="text-gray-500 text-sm">{post.date}</span>
                                </div>

                                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">{post.title}</h3>
                                <p className="text-gray-400 mb-6 line-clamp-2">{post.excerpt}</p>

                                <div className="flex items-center text-sm font-medium text-white">
                                    Read Article <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                                </div>
                            </div>
                        </ThreeDCard>
                    </ScrollAnimation>
                ))}
            </div>
        </div>
    );
}

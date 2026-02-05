'use client';

import ScrollAnimation from '@/components/ScrollAnimation';
import ThreeDCard from '@/components/ThreeDCard';
import { Send, MapPin, Mail, Phone } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-20 min-h-screen grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
                <ScrollAnimation>
                    <h2 className="text-4xl font-bold text-white mb-6">Let's Work Together</h2>
                    <p className="text-gray-400 text-lg">
                        Have a project in mind? Looking to collaborate on an AI venture? I'm always open to discussing new ideas.
                    </p>
                </ScrollAnimation>

                <ScrollAnimation delay={0.2} className="space-y-6 pt-8">
                    <div className="flex items-center gap-4 text-gray-300">
                        <div className="p-3 bg-gray-900 rounded-lg border border-gray-800">
                            <Mail size={20} />
                        </div>
                        <span>contact@fizanazz.dev</span>
                    </div>
                    <div className="flex items-center gap-4 text-gray-300">
                        <div className="p-3 bg-gray-900 rounded-lg border border-gray-800">
                            <Phone size={20} />
                        </div>
                        <span>+1 (555) 123-4567</span>
                    </div>
                    <div className="flex items-center gap-4 text-gray-300">
                        <div className="p-3 bg-gray-900 rounded-lg border border-gray-800">
                            <MapPin size={20} />
                        </div>
                        <span>Remote / Worldwide</span>
                    </div>
                </ScrollAnimation>
            </div>

            <ScrollAnimation delay={0.3}>
                <ThreeDCard>
                    <form className="bg-gray-900/50 p-8 rounded-3xl border border-gray-800 space-y-6 backdrop-blur-sm">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Name</label>
                            <input type="text" className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white transition-colors" placeholder="John Doe" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Email</label>
                            <input type="email" className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white transition-colors" placeholder="john@example.com" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Message</label>
                            <textarea rows={4} className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white transition-colors resize-none" placeholder="Tell me about your project..." />
                        </div>

                        <button className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-all flex items-center justify-center gap-2 group">
                            Send Message <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>
                </ThreeDCard>
            </ScrollAnimation>
        </div>
    );
}

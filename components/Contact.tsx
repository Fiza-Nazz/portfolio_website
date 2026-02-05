'use client';

import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import {
    Send,
    Mail,
    Phone,
    Zap,
    Globe,
    ShieldCheck,
    Terminal,
    Activity,
    Command,
    Fingerprint,
    Search,
    CheckCircle2,
    X
} from 'lucide-react';

export default function Contact() {
    const cardRef = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["5deg", "-5deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-5deg", "5deg"]);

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

    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
                // Note: idle transition is handled by the toast timeout or manual close
            } else {
                setStatus('error');
                setTimeout(() => setStatus('idle'), 3000);
            }
        } catch (error) {
            setStatus('error');
            setTimeout(() => setStatus('idle'), 3000);
        }
    };

    return (
        <section id="contact" className="py-24 relative bg-black overflow-hidden">
            {/* Ultra-Sleek Success Badge */}
            <AnimatePresence>
                {status === 'success' && (
                    <motion.div
                        initial={{ opacity: 0, y: 100, x: "-50%", scale: 0.8 }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            x: "-50%",
                            scale: 1,
                            transition: {
                                type: "spring",
                                stiffness: 400,
                                damping: 30
                            }
                        }}
                        exit={{ opacity: 0, scale: 0.9, y: 20, x: "-50%" }}
                        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100]"
                    >
                        <div className="relative flex items-center gap-4 bg-white/5 backdrop-blur-2xl border border-white/10 px-5 py-3 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">
                            {/* Animated Scanline Background */}
                            <motion.div
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/[0.03] to-transparent skew-x-12 pointer-events-none"
                            />

                            {/* Status Icon */}
                            <div className="relative w-8 h-8 flex items-center justify-center">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.2, type: "spring" }}
                                    className="absolute inset-0 bg-white rounded-lg rotate-45"
                                />
                                <CheckCircle2 size={16} className="text-black relative z-10" />
                            </div>

                            <div className="flex flex-col pr-4">
                                <span className="text-[8px] font-mono text-white/30 uppercase tracking-[0.5em] font-black leading-none mb-1">Packet_Delivered</span>
                                <h3 className="text-xs font-black text-white italic uppercase tracking-widest">Signal Locked_</h3>
                            </div>

                            <button
                                onClick={() => setStatus('idle')}
                                className="w-6 h-6 flex items-center justify-center hover:bg-white/5 rounded-full transition-colors text-white/20 hover:text-white border border-white/5"
                            >
                                <X size={12} />
                            </button>

                            {/* Micro-Progress Bar */}
                            <motion.div
                                initial={{ scaleX: 1 }}
                                animate={{ scaleX: 0 }}
                                transition={{ duration: 5, ease: "linear" }}
                                onAnimationComplete={() => setStatus('idle')}
                                className="absolute bottom-0 left-0 right-0 h-[2px] bg-white origin-left opacity-40"
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Background Architecture */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_0%,transparent_70%)]" />
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-white/[0.01] blur-[200px] rounded-full translate-y-1/2 translate-x-1/2" />
            </div>

            <div className="max-w-7xl mx-auto px-8 relative z-10">
                {/* Header HUD */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8 pb-12 border-b border-white/5">
                    <div className="space-y-4">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-3 text-white/30 font-mono text-[10px] tracking-[0.8em] uppercase"
                        >
                            <ShieldCheck size={14} className="text-white/40" /> Encryption_Layer_Active
                        </motion.div>
                        <h2 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter leading-tight">
                            Connect <span className="text-white/20">Protocol.</span>
                        </h2>
                    </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-20 items-stretch">
                    {/* Metadata Column */}
                    <div className="lg:col-span-5 flex flex-col justify-between py-8">
                        <div className="space-y-12">
                            <p className="text-2xl md:text-4xl text-white/40 font-black italic uppercase tracking-tighter leading-tight">
                                "Available for <span className="text-white">elite</span> agentic AI projects globally."
                            </p>

                            <div className="space-y-8">
                                {[
                                    { label: 'Email_Signal', val: 'FizaNaazz321@gmail.com', icon: Mail },
                                    { label: 'Neural_Link', val: '+92 3123632197', icon: Phone },
                                    { label: 'Base_Sector', val: 'KARACHI.PK', icon: Globe }
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={{ x: 10 }}
                                        className="flex items-center gap-6 group cursor-pointer"
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20 group-hover:bg-white group-hover:text-black transition-all">
                                            <item.icon size={18} />
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-[9px] font-mono text-white/20 uppercase tracking-widest font-black">[{item.label}]</p>
                                            <p className="text-xl font-black text-white italic tracking-tighter uppercase whitespace-nowrap">{item.val}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Fingerprint Auth Element */}
                        <div className="hidden lg:flex items-center gap-6 pt-12 border-t border-white/5 opacity-20">
                            <Fingerprint size={40} strokeWidth={0.5} className="text-white" />
                            <div className="space-y-1">
                                <p className="text-[10px] font-mono text-white uppercase tracking-[0.5em] font-black">Identity_Verified</p>
                                <p className="text-[8px] font-mono text-white/40 uppercase tracking-[0.2em]">Hash: 0x82f9...2a1</p>
                            </div>
                        </div>
                    </div>

                    {/* Technical Command Console */}
                    <div className="lg:col-span-7">
                        <motion.div
                            ref={cardRef}
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                            style={{ rotateX, rotateY }}
                            className="bg-[#050505] border border-white/10 rounded-[3rem] p-10 lg:p-16 relative overflow-hidden group shadow-2xl"
                        >
                            {/* Terminal HUD */}
                            <div className="flex items-center justify-between border-b border-white/5 pb-8 mb-12">
                                <div className="flex gap-2">
                                    {[1, 0.4, 0.4].map((x, i) => <div key={i} className="w-2 h-2 rounded-full bg-white" style={{ opacity: x }} />)}
                                </div>
                                <span className="text-[10px] font-mono text-white/20 tracking-[0.4em] uppercase font-black">Session: TX_Comm_v15</span>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="text-[9px] font-mono text-white/20 uppercase tracking-widest font-black pl-4">User_Identity</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="[NAME]"
                                            className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-8 py-5 text-white font-mono placeholder:text-white/5 focus:border-white/40 focus:bg-white/[0.05] transition-all outline-none"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[9px] font-mono text-white/20 uppercase tracking-widest font-black pl-4">User_Signal</label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            placeholder="[EMAIL]"
                                            className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-8 py-5 text-white font-mono placeholder:text-white/5 focus:border-white/40 focus:bg-white/[0.05] transition-all outline-none"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[9px] font-mono text-white/20 uppercase tracking-widest font-black pl-4">Packet_Data</label>
                                    <textarea
                                        rows={4}
                                        required
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        placeholder="[MESSAGE_STREAM]..."
                                        className="w-full bg-white/[0.02] border border-white/10 rounded-[2rem] px-8 py-8 text-white font-mono placeholder:text-white/5 focus:border-white/40 focus:bg-white/[0.05] transition-all outline-none resize-none"
                                    />
                                </div>

                                <motion.button
                                    disabled={status === 'sending'}
                                    whileHover={{ scale: 1.02, x: 5 }}
                                    whileTap={{ scale: 0.98 }}
                                    className={`w-full py-6 rounded-2.5xl font-black text-xs uppercase tracking-[0.5em] flex items-center justify-center gap-6 shadow-[0_0_50px_rgba(255,255,255,0.1)] transition-all ${status === 'sending' ? 'bg-white/10 text-white/40 cursor-not-allowed' :
                                        status === 'success' ? 'bg-green-500 text-white' :
                                            status === 'error' ? 'bg-red-500 text-white' :
                                                'bg-white text-black hover:shadow-white/20'
                                        }`}
                                >
                                    {status === 'sending' ? 'Transmitting...' :
                                        status === 'success' ? 'Signal_Received' :
                                            status === 'error' ? 'Signal_Failed' :
                                                'Transmit_Signal'}
                                    <Send size={18} className={status === 'sending' ? 'animate-pulse' : ''} />
                                </motion.button>
                            </form>

                            {/* Scanline Effect */}
                            <div className="absolute inset-0 pointer-events-none opacity-5 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_2px,3px_100%]" />
                        </motion.div>
                    </div>
                </div>

                {/* Footer Disclaimer HUD */}
                <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 opacity-20">
                    <div className="flex items-center gap-8">
                        <span className="text-[9px] font-mono text-white uppercase tracking-[0.5em] font-black">Distributed_Intelligence_2026</span>
                        <div className="h-4 w-px bg-white/20" />
                        <span className="text-[9px] font-mono text-white uppercase tracking-[0.5em] font-black">Fiza_Nazz // FN.OS</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <Activity size={16} className="text-white animate-pulse" />
                        <div className="flex gap-1">
                            {[1, 1, 1, 0.4].map((x, i) => <div key={i} className="w-4 h-[1px] bg-white" style={{ opacity: x }} />)}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

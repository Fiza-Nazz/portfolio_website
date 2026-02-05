'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, ChevronDown } from 'lucide-react';

interface Message {
    role: 'user' | 'assistant';
    content: string;
}

export default function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { role: 'assistant', content: 'Hi! I am Fiza\'s AI assistant. How can I help you today?' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { role: 'user', content: input };
        const currentMessages = [...messages, userMessage];
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages: currentMessages.map(m => ({ role: m.role, content: m.content }))
                }),
            });

            if (!response.ok) {
                let errorData = {};
                try {
                    // Try to parse the response body
                    const responseText = await response.text();

                    // If responseText is empty, create a default error object
                    if (!responseText || responseText.trim() === '') {
                        errorData = {
                            error: `HTTP Error ${response.status}: ${response.statusText}`,
                            message: `The AI service returned an error (${response.status})`
                        };
                    } else {
                        // Try to parse as JSON
                        try {
                            errorData = JSON.parse(responseText);
                        } catch (jsonParseError) {
                            // If not valid JSON, treat as text error
                            errorData = {
                                error: responseText,
                                message: `The AI service returned an error (${response.status})`
                            };
                        }
                    }
                } catch (readError) {
                    // If there's an error reading the response, create a default error object
                    errorData = {
                        error: `HTTP Error ${response.status}: ${response.statusText}`,
                        message: `The AI service returned an error (${response.status})`
                    };
                }

                console.error("API Error Data:", errorData);

                if (response.status === 429 || response.status === 402) {
                    throw new Error("Daily free limit reached. Please try again later or upgrade.");
                } else if (response.status === 500) {
                    // Handle specific server errors
                    if (errorData.error && typeof errorData.error === 'string' && errorData.error.includes('API key')) {
                        throw new Error("AI service configuration error. Please check the API key configuration.");
                    } else if (errorData.error) {
                        throw new Error(typeof errorData.error === 'string' ? errorData.error : "AI service is currently unavailable. Please try again later.");
                    } else {
                        throw new Error("AI service configuration error. Please check the API key configuration.");
                    }
                } else if (response.status === 403) {
                    throw new Error("AI service access denied. Please check API key permissions.");
                } else if (response.status === 401) {
                    throw new Error("AI service unauthorized. Please check API key validity.");
                }

                throw new Error(`Failed to get response: ${response.status} ${response.statusText}`);
            }

            const reader = response.body?.getReader();
            const decoder = new TextDecoder();

            if (!reader) throw new Error('No reader available');

            // Add a placeholder for assistant's message
            setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

            let assistantMessage = '';

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value);
                assistantMessage += chunk;

                setMessages(prev => {
                    const newMessages = [...prev];
                    const lastIndex = newMessages.length - 1;
                    if (newMessages[lastIndex].role === 'assistant') {
                        newMessages[lastIndex].content = assistantMessage;
                    }
                    return newMessages;
                });
            }
        } catch (error: any) {
            console.error("Chat Error:", error);
            let errorMessage = 'Sorry, I encountered an error. Please try again later.';

            if (error instanceof Error) {
                errorMessage = `Error: ${error.message}`;

                // Provide more specific error messages to the user
                if (error.message.includes('API key')) {
                    errorMessage = "AI service is currently unavailable due to configuration issues. Please contact the site administrator.";
                } else if (error.message.includes('limit')) {
                    errorMessage = "Daily usage limit reached. Please try again tomorrow or contact the site administrator.";
                } else if (error.message.includes('service')) {
                    errorMessage = "AI service is temporarily unavailable. Please try again later.";
                } else if (error.message.includes('access denied')) {
                    errorMessage = "AI service access is currently restricted. Please contact the site administrator.";
                } else if (error.message.includes('unauthorized')) {
                    errorMessage = "AI service is currently unavailable. Please contact the site administrator.";
                }
            } else if (typeof error === 'string') {
                // Handle string errors
                errorMessage = `Error: ${error}`;
            }

            setMessages(prev => [...prev, { role: 'assistant', content: errorMessage }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-8 right-8 z-[100]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className="mb-4 w-[350px] sm:w-[400px] h-[500px] bg-[#0A0A0A] border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden backdrop-blur-xl"
                    >
                        {/* Header */}
                        <div className="p-4 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                                    <Bot size={20} className="text-white" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-black text-white uppercase tracking-widest">Fiza AI</h3>
                                    <div className="flex items-center gap-1.5 ">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                        <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest">Online</span>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-2 hover:bg-white/5 rounded-lg transition-colors text-white/40 hover:text-white"
                            >
                                <ChevronDown size={20} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10">
                            {messages.map((m, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`max-w-[85%] p-3 rounded-2xl text-[13px] ${m.role === 'user'
                                        ? 'bg-white text-black font-medium'
                                        : 'bg-white/5 border border-white/10 text-white/80'
                                        }`}>
                                        {m.content}
                                    </div>
                                </motion.div>
                            ))}
                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className="bg-white/5 border border-white/10 p-3 rounded-2xl flex gap-1">
                                        <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" />
                                        <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                                        <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:0.4s]" />
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSubmit} className="p-4 bg-white/[0.03] border-t border-white/10 flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask me anything..."
                                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30 transition-colors"
                            />
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="p-2 bg-white text-black rounded-xl hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100"
                            >
                                <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="w-16 h-16 bg-white rounded-2xl shadow-2xl flex items-center justify-center text-black hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all"
            >
                {isOpen ? <X size={28} /> : <Bot size={28} />}
            </motion.button>
        </div>
    );
}

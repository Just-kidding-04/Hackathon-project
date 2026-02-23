import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Paperclip, MoreHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { getAIResponse } from '../utils/ai';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs) => twMerge(clsx(inputs));

const Chat = () => {
    const { messages, addMessage } = useApp();
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isLoading]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = { role: 'user', content: input };
        addMessage(userMessage);
        setInput('');
        setIsLoading(true);

        try {
            const response = await getAIResponse([...messages, userMessage]);
            addMessage({ role: 'assistant', content: response });
        } catch (error) {
            addMessage({ role: 'assistant', content: "Sorry, I encountered an error. Please check your Gemini API key." });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-140px)] bg-slate-900/30 rounded-3xl border border-slate-800 backdrop-blur-sm overflow-hidden">
            {/* Chat Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/50">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                        <Bot className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-white">AI Assistant</h3>
                        <div className="flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                            <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Online</span>
                        </div>
                    </div>
                </div>
                <button className="p-2 text-slate-400 hover:text-white transition-colors">
                    <MoreHorizontal className="h-5 w-5" />
                </button>
            </div>

            {/* Messages Area */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent"
            >
                <AnimatePresence>
                    {messages.map((msg, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={cn(
                                "flex gap-4 max-w-[85%]",
                                msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
                            )}
                        >
                            <div className={cn(
                                "h-9 w-9 shrink-0 rounded-lg flex items-center justify-center",
                                msg.role === 'user'
                                    ? "bg-slate-800 text-slate-200"
                                    : "bg-gradient-to-br from-indigo-600 to-violet-600 text-white"
                            )}>
                                {msg.role === 'user' ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
                            </div>

                            <div className={cn(
                                "relative py-3 px-4 rounded-2xl text-sm leading-relaxed",
                                msg.role === 'user'
                                    ? "bg-indigo-600 text-white rounded-tr-none shadow-lg shadow-indigo-600/10"
                                    : "bg-slate-800 text-slate-100 rounded-tl-none border border-slate-700"
                            )}>
                                {msg.content}
                            </div>
                        </motion.div>
                    ))}

                    {isLoading && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex gap-4"
                        >
                            <div className="h-9 w-9 shrink-0 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                                <Bot className="h-5 w-5" />
                            </div>
                            <div className="bg-slate-800 border border-slate-700 py-3 px-4 rounded-2xl rounded-tl-none">
                                <div className="flex gap-1">
                                    <span className="h-1.5 w-1.5 rounded-full bg-slate-500 animate-bounce"></span>
                                    <span className="h-1.5 w-1.5 rounded-full bg-slate-500 animate-bounce [animation-delay:0.2s]"></span>
                                    <span className="h-1.5 w-1.5 rounded-full bg-slate-500 animate-bounce [animation-delay:0.4s]"></span>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Input Area */}
            <div className="p-4 bg-slate-900/50 border-t border-slate-800">
                <form onSubmit={handleSend} className="max-w-4xl mx-auto relative">
                    <textarea
                        rows="1"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSend(e);
                            }
                        }}
                        placeholder="Type your message..."
                        className="w-full rounded-2xl bg-slate-950 border border-slate-800 py-4 pl-12 pr-24 text-sm text-slate-200 placeholder-slate-600 outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all resize-none overflow-hidden"
                    />
                    <div className="absolute left-3 top-3.5">
                        <button type="button" className="p-1 text-slate-500 hover:text-indigo-400 transition-colors">
                            <Paperclip className="h-5 w-5" />
                        </button>
                    </div>
                    <div className="absolute right-3 top-2.5 flex items-center gap-2">
                        <span className="text-[10px] text-slate-600 font-bold hidden sm:block">Gemini 1.5 Flash</span>
                        <button
                            type="submit"
                            disabled={!input.trim() || isLoading}
                            className="h-10 w-10 flex items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 transition-all hover:bg-indigo-500 active:scale-90 disabled:opacity-50 disabled:scale-100"
                        >
                            <Send className="h-5 w-5" />
                        </button>
                    </div>
                </form>
                <p className="mt-2 text-center text-[10px] text-slate-600 font-medium">
                    GenAI can make mistakes. Verify important information.
                </p>
            </div>
        </div>
    );
};

export default Chat;

import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import { Send, Bot, User, ArrowLeft, Sparkles, Paperclip, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const AIChat = () => {
    const { fileId } = useParams();
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [fileName, setFileName] = useState('');
    const scrollRef = useRef(null);

    useEffect(() => {
        if (fileId) fetchFileInfo();
        setMessages([{
            role: 'assistant',
            content: "Welcome to your AI workspace. I've analyzed your document and I'm ready to help you master it. What should we focus on first?"
        }]);
    }, [fileId]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isLoading]);

    const fetchFileInfo = async () => {
        try {
            const res = await api.get('/files');
            const file = res.data.find(f => f.id == fileId);
            if (file) setFileName(file.name);
        } catch (error) {
            toast.error('Failed to load file context');
        }
    };

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMsg = { role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        try {
            const res = await api.post('/ai/chat', { message: input, fileId });
            setMessages(prev => [...prev, { role: 'assistant', content: res.data.response }]);
        } catch (error) {
            toast.error('Genie is offline. Check API key.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-screen bg-[#0a0a0c] selection:bg-indigo-500/30 overflow-hidden">
            {/* Premium Header */}
            <header className="px-4 md:px-8 py-4 md:py-5 glass-nav flex items-center justify-between z-10">
                <div className="flex items-center gap-3 md:gap-6">
                    <Link to="/dashboard" className="p-2.5 md:p-3 bg-white/5 border border-white/10 rounded-xl md:rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all group">
                        <ArrowLeft className="h-4 w-4 md:h-5 md:w-5 text-slate-400 group-hover:text-white transition-colors" />
                    </Link>
                    <div>
                        <div className="flex items-center gap-2 mb-0.5">
                            <h2 className="text-base md:text-lg font-black text-white tracking-tight">AI Workspace</h2>
                            <div className="px-1.5 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-[8px] md:text-[10px] font-black text-indigo-400 uppercase tracking-widest">Live</div>
                        </div>
                        <p className="text-[9px] md:text-[11px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-2 truncate max-w-[150px] md:max-w-none">
                            <Sparkles size={10} className="text-indigo-500 shrink-0" /> {fileName || 'Global Intel'}
                        </p>
                    </div>
                </div>
                <button className="md:hidden px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-[10px] font-bold">Export</button>
                <div className="hidden md:flex items-center gap-4">
                    <button className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-slate-300 hover:text-white transition-all">Clear Session</button>
                    <button className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-lg shadow-indigo-600/20">Export Notes</button>
                </div>
            </header>

            {/* Chat Canvas */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 md:space-y-8 scroll-smooth"
            >
                <div className="max-w-4xl mx-auto space-y-6 md:space-y-10">
                    <AnimatePresence>
                        {messages.map((msg, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex gap-3 md:gap-6 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                            >
                                <div className={`h-10 w-10 md:h-12 md:w-12 shrink-0 rounded-xl md:rounded-2xl flex items-center justify-center shadow-2xl ${msg.role === 'user' ? 'bg-gradient-to-br from-indigo-500 to-violet-600' : 'bg-slate-900 border border-white/10'}`}>
                                    {msg.role === 'user' ? <User className="h-5 w-5 md:h-6 md:w-6 text-white" /> : <Bot className="h-5 w-5 md:h-6 md:w-6 text-indigo-400" />}
                                </div>
                                <div className={`relative max-w-[85%] md:max-w-[80%] p-4 md:p-6 rounded-2xl md:rounded-3xl text-xs md:text-sm leading-relaxed font-medium ${msg.role === 'user' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20 rounded-tr-none' : 'bg-white/5 border border-white/10 text-slate-200 backdrop-blur-3xl rounded-tl-none'}`}>
                                    {msg.content}
                                </div>
                            </motion.div>
                        ))}
                        {isLoading && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3 md:gap-6">
                                <div className="h-10 w-10 md:h-12 md:w-12 bg-slate-900 border border-white/10 rounded-xl md:rounded-2xl flex items-center justify-center">
                                    <Bot className="h-5 w-5 md:h-6 md:w-6 text-indigo-400 animate-pulse" />
                                </div>
                                <div className="bg-white/5 border border-white/10 p-4 md:p-6 rounded-2xl md:rounded-3xl rounded-tl-none flex items-center gap-2">
                                    <span className="text-slate-500 font-bold text-[10px] md:text-xs uppercase tracking-widest">Thinking</span>
                                    <div className="flex gap-1">
                                        <div className="h-1 w-1 md:h-1.5 md:w-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                        <div className="h-1 w-1 md:h-1.5 md:w-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                        <div className="h-1 w-1 md:h-1.5 md:w-1.5 bg-indigo-500 rounded-full animate-bounce"></div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Input Station */}
            <div className="p-4 md:p-8">
                <div className="max-w-4xl mx-auto">
                    <form onSubmit={handleSend} className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-violet-500/20 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask Genie..."
                            className="relative w-full bg-white/5 border border-white/10 rounded-2xl md:rounded-3xl py-4 md:py-6 pl-12 md:pl-16 pr-16 md:pr-24 text-xs md:text-sm text-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500/30 outline-none transition-all placeholder:text-slate-600 font-medium backdrop-blur-2xl"
                        />
                        <div className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2">
                            <Paperclip size={18} className="text-slate-500 hover:text-indigo-400 cursor-pointer transition-colors" />
                        </div>
                        <div className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2">
                            <button
                                type="submit"
                                disabled={!input.trim() || isLoading}
                                className="h-10 md:h-12 w-10 md:w-auto px-0 md:px-6 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl md:rounded-2xl flex items-center justify-center gap-2 transition-all shadow-xl shadow-indigo-600/20 disabled:opacity-30 active:scale-95"
                            >
                                {isLoading ? <Loader2 className="animate-spin h-4 w-4 md:h-5 md:w-5" /> : <><Send size={18} /> <span className="hidden md:block">Ask Genie</span></>}
                            </button>
                        </div>
                    </form>
                    <p className="mt-4 text-center text-[8px] md:text-[10px] text-slate-700 font-black uppercase tracking-[0.2em]">StudyGenie Neural Core v2.4</p>
                </div>
            </div>
        </div>
    );
};

export default AIChat;

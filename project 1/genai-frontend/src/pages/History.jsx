import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MessageSquare, FileText, Clock, Trash2, ArrowRight, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { useApp } from '../context/AppContext';

const SAMPLE_CHATS = [
    { id: 1, title: 'Explain React Server Components', type: 'Chat', model: 'GPT-4', tokens: 1240, date: 'Today, 09:14 AM', tags: ['React', 'Frontend'] },
    { id: 2, title: 'Refactor this Python class to async', type: 'Code', model: 'GPT-4', tokens: 880, date: 'Today, 08:02 AM', tags: ['Python', 'Async'] },
    { id: 3, title: 'Write unit tests for auth module', type: 'Code', model: 'GPT-3.5', tokens: 620, date: 'Yesterday', tags: ['Testing', 'Auth'] },
    { id: 4, title: 'System design for a URL shortener', type: 'Chat', model: 'GPT-4', tokens: 2100, date: 'Yesterday', tags: ['System Design'] },
    { id: 5, title: 'Marketing copy for SaaS landing page', type: 'Chat', model: 'GPT-3.5', tokens: 540, date: 'Feb 20', tags: ['Marketing', 'Copy'] },
    { id: 6, title: 'Debug this Rust lifetime error', type: 'Code', model: 'GPT-4', tokens: 950, date: 'Feb 19', tags: ['Rust', 'Debug'] },
];

const History = () => {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');
    const [chats, setChats] = useState(SAMPLE_CHATS);

    const filters = ['All', 'Chat', 'Code'];

    const filtered = chats.filter(c => {
        const matchFilter = filter === 'All' || c.type === filter;
        const matchSearch = c.title.toLowerCase().includes(search.toLowerCase());
        return matchFilter && matchSearch;
    });

    const deleteChat = (id) => {
        setChats(prev => prev.filter(c => c.id !== id));
        toast.success('Removed from history');
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white">Chat History</h1>
                    <p className="text-slate-400 text-sm mt-1">All your past AI conversations and generations.</p>
                </div>
                <button onClick={() => { setChats([]); toast.success('History cleared'); }}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all"
                    style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: 'rgba(239,68,68,0.8)' }}>
                    <Trash2 size={14} /> Clear All
                </button>
            </div>

            {/* Search + Filter */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3.5 top-2.5 text-slate-500" size={16} />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search history..."
                        className="w-full rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none bg-slate-900 border border-slate-800 text-white focus:border-indigo-500/50" />
                </div>
                <div className="flex gap-2">
                    {filters.map(f => (
                        <button key={f} onClick={() => setFilter(f)}
                            className="px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all"
                            style={{ background: filter === f ? '#4f46e5' : 'rgba(255,255,255,0.04)', color: filter === f ? 'white' : 'rgba(255,255,255,0.4)', border: `1px solid ${filter === f ? 'transparent' : 'rgba(255,255,255,0.08)'}` }}>
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* List */}
            <div className="space-y-3">
                <AnimatePresence>
                    {filtered.length === 0 ? (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                            className="py-20 text-center rounded-2xl border border-slate-800 bg-slate-900/30">
                            <Clock className="h-10 w-10 text-slate-700 mx-auto mb-4" />
                            <p className="text-slate-500 font-bold">No history found</p>
                        </motion.div>
                    ) : filtered.map((chat, i) => (
                        <motion.div key={chat.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.04 }}
                            className="flex items-center justify-between p-4 rounded-2xl border border-slate-800 bg-slate-900/40 group hover:border-indigo-500/30 transition-all">
                            <div className="flex items-center gap-4 flex-1 min-w-0">
                                <div className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 ${chat.type === 'Code' ? 'bg-teal-500/10' : 'bg-indigo-500/10'}`}>
                                    {chat.type === 'Code' ? <FileText size={18} className="text-teal-400" /> : <MessageSquare size={18} className="text-indigo-400" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="text-sm font-bold text-white truncate">{chat.title}</h4>
                                    <p className="text-xs text-slate-500 font-medium mt-0.5">{chat.model} · {chat.tokens.toLocaleString()} tokens · {chat.date}</p>
                                </div>
                                <div className="hidden md:flex gap-1.5">
                                    {chat.tags.map(t => (
                                        <span key={t} className="text-[10px] font-black px-2 py-0.5 rounded-md bg-slate-800 text-slate-400">{t}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center gap-2 ml-4">
                                <Link to="/chat" className="opacity-0 group-hover:opacity-100 p-2 rounded-xl bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 transition-all">
                                    <ArrowRight size={14} />
                                </Link>
                                <button onClick={() => deleteChat(chat.id)} className="opacity-0 group-hover:opacity-100 p-2 rounded-xl text-slate-600 hover:text-rose-400 hover:bg-rose-500/10 transition-all">
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {filtered.length > 0 && (
                <p className="text-xs text-center text-slate-600 font-medium">{filtered.length} sessions · {filtered.reduce((a, c) => a + c.tokens, 0).toLocaleString()} total tokens used</p>
            )}
        </div>
    );
};

export default History;

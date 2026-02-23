import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Copy, Zap, Code, MessageSquare, PenTool, BarChart2, Lightbulb, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const TEMPLATES = [
    { id: 1, icon: '🔍', title: 'Code Review Expert', category: 'Code', prompt: 'Review this code for bugs, performance issues, and best practices. Provide specific line-by-line feedback:\n\n[PASTE YOUR CODE HERE]', uses: 2341, rating: 4.9, color: '#6366f1' },
    { id: 2, icon: '🐛', title: 'Debug Assistant', category: 'Code', prompt: 'I am getting this error:\n[ERROR]\n\nHere is my code:\n[CODE]\n\nPlease identify the root cause and provide a fix with explanation.', uses: 1892, rating: 4.8, color: '#8b5cf6' },
    { id: 3, icon: '📖', title: 'Explain Like I\'m 5', category: 'Learning', prompt: 'Explain [CONCEPT] in the simplest way possible. Use an analogy, a real-world example, and end with a one-sentence summary I can repeat to others.', uses: 3104, rating: 4.9, color: '#06b6d4' },
    { id: 4, icon: '✍️', title: 'Blog Post Writer', category: 'Writing', prompt: 'Write a detailed, SEO-optimized blog post about [TOPIC]. Target audience: [AUDIENCE]. Tone: [TONE]. Include a hook, 5 H2 sections, and a compelling CTA at the end.', uses: 987, rating: 4.7, color: '#10b981' },
    { id: 5, icon: '📊', title: 'Data Analysis Plan', category: 'Analysis', prompt: 'I have a dataset with these columns: [COLUMNS]. My goal is to [GOAL]. Create a step-by-step analysis plan with specific Python code snippets for each step.', uses: 654, rating: 4.6, color: '#f59e0b' },
    { id: 6, icon: '🚀', title: 'System Design Blueprint', category: 'Technical', prompt: 'Design a scalable system for [USE CASE] that needs to handle [SCALE]. Cover: architecture diagram description, tech stack choices with justifications, database design, caching strategy, and potential bottlenecks.', uses: 1205, rating: 4.9, color: '#ef4444' },
    { id: 7, icon: '🤝', title: 'API Contract Writer', category: 'Code', prompt: 'Write a complete REST API specification for [SERVICE]. Include: all endpoints with HTTP methods, request/response schemas in JSON, error codes, authentication approach, and example curl commands.', uses: 743, rating: 4.7, color: '#a855f7' },
    { id: 8, icon: '💡', title: 'Brainstorm Session', category: 'Creative', prompt: 'Generate 15 creative and unconventional ideas for [PROBLEM/TOPIC]. Group them by theme, rate each on feasibility (1-5) and impact (1-5), and highlight your top 3 recommendations with reasoning.', uses: 1562, rating: 4.8, color: '#f97316' },
];

const CATEGORIES = ['All', 'Code', 'Writing', 'Learning', 'Analysis', 'Technical', 'Creative'];

const Templates = () => {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [favorites, setFavorites] = useState(new Set([1, 3]));

    const filtered = TEMPLATES.filter(t => {
        const matchCat = category === 'All' || t.category === category;
        const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.prompt.toLowerCase().includes(search.toLowerCase());
        return matchCat && matchSearch;
    });

    const copyPrompt = (prompt, title) => {
        navigator.clipboard.writeText(prompt).catch(() => { });
        toast.success(`"${title}" copied! Paste it in Chat.`);
    };

    const toggleFav = (id) => {
        setFavorites(prev => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-white">Prompt Templates</h1>
                <p className="text-slate-400 text-sm mt-1">Battle-tested prompts to supercharge your AI workflow. Click to copy, then paste in Chat.</p>
            </div>

            {/* Search + Filter */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3.5 top-2.5 text-slate-500" size={16} />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search templates..."
                        className="w-full rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none bg-slate-900 border border-slate-800 text-white focus:border-indigo-500/50" />
                </div>
            </div>
            <div className="flex gap-2 flex-wrap">
                {CATEGORIES.map(c => (
                    <button key={c} onClick={() => setCategory(c)}
                        className="px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all"
                        style={{ background: category === c ? '#4f46e5' : 'rgba(255,255,255,0.04)', color: category === c ? 'white' : 'rgba(255,255,255,0.4)', border: `1px solid ${category === c ? 'transparent' : 'rgba(255,255,255,0.08)'}` }}>
                        {c}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filtered.map((t, i) => (
                    <motion.div key={t.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                        className="group p-6 rounded-2xl border border-slate-800 bg-slate-900/40 hover:border-slate-700 transition-all">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="text-2xl">{t.icon}</div>
                                <div>
                                    <h3 className="text-sm font-black text-white">{t.title}</h3>
                                    <p className="text-[10px] font-bold uppercase tracking-widest mt-0.5" style={{ color: t.color }}>{t.category}</p>
                                </div>
                            </div>
                            <button onClick={() => toggleFav(t.id)}
                                className={`p-1.5 rounded-lg transition-all ${favorites.has(t.id) ? 'text-amber-400' : 'text-slate-700 hover:text-amber-400'}`}>
                                <Star size={16} fill={favorites.has(t.id) ? 'currentColor' : 'none'} />
                            </button>
                        </div>
                        <p className="text-xs text-slate-500 font-medium leading-relaxed mb-5 line-clamp-3">{t.prompt}</p>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-[10px] font-black text-slate-600 uppercase tracking-widest">
                                <span>{t.uses.toLocaleString()} uses</span>
                                <span>★ {t.rating}</span>
                            </div>
                            <button onClick={() => copyPrompt(t.prompt, t.title)}
                                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black transition-all opacity-100 md:opacity-0 group-hover:opacity-100"
                                style={{ background: `${t.color}15`, color: t.color, border: `1px solid ${t.color}30` }}>
                                <Copy size={12} /> Copy
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Templates;

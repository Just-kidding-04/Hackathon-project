import React, { useState } from 'react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { Users, Globe, Briefcase, Filter, Star, ArrowRight, ExternalLink } from 'lucide-react';

const INVESTORS = [
    { id: 1, name: 'Sequoia Capital', type: 'VC Fund', stage: ['Series A', 'Series B', 'Series C'], focus: ['SaaS', 'AI', 'Healthcare'], portfolio: 842, matched: 96, avatar: '🏔️' },
    { id: 2, name: 'Y Combinator', type: 'Accelerator', stage: ['Pre-Seed', 'Seed'], focus: ['Any', 'B2B', 'Consumer'], portfolio: 4000, matched: 91, avatar: '🌱' },
    { id: 3, name: 'Priya Singh', type: 'Angel', stage: ['Pre-Seed', 'Seed'], focus: ['Fintech', 'EdTech'], portfolio: 32, matched: 88, avatar: '👩' },
    { id: 4, name: 'Andreessen Horowitz', type: 'VC Fund', stage: ['Seed', 'Series A', 'Series B'], focus: ['Crypto', 'AI', 'Bio'], portfolio: 514, matched: 85, avatar: '🔵' },
    { id: 5, name: 'Marcus Webb', type: 'Angel', stage: ['Pre-Seed'], focus: ['Climate', 'Impact'], portfolio: 18, matched: 82, avatar: '♻️' },
    { id: 6, name: 'First Round Capital', type: 'VC Fund', stage: ['Seed', 'Series A'], focus: ['Enterprise', 'SaaS'], portfolio: 285, matched: 80, avatar: '1️⃣' },
];

const Investors = () => {
    const [filter, setFilter] = useState('All');
    const filters = ['All', 'VC Fund', 'Angel', 'Accelerator'];

    const filtered = filter === 'All' ? INVESTORS : INVESTORS.filter(i => i.type === filter);

    return (
        <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #0d0005 0%, #1a0010 50%, #0d0005 100%)' }}>
            <div className="fixed inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 70% 0%, rgba(225,29,72,0.06) 0, transparent 60%)' }} />
            <div className="relative z-10 max-w-6xl mx-auto p-6 md:p-12">
                <header className="mb-10">
                    <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-2">
                        <Users size={28} style={{ color: '#f43f5e' }} /> Investor Network
                    </h1>
                    <p className="text-xs font-bold uppercase tracking-widest mt-1" style={{ color: 'rgba(244,63,94,0.5)' }}>500+ verified investors actively deploying capital</p>
                </header>
                <div className="flex gap-2 flex-wrap mb-8">
                    {filters.map(f => (
                        <button key={f} onClick={() => setFilter(f)}
                            className="px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all"
                            style={{ background: filter === f ? 'rgba(244,63,94,0.15)' : 'rgba(255,255,255,0.03)', border: `1px solid ${filter === f ? 'rgba(244,63,94,0.4)' : 'rgba(255,255,255,0.06)'}`, color: filter === f ? '#f43f5e' : 'rgba(255,255,255,0.4)' }}>
                            {f}
                        </button>
                    ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((inv, i) => (
                        <motion.div key={inv.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                            className="p-6 rounded-3xl" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
                            <div className="flex items-center gap-3 mb-5">
                                <div className="h-12 w-12 rounded-2xl flex items-center justify-center text-2xl" style={{ background: 'rgba(244,63,94,0.1)' }}>{inv.avatar}</div>
                                <div>
                                    <h3 className="text-sm font-black text-white">{inv.name}</h3>
                                    <p className="text-[10px] font-black uppercase tracking-wide" style={{ color: '#f43f5e' }}>{inv.type}</p>
                                </div>
                                <div className="ml-auto text-center">
                                    <p className="text-lg font-black" style={{ color: '#f43f5e' }}>{inv.matched}%</p>
                                    <p className="text-[9px] font-black uppercase text-white opacity-30">Match</p>
                                </div>
                            </div>
                            <div className="mb-4">
                                <p className="text-[10px] font-black uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.3)' }}>Invests in</p>
                                <div className="flex flex-wrap gap-1.5">
                                    {inv.focus.map(f => <span key={f} className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: 'rgba(244,63,94,0.1)', color: '#fda4af' }}>{f}</span>)}
                                </div>
                            </div>
                            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest mb-5" style={{ color: 'rgba(255,255,255,0.3)' }}>
                                <span>{inv.portfolio} portfolio cos</span>
                                <span>{inv.stage[0]}</span>
                            </div>
                            <button onClick={() => toast.success(`Request sent to ${inv.name}!`)}
                                className="w-full py-2.5 rounded-2xl text-xs font-black text-white transition-all"
                                style={{ background: 'rgba(244,63,94,0.12)', border: '1px solid rgba(244,63,94,0.25)' }}>
                                Request Introduction
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Investors;

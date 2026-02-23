import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Briefcase, Building, Globe, Award, Users, ChevronRight, ExternalLink, Filter } from 'lucide-react';

const CASES = [
    { id: 1, client: 'MegaBank Corp', industry: 'Finance', title: 'Digital Core Banking Migration', outcome: '60% faster transactions · $12M cost saved', duration: '18 months', team: 8, emoji: '🏦', tag: 'Digital Transform' },
    { id: 2, client: 'RetailNova', industry: 'Retail', title: 'Omnichannel Supply Chain Optimization', outcome: '35% inventory reduction · 99.2% fulfillment rate', duration: '12 months', team: 5, emoji: '🛒', tag: 'Operations' },
    { id: 3, client: 'HealthFirst', industry: 'Healthcare', title: 'AI-Powered Patient Flow Management', outcome: '28% ER wait time reduction · KLAS #1 rated', duration: '9 months', team: 6, emoji: '🏥', tag: 'Healthcare IT' },
    { id: 4, client: 'GreenEnergy Co.', industry: 'Energy', title: 'ESG Reporting & Sustainability Roadmap', outcome: '42% carbon reduction by 2026 · Full SEC compliance', duration: '6 months', team: 4, emoji: '⚡', tag: 'ESG' },
];

const SERVICES = [
    { title: 'Strategy Consulting', desc: 'Market entry, corporate strategy, and competitive positioning across all major industries.', icon: '🎯' },
    { title: 'Digital Transformation', desc: 'End-to-end technology modernization from cloud migration to full stack AI integration.', icon: '💡' },
    { title: 'M&A Advisory', desc: 'Due diligence, valuation, integration planning for mergers, acquisitions, and divestitures.', icon: '🤝' },
    { title: 'Operations & Lean', desc: 'Process redesign, Six Sigma, supply chain optimization, and continuous improvement programs.', icon: '⚙️' },
];

const Services = () => {
    const [activeTab, setActiveTab] = useState('services');

    return (
        <div className="min-h-screen overflow-x-hidden pt-16" style={{
            background: 'linear-gradient(160deg, #020810 0%, #030c18 50%, #010610 100%)',
            backgroundImage: 'radial-gradient(at 20% 20%, rgba(161,138,77,0.06) 0, transparent 50%)',
        }}>
            <div className="relative z-10 max-w-6xl mx-auto p-6 md:p-12">
                {/* Hero */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-16 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-black uppercase tracking-widest"
                        style={{ background: 'rgba(161,138,77,0.1)', border: '1px solid rgba(161,138,77,0.25)', color: '#d4af60' }}>
                        <Award size={12} /> 25 Years of Excellence
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4">Services & Case Studies</h1>
                    <p className="text-lg font-medium max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.45)' }}>
                        From Fortune 500 strategy to mid-market digital transformation — we deliver measurable results.
                    </p>
                </motion.div>

                {/* Tabs */}
                <div className="flex gap-2 mb-12 justify-center">
                    {['services', 'case-studies'].map(t => (
                        <button key={t} onClick={() => setActiveTab(t)}
                            className="px-6 py-2.5 rounded-2xl text-sm font-black capitalize transition-all"
                            style={{ background: activeTab === t ? 'rgba(212,175,96,0.15)' : 'rgba(255,255,255,0.03)', border: `1px solid ${activeTab === t ? 'rgba(212,175,96,0.4)' : 'rgba(255,255,255,0.06)'}`, color: activeTab === t ? '#d4af60' : 'rgba(255,255,255,0.4)' }}>
                            {t === 'case-studies' ? 'Case Studies' : 'Services'}
                        </button>
                    ))}
                </div>

                {activeTab === 'services' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {SERVICES.map((s, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                                className="p-8 rounded-3xl group cursor-pointer transition-all hover:-translate-y-1"
                                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(212,175,96,0.1)' }}>
                                <div className="text-4xl mb-5">{s.icon}</div>
                                <h3 className="text-lg font-black text-white mb-3">{s.title}</h3>
                                <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.45)' }}>{s.desc}</p>
                                <button onClick={() => toast.success('Consultation request sent!')}
                                    className="flex items-center gap-1.5 text-xs font-black transition-all" style={{ color: '#d4af60' }}>
                                    Request Consultation <ChevronRight size={14} />
                                </button>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="space-y-6">
                        {CASES.map((c, i) => (
                            <motion.div key={c.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                                className="p-6 md:p-8 rounded-3xl flex flex-col md:flex-row gap-6"
                                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(212,175,96,0.08)' }}>
                                <div className="text-5xl flex-shrink-0">{c.emoji}</div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="text-xs font-black uppercase tracking-widest px-2.5 py-1 rounded-full" style={{ background: 'rgba(212,175,96,0.08)', color: '#d4af60', border: '1px solid rgba(212,175,96,0.15)' }}>{c.tag}</span>
                                        <span className="text-xs font-bold" style={{ color: 'rgba(255,255,255,0.3)' }}>{c.industry}</span>
                                    </div>
                                    <h3 className="text-base font-black text-white mb-1">{c.title}</h3>
                                    <p className="text-xs font-bold mb-3" style={{ color: 'rgba(212,175,96,0.7)' }}>Client: {c.client}</p>
                                    <div className="flex items-center gap-2 text-sm font-medium mb-4" style={{ color: 'rgba(34,197,94,0.9)' }}>
                                        ✓ {c.outcome}
                                    </div>
                                    <div className="flex gap-4 text-[10px] font-black uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.3)' }}>
                                        <span>{c.duration}</span>
                                        <span>{c.team}-person team</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* CTA */}
                <div className="mt-16 p-10 rounded-3xl text-center" style={{ background: 'rgba(212,175,96,0.05)', border: '1px solid rgba(212,175,96,0.12)' }}>
                    <h2 className="text-2xl font-black text-white mb-4">Ready to start your transformation?</h2>
                    <p className="font-medium mb-8" style={{ color: 'rgba(255,255,255,0.4)' }}>Schedule a 30-minute discovery call with one of our senior partners.</p>
                    <button onClick={() => toast.success('We will contact you within 24 hours!')}
                        className="px-10 py-4 rounded-2xl font-black text-sm"
                        style={{ background: 'linear-gradient(135deg, #92742a, #d4af60)', color: '#000', boxShadow: '0 0 30px rgba(212,175,96,0.25)' }}>
                        Book a Discovery Call
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Services;

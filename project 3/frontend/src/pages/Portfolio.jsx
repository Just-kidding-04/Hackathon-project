import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { ExternalLink, Globe, Star, ArrowRight, Filter } from 'lucide-react';

const PROJECTS = [
    {
        id: 1,
        title: 'FinFlow — Banking Super-App',
        client: 'Axiom Bank',
        category: 'FinTech',
        year: 2024,
        stack: ['React Native', 'Node.js', 'PostgreSQL', 'AWS'],
        desc: 'A complete mobile banking platform serving 4M+ users with real-time payments, smart budgeting, and AI-powered fraud detection.',
        results: ['4M+ active users', '99.99% uptime', '2s avg transaction time'],
        color: '#4f46e5',
        emoji: '🏦',
    },
    {
        id: 2,
        title: 'MedTrack — Clinical Suite',
        client: 'HealthFirst USA',
        category: 'HealthTech',
        year: 2024,
        stack: ['Next.js', 'Python', 'MongoDB', 'Azure'],
        desc: 'An end-to-end clinical management system for 200+ hospitals. Features e-prescriptions, patient portals, and HL7 FHIR compliance.',
        results: ['200+ hospitals onboarded', '40% admin time saved', 'HIPAA certified'],
        color: '#0891b2',
        emoji: '🏥',
    },
    {
        id: 3,
        title: 'Volta — EV Fleet Management',
        client: 'GreenDrive Corp.',
        category: 'CleanTech',
        year: 2023,
        stack: ['Vue.js', 'Go', 'InfluxDB', 'GCP'],
        desc: 'Real-time fleet intelligence for EV operators: charge scheduling, route optimization, and predictive maintenance dashboards.',
        results: ['28% energy cost reduction', '600 EVs managed', 'ISO 27001 compliant'],
        color: '#16a34a',
        emoji: '⚡',
    },
    {
        id: 4,
        title: 'ShelfAI — Retail Intelligence',
        client: 'Crestview Retail',
        category: 'RetailTech',
        year: 2023,
        stack: ['React', 'FastAPI', 'Redis', 'TensorFlow'],
        desc: 'Computer vision platform for brick-and-mortar retailers: shelf analytics, stockout alerts, and planogram compliance monitoring.',
        results: ['18% sales uplift', '90% stockout reduction', '<200ms detection'],
        color: '#d97706',
        emoji: '🛒',
    },
    {
        id: 5,
        title: 'LearnOS — EdTech Platform',
        client: 'University of Nova',
        category: 'EdTech',
        year: 2022,
        stack: ['React', 'Django', 'MySQL', 'WebRTC'],
        desc: 'A comprehensive LMS with live classes, interactive assessments, and adaptive learning paths for 50,000+ students.',
        results: ['50K+ learners', '4.8/5 satisfaction', 'SCORM 2004 compatible'],
        color: '#9333ea',
        emoji: '🎓',
    },
    {
        id: 6,
        title: 'PropSense — Real Estate AI',
        client: 'Century Capital',
        category: 'PropTech',
        year: 2022,
        stack: ['React', 'Python', 'Elasticsearch', 'Heroku'],
        desc: 'AI-driven property valuation and market intelligence platform for institutional investors and agents.',
        results: ['98% valuation accuracy', '$2.4B portfolio tracked', '3x faster due diligence'],
        color: '#e11d48',
        emoji: '🏘️',
    },
];

const CATEGORIES = ['All', 'FinTech', 'HealthTech', 'CleanTech', 'RetailTech', 'EdTech', 'PropTech'];

const Portfolio = () => {
    const [filter, setFilter] = useState('All');
    const [selected, setSelected] = useState(null);

    const filtered = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === filter);

    return (
        <div className="min-h-screen pt-20 pb-20" style={{ background: 'linear-gradient(160deg, #f8faff 0%, #f0f4ff 100%)' }}>
            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* Header */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16 pt-8">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-black uppercase tracking-widest bg-indigo-50 border border-indigo-100 text-indigo-600">
                        <Star size={12} /> 50+ Projects Delivered
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter mb-4">
                        Our Work Speaks<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">for Itself</span>
                    </h1>
                    <p className="text-lg text-slate-500 font-medium max-w-xl mx-auto">
                        From seed-stage startups to enterprise transformations — we build software that scales.
                    </p>
                </motion.div>

                {/* Filters */}
                <div className="flex flex-wrap gap-2 justify-center mb-10">
                    {CATEGORIES.map(c => (
                        <button key={c} onClick={() => setFilter(c)}
                            className="px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all"
                            style={{
                                background: filter === c ? '#4f46e5' : 'white',
                                color: filter === c ? 'white' : '#64748b',
                                boxShadow: filter === c ? '0 4px 15px rgba(79,70,229,0.3)' : '0 1px 3px rgba(0,0,0,0.06)',
                                border: '1px solid rgba(0,0,0,0.05)',
                            }}>
                            {c}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filtered.map((p, i) => (
                        <motion.div key={p.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.07 }}
                            onClick={() => setSelected(selected?.id === p.id ? null : p)}
                            className="group cursor-pointer rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all"
                            style={{ background: 'white', border: '1px solid rgba(0,0,0,0.06)' }}>
                            {/* Top color band */}
                            <div className="h-2" style={{ background: p.color }} />
                            <div className="p-6">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="text-4xl">{p.emoji}</div>
                                    <div className="text-right">
                                        <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full" style={{ background: `${p.color}12`, color: p.color }}>{p.category}</span>
                                        <p className="text-[10px] font-bold text-slate-400 mt-1">{p.year}</p>
                                    </div>
                                </div>
                                <h3 className="text-base font-black text-slate-900 mb-1">{p.title}</h3>
                                <p className="text-xs font-bold text-slate-400 mb-3">Client: {p.client}</p>
                                <p className="text-sm text-slate-500 leading-relaxed mb-5">{p.desc}</p>

                                {/* Results */}
                                <div className="flex flex-wrap gap-1.5 mb-5">
                                    {p.results.map(r => (
                                        <span key={r} className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-50 text-slate-600 border border-slate-100">✓ {r}</span>
                                    ))}
                                </div>

                                {/* Stack */}
                                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-50">
                                    {p.stack.map(s => (
                                        <span key={s} className="text-[10px] font-black px-2 py-0.5 rounded-md"
                                            style={{ background: `${p.color}10`, color: p.color }}>{s}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <div className="mt-20 p-10 rounded-3xl text-center" style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)' }}>
                    <h2 className="text-2xl font-black text-white mb-3">Have a project in mind?</h2>
                    <p className="text-indigo-200 font-medium mb-6">Let's build something great together.</p>
                    <button onClick={() => toast.success('We\'ll reach out within 24 hours!')}
                        className="px-8 py-3.5 rounded-2xl font-black text-indigo-700 bg-white hover:bg-indigo-50 transition-all"
                        style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>
                        Start a Project <ArrowRight className="inline ml-1" size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Portfolio;

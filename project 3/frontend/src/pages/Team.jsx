import React from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { LinkedinIcon, Twitter, Globe, Mail } from 'lucide-react';

const TEAM = [
    {
        name: 'Arjun Nair',
        role: 'CEO & Co-founder',
        bio: 'Former VP Engineering at Oracle. 20+ years building enterprise software. Led teams of 250+ engineers across APAC.',
        expertise: ['Strategy', 'Enterprise Architecture', 'Cloud'],
        emoji: '👨‍💼',
        color: '#4f46e5',
    },
    {
        name: 'Divya Krishnan',
        role: 'CTO',
        bio: 'Ex-Google SWE, Stanford CS PhD. Specializes in distributed systems and AI infrastructure. 5 patents filed.',
        expertise: ['AI/ML', 'Distributed Systems', 'Platform Design'],
        emoji: '👩‍🔬',
        color: '#0891b2',
    },
    {
        name: 'Marcus Stewart',
        role: 'Head of Delivery',
        bio: 'PMP & SAFe certified. Delivered 50+ enterprise projects across FinTech, HealthTech, and Retail with zero missed deadlines.',
        expertise: ['Agile', 'Risk Management', 'FinTech'],
        emoji: '🧑‍💼',
        color: '#16a34a',
    },
    {
        name: 'Priya Venkat',
        role: 'Head of Design',
        bio: 'Apple Design Award winner. Passionate about inclusive design and systems thinking. Former Lead Designer at Airbnb.',
        expertise: ['UX Research', 'Design Systems', 'Accessibility'],
        emoji: '👩‍🎨',
        color: '#9333ea',
    },
    {
        name: 'Samuel Park',
        role: 'Lead Cloud Architect',
        bio: 'AWS Community Hero. Architected solutions serving 100M+ requests/day. Deep expertise in multi-cloud and FinOps.',
        expertise: ['AWS', 'Azure', 'Kubernetes', 'FinOps'],
        emoji: '☁️',
        color: '#f59e0b',
    },
    {
        name: 'Elena Romanova',
        role: 'Head of Security',
        bio: 'CISSP, CEH certified. Former senior consultant at Big 4. Specialises in zero-trust architecture and GDPR compliance.',
        expertise: ['Cybersecurity', 'Compliance', 'Zero Trust'],
        emoji: '🔐',
        color: '#e11d48',
    },
];

const VALUES = [
    { icon: '🤝', title: 'Client First', desc: 'Every decision is filtered through one question: does this serve our client\'s long-term success?' },
    { icon: '🔬', title: 'Craft Over Speed', desc: 'We take the time to do it right — architecture, code quality, and testing — no shortcuts.' },
    { icon: '🌍', title: 'Diverse Perspectives', desc: 'Our team spans 12 nationalities. We believe diverse teams build better products for diverse users.' },
];

const Team = () => (
    <div className="min-h-screen pt-20 pb-20" style={{ background: 'linear-gradient(160deg, #f8faff 0%, #f0f4ff 100%)' }}>
        <div className="max-w-6xl mx-auto px-6 md:px-12">

            {/* Hero */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-20 pt-10">
                <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter mb-5">
                    The People Behind<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">the Code</span>
                </h1>
                <p className="text-lg text-slate-500 font-medium max-w-xl mx-auto">
                    A team of engineers, designers, and strategists obsessed with building software that lasts.
                </p>
            </motion.div>

            {/* Values */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20">
                {VALUES.map((v, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                        className="p-6 rounded-3xl text-center" style={{ background: 'white', border: '1px solid rgba(0,0,0,0.06)', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                        <div className="text-3xl mb-3">{v.icon}</div>
                        <h3 className="text-sm font-black text-slate-900 mb-2">{v.title}</h3>
                        <p className="text-xs text-slate-500 leading-relaxed font-medium">{v.desc}</p>
                    </motion.div>
                ))}
            </div>

            {/* Team grid */}
            <h2 className="text-2xl font-black text-slate-900 text-center mb-10">Leadership Team</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                {TEAM.map((m, i) => (
                    <motion.div key={i} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.07 }}
                        className="p-6 rounded-3xl group" style={{ background: 'white', border: '1px solid rgba(0,0,0,0.06)', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                        <div className="h-1 rounded-full mb-6 w-16" style={{ background: m.color }} />
                        <div className="text-5xl mb-5">{m.emoji}</div>
                        <h3 className="text-base font-black text-slate-900">{m.name}</h3>
                        <p className="text-xs font-bold mb-3" style={{ color: m.color }}>{m.role}</p>
                        <p className="text-sm text-slate-500 leading-relaxed mb-4">{m.bio}</p>
                        <div className="flex flex-wrap gap-1.5 mb-4">
                            {m.expertise.map(e => (
                                <span key={e} className="text-[10px] font-black px-2 py-0.5 rounded-full"
                                    style={{ background: `${m.color}10`, color: m.color, border: `1px solid ${m.color}20` }}>{e}</span>
                            ))}
                        </div>
                        <div className="flex gap-2 pt-4 border-t border-slate-50">
                            <button onClick={() => toast.info(`Connecting with ${m.name}...`)}
                                className="h-8 w-8 rounded-xl flex items-center justify-center transition-all hover:bg-slate-50"
                                style={{ border: '1px solid rgba(0,0,0,0.06)' }}>
                                <LinkedinIcon size={14} style={{ color: m.color }} />
                            </button>
                            <button onClick={() => toast.info('Opening email client...')}
                                className="h-8 w-8 rounded-xl flex items-center justify-center transition-all hover:bg-slate-50"
                                style={{ border: '1px solid rgba(0,0,0,0.06)' }}>
                                <Mail size={14} className="text-slate-400" />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Join us CTA */}
            <div className="rounded-3xl p-10 text-center bg-gradient-to-br from-indigo-600 to-violet-600">
                <h2 className="text-2xl font-black text-white mb-3">Want to join us?</h2>
                <p className="text-indigo-200 font-medium mb-6">We're hiring across engineering, design, and strategy roles.</p>
                <button onClick={() => toast.success('Careers page coming soon! We\'ll notify you.')}
                    className="px-8 py-3.5 rounded-2xl font-black text-indigo-700 bg-white hover:bg-indigo-50 transition-all">
                    View Open Roles
                </button>
            </div>
        </div>
    </div>
);

export default Team;

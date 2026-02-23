import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, TrendingUp, ShieldCheck, Zap, Star, ChevronRight, Twitter, Linkedin, Mail, ArrowRight, CheckCircle, Users, BarChart2, Globe } from 'lucide-react';

const Landing = () => (
    <div className="bg-white overflow-hidden">
        {/* Hero */}
        <section className="relative min-h-screen flex items-center pt-16 px-6">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-100 -z-10" />
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-24">
                <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-black uppercase tracking-widest mb-8">
                        <Zap size={12} fill="currentColor" className="text-amber-500" /> Global Strategy. Measurable Results.
                    </div>
                    <h1 className="text-6xl md:text-7xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-8">
                        Strategy That <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-600">Moves</span> the Needle.
                    </h1>
                    <p className="text-xl text-slate-500 font-medium leading-relaxed mb-12 max-w-lg">
                        ConsultPro pairs ambitious organizations with elite consultants who specialize in strategy, digital transformation, M&A advisory, and operational excellence.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link to="/signup" className="btn-primary text-lg px-10 py-5 shadow-xl shadow-slate-900/20">
                            Book a Strategy Call <ArrowRight size={20} />
                        </Link>
                        <Link to="/login" className="btn-secondary text-lg px-10 py-5">
                            Explore Services
                        </Link>
                    </div>
                    <div className="mt-12 grid grid-cols-3 gap-6">
                        {[{ n: '500+', l: 'Elite Consultants' }, { n: '$12B+', l: 'Client ROI' }, { n: '98%', l: 'Retention Rate' }].map((s, i) => (
                            <div key={i} className="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                <p className="text-2xl font-black text-slate-900">{s.n}</p>
                                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mt-1">{s.l}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="hidden lg:block">
                    <div className="space-y-4">
                        {[
                            { title: 'Market Entry Strategy', count: '3 Active Projects', color: 'border-l-4 border-slate-900' },
                            { title: 'Digital Transformation', count: '7 Active Projects', color: 'border-l-4 border-blue-500' },
                            { title: 'M&A Due Diligence', count: '2 Active Projects', color: 'border-l-4 border-emerald-500' },
                            { title: 'Operational Excellence', count: '5 Active Projects', color: 'border-l-4 border-amber-500' },
                        ].map((item, i) => (
                            <div key={i} className={`bg-white p-6 rounded-2xl shadow-md border border-slate-100 ${item.color} hover:-translate-x-1 transition-all cursor-pointer`}>
                                <h4 className="font-black text-slate-900">{item.title}</h4>
                                <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">{item.count}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>

        {/* Services */}
        <section className="section-padding bg-slate-900 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <h2 className="text-5xl font-black text-white tracking-tighter mb-6">Our Practice Areas.</h2>
                    <p className="text-xl text-slate-400 font-medium max-w-2xl mx-auto">Deep expertise across the industries that drive the modern global economy.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { icon: <BarChart2 size={28} />, title: 'Corporate Strategy', desc: 'Long-horizon strategic planning, competitive intelligence, and portfolio optimization for Fortune 500s and fast-scaling scaleups alike.', tag: 'Strategy', color: 'text-blue-400' },
                        { icon: <Globe size={28} />, title: 'Digital Transformation', desc: 'End-to-end technology adoption roadmaps. We assess your tech stack, identify gaps, and co-build a phased plan to make you a digital-first organization.', tag: 'Technology', color: 'text-emerald-400' },
                        { icon: <ShieldCheck size={28} />, title: 'Risk & Compliance', desc: 'Navigate complex regulatory environments with confidence. Our compliance specialists cover GDPR, SOC 2, ISO 27001, and sector-specific frameworks.', tag: 'Legal', color: 'text-amber-400' },
                        { icon: <TrendingUp size={28} />, title: 'M&A Advisory', desc: 'From target identification and valuation to post-merger integration — we provide full-cycle M&A support for both buy-side and sell-side mandates.', tag: 'Finance', color: 'text-rose-400' },
                        { icon: <Users size={28} />, title: 'Talent & Organization', desc: 'We help you design organizational structures that scale, build executive teams, and create talent pipelines that retain and attract best-in-class people.', tag: 'HR', color: 'text-violet-400' },
                        { icon: <Briefcase size={28} />, title: 'Market Expansion', desc: 'Move into new geographies with confidence. Our market entry specialists provide on-the-ground intelligence, regulatory guidance, and go-to-market playbooks.', tag: 'Growth', color: 'text-cyan-400' },
                    ].map((s, i) => (
                        <div key={i} className="p-8 bg-slate-800 rounded-2xl hover:bg-slate-700 transition-all cursor-pointer group">
                            <div className={`${s.color} mb-6`}>{s.icon}</div>
                            <span className={`text-[10px] font-black uppercase tracking-widest ${s.color} mb-4 block`}>{s.tag}</span>
                            <h3 className="text-xl font-black text-white mb-3">{s.title}</h3>
                            <p className="text-slate-400 font-medium text-sm leading-relaxed">{s.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Client Testimonials */}
        <section className="section-padding px-6 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-6">Results Our Clients Achieve.</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { name: 'Caroline Mercer', role: 'CEO, Helix Financial Group', text: 'ConsultPro\'s M&A team shepherded our $340M acquisition with flawless execution. Their due diligence process uncovered risks we never would have found alone. Indispensable partners.', stars: 5 },
                        { name: 'Raj Krishnaswamy', role: 'CTO, OmniLogix', text: 'We were drowning in technical debt. ConsultPro\'s digital transformation team built a clear 3-year roadmap and stayed accountable through every phase. We are now 40% more efficient.', stars: 5 },
                        { name: 'Dr. Fatima Al-Rashid', role: 'Director, Meridian Health Systems', text: 'The compliance team navigated us through a full HIPAA and ISO 27001 audit simultaneously. Zero findings. Unparalleled expertise in a high-stakes regulatory environment.', stars: 5 },
                    ].map((t, i) => (
                        <div key={i} className="card-modern bg-slate-50 border-slate-100">
                            <div className="flex mb-6 gap-1">{Array.from({ length: t.stars }).map((_, j) => <Star key={j} size={16} className="text-amber-400" fill="currentColor" />)}</div>
                            <p className="text-slate-700 font-medium leading-relaxed italic mb-8">"{t.text}"</p>
                            <div>
                                <p className="font-black text-slate-900">{t.name}</p>
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">{t.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* CTA */}
        <section className="section-padding px-6 bg-slate-900">
            <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-5xl font-black text-white tracking-tighter mb-8">Ready to Transform Your Business?</h2>
                <p className="text-slate-400 text-xl font-medium mb-14 leading-relaxed">Book a complimentary 45-minute strategy call with a senior consultant. No commitment. Just clarity.</p>
                <Link to="/signup" className="inline-flex items-center gap-3 bg-white text-slate-900 font-black rounded-xl px-12 py-5 text-lg hover:bg-slate-100 transition-all">
                    Schedule Free Consultation <ChevronRight size={20} />
                </Link>
            </div>
        </section>

        {/* Footer */}
        <footer className="bg-slate-950 text-white px-6 pt-20 pb-10">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <div className="h-9 w-9 bg-slate-700 rounded-xl flex items-center justify-center"><Briefcase size={20} /></div>
                            <span className="text-xl font-black tracking-tighter">ConsultPro</span>
                        </div>
                        <p className="text-slate-400 font-medium text-sm leading-relaxed mb-8">Elite consulting for organizations that refuse to settle for ordinary outcomes.</p>
                        <div className="flex gap-3">
                            {[<Twitter size={18} />, <Linkedin size={18} />].map((icon, i) => (
                                <a key={i} href="#" className="h-10 w-10 bg-slate-800 hover:bg-slate-700 rounded-xl flex items-center justify-center transition-colors">{icon}</a>
                            ))}
                        </div>
                    </div>
                    {[
                        { title: 'Services', links: ['Corporate Strategy', 'Digital Transformation', 'Risk & Compliance', 'M&A Advisory', 'Market Expansion'] },
                        { title: 'Industries', links: ['Financial Services', 'Healthcare', 'Technology', 'Energy', 'Consumer Goods'] },
                        { title: 'Company', links: ['About', 'Our Team', 'Case Studies', 'Careers', 'Privacy Policy'] },
                    ].map((col, i) => (
                        <div key={i}>
                            <h4 className="text-xs font-black uppercase tracking-widest mb-6 text-slate-300">{col.title}</h4>
                            <ul className="space-y-3">
                                {col.links.map(l => <li key={l}><Link to="/" className="text-sm font-medium text-slate-500 hover:text-white transition-colors">{l}</Link></li>)}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">© 2026 ConsultPro Advisory Group. All engagements confidential.</p>
                    <div className="flex items-center gap-2 text-xs text-slate-600 font-medium"><Mail size={14} /> partners@consultpro.com</div>
                </div>
            </div>
        </footer>
    </div>
);

export default Landing;

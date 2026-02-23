import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Rocket, TrendingUp, Users, ShieldCheck, Zap, Star, CheckCircle, ChevronRight, BarChart2, Globe, Mail, Twitter, Linkedin, Github, ArrowRight, Play } from 'lucide-react';

const Landing = () => (
    <div className="bg-white overflow-hidden">
        {/* Hero */}
        <section className="relative min-h-screen flex items-center pt-16 px-6">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 -z-10" />
            <div className="absolute top-20 right-10 w-96 h-96 bg-indigo-200/30 rounded-full blur-[100px] -z-10" />
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-24">
                <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-black uppercase tracking-widest mb-8">
                        <Zap size={12} fill="currentColor" /> Backed by 500+ Global Investors
                    </div>
                    <h1 className="text-6xl md:text-7xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-8">
                        Where Great <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">Startups</span> Find Fuel.
                    </h1>
                    <p className="text-xl text-slate-500 font-medium leading-relaxed mb-12 max-w-lg">
                        PitchSpark connects early-stage founders with verified angel investors, venture capitalists, and startup accelerators — all on one intelligent platform.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link to="/signup" className="btn-primary text-lg px-10 py-5 shadow-2xl shadow-indigo-600/25">
                            Launch Your Pitch <ArrowRight size={20} />
                        </Link>
                        <Link to="/login" className="btn-secondary text-lg px-10 py-5 flex items-center gap-3">
                            <Play size={18} className="text-indigo-600" fill="currentColor" /> Watch How It Works
                        </Link>
                    </div>
                    <div className="mt-12 flex items-center gap-8">
                        <div className="text-center">
                            <p className="text-3xl font-black text-slate-900">$2.4B+</p>
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Deals Closed</p>
                        </div>
                        <div className="h-12 w-px bg-slate-100" />
                        <div className="text-center">
                            <p className="text-3xl font-black text-slate-900">12,000+</p>
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Startups</p>
                        </div>
                        <div className="h-12 w-px bg-slate-100" />
                        <div className="text-center">
                            <p className="text-3xl font-black text-slate-900">500+</p>
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">VCs & Angels</p>
                        </div>
                    </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="hidden lg:block">
                    <div className="relative">
                        <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl border border-slate-100">
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Live Dealflow Activity</p>
                            {[
                                { name: 'NovaBio AI', stage: 'Series A · $5M', icon: '🧬', match: '98%' },
                                { name: 'UrbanFlow', stage: 'Seed · $800k', icon: '🏙️', match: '95%' },
                                { name: 'FinShield', stage: 'Pre-Seed · $250k', icon: '🛡️', match: '91%' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-all mb-2">
                                    <div className="flex items-center gap-4">
                                        <div className="text-2xl">{item.icon}</div>
                                        <div>
                                            <p className="font-black text-slate-900 text-sm">{item.name}</p>
                                            <p className="text-xs font-bold text-slate-400">{item.stage}</p>
                                        </div>
                                    </div>
                                    <div className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-xs font-black">{item.match} match</div>
                                </div>
                            ))}
                            <button className="w-full mt-4 py-3 bg-indigo-600 text-white font-black text-xs uppercase tracking-widest rounded-xl">View All Opportunities</button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>

        {/* Features */}
        <section className="section-padding bg-slate-50 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-6">The Only Platform Founders Need.</h2>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">From your first pitch deck to a signed term sheet — PitchSpark handles every step of your fundraising journey.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { icon: <BarChart2 size={28} className="text-indigo-600" />, title: 'AI Pitch Analyzer', desc: 'Our proprietary algorithm scores your pitch against 200+ data points and benchmarks from successful rounds like yours.', color: 'bg-indigo-50' },
                        { icon: <Globe size={28} className="text-cyan-600" />, title: 'Investor Network', desc: 'Access a curated directory of 500+ verified investors across sectors — from deep tech to consumer goods — all actively deploying capital.', color: 'bg-cyan-50' },
                        { icon: <ShieldCheck size={28} className="text-emerald-600" />, title: 'NDAs & Deal Room', desc: 'Create secure, encrypted data rooms in minutes. Share your cap table, financials, and IP with investor-grade confidentiality.', color: 'bg-emerald-50' },
                        { icon: <TrendingUp size={28} className="text-violet-600" />, title: 'Live Valuation Tools', desc: "Benchmark your startup's valuation against recent market comps with live data from Crunchbase, PitchBook, and CB Insights.", color: 'bg-violet-50' },
                        { icon: <Users size={28} className="text-amber-600" />, title: 'Mentor Marketplace', desc: 'Book 1-on-1 sessions with ex-founders, CFOs, and GTM experts who have done it before — at every stage from pre-seed to IPO.', color: 'bg-amber-50' },
                        { icon: <Star size={28} className="text-rose-600" />, title: 'Demo Day Access', desc: 'Apply to PitchSpark\'s curated Demo Days and get front-row access to top-tier VCs who are actively looking for their next portfolio company.', color: 'bg-rose-50' },
                    ].map((f, i) => (
                        <div key={i} className="card-modern bg-white">
                            <div className={`h-14 w-14 ${f.color} rounded-2xl flex items-center justify-center mb-8`}>{f.icon}</div>
                            <h3 className="text-xl font-black text-slate-900 mb-4">{f.title}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Social Proof */}
        <section className="section-padding px-6 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-6">Trusted by the Next Big Thing.</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { name: 'Priya Sharma', role: 'CEO, NovaBio AI · Series A, $5M', text: 'PitchSpark got us in front of the right investors within 3 weeks. The AI pitch feedback alone was worth it — we rewrote our deck and closed oversubscribed.', stars: 5 },
                        { name: 'Marcus Chen', role: 'CTO, UrbanFlow · Seed, $800k', text: 'The investor matching is scarily accurate. Every VC I connected with through PitchSpark was genuinely interested in our space. 0 wasted meetings.', stars: 5 },
                        { name: 'Sofia Alves', role: 'Founder, FinShield · Pre-Seed', text: 'As a solo founder, the Mentor Marketplace was a game changer. I had my first term sheet 6 weeks after signing up. PitchSpark is the unfair advantage.', stars: 5 },
                    ].map((t, i) => (
                        <div key={i} className="card-modern bg-slate-50 border-slate-100">
                            <div className="flex mb-6">{Array.from({ length: t.stars }).map((_, j) => <Star key={j} size={16} className="text-amber-400" fill="currentColor" />)}</div>
                            <p className="text-slate-700 font-medium leading-relaxed mb-8 italic">"{t.text}"</p>
                            <div>
                                <p className="text-sm font-black text-slate-900">{t.name}</p>
                                <p className="text-xs font-bold text-indigo-500 mt-1">{t.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* CTA Banner */}
        <section className="section-padding px-6 bg-slate-900">
            <div className="max-w-4xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-black uppercase tracking-widest mb-10">
                    <Rocket size={12} /> Limited Spots for Founders — Apply Now
                </div>
                <h2 className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-8">Your Round is Closer Than You Think.</h2>
                <p className="text-xl text-slate-400 font-medium mb-14 leading-relaxed">Stop cold emailing VCs. Join PitchSpark and let the right investors come to you — because your idea deserves to be heard.</p>
                <Link to="/signup" className="inline-flex items-center gap-3 bg-white text-slate-900 font-black rounded-2xl px-12 py-5 text-lg hover:bg-indigo-50 transition-all shadow-2xl">
                    Start Fundraising Today <ChevronRight size={20} />
                </Link>
            </div>
        </section>

        {/* Footer */}
        <Footer />
    </div>
);

const Footer = () => (
    <footer className="bg-slate-950 text-white px-6 pt-20 pb-10">
        <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                <div>
                    <div className="flex items-center gap-2 mb-6">
                        <div className="h-9 w-9 bg-indigo-600 rounded-xl flex items-center justify-center"><Rocket size={20} /></div>
                        <span className="text-xl font-black tracking-tighter">PitchSpark</span>
                    </div>
                    <p className="text-slate-400 font-medium text-sm leading-relaxed mb-8">The intelligent fundraising platform for ambitious founders.</p>
                    <div className="flex gap-3">
                        {[<Twitter size={18} />, <Linkedin size={18} />, <Github size={18} />].map((icon, i) => (
                            <Link key={i} to="/signup" className="h-10 w-10 bg-slate-800 hover:bg-indigo-600 rounded-xl flex items-center justify-center transition-colors">{icon}</Link>
                        ))}
                    </div>
                </div>
                {[
                    { title: 'Platform', links: [{ label: 'Investor Network', to: '/investors' }, { label: 'Pitch Builder', to: '/pitch-builder' }, { label: 'Dashboard', to: '/dashboard' }, { label: 'Sign Up', to: '/signup' }] },
                    { title: 'Resources', links: [{ label: 'About', to: '/investors' }, { label: 'Contact', to: '/signup' }, { label: 'Sign In', to: '/login' }] },
                    { title: 'Company', links: [{ label: 'Home', to: '/' }, { label: 'Sign Up', to: '/signup' }, { label: 'Dashboard', to: '/dashboard' }] },
                ].map((col, i) => (
                    <div key={i}>
                        <h4 className="text-xs font-black uppercase tracking-widest mb-6 text-slate-300">{col.title}</h4>
                        <ul className="space-y-3">
                            {col.links.map(l => <li key={l.label}><Link to={l.to} className="text-sm font-medium text-slate-500 hover:text-white transition-colors">{l.label}</Link></li>)}
                        </ul>
                    </div>
                ))}
            </div>
            <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">© 2026 PitchSpark Inc. Empowering founders worldwide.</p>
                <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                    <Mail size={14} /> hello@pitchspark.io
                </div>
            </div>
        </div>
    </footer>
);

export default Landing;

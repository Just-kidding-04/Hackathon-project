import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Star, PlayCircle, Users, Award, Globe, CheckCircle, ChevronRight, Twitter, Linkedin, Youtube, Mail, ArrowRight, Zap } from 'lucide-react';

const Landing = () => (
    <div className="bg-white overflow-hidden">
        {/* Hero */}
        <section className="relative min-h-screen flex items-center pt-16 px-6">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-white to-indigo-50 -z-10" />
            <div className="absolute top-20 left-10 w-96 h-96 bg-violet-200/20 rounded-full blur-[120px] -z-10" />
            <div className="max-w-7xl mx-auto w-full text-center py-24">
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-50 border border-violet-100 text-violet-600 text-xs font-black uppercase tracking-widest mb-10">
                        <Star size={12} fill="currentColor" /> Rated #1 EdTech Platform 2026 · 4.9 ⭐
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-10">
                        Learn Anything. <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-500">Master Everything.</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed mb-14 max-w-3xl mx-auto">
                        LearnSphere delivers world-class education through 15,000+ expert-led courses, interactive labs, and personalized AI-driven learning paths — all in one place.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-16">
                        <Link to="/signup" className="btn-primary text-lg px-12 py-5 shadow-2xl shadow-violet-600/25">
                            Start Learning Free <ArrowRight size={20} />
                        </Link>
                        <Link to="/login" className="btn-secondary text-lg px-12 py-5 flex items-center gap-3">
                            <PlayCircle size={20} className="text-violet-600" /> Browse Courses
                        </Link>
                    </div>
                    <div className="flex flex-wrap justify-center gap-8 text-sm font-black text-slate-400 uppercase tracking-widest">
                        {['No credit card required', '14-day free trial', '2.5M+ Students', 'Certificate included'].map(t => (
                            <div key={t} className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" />{t}</div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-slate-900 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {[{ n: '2.5M+', l: 'Active Students' }, { n: '15,000+', l: 'Expert Courses' }, { n: '850+', l: 'World-Class Instructors' }, { n: '95%', l: 'Completion Rate' }].map((s, i) => (
                    <div key={i}>
                        <p className="text-4xl md:text-5xl font-black text-white tracking-tighter">{s.n}</p>
                        <p className="text-xs font-black text-slate-500 uppercase tracking-widest mt-2">{s.l}</p>
                    </div>
                ))}
            </div>
        </section>

        {/* Courses */}
        <section className="section-padding px-6 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-6">Learn In-Demand Skills.</h2>
                    <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto">From cloud architecture to product design — our curated learning tracks are built around real-world job outcomes.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { emoji: '🤖', title: 'AI & Machine Learning', desc: 'Build and deploy production-ready ML models with PyTorch, TensorFlow, and Hugging Face. Covers 820+ courses from beginner to advanced researcher level.', tag: 'Most Popular', color: 'bg-violet-50 text-violet-600' },
                        { emoji: '☁️', title: 'Cloud Architecture', desc: 'Master AWS, Azure, and GCP with hands-on labs. Earn official cloud certifications and prepare for DevOps, SRE, and solutions architect roles.', tag: 'Trending', color: 'bg-cyan-50 text-cyan-600' },
                        { emoji: '🎨', title: 'UX/Product Design', desc: 'Design with Figma, conduct user research, and build complete design systems. Led by product designers from teams at Apple, Google, and Airbnb.', tag: 'New', color: 'bg-pink-50 text-pink-600' },
                        { emoji: '🔐', title: 'Cybersecurity', desc: 'Prepare for CompTIA, CISSP, and CEH certifications through live capture-the-flag challenges and real-world penetration testing labs.', tag: 'In Demand', color: 'bg-red-50 text-red-600' },
                        { emoji: '₿', title: 'Web3 & Blockchain', desc: 'Develop Solidity smart contracts, build DApps on Ethereum and Solana, and understand DeFi protocols with expert mentors from the crypto industry.', tag: 'Future Skills', color: 'bg-amber-50 text-amber-600' },
                        { emoji: '📊', title: 'Data Science & Analytics', desc: 'Master SQL, Python, Tableau, and R. Build dashboards, run A/B tests, and tell powerful stories with data to drive real business decisions.', tag: 'Career Ready', color: 'bg-emerald-50 text-emerald-600' },
                    ].map((c, i) => (
                        <div key={i} className="card-modern bg-white group cursor-pointer border border-slate-100">
                            <div className="text-5xl mb-6">{c.emoji}</div>
                            <div className={`inline-block px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${c.color} mb-4`}>{c.tag}</div>
                            <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-violet-600 transition-colors">{c.title}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed text-sm">{c.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Testimonials */}
        <section className="section-padding bg-slate-50 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-6">Students Who Changed Their Lives.</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                        { name: 'Aisha Patel', role: '→ Software Engineer at Google', before: 'Marketing Manager', text: 'LearnSphere\'s AI track gave me everything I needed. The interactive labs let me code in my browser — no painful setup. I landed a L3 role at Google 8 months after starting.', avatar: '👩🏾' },
                        { name: 'James Okonkwo', role: '→ Senior Data Scientist at Netflix', before: 'Finance Analyst', text: 'The Data Science curriculum is bar none. The Python and SQL courses were practical, not theoretical. I got 3 job offers after completing the certification track. Mind-blowing ROI.', avatar: '👨🏿' },
                    ].map((t, i) => (
                        <div key={i} className="card-modern bg-white p-10">
                            <div className="flex mb-6 gap-1">{Array.from({ length: 5 }).map((_, j) => <Star key={j} size={16} className="text-amber-400" fill="currentColor" />)}</div>
                            <p className="text-slate-700 font-medium leading-relaxed text-lg italic mb-8">"{t.text}"</p>
                            <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
                                <div className="text-4xl">{t.avatar}</div>
                                <div>
                                    <p className="font-black text-slate-900">{t.name}</p>
                                    <p className="text-xs font-black text-violet-500 uppercase tracking-widest">{t.role}</p>
                                    <p className="text-xs font-medium text-slate-400">Previously: {t.before}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* CTA */}
        <section className="section-padding px-6 bg-violet-600 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=60 height=60 viewBox=0 0 60 60 xmlns=http://www.w3.org/2000/svg%3E%3Cg fill=none fill-rule=evenodd%3E%3Cg fill=%23ffffff fill-opacity=0.05%3E%3Cpath d=M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20 -z-10" />
            <div className="max-w-3xl mx-auto text-center relative z-10">
                <h2 className="text-5xl font-black text-white tracking-tighter mb-8">Start Your 14-Day Free Trial Today.</h2>
                <p className="text-violet-200 text-xl font-medium mb-12 leading-relaxed">Full access to all 15,000+ courses, interactive labs, and our expert community. Cancel anytime. No credit card needed.</p>
                <Link to="/signup" className="inline-flex items-center gap-3 bg-white text-violet-600 font-black rounded-2xl px-12 py-5 text-lg hover:shadow-2xl transition-all">
                    Join 2.5M+ Students <ChevronRight size={20} />
                </Link>
            </div>
        </section>

        {/* Footer */}
        <footer className="bg-slate-950 text-white px-6 pt-20 pb-10">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <div className="h-9 w-9 bg-violet-600 rounded-xl flex items-center justify-center"><BookOpen size={20} /></div>
                            <span className="text-xl font-black tracking-tighter">LearnSphere</span>
                        </div>
                        <p className="text-slate-400 font-medium text-sm leading-relaxed mb-8">Empowering 2.5M+ students globally with world-class digital education.</p>
                        <div className="flex gap-3">
                            {[<Twitter size={18} />, <Linkedin size={18} />, <Youtube size={18} />].map((icon, i) => (
                                <Link key={i} to="/signup" className="h-10 w-10 bg-slate-800 hover:bg-violet-600 rounded-xl flex items-center justify-center transition-colors">{icon}</Link>
                            ))}
                        </div>
                    </div>
                    {[
                        { title: 'Learning', links: [{ label: 'All Courses', to: '/courses' }, { label: 'My Courses', to: '/my-courses' }, { label: 'Dashboard', to: '/dashboard' }, { label: 'Sign Up', to: '/signup' }] },
                        { title: 'Company', links: [{ label: 'Home', to: '/' }, { label: 'Sign In', to: '/login' }, { label: 'Create Account', to: '/signup' }] },
                        { title: 'Support', links: [{ label: 'Login', to: '/login' }, { label: 'Register', to: '/signup' }, { label: 'My Courses', to: '/my-courses' }] },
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
                    <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">© 2026 LearnSphere Education Inc. — Level up your life.</p>
                    <div className="flex items-center gap-2 text-xs text-slate-600 font-medium"><Mail size={14} /> learn@learnsphere.io</div>
                </div>
            </div>
        </footer>
    </div>
);

export default Landing;

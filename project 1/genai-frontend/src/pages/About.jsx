import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Shield, Globe, Code, Brain, ChevronRight, Star, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => (
    <div className="max-w-4xl mx-auto space-y-16 pb-20">
        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-center pt-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-black uppercase tracking-widest bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <Brain size={12} /> Built for developers by developers
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-5">
                The AI Assistant Built for<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-teal-400">Real Developers</span>
            </h1>
            <p className="text-lg text-slate-400 font-medium leading-relaxed max-w-2xl mx-auto">
                GenAI is your intelligent coding companion — powered by the latest language models, trained on millions of open-source repositories, and designed with a developer-first philosophy.
            </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
                { value: '2.4M+', label: 'Prompts Processed' },
                { value: '98%', label: 'Uptime SLA' },
                { value: '14ms', label: 'Avg Response Time' },
                { value: '50K+', label: 'Developers' },
            ].map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}
                    className="p-5 rounded-2xl text-center border border-slate-800 bg-slate-900/40">
                    <p className="text-2xl font-black text-white mb-1">{s.value}</p>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{s.label}</p>
                </motion.div>
            ))}
        </div>

        {/* Mission */}
        <div className="p-8 rounded-3xl border border-slate-800 bg-slate-900/40">
            <h2 className="text-xl font-black text-white mb-4 flex items-center gap-2"><Zap size={20} className="text-indigo-400" /> Our Mission</h2>
            <p className="text-slate-300 leading-relaxed font-medium">
                We believe AI should augment developer creativity, not replace it. GenAI is designed to handle the tedious — boilerplate, debugging, documentation, test generation — so you can focus on what matters: building products people love. Every model we integrate is chosen for code accuracy, and we continuously fine-tune on real-world developer feedback.
            </p>
        </div>

        {/* Values */}
        <div>
            <h2 className="text-xl font-black text-white mb-8">Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                    { icon: <Code size={24} className="text-indigo-400" />, title: 'Code Quality First', desc: 'Every suggestion is checked for correctness, style consistency, and performance before it reaches you.' },
                    { icon: <Shield size={24} className="text-teal-400" />, title: 'Privacy by Default', desc: 'Your code never trains our models without explicit opt-in. Enterprise SSO and data residency controls included.' },
                    { icon: <Globe size={24} className="text-violet-400" />, title: 'Open Ecosystem', desc: 'We support every major LLM provider — OpenAI, Anthropic, Mistral, Gemini — so you\'re never locked in.' },
                ].map((v, i) => (
                    <div key={i} className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30">
                        <div className="mb-4">{v.icon}</div>
                        <h3 className="text-sm font-black text-white mb-2">{v.title}</h3>
                        <p className="text-xs text-slate-500 leading-relaxed font-medium">{v.desc}</p>
                    </div>
                ))}
            </div>
        </div>

        {/* Team */}
        <div>
            <h2 className="text-xl font-black text-white mb-8">The Team</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {[
                    { name: 'Arjun Mehta', role: 'CEO & Co-founder', prev: 'ex-Google Brain', emoji: '👨‍💻' },
                    { name: 'Lena Kovacs', role: 'CTO & Co-founder', prev: 'ex-OpenAI', emoji: '👩‍🔬' },
                    { name: 'Sam Torres', role: 'Head of Product', prev: 'ex-GitHub Copilot', emoji: '🧑‍🎨' },
                ].map((m, i) => (
                    <div key={i} className="p-6 rounded-2xl border border-slate-800 bg-slate-900/40 flex flex-col items-center text-center">
                        <div className="text-4xl mb-3">{m.emoji}</div>
                        <h4 className="text-sm font-black text-white">{m.name}</h4>
                        <p className="text-xs font-bold text-indigo-400 mt-0.5">{m.role}</p>
                        <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mt-2">{m.prev}</p>
                    </div>
                ))}
            </div>
        </div>

        {/* CTA */}
        <div className="p-10 rounded-3xl text-center bg-gradient-to-br from-indigo-600/10 via-transparent to-teal-600/10 border border-indigo-500/20">
            <h2 className="text-2xl font-black text-white mb-3">Ready to build faster?</h2>
            <p className="text-slate-400 font-medium mb-6">Join 50,000+ developers already shipping with GenAI.</p>
            <Link to="/chat" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl font-black text-white"
                style={{ background: 'linear-gradient(135deg, #4f46e5, #0891b2)', boxShadow: '0 0 30px rgba(79,70,229,0.3)' }}>
                Start Building <ChevronRight size={18} />
            </Link>
        </div>
    </div>
);

export default About;

import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Brain, Zap, Shield, ArrowRight, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import logo from '../assets/images/logo.png';

const Landing = () => {
    return (
        <div className="relative overflow-hidden bg-slate-950">
            {/* Navbar */}
            <nav className="relative z-20 flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
                <div className="flex items-center gap-2">
                    <img src={logo} alt="Logo" className="h-10 w-auto" />
                    <span className="text-xl font-bold text-white">GenAI SaaS</span>
                </div>
                <div className="flex items-center gap-6">
                    <Link to="/templates" className="text-sm font-semibold text-slate-300 hover:text-white transition-colors">Templates</Link>
                    <Link to="/about" className="text-sm font-semibold text-slate-300 hover:text-white transition-colors">About</Link>
                    <Link to="/login" className="text-sm font-semibold text-slate-300 hover:text-white transition-colors">Sign In</Link>
                    <Link to="/signup" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-all">
                        Get Started
                    </Link>
                </div>
            </nav>

            {/* Background Orbs */}
            <div className="absolute top-0 left-0 -translate-x-1/2 translate-y-[-10%] w-[1000px] h-[1000px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-[10%] w-[800px] h-[800px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none"></div>

            {/* Hero */}
            <header className="relative z-10 px-6 pt-24 pb-32 sm:pt-32 sm:pb-40 lg:px-8">
                <div className="mx-auto max-w-4xl text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1 ring-1 ring-slate-800">
                        <Sparkles className="h-4 w-4 text-indigo-400" />
                        <span className="text-sm font-medium text-slate-300">New: GPT-4o Mini Support</span>
                    </motion.div>

                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
                        className="mt-8 text-5xl font-extrabold tracking-tight text-white sm:text-7xl bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
                        Supercharge Your Workflow with GenAI
                    </motion.h1>

                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
                        className="mt-6 text-lg leading-8 text-slate-400 max-w-2xl mx-auto">
                        The all-in-one frontend platform for generative AI. Chat, upload documents, and build RAG applications in seconds. No complex backend needed.
                    </motion.p>

                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
                        className="mt-10 flex items-center justify-center gap-x-6">
                        <Link to="/signup" className="rounded-xl bg-indigo-600 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-indigo-500/20 transition-all hover:bg-indigo-500 hover:scale-105 active:scale-95">
                            Get Started for Free
                        </Link>
                        <Link to="/templates" className="text-sm font-semibold leading-6 text-white group flex items-center gap-2">
                            Explore Templates <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </motion.div>
                </div>
            </header>

            {/* Features Grid */}
            <section className="relative z-10 px-6 pb-32 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {[
                            { title: 'Smart Chat', description: 'Advanced chat interface with full context awareness and streaming responses.', icon: Brain, color: 'text-indigo-400', link: '/chat' },
                            { title: 'Lightning Fast', description: 'Optimized for performance with instant responses and real-time updates.', icon: Zap, color: 'text-amber-400', link: '/dashboard' },
                            { title: 'Secure & Private', description: 'Your data stays encrypted with local storage and secure sessions.', icon: Shield, color: 'text-emerald-400', link: '/about' },
                        ].map((feature, i) => (
                            <Link key={i} to={feature.link}>
                                <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                                    className="group relative rounded-3xl border border-slate-800 bg-slate-900/50 p-8 hover:bg-slate-900 transition-colors cursor-pointer">
                                    <div className={`mb-4 inline-block rounded-xl bg-slate-900 p-3 ring-1 ring-slate-800 ${feature.color}`}>
                                        <feature.icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-lg font-bold text-white">{feature.title}</h3>
                                    <p className="mt-2 text-slate-400 leading-relaxed">{feature.description}</p>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative z-10 px-6 py-24 sm:py-32 lg:px-8 bg-indigo-600/5 border-y border-slate-800">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                        Ready to build the future?
                    </h2>
                    <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-400">
                        Join thousands of developers building amazing GenAI applications today.
                    </p>
                    <div className="mt-10 flex items-center justify-center gap-4">
                        <Link to="/signup" className="rounded-xl bg-white px-6 py-4 text-sm font-bold text-slate-950 shadow-sm transition-all hover:bg-slate-100 hover:scale-105 active:scale-95">
                            Sign Up Now — It's Free
                        </Link>
                        <Link to="/about" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors">
                            Learn More →
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="relative z-10 border-t border-slate-900 py-12 px-6">
                <div className="mx-auto max-w-7xl flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-indigo-500" />
                        <span className="text-lg font-bold text-white">GenAI SaaS</span>
                    </div>
                    <p className="text-sm text-slate-500">© 2024 GenAI SaaS. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link to="/about" className="text-slate-500 hover:text-white transition-colors text-sm font-medium">About</Link>
                        <Link to="/templates" className="text-slate-500 hover:text-white transition-colors text-sm font-medium">Templates</Link>
                        <Link to="/history" className="text-slate-500 hover:text-white transition-colors text-sm font-medium">History</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;

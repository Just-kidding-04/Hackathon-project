import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Brain, BookOpen, Users, ArrowRight, GraduationCap, Menu, X } from 'lucide-react';
import MeshGradient from '../components/MeshGradient';

const Landing = () => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    return (
        <div className="relative min-h-screen selection:bg-indigo-500/30 overflow-x-hidden">
            <MeshGradient />

            {/* Navigation */}
            <nav className="fixed top-0 w-full z-50 glass-nav px-6 py-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-indigo-600 rounded-xl">
                            <GraduationCap className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-xl font-black text-white tracking-tight">StudyGenie</span>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
                        <Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link>
                        <Link to="/community" className="hover:text-white transition-colors">Community</Link>
                        <Link to="/login" className="px-5 py-2.5 rounded-xl border border-white/10 hover:bg-white/5 transition-all text-white font-bold">
                            Sign In
                        </Link>
                        <Link to="/signup" className="btn-premium text-sm px-5 py-2.5">Get Started</Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-white">
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden mt-4 py-4 border-t border-white/5 flex flex-col gap-4"
                        >
                            <Link to="/pricing" onClick={() => setIsMenuOpen(false)} className="text-slate-300 font-bold px-2">Pricing</Link>
                            <Link to="/community" onClick={() => setIsMenuOpen(false)} className="text-slate-300 font-bold px-2">Community</Link>
                            <Link to="/login" className="btn-premium py-3 text-center">Sign In</Link>
                            <Link to="/signup" className="btn-premium py-3 text-center">Get Started</Link>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 md:pt-48 md:pb-40 text-center px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] md:text-xs font-bold mb-10 backdrop-blur-md"
                >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Intelligent Study Transformation is Here</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[1] md:leading-[0.9]"
                >
                    Learn <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-rose-400">Beyond</span> <br />
                    The Page.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-base md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-medium leading-relaxed"
                >
                    Turn static notes into interactive AI-driven study hubs. Chat with documents, generate tests, and master any subject with your personal study genie.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
                >
                    <Link to="/signup" className="btn-premium group w-full sm:w-auto text-lg sm:scale-110">
                        Start Learning Free <ArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link to="/login" className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold transition-all text-lg backdrop-blur-xl text-center">
                        Watch Demo
                    </Link>
                </motion.div>
            </section>

            {/* Features Grid */}
            <section id="features" className="py-24 px-6 relative">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    <PremiumFeatureCard
                        icon={<Brain className="h-8 w-8 text-indigo-400" />}
                        title="Semantic AI Chat"
                        description="Deep understanding of your documents. Ask anything and get sourced answers instantly."
                        color="indigo"
                    />
                    <PremiumFeatureCard
                        icon={<Sparkles className="h-8 w-8 text-violet-400" />}
                        title="Adaptive Quizzing"
                        description="Dynamic questions that evolve with your learning progress. Master concepts through practice."
                        color="violet"
                    />
                    <PremiumFeatureCard
                        icon={<Users className="h-8 w-8 text-rose-400" />}
                        title="Knowledge Graphs"
                        description="Visualize connections between topics and build a global learning roadmap."
                        color="rose"
                    />
                </div>
            </section>
        </div>
    );
};

const PremiumFeatureCard = ({ icon, title, description, color }) => (
    <div className="glass-card p-10 group hover:-translate-y-2 transition-all duration-500">
        <div className={`mb-8 p-5 rounded-2xl bg-${color}-500/10 inline-block group-hover:scale-110 transition-transform`}>
            {icon}
        </div>
        <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{title}</h3>
        <p className="text-slate-400 leading-relaxed font-medium">{description}</p>
    </div>
);

export default Landing;

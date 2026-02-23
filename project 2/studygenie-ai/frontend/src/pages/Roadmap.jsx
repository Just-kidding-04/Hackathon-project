import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { ArrowLeft, Map, Sparkles, Send, Loader2, Compass, BookOpen, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const Roadmap = () => {
    const [goal, setGoal] = useState('');
    const [roadmap, setRoadmap] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleGenerate = async (e) => {
        e.preventDefault();
        if (!goal.trim()) return;

        setIsLoading(true);
        setRoadmap('');
        try {
            const res = await api.post('/ai/roadmap', { goal });
            setRoadmap(res.data.roadmap);
            toast.success('Your Neural Path has been generated!');
        } catch (error) {
            toast.error('AI Strategy generation failed.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0c] selection:bg-indigo-500/30 p-6 md:p-12">
            <div className="max-w-6xl mx-auto">
                <header className="flex items-center gap-6 mb-16">
                    <Link to="/dashboard" className="p-3 bg-white/5 border border-white/10 rounded-2xl group hover:bg-white/10 transition-all">
                        <ArrowLeft className="h-6 w-6 text-slate-500 group-hover:text-white transition-colors" />
                    </Link>
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <h2 className="text-3xl font-black text-white tracking-tight">Neural Roadmap</h2>
                            <Compass className="h-6 w-6 text-indigo-500" />
                        </div>
                        <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">Mastery Path Projection</p>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Goal Input Side */}
                    <div className="lg:col-span-4">
                        <div className="glass-card p-10 sticky top-12 border-indigo-500/10 overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 blur-3xl rounded-full"></div>
                            <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
                                <Target className="text-indigo-500" size={20} /> Define Objective
                            </h3>
                            <form onSubmit={handleGenerate} className="space-y-6">
                                <div className="relative">
                                    <textarea
                                        value={goal}
                                        onChange={(e) => setGoal(e.target.value)}
                                        placeholder="Describe your learning goal (e.g. Master React in 10 days, build a fullstack app, learn SEO basics)..."
                                        className="w-full h-48 bg-black/40 border border-white/10 rounded-3xl p-6 text-sm text-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500/30 outline-none resize-none transition-all placeholder:text-slate-700 font-medium leading-relaxed"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={isLoading || !goal.trim()}
                                    className="w-full btn-premium py-5 flex items-center justify-center gap-3 text-lg"
                                >
                                    {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : <Sparkles className="h-6 w-6" />}
                                    Generate Path
                                </button>
                            </form>

                            <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/5">
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Sample Objectives</h4>
                                <ul className="space-y-3">
                                    <SampleGoalItem goal="Master Python Data Science" onClick={setGoal} />
                                    <SampleGoalItem goal="UI/UX Fundamentals" onClick={setGoal} />
                                    <SampleGoalItem goal="Public Speaking Mastery" onClick={setGoal} />
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Result side */}
                    <div className="lg:col-span-8">
                        <AnimatePresence mode="wait">
                            {!roadmap && !isLoading ? (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="h-full min-h-[500px] flex flex-col items-center justify-center text-center p-12 glass-card border-dashed border-white/5"
                                >
                                    <div className="p-8 bg-slate-900 border border-white/5 rounded-full mb-8">
                                        <Map className="h-12 w-12 text-slate-700" />
                                    </div>
                                    <h3 className="text-2xl font-black text-white mb-3 tracking-tight">Awaiting Neural Projection</h3>
                                    <p className="text-slate-500 font-medium max-w-xs mx-auto leading-relaxed">Enter your learning goal on the left to visualize your custom-engineered journey to mastery.</p>
                                </motion.div>
                            ) : isLoading ? (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="h-full min-h-[500px] flex flex-col items-center justify-center text-center py-20 glass-card"
                                >
                                    <div className="relative">
                                        <Loader2 className="h-16 w-16 text-indigo-500 mx-auto mb-8 animate-spin" />
                                        <div className="absolute inset-0 bg-indigo-500/20 blur-3xl animate-pulse"></div>
                                    </div>
                                    <h3 className="text-2xl font-black text-white tracking-tight mb-2">Genie is Mapping</h3>
                                    <p className="text-slate-500 font-black uppercase tracking-[0.3em] text-[10px]">Calculating Optimal Learning Nodes</p>
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="glass-card p-12 bg-white/5 border-indigo-500/20 relative"
                                >
                                    <div className="absolute top-8 right-8">
                                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-black text-emerald-400 uppercase tracking-widest">Strategy Confirmed</div>
                                    </div>
                                    <h3 className="text-2xl font-black text-white mb-10 pb-6 border-b border-white/5 flex items-center gap-4">
                                        <BookOpen className="text-indigo-400" /> Personalized Strategy
                                    </h3>
                                    <div className="prose prose-invert max-w-none">
                                        <div className="whitespace-pre-wrap text-slate-300 leading-relaxed font-medium md:text-lg">
                                            {roadmap}
                                        </div>
                                    </div>

                                    <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
                                        <div className="text-[11px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-2">
                                            <Sparkles size={12} className="text-indigo-500" /> Accuracy Rating: High
                                        </div>
                                        <button className="px-6 py-3 rounded-2xl bg-indigo-600 text-white font-bold text-sm shadow-xl shadow-indigo-600/20 active:scale-95 transition-all">Download Full Path</button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

const SampleGoalItem = ({ goal, onClick }) => (
    <li>
        <button
            onClick={() => onClick(goal)}
            className="w-full text-left text-xs font-bold text-slate-400 hover:text-indigo-400 py-1 transition-colors flex items-center gap-2"
        >
            <div className="h-1 w-1 bg-slate-700 rounded-full group-hover:bg-indigo-500 transition-colors"></div>
            {goal}
        </button>
    </li>
);

export default Roadmap;

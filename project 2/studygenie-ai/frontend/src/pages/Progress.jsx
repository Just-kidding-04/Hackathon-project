import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Flame, Star, Trophy, Target, TrendingUp, Calendar, Clock, Zap, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const WEEKLY_DATA = [
    { day: 'Mon', hours: 2.5, quiz: 3 },
    { day: 'Tue', hours: 1.8, quiz: 2 },
    { day: 'Wed', hours: 3.2, quiz: 5 },
    { day: 'Thu', hours: 0.5, quiz: 1 },
    { day: 'Fri', hours: 4.0, quiz: 7 },
    { day: 'Sat', hours: 2.1, quiz: 4 },
    { day: 'Sun', hours: 1.5, quiz: 2 },
];

const ACHIEVEMENTS = [
    { icon: '🔥', title: 'On Fire', desc: '7-day study streak', unlocked: true },
    { icon: '📚', title: 'Bookworm', desc: 'Read 50+ documents', unlocked: true },
    { icon: '🧠', title: 'Quiz Master', desc: 'Score 100% on 5 quizzes', unlocked: true },
    { icon: '⚡', title: 'Speed Learner', desc: 'Complete roadmap in 3 days', unlocked: false },
    { icon: '🌟', title: 'Star Student', desc: 'Top 10% of users', unlocked: false },
    { icon: '🎯', title: 'Sharp Mind', desc: 'Answer 200 questions correctly', unlocked: false },
];

const Progress = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const maxHours = Math.max(...WEEKLY_DATA.map(d => d.hours));

    return (
        <div className="min-h-screen overflow-x-hidden" style={{
            background: 'linear-gradient(135deg, #1a0800 0%, #1f0d00 50%, #150600 100%)',
            backgroundImage: 'radial-gradient(at 30% 10%, rgba(251,146,60,0.08) 0, transparent 50%), radial-gradient(at 70% 80%, rgba(239,68,68,0.05) 0, transparent 50%)',
        }}>
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-96" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(251,146,60,0.1) 0, transparent 70%)' }} />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto p-6 md:p-12">
                {/* Header */}
                <header className="flex items-center justify-between mb-12">
                    <Link to="/dashboard" className="p-3 rounded-2xl transition-all" style={{ background: 'rgba(251,146,60,0.1)', border: '1px solid rgba(251,146,60,0.2)', color: '#fb923c' }}>
                        <ArrowLeft size={20} />
                    </Link>
                    <div className="text-center">
                        <h1 className="text-3xl font-black tracking-tight" style={{ background: 'linear-gradient(90deg, #fb923c, #f97316, #ef4444)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                            🔥 Learning Progress
                        </h1>
                        <p className="text-xs font-bold uppercase tracking-widest mt-1" style={{ color: 'rgba(251,146,60,0.5)' }}>Your mastery journey</p>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-2xl" style={{ background: 'rgba(251,146,60,0.1)', border: '1px solid rgba(251,146,60,0.2)' }}>
                        <Flame size={18} style={{ color: '#fb923c' }} />
                        <span className="font-black text-white">7 Days</span>
                        <span className="text-xs font-bold" style={{ color: 'rgba(251,146,60,0.7)' }}>streak</span>
                    </div>
                </header>

                {/* Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                    {[
                        { label: 'Study Hours', value: '47h', icon: <Clock size={20} />, sub: 'This month' },
                        { label: 'Quizzes Taken', value: '24', icon: <Target size={20} />, sub: 'All time' },
                        { label: 'Avg Score', value: '84%', icon: <TrendingUp size={20} />, sub: 'This week' },
                        { label: 'Documents', value: '12', icon: <Star size={20} />, sub: 'Studied' },
                    ].map((stat, i) => (
                        <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                            className="p-6 rounded-3xl relative overflow-hidden"
                            style={{ background: 'rgba(251,146,60,0.05)', border: '1px solid rgba(251,146,60,0.15)' }}>
                            <div className="flex items-center gap-3 mb-4" style={{ color: '#fb923c' }}>{stat.icon}<span className="text-xs font-black uppercase tracking-widest" style={{ color: 'rgba(251,146,60,0.6)' }}>{stat.label}</span></div>
                            <p className="text-3xl font-black text-white mb-1">{stat.value}</p>
                            <p className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.3)' }}>{stat.sub}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-10">
                    {['overview', 'achievements', 'goals'].map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)}
                            className="px-5 py-2.5 rounded-2xl text-sm font-black uppercase tracking-wider transition-all"
                            style={{
                                background: activeTab === tab ? 'linear-gradient(135deg, #fb923c, #f97316)' : 'rgba(251,146,60,0.05)',
                                color: activeTab === tab ? '#000' : 'rgba(255,255,255,0.5)',
                                border: `1px solid ${activeTab === tab ? 'transparent' : 'rgba(251,146,60,0.1)'}`,
                                boxShadow: activeTab === tab ? '0 0 20px rgba(251,146,60,0.3)' : 'none',
                            }}>
                            {tab}
                        </button>
                    ))}
                </div>

                {activeTab === 'overview' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                        {/* Weekly Chart */}
                        <div className="p-8 rounded-3xl" style={{ background: 'rgba(251,146,60,0.04)', border: '1px solid rgba(251,146,60,0.1)' }}>
                            <h3 className="text-lg font-black text-white mb-8 flex items-center gap-2">
                                <Calendar size={20} style={{ color: '#fb923c' }} /> Weekly Study Hours
                            </h3>
                            <div className="flex items-end gap-4 h-48">
                                {WEEKLY_DATA.map((d, i) => (
                                    <div key={i} className="flex-1 flex flex-col items-center gap-3">
                                        <span className="text-xs font-black" style={{ color: '#fb923c' }}>{d.hours}h</span>
                                        <div className="w-full rounded-t-xl transition-all duration-700 relative overflow-hidden"
                                            style={{ height: `${(d.hours / maxHours) * 160}px`, background: i === 4 ? 'linear-gradient(180deg, #fb923c, #f97316)' : 'rgba(251,146,60,0.2)', boxShadow: i === 4 ? '0 0 20px rgba(251,146,60,0.4)' : 'none' }}>
                                        </div>
                                        <span className="text-xs font-bold" style={{ color: 'rgba(255,255,255,0.4)' }}>{d.day}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Subject Breakdown */}
                        <div className="p-8 rounded-3xl" style={{ background: 'rgba(251,146,60,0.04)', border: '1px solid rgba(251,146,60,0.1)' }}>
                            <h3 className="text-lg font-black text-white mb-8 flex items-center gap-2">
                                <TrendingUp size={20} style={{ color: '#fb923c' }} /> Subject Mastery
                            </h3>
                            <div className="space-y-5">
                                {[{ label: 'React & Frontend', pct: 78 }, { label: 'Python Backend', pct: 62 }, { label: 'Data Structures', pct: 85 }, { label: 'Machine Learning', pct: 41 }].map((s, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between text-sm font-bold mb-2">
                                            <span className="text-white">{s.label}</span>
                                            <span style={{ color: '#fb923c' }}>{s.pct}%</span>
                                        </div>
                                        <div className="h-2.5 rounded-full" style={{ background: 'rgba(255,255,255,0.05)' }}>
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${s.pct}%` }} transition={{ delay: i * 0.1 + 0.5, duration: 0.8 }}
                                                className="h-full rounded-full"
                                                style={{ background: 'linear-gradient(90deg, #fb923c, #f97316)', boxShadow: '0 0 10px rgba(251,146,60,0.3)' }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'achievements' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {ACHIEVEMENTS.map((ach, i) => (
                            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08 }}
                                className="p-6 rounded-3xl relative overflow-hidden"
                                style={{
                                    background: ach.unlocked ? 'rgba(251,146,60,0.08)' : 'rgba(255,255,255,0.02)',
                                    border: `1px solid ${ach.unlocked ? 'rgba(251,146,60,0.3)' : 'rgba(255,255,255,0.05)'}`,
                                    filter: ach.unlocked ? 'none' : 'grayscale(1) opacity(0.5)',
                                }}>
                                {ach.unlocked && <div className="absolute top-3 right-3 w-2 h-2 rounded-full" style={{ background: '#fb923c', boxShadow: '0 0 8px rgba(251,146,60,0.8)' }} />}
                                <div className="text-4xl mb-4">{ach.icon}</div>
                                <h4 className="text-base font-black text-white mb-1">{ach.title}</h4>
                                <p className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.4)' }}>{ach.desc}</p>
                                {ach.unlocked && <div className="mt-4 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-full inline-block" style={{ background: 'rgba(251,146,60,0.15)', color: '#fb923c' }}>Unlocked</div>}
                            </motion.div>
                        ))}
                    </motion.div>
                )}

                {activeTab === 'goals' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                        <div className="p-8 rounded-3xl" style={{ background: 'rgba(251,146,60,0.04)', border: '1px solid rgba(251,146,60,0.1)' }}>
                            <h3 className="text-lg font-black text-white mb-8">Weekly Goals</h3>
                            <div className="space-y-6">
                                {[
                                    { label: 'Study Hours', current: 15.6, target: 20, unit: 'h' },
                                    { label: 'Quizzes', current: 24, target: 30, unit: '' },
                                    { label: 'Flashcards Reviewed', current: 120, target: 200, unit: '' },
                                    { label: 'New Documents', current: 3, target: 5, unit: '' },
                                ].map((g, i) => {
                                    const pct = Math.min((g.current / g.target) * 100, 100);
                                    return (
                                        <div key={i} className="p-5 rounded-2xl" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="flex items-center gap-3">
                                                    <Target size={16} style={{ color: '#fb923c' }} />
                                                    <span className="font-bold text-white">{g.label}</span>
                                                </div>
                                                <span className="font-black" style={{ color: '#fb923c' }}>{g.current}{g.unit} / {g.target}{g.unit}</span>
                                            </div>
                                            <div className="h-3 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
                                                <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ delay: i * 0.1 + 0.3, duration: 0.8 }}
                                                    className="h-full rounded-full"
                                                    style={{ background: pct >= 100 ? 'linear-gradient(90deg, #22c55e, #16a34a)' : 'linear-gradient(90deg, #fb923c, #f97316)' }} />
                                            </div>
                                            <p className="mt-2 text-xs font-medium text-right" style={{ color: 'rgba(255,255,255,0.3)' }}>{Math.round(pct)}% complete</p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Progress;

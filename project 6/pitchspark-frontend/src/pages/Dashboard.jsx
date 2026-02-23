import React from 'react';
import { useAuth } from '../context/AuthContext';
import { storage } from '../utils/storage';
import { Rocket, TrendingUp, Users, Star, PlusCircle, BarChart2, Briefcase, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useAuth();
    const pitches = storage.getPitches();

    const stats = [
        { label: 'Pitch Views', val: '1,284', icon: <BarChart2 size={20} className="text-indigo-600" />, bg: 'bg-indigo-50' },
        { label: 'Investor Matches', val: '47', icon: <Users size={20} className="text-cyan-600" />, bg: 'bg-cyan-50' },
        { label: 'Meetings Booked', val: '12', icon: <Briefcase size={20} className="text-emerald-600" />, bg: 'bg-emerald-50' },
        { label: 'Interest Score', val: '94%', icon: <TrendingUp size={20} className="text-violet-600" />, bg: 'bg-violet-50' },
    ];

    const investors = [
        { name: 'Sequoia Capital', focus: 'SaaS · B2B · Deep Tech', match: '98%', stage: 'Series A–C' },
        { name: 'a16z Crypto Fund', focus: 'Web3 · DeFi · Infrastructure', match: '94%', stage: 'Seed–A' },
        { name: 'Tiger Global', focus: 'Marketplaces · Consumer · Growth', match: '91%', stage: 'Series B+' },
        { name: 'Antler East', focus: 'Founder-first · Pre-seed', match: '89%', stage: 'Pre-seed' },
    ];

    return (
        <div className="min-h-screen bg-slate-50 pt-20">
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Good morning, {user?.name?.split(' ')[0] || 'Founder'} 👋</h1>
                        <p className="text-slate-500 font-medium mt-2">Your fundraising dashboard is live. 3 investors viewed your deck in the last 24 hours.</p>
                    </div>
                    <button className="btn-primary gap-2"><PlusCircle size={18} /> Create New Pitch</button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                    {stats.map((s, i) => (
                        <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                            <div className={`h-11 w-11 ${s.bg} rounded-xl flex items-center justify-center mb-5`}>{s.icon}</div>
                            <p className="text-3xl font-black text-slate-900">{s.val}</p>
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mt-1">{s.label}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Investor Matches */}
                    <div className="lg:col-span-2 bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-xl font-black text-slate-900">Top Investor Matches</h2>
                            <Link to="/" className="text-xs font-black text-indigo-600 uppercase tracking-widest flex items-center gap-1">View All <ArrowRight size={14} /></Link>
                        </div>
                        <div className="space-y-4">
                            {investors.map((inv, i) => (
                                <div key={i} className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-all cursor-pointer group">
                                    <div className="flex items-center gap-4">
                                        <div className="h-11 w-11 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-xl flex items-center justify-center">
                                            <span className="text-white font-black text-sm">{inv.name[0]}</span>
                                        </div>
                                        <div>
                                            <p className="font-black text-slate-900 text-sm">{inv.name}</p>
                                            <p className="text-xs font-medium text-slate-400">{inv.focus}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest hidden md:block">{inv.stage}</span>
                                        <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-xs font-black rounded-xl">{inv.match}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Activity + Upgrade */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6">Recent Activity</h3>
                            {[
                                { act: 'Sequoia Capital viewed your pitch', time: '2 hours ago', dot: 'bg-indigo-500' },
                                { act: 'New match: a16z Crypto Fund', time: '5 hours ago', dot: 'bg-emerald-500' },
                                { act: 'Tiger Global liked your profile', time: '1 day ago', dot: 'bg-cyan-500' },
                                { act: 'Pitch score updated: 94/100', time: '2 days ago', dot: 'bg-violet-500' },
                            ].map((a, i) => (
                                <div key={i} className="flex items-start gap-3 mb-4">
                                    <div className={`h-2 w-2 ${a.dot} rounded-full mt-1.5 shrink-0`} />
                                    <div>
                                        <p className="text-xs font-bold text-slate-700">{a.act}</p>
                                        <p className="text-[10px] text-slate-400 font-medium mt-0.5">{a.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-gradient-to-br from-indigo-600 to-cyan-500 rounded-2xl p-6 text-white">
                            <Star size={24} className="mb-4" fill="currentColor" />
                            <h3 className="font-black text-lg mb-2">Upgrade to Pro</h3>
                            <p className="text-indigo-100 text-sm font-medium mb-5">Unlock unlimited investor intros, deal room, and AI pitch coaching.</p>
                            <button className="w-full bg-white text-indigo-600 font-black py-2.5 rounded-xl text-sm hover:bg-indigo-50 transition-colors">Upgrade Now</button>
                        </div>
                    </div>
                </div>

                {pitches.length > 0 && (
                    <div className="mt-8 bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
                        <h2 className="text-xl font-black text-slate-900 mb-6">Your Pitches</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {pitches.slice(0, 3).map((p, i) => (
                                <div key={i} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                                    <p className="font-black text-slate-900 mb-1">{p.company || 'Untitled Pitch'}</p>
                                    <p className="text-xs text-slate-400">{new Date(p.createdAt).toLocaleDateString()}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;

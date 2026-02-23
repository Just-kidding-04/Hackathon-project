import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toolsData } from '../utils/toolsData';
import { LayoutGrid, Heart, History, User, Settings, TrendingUp, Zap, BarChart3, Plus, Search, ArrowRight, Notification } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();
    const favoritesCount = user?.favorites?.length || 0;

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen bg-white">
            <div className="max-w-7xl mx-auto">
                <header className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[10px] font-black uppercase tracking-widest mb-4">
                            <Zap size={10} fill="currentColor" /> Active Session
                        </div>
                        <h1 className="text-5xl font-black text-slate-900 mb-2 tracking-tighter leading-tight">Hub, {user?.name?.split(' ')[0]}!</h1>
                        <p className="text-slate-500 font-bold text-lg">Your central nerve center for AI tool management and analytics.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="p-4 bg-slate-50 text-slate-400 rounded-2xl hover:bg-slate-100 transition-all"><Search size={22} /></button>
                        <button className="btn-primary py-4 px-8 shadow-xl shadow-indigo-600/30">
                            <Plus size={20} /> Submit Tool
                        </button>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Left Section: Stats and Performance */}
                    <div className="lg:col-span-8 space-y-10">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            <StatCard icon={<Heart className="text-rose-500" />} label="Favorites" value={favoritesCount} color="bg-rose-50" trend="+2 new" />
                            <StatCard icon={<LayoutGrid className="text-indigo-500" />} label="Collections" value="4" color="bg-indigo-50" trend="Active" />
                            <StatCard icon={<History className="text-cyan-500" />} label="History" value="124" color="bg-cyan-50" trend="+12 today" />
                        </div>

                        {/* Usage Analytics Mockup */}
                        <div className="p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                            <div className="flex items-center justify-between mb-10">
                                <div className="flex items-center gap-3">
                                    <BarChart3 className="text-indigo-600" size={24} />
                                    <h3 className="text-2xl font-black text-slate-900 tracking-tight">Weekly Engagement</h3>
                                </div>
                                <select className="bg-white border-2 border-slate-100 rounded-xl px-4 py-2 text-xs font-black uppercase outline-none">
                                    <option>Last 7 Days</option>
                                    <option>Last 30 Days</option>
                                </select>
                            </div>
                            <div className="h-64 flex items-end gap-4 px-4 pb-4">
                                {[45, 78, 56, 92, 43, 67, 85].map((h, i) => (
                                    <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
                                        <div
                                            className="w-full bg-indigo-600/10 rounded-xl group-hover:bg-indigo-600 transition-all duration-500 relative"
                                            style={{ height: `${h}%` }}
                                        >
                                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                                {h}k
                                            </div>
                                        </div>
                                        <span className="text-[10px] font-black text-slate-400 uppercase">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recent Tools Table-like view */}
                        <div className="p-10 bg-white border-2 border-slate-50 rounded-[2.5rem]">
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Active Inquiries</h3>
                                <button className="text-indigo-600 font-extrabold text-xs uppercase tracking-widest hover:opacity-75 transition-opacity">View Logs</button>
                            </div>
                            <div className="space-y-4">
                                <ActivityItem name="Midjourney v6" category="Image Gen" status="Operational" lastUsed="20m ago" />
                                <ActivityItem name="Claude 3.5 Sonnet" category="Models" status="API High" lastUsed="1h ago" />
                                <ActivityItem name="Cursor AI" category="Coding" status="Operational" lastUsed="3h ago" />
                            </div>
                        </div>
                    </div>

                    {/* Right Section: Profile and Community */}
                    <div className="lg:col-span-4 space-y-10">
                        <div className="p-10 bg-white border-2 border-slate-100 rounded-[2.5rem] sticky top-32">
                            <div className="text-center mb-10">
                                <div className="h-28 w-28 bg-indigo-50 text-indigo-600 rounded-[2rem] flex items-center justify-center text-4xl font-black mx-auto mb-6 border-4 border-white shadow-2xl shadow-indigo-600/10 relative group cursor-pointer overflow-hidden">
                                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`} className="group-hover:scale-110 transition-transform duration-500" alt="" />
                                    <div className="absolute inset-0 bg-indigo-600/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white text-[10px] font-black">EDIT</div>
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight">{user?.name}</h3>
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-600 rounded-lg text-[10px] font-black uppercase tracking-widest mt-2">
                                    Pro Plan
                                </div>
                            </div>

                            <div className="space-y-2 mb-10">
                                <MenuBtn icon={<User size={18} />} label="Professional Profile" />
                                <MenuBtn icon={<Settings size={18} />} label="API Credentials" />
                                <MenuBtn icon={<ArrowRight size={18} />} label="Billing Center" />
                            </div>

                            <div className="p-8 bg-slate-900 rounded-3xl text-white relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-400 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
                                <h4 className="text-lg font-black mb-2 leading-tight">Enterprise Access</h4>
                                <p className="text-white/50 text-xs font-bold mb-8">Access private SDKs and 24/7 technical support.</p>
                                <button className="w-full bg-white text-slate-900 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-cyan-400 transition-all shadow-xl shadow-cyan-400/10">Request Access</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value, color, trend }) => (
    <div className="p-8 bg-white border-2 border-slate-50 rounded-[2rem] hover:border-indigo-100 transition-all group">
        <div className={`p-4 ${color} rounded-2xl inline-block mb-6 group-hover:scale-110 transition-transform duration-500`}>{icon}</div>
        <div className="flex justify-between items-end">
            <div>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">{label}</p>
                <p className="text-4xl font-black text-slate-900 tracking-tighter">{value}</p>
            </div>
            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-1">{trend}</span>
        </div>
    </div>
);

const ActivityItem = ({ name, category, status, lastUsed }) => (
    <div className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-all group cursor-pointer border border-transparent hover:border-slate-100">
        <div className="flex items-center gap-4">
            <div className="h-10 w-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <Zap size={18} />
            </div>
            <div>
                <h4 className="text-sm font-black text-slate-900">{name}</h4>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{category}</p>
            </div>
        </div>
        <div className="text-right">
            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest block mb-0.5">{status}</span>
            <p className="text-[10px] font-bold text-slate-400">{lastUsed}</p>
        </div>
    </div>
);

const MenuBtn = ({ icon, label }) => (
    <button className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 text-slate-500 hover:text-indigo-600 transition-all font-black text-xs text-left group">
        <span className="group-hover:scale-110 transition-transform">{icon}</span> {label}
    </button>
);

export default Dashboard;

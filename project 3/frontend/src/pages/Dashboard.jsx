import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { motion } from 'framer-motion';
import { User, Activity, Clock, ShieldCheck, Mail, ArrowRight, Loader2 } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();
    const [requests, setRequests] = useState([]);

    return (
        <div className="section-padding pt-32 max-w-7xl mx-auto">
            <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 mb-2">Welcome back, {user?.name}</h1>
                    <p className="text-slate-500 font-medium">Manage your enterprise IT services and requests.</p>
                </div>
                <div className="flex items-center gap-3 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-2xl text-indigo-600 text-xs font-bold uppercase tracking-widest">
                    <ShieldCheck size={16} /> Premium Enterprise Account
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Stats */}
                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <StatCard
                        label="Active Requests"
                        value="3"
                        icon={<Activity size={24} className="text-indigo-600" />}
                        description="Services currently in development"
                    />
                    <StatCard
                        label="Messages"
                        value="12"
                        icon={<Mail size={24} className="text-indigo-600" />}
                        description="New unread communications"
                    />

                    {/* Recent Activity */}
                    <div className="sm:col-span-2 glass-card p-8">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-bold">Recent Material Activity</h3>
                            <button className="text-sm font-bold text-indigo-600 hover:underline">View All</button>
                        </div>
                        <div className="space-y-6">
                            <ActivityItem
                                title="Cloud Engine Migration"
                                time="2 hours ago"
                                status="In Progress"
                            />
                            <ActivityItem
                                title="Security Audit"
                                time="Yesterday"
                                status="Completed"
                            />
                            <ActivityItem
                                title="New Service Request: AI Chatbot"
                                time="3 days ago"
                                status="Pending"
                            />
                        </div>
                    </div>
                </div>

                {/* Profile Sidebar */}
                <div className="glass-card p-8 h-fit">
                    <div className="text-center mb-8">
                        <div className="h-20 w-20 bg-indigo-600 rounded-3xl mx-auto mb-4 flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-indigo-600/20">
                            {user?.name?.[0]}
                        </div>
                        <h4 className="text-xl font-bold">{user?.name}</h4>
                        <p className="text-sm text-slate-500 font-medium">{user?.email}</p>
                    </div>

                    <div className="space-y-4 pt-8 border-t border-slate-100">
                        <button className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-50 text-sm font-bold text-slate-600 flex items-center gap-3 transition-colors">
                            <User size={18} /> Profile Settings
                        </button>
                        <button className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-50 text-sm font-bold text-slate-600 flex items-center gap-3 transition-colors">
                            <Clock size={18} /> Billing History
                        </button>
                        <div className="p-4 bg-slate-50 rounded-2xl mt-8">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Member Since</p>
                            <p className="text-sm font-bold text-slate-700">Oct 2023</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ label, value, icon, description }) => (
    <div className="glass-card p-8 interaction hover:border-indigo-100 group transition-all">
        <div className="flex items-center justify-between mb-6">
            <div className="p-3 bg-indigo-50 rounded-xl group-hover:scale-110 transition-transform">{icon}</div>
            <span className="text-3xl font-black text-slate-900 tracking-tight">{value}</span>
        </div>
        <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">{label}</h4>
        <p className="text-xs text-slate-400 font-medium">{description}</p>
    </div>
);

const ActivityItem = ({ title, time, status }) => (
    <div className="flex items-center justify-between group">
        <div className="flex items-center gap-4">
            <div className="h-2 w-2 bg-indigo-500 rounded-full"></div>
            <div>
                <p className="text-sm font-bold text-slate-800">{title}</p>
                <p className="text-xs text-slate-400">{time}</p>
            </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-indigo-50 text-indigo-600'}`}>
            {status}
        </span>
    </div>
);

export default Dashboard;

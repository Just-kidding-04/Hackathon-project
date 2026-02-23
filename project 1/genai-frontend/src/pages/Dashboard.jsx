import React from 'react';
import {
    Zap,
    MessageSquare,
    FileText,
    TrendingUp,
    Clock,
    ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

import { useApp } from '../context/AppContext';

const Dashboard = () => {
    const { stats, messages, files } = useApp();

    const dashboardStats = [
        { name: 'Total Prompts', value: stats.totalPrompts.toLocaleString(), change: '+12%', icon: MessageSquare, color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
        { name: 'Files Processed', value: stats.filesProcessed.toString(), change: '+5%', icon: FileText, color: 'text-amber-400', bg: 'bg-amber-400/10' },
        { name: 'API Usage', value: `${stats.apiUsage}%`, change: '+2%', icon: Zap, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
        { name: 'Success Rate', value: `${stats.successRate}%`, change: '0%', icon: TrendingUp, color: 'text-rose-400', bg: 'bg-rose-400/10' },
    ];

    const recentActivity = [
        ...messages.filter(m => m.role === 'user').slice(-2).map(m => ({
            title: m.content.length > 30 ? m.content.substring(0, 30) + '...' : m.content,
            type: 'Chat',
            time: 'Just now',
            status: 'Completed'
        })),
        ...files.slice(0, 2).map(f => ({
            title: f.name,
            type: 'Upload',
            time: f.date,
            status: 'Indexed'
        }))
    ].slice(0, 4);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
                <p className="text-slate-400">Welcome back! Here's what's happening today.</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {dashboardStats.map((stat, i) => (
                    <motion.div
                        key={stat.name}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className={`rounded-xl ${stat.bg} p-2.5`}>
                                <stat.icon className={`h-6 w-6 ${stat.color}`} />
                            </div>
                            <span className="text-xs font-semibold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md">
                                {stat.change}
                            </span>
                        </div>
                        <p className="text-sm font-medium text-slate-400">{stat.name}</p>
                        <p className="mt-1 text-2xl font-bold text-white">{stat.value}</p>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-white">Recent Activity</h2>
                        <button className="text-sm font-medium text-indigo-400 hover:text-indigo-300">View all</button>
                    </div>
                    <div className="space-y-4">
                        {recentActivity.map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-800 transition-colors group">
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center">
                                        {item.type === 'Chat' ? <MessageSquare className="h-5 w-5 text-indigo-400" /> : <FileText className="h-5 w-5 text-amber-400" />}
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-slate-200">{item.title}</h4>
                                        <p className="text-xs text-slate-500">{item.type} • {item.time}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 bg-slate-800 px-2 py-1 rounded">
                                        {item.status}
                                    </span>
                                    <ChevronRight className="h-4 w-4 text-slate-700 group-hover:text-slate-400" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 flex flex-col justify-center items-center text-center">
                    <div className="h-20 w-20 rounded-full bg-indigo-500/20 flex items-center justify-center mb-6">
                        <Zap className="h-10 w-10 text-indigo-400" />
                    </div>
                    <h2 className="text-xl font-bold text-white mb-2">Power Up Your Workflow</h2>
                    <p className="text-slate-400 mb-8 max-w-sm">
                        Unlock advanced RAG capabilities and unlimited file storage with our Pro plan.
                    </p>
                    <button
                        onClick={() => toast.info('Opening pricing tiers...')}
                        className="w-full sm:w-auto px-8 py-3 rounded-xl bg-indigo-600 font-bold text-white hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/20"
                    >
                        Go Premium
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

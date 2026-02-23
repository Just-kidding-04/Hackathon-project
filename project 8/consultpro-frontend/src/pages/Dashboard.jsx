import React from 'react';
import { useAuth } from '../context/AuthContext';
import { storage } from '../utils/storage';
import { Briefcase, Calendar, FileText, TrendingUp, Clock, CheckCircle, ArrowRight, Star, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useAuth();
    const bookings = storage.getBookings();

    return (
        <div className="min-h-screen bg-slate-50 pt-20">
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Client Portal</h1>
                        <p className="text-slate-500 font-medium mt-2">Welcome, {user?.name || 'Client'} · {user?.company || 'Your Organization'}</p>
                    </div>
                    <button className="btn-primary gap-2"><Plus size={18} /> Book Consultation</button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                    {[
                        { label: 'Active Projects', val: '3', icon: <Briefcase size={20} className="text-slate-700" />, bg: 'bg-slate-100' },
                        { label: 'Hours This Month', val: '42h', icon: <Clock size={20} className="text-blue-600" />, bg: 'bg-blue-50' },
                        { label: 'Deliverables', val: '12', icon: <FileText size={20} className="text-emerald-600" />, bg: 'bg-emerald-50' },
                        { label: 'Avg. Satisfaction', val: '4.9/5', icon: <Star size={20} className="text-amber-600" />, bg: 'bg-amber-50' },
                    ].map((s, i) => (
                        <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                            <div className={`h-11 w-11 ${s.bg} rounded-xl flex items-center justify-center mb-5`}>{s.icon}</div>
                            <p className="text-3xl font-black text-slate-900">{s.val}</p>
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mt-1">{s.label}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Active Engagements */}
                    <div className="lg:col-span-2 bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-xl font-black text-slate-900">Active Engagements</h2>
                            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">3 active</span>
                        </div>
                        <div className="space-y-5">
                            {[
                                { title: 'Market Entry Strategy — APAC', consultant: 'Dr. Sarah Chen, Principal', status: 'On Track', color: 'text-emerald-600 bg-emerald-50', week: 'Week 4 of 12' },
                                { title: 'Digital Transformation Roadmap', consultant: 'James Okonkwo, Director', status: 'Review Phase', color: 'text-amber-600 bg-amber-50', week: 'Week 7 of 8' },
                                { title: 'Risk & Compliance Audit', consultant: 'Priya Nair, Partner', status: 'Final Report', color: 'text-blue-600 bg-blue-50', week: 'Week 11 of 12' },
                            ].map((e, i) => (
                                <div key={i} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-all cursor-pointer">
                                    <div>
                                        <p className="font-black text-slate-900 mb-1">{e.title}</p>
                                        <p className="text-xs font-medium text-slate-400">{e.consultant} · {e.week}</p>
                                    </div>
                                    <span className={`text-xs font-black px-3 py-1.5 rounded-xl ${e.color}`}>{e.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Schedule + CTA */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6">Upcoming Meetings</h3>
                            {[
                                { title: 'Status Review Call', date: 'Mon 24 Feb · 10:00 AM', type: 'Video Call' },
                                { title: 'Roadmap Presentation', date: 'Wed 26 Feb · 2:00 PM', type: 'In-Person' },
                                { title: 'Final Sign-Off Meeting', date: 'Fri 28 Feb · 11:00 AM', type: 'Video Call' },
                            ].map((m, i) => (
                                <div key={i} className="flex items-start gap-4 mb-4 p-3 hover:bg-slate-50 rounded-xl transition-all">
                                    <div className="h-10 w-10 bg-slate-100 rounded-xl flex items-center justify-center shrink-0"><Calendar size={16} className="text-slate-600" /></div>
                                    <div>
                                        <p className="text-xs font-black text-slate-800">{m.title}</p>
                                        <p className="text-[10px] font-medium text-slate-400 mt-0.5">{m.date}</p>
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{m.type}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-slate-900 rounded-2xl p-6 text-white">
                            <TrendingUp size={24} className="mb-4 text-emerald-400" />
                            <h3 className="font-black text-lg mb-2">Book a New Engagement</h3>
                            <p className="text-slate-400 text-sm font-medium mb-5 leading-relaxed">Talk to a senior consultant about your next challenge. First call is complimentary.</p>
                            <button className="w-full bg-white text-slate-900 font-black py-2.5 rounded-xl text-sm hover:bg-slate-100 transition-colors">Schedule Free Call</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

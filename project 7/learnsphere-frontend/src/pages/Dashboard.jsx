import React from 'react';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Award, Clock, TrendingUp, Star, Play, ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useAuth();

    const courses = [
        { title: 'Deep Learning with PyTorch', progress: 72, lessons: '48/67', tag: 'AI & ML' },
        { title: 'AWS Solutions Architect Pro', progress: 45, lessons: '21/47', tag: 'Cloud' },
        { title: 'Advanced React Patterns', progress: 91, lessons: '32/36', tag: 'Web Dev' },
    ];

    return (
        <div className="min-h-screen bg-slate-50 pt-20">
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Welcome back, {user?.name?.split(' ')[0] || 'Learner'} 🎓</h1>
                        <p className="text-slate-500 font-medium mt-2">You're on a 7-day learning streak! Keep it up — you're ahead of 89% of your cohort.</p>
                    </div>
                    <Link to="/" className="btn-primary gap-2"><BookOpen size={18} /> Browse Courses</Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                    {[
                        { label: 'Hours Learned', val: '142h', icon: <Clock size={20} className="text-violet-600" />, bg: 'bg-violet-50' },
                        { label: 'Courses Enrolled', val: '9', icon: <BookOpen size={20} className="text-indigo-600" />, bg: 'bg-indigo-50' },
                        { label: 'Certifications', val: '3', icon: <Award size={20} className="text-amber-600" />, bg: 'bg-amber-50' },
                        { label: 'Streak', val: '7 days 🔥', icon: <TrendingUp size={20} className="text-emerald-600" />, bg: 'bg-emerald-50' },
                    ].map((s, i) => (
                        <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                            <div className={`h-11 w-11 ${s.bg} rounded-xl flex items-center justify-center mb-5`}>{s.icon}</div>
                            <p className="text-3xl font-black text-slate-900">{s.val}</p>
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mt-1">{s.label}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* In-Progress Courses */}
                    <div className="lg:col-span-2 bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-xl font-black text-slate-900">Continue Learning</h2>
                            <Link to="/" className="text-xs font-black text-violet-600 uppercase tracking-widest flex items-center gap-1">All Courses <ArrowRight size={14} /></Link>
                        </div>
                        <div className="space-y-6">
                            {courses.map((c, i) => (
                                <div key={i} className="flex items-center gap-5 p-4 hover:bg-violet-50 rounded-2xl transition-all cursor-pointer group">
                                    <div className="h-14 w-14 bg-violet-100 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-violet-200 transition-colors">
                                        <Play size={22} className="text-violet-600" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between mb-1">
                                            <p className="font-black text-slate-900 text-sm">{c.title}</p>
                                            <span className="text-xs font-black text-violet-600 bg-violet-50 px-2 py-0.5 rounded-lg border border-violet-100">{c.tag}</span>
                                        </div>
                                        <p className="text-xs text-slate-400 font-medium mb-3">{c.lessons} lessons completed</p>
                                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                            <div style={{ width: `${c.progress}%` }} className="h-full bg-violet-500 rounded-full transition-all" />
                                        </div>
                                        <p className="text-[10px] font-black text-slate-400 mt-1 uppercase tracking-widest">{c.progress}% complete</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recommendations */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6">Recommended For You</h3>
                            {[
                                { title: 'LLM Fine-tuning Masterclass', rating: '4.9', students: '12k', tag: 'AI' },
                                { title: 'Figma to React: Complete Guide', rating: '4.8', students: '8.4k', tag: 'Design' },
                                { title: 'System Design Interview Prep', rating: '4.9', students: '21k', tag: 'Career' },
                            ].map((r, i) => (
                                <div key={i} className="flex items-start gap-3 mb-4 p-3 hover:bg-slate-50 rounded-xl cursor-pointer transition-all">
                                    <div className="h-10 w-10 bg-violet-100 rounded-xl flex items-center justify-center shrink-0">
                                        <BookOpen size={16} className="text-violet-600" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black text-slate-800">{r.title}</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <Star size={10} className="text-amber-400" fill="currentColor" />
                                            <span className="text-[10px] font-bold text-slate-400">{r.rating} · {r.students} students</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-gradient-to-br from-violet-600 to-indigo-600 rounded-2xl p-6 text-white">
                            <Award size={24} className="mb-4" fill="currentColor" />
                            <h3 className="font-black text-lg mb-2">Get Certified</h3>
                            <p className="text-violet-100 text-sm font-medium mb-5">Complete your AWS track and earn your Cloud Architect certificate.</p>
                            <button className="w-full bg-white text-violet-600 font-black py-2.5 rounded-xl text-sm hover:bg-violet-50 transition-colors">View Certificate Tracks</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

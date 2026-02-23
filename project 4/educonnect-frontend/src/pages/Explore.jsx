import React from 'react';
import { Search, TrendingUp, Sparkles, Hash, ChevronRight } from 'lucide-react';

const Explore = () => {
    const categories = ['Engineering', 'Architecture', 'Arts', 'Robotics', 'Data Analytics', 'History'];

    const trending = [
        { title: '#CampusHackathon2026', posts: '2.4k', growth: '+12%' },
        { title: '#ExamSeasonTips', posts: '1.8k', growth: '+45%' },
        { title: '#ProjectShowcase', posts: '3.1k', growth: '+5%' },
        { title: '#InternshipQuest', posts: '950', growth: '+22%' },
    ];

    return (
        <div className="p-8">
            <div className="mb-12">
                <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-4">Explore</h1>
                <p className="text-slate-500 font-bold mb-8">Discover trending topics, projects, and peers across campus.</p>
                <div className="max-w-2xl relative group">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={24} />
                    <input
                        type="text"
                        placeholder="Search for projects, people, or groups..."
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl py-6 pl-16 pr-8 text-lg font-black focus:bg-white focus:border-indigo-600 focus:ring-0 transition-all shadow-sm focus:shadow-xl focus:shadow-indigo-600/5"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-8 space-y-10">
                    <section>
                        <div className="flex items-center gap-3 mb-8">
                            <Sparkles className="text-indigo-600" size={24} />
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Recommended For You</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="glass-card overflow-hidden group hover:scale-[1.02] transition-transform">
                                    <div className="h-40 bg-slate-200 relative overflow-hidden">
                                        <img src={`https://picsum.photos/seed/${i + 50}/600/400`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                                        <div className="absolute top-4 left-4">
                                            <span className="bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg">Featured Project</span>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-lg font-black text-slate-900 mb-2 truncate">Sustainable Energy Challenge {i}</h3>
                                        <p className="text-sm font-bold text-slate-500 line-clamp-2 mb-6">Innovative approach to small-scale solar storage solutions for remote areas.</p>
                                        <div className="flex items-center justify-between">
                                            <div className="flex -space-x-2">
                                                {[1, 2, 3].map(j => (
                                                    <div key={j} className="h-8 w-8 rounded-lg border-2 border-white bg-slate-200 overflow-hidden shadow-sm">
                                                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i * j}`} alt="" />
                                                    </div>
                                                ))}
                                            </div>
                                            <button className="text-indigo-600 font-black text-xs uppercase tracking-widest flex items-center gap-1 hover:gap-3 transition-all">View Details <ChevronRight size={14} /></button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="lg:col-span-4 space-y-10 text-nowrap">
                    <section className="glass-card p-8">
                        <div className="flex items-center gap-3 mb-8">
                            <TrendingUp className="text-indigo-600" size={24} />
                            <h2 className="text-xl font-black text-slate-900">Trending Topics</h2>
                        </div>
                        <div className="space-y-6">
                            {trending.map((item, idx) => (
                                <div key={idx} className="group cursor-pointer">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-sm font-black text-slate-900 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{item.title}</span>
                                        <span className="text-[10px] font-black text-emerald-500">{item.growth}</span>
                                    </div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">{item.posts} Posts</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="glass-card p-8">
                        <h2 className="text-xl font-black text-slate-900 mb-8">Browse Categories</h2>
                        <div className="flex flex-wrap gap-2">
                            {categories.map(cat => (
                                <span key={cat} className="px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm font-black text-slate-600 cursor-pointer hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all">
                                    {cat}
                                </span>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Explore;

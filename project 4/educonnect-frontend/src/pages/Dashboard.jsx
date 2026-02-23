import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { storage } from '../utils/storage';
import { Send, Image, MessageCircle, Heart, Share2, MoreHorizontal, GraduationCap, Flame, Target, Calendar, UserPlus, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';

const Dashboard = () => {
    const { user } = useAuth();
    const [posts, setPosts] = useState([]);
    const [newPost, setNewPost] = useState('');

    useEffect(() => {
        setPosts(storage.getPosts());
    }, []);

    const handlePost = (e) => {
        e.preventDefault();
        if (!newPost.trim()) return;

        const post = {
            author: user.name,
            content: newPost,
            userId: user.id
        };
        storage.savePost(post);
        setPosts(storage.getPosts());
        setNewPost('');
        toast.success("Post shared with your network!");
    };

    return (
        <div className="section-padding bg-slate-50/50 min-h-screen">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 px-6">
                {/* Left Column: Feed */}
                <div className="lg:col-span-8">
                    {/* Create Post */}
                    <div className="glass-card p-6 mb-8 border-slate-100 shadow-xl shadow-indigo-600/5 bg-white">
                        <div className="flex gap-4">
                            <div className="h-12 w-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-600/20 shrink-0">
                                {user.name?.[0]}
                            </div>
                            <form onSubmit={handlePost} className="flex-1">
                                <textarea
                                    value={newPost}
                                    onChange={(e) => setNewPost(e.target.value)}
                                    placeholder={`What's on your academic mind, ${user.name?.split(' ')[0]}?`}
                                    className="w-full bg-slate-50 border-none rounded-2xl p-5 text-sm outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-bold resize-none h-32 placeholder:text-slate-400"
                                />
                                <div className="flex items-center justify-between mt-4">
                                    <div className="flex gap-2">
                                        <button type="button" className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-slate-50 rounded-xl transition-all"><Image size={22} /></button>
                                        <button type="button" className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-slate-50 rounded-xl transition-all"><GraduationCap size={22} /></button>
                                    </div>
                                    <button className="btn-primary py-3 px-8 shadow-xl shadow-indigo-600/30">
                                        Post Discussion <Send size={18} />
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Feed Filters */}
                    <div className="flex gap-4 mb-8 overflow-x-auto pb-2 scrollbar-hide">
                        {['Relevant', 'Recent', 'Following', 'Groups'].map((tab, i) => (
                            <button key={tab} className={`px-6 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${i === 0 ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'bg-white text-slate-400 hover:bg-slate-100'}`}>
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Feed Content */}
                    <div className="space-y-6">
                        {posts.map((post) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                key={post.id}
                                className="glass-card p-8 border-slate-100 bg-white group hover:border-indigo-100 transition-all"
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="h-12 w-12 bg-slate-100 rounded-2xl flex items-center justify-center font-black text-slate-500 uppercase border border-slate-200">
                                            {post.author?.[0]}
                                        </div>
                                        <div>
                                            <h4 className="font-black text-slate-900 text-base group-hover:text-indigo-600 transition-colors">{post.author}</h4>
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                                    {new Date(post.createdAt).toLocaleDateString()}
                                                </span>
                                                <span className="h-1 w-1 bg-slate-300 rounded-full"></span>
                                                <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Computer Science</span>
                                            </div>
                                        </div>
                                    </div>
                                    <button className="h-10 w-10 flex items-center justify-center text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-all">
                                        <MoreHorizontal size={20} />
                                    </button>
                                </div>
                                <p className="text-slate-600 text-base font-bold leading-relaxed mb-8">
                                    {post.content}
                                </p>
                                <div className="flex items-center gap-8 pt-6 border-t border-slate-50 text-slate-400">
                                    <PostStat icon={<Heart size={20} />} count={12} color="hover:text-rose-500 hover:bg-rose-50" />
                                    <PostStat icon={<MessageCircle size={20} />} count={3} color="hover:text-indigo-600 hover:bg-indigo-50" />
                                    <PostStat icon={<Share2 size={20} />} count={0} color="hover:text-cyan-600 hover:bg-cyan-50" />
                                </div>
                            </motion.div>
                        ))}

                        {posts.length === 0 && (
                            <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-slate-100">
                                <MessageCircle size={48} className="text-slate-200 mx-auto mb-6" />
                                <p className="font-black text-slate-400 uppercase tracking-widest text-sm text-nowrap">No discussions yet. Spark a conversation!</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column: Widgets */}
                <div className="lg:col-span-4 space-y-8">
                    {/* Progress Widget */}
                    <div className="glass-card p-8 bg-white border-slate-100">
                        <div className="flex items-center gap-3 mb-8">
                            <Flame className="text-orange-500" size={24} />
                            <h3 className="text-xl font-black text-slate-900 tracking-tight">Study Streak</h3>
                        </div>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="text-4xl font-black text-slate-900">12</div>
                            <div className="text-xs font-black text-slate-400 uppercase tracking-widest">Days in a row! <br /> Keep it up.</div>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div className="bg-gradient-to-r from-orange-400 to-rose-500 h-full w-[85%] rounded-full shadow-lg"></div>
                        </div>
                    </div>

                    {/* Upcoming Deadlines */}
                    <div className="glass-card p-8 bg-white border-slate-100">
                        <div className="flex items-center gap-3 mb-8">
                            <Calendar className="text-indigo-600" size={24} />
                            <h3 className="text-xl font-black text-slate-900 tracking-tight">Upcoming</h3>
                        </div>
                        <div className="space-y-6">
                            <DeadlineItem type="Exam" title="Mid-term: Algorithms" date="In 2 days" color="text-rose-500 bg-rose-50" />
                            <DeadlineItem type="Project" title="UI Design Portfolio" date="Mar 15, 2026" color="text-indigo-500 bg-indigo-50" />
                            <DeadlineItem type="Meetup" title="AI Study Session" date="Tomorrow, 4PM" color="text-emerald-500 bg-emerald-50" />
                        </div>
                        <button className="w-full mt-10 py-4 bg-slate-50 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all">View Calendar</button>
                    </div>

                    {/* Suggestions */}
                    <div className="glass-card p-8 bg-white border-slate-100">
                        <div className="flex items-center gap-3 mb-8">
                            <TrendingUp className="text-purple-600" size={24} />
                            <h3 className="text-xl font-black text-slate-900 tracking-tight">Expand Network</h3>
                        </div>
                        <div className="space-y-6">
                            <SuggestItem name="Elena Gilbert" university="University of Tech" avatar="https://api.dicebear.com/7.x/avataaars/svg?seed=Elena" />
                            <SuggestItem name="Stefan Salvatore" university="Global Scholars Hub" avatar="https://api.dicebear.com/7.x/avataaars/svg?seed=Stefan" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const PostStat = ({ icon, count, color }) => (
    <button className={`flex items-center gap-2 transition-all px-4 py-2 rounded-xl font-black text-xs ${color}`}>
        {icon} <span>{count}</span>
    </button>
);

const DeadlineItem = ({ type, title, date, color }) => (
    <div className="flex items-center gap-4 group cursor-pointer">
        <span className={`px-2 py-1 rounded-lg text-[8px] font-black uppercase tracking-tighter ${color}`}>{type}</span>
        <div className="flex-1 min-w-0">
            <h4 className="text-sm font-black text-slate-900 truncate group-hover:text-indigo-600 transition-colors">{title}</h4>
            <p className="text-[10px] font-bold text-slate-400">{date}</p>
        </div>
    </div>
);

const SuggestItem = ({ name, university, avatar }) => (
    <div className="flex items-center justify-between group">
        <div className="flex items-center gap-3 overflow-hidden">
            <div className="h-10 w-10 bg-slate-100 rounded-xl overflow-hidden shrink-0 group-hover:scale-110 transition-transform">
                <img src={avatar} alt="" />
            </div>
            <div className="min-w-0">
                <h4 className="text-xs font-black text-slate-900 truncate">{name}</h4>
                <p className="text-[9px] font-bold text-slate-400 truncate uppercase tracking-tighter">{university}</p>
            </div>
        </div>
        <button className="h-8 w-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all">
            <UserPlus size={16} />
        </button>
    </div>
);

export default Dashboard;

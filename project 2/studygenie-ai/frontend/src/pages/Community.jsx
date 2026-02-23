import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Users, Search, MessageCircle, Heart, Share2, BookOpen, Globe, Star, Plus, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const POSTS = [
    { id: 1, author: 'Aisha Patel', avatar: 'AP', tag: 'React', title: 'Best way to understand useEffect dependencies?', body: "I've been struggling with stale closures. Sharing my mental model that finally clicked for me: think of dependencies as a snapshot of values your effect reads.", likes: 124, comments: 18, time: '2h ago', saved: false },
    { id: 2, author: 'Marco Liu', avatar: 'ML', tag: 'ML', title: 'My 30-day ML roadmap - week 2 update', body: 'Finished linear regression, logistic regression, and started on decision trees. The math clicked after I watched 3Blue1Brown\'s essence of calculus series.', likes: 89, comments: 24, time: '5h ago', saved: true },
    { id: 3, author: 'Sarah Kim', avatar: 'SK', tag: 'Python', title: 'TIL: Python walrus operator is actually useful', body: "The := operator (walrus) lets you assign and use a value in one expression. Changed how I write while loops and list comprehensions completely.", likes: 203, comments: 31, time: '1d ago', saved: false },
    { id: 4, author: 'Dev Sharma', avatar: 'DS', tag: 'DSA', title: 'Cracked my Google interview after 3 months of prep', body: "Finally got the offer! Key insight: don't just solve LeetCode problems, understand the patterns. Sliding window, two pointers, BFS/DFS cover 80% of questions.", likes: 456, comments: 72, time: '2d ago', saved: false },
];

const GROUPS = [
    { name: 'Web Dev Circle', members: 2341, tag: 'Web', active: true },
    { name: 'ML Practitioners', members: 1892, tag: 'ML', active: false },
    { name: 'DSA Grind Squad', members: 3104, tag: 'DSA', active: true },
    { name: 'System Design Hub', members: 987, tag: 'System', active: false },
];

const Community = () => {
    const [posts, setPosts] = useState(POSTS);
    const [search, setSearch] = useState('');
    const [activeTag, setActiveTag] = useState('All');
    const [newPost, setNewPost] = useState('');
    const [showPostBox, setShowPostBox] = useState(false);

    const tags = ['All', 'React', 'ML', 'Python', 'DSA', 'System'];

    const filtered = posts.filter(p => {
        const matchTag = activeTag === 'All' || p.tag === activeTag;
        const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.body.toLowerCase().includes(search.toLowerCase());
        return matchTag && matchSearch;
    });

    const toggleLike = (id) => {
        setPosts(prev => prev.map(p => p.id === id ? { ...p, likes: p.saved ? p.likes : p.likes + 1 } : p));
    };

    const handlePost = () => {
        if (!newPost.trim()) return;
        setPosts(prev => [{
            id: Date.now(), author: 'You', avatar: 'YO', tag: 'General',
            title: newPost.slice(0, 60), body: newPost, likes: 0, comments: 0, time: 'Just now', saved: false
        }, ...prev]);
        setNewPost('');
        setShowPostBox(false);
        toast.success('Post shared with the community!');
    };

    const tagColors = { React: 'rgba(56,189,248,1)', ML: 'rgba(167,139,250,1)', Python: 'rgba(74,222,128,1)', DSA: 'rgba(251,191,36,1)', System: 'rgba(248,113,113,1)', General: 'rgba(148,163,184,1)' };

    return (
        <div className="min-h-screen" style={{
            background: 'linear-gradient(160deg, #020b18 0%, #030f20 50%, #010810 100%)',
            backgroundImage: 'radial-gradient(at 20% 30%, rgba(14,116,144,0.08) 0, transparent 50%), radial-gradient(at 80% 70%, rgba(37,99,235,0.06) 0, transparent 50%)',
        }}>
            {/* Ocean glow */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-64" style={{ background: 'radial-gradient(ellipse at 30% 0%, rgba(14,116,144,0.1) 0, transparent 70%)' }} />
                <div className="absolute bottom-0 right-0 w-full h-64" style={{ background: 'radial-gradient(ellipse at 70% 100%, rgba(37,99,235,0.08) 0, transparent 70%)' }} />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto p-6 md:p-10">
                {/* Header */}
                <header className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-4">
                        <Link to="/dashboard" className="p-2.5 rounded-2xl transition-all" style={{ background: 'rgba(14,116,144,0.1)', border: '1px solid rgba(14,116,144,0.25)', color: '#22d3ee' }}>
                            <ArrowLeft size={20} />
                        </Link>
                        <div>
                            <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-2">
                                <Globe size={28} style={{ color: '#22d3ee' }} /> Study Community
                            </h1>
                            <p className="text-xs font-bold uppercase tracking-widest mt-0.5" style={{ color: 'rgba(34,211,238,0.5)' }}>4,200+ learners online now</p>
                        </div>
                    </div>
                    <button onClick={() => setShowPostBox(s => !s)}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-2xl font-black text-sm"
                        style={{ background: 'linear-gradient(135deg, #0891b2, #1d4ed8)', boxShadow: '0 0 25px rgba(14,116,144,0.3)', color: 'white' }}>
                        <Plus size={16} /> Share Post
                    </button>
                </header>

                {/* Post Composer */}
                <AnimatePresence>
                    {showPostBox && (
                        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                            className="mb-8 p-6 rounded-3xl" style={{ background: 'rgba(14,116,144,0.07)', border: '1px solid rgba(34,211,238,0.15)' }}>
                            <textarea value={newPost} onChange={e => setNewPost(e.target.value)}
                                placeholder="Share something with the community..."
                                className="w-full h-28 bg-transparent outline-none resize-none text-sm font-medium text-white mb-4"
                                style={{ caretColor: '#22d3ee' }} />
                            <div className="flex justify-end gap-3">
                                <button onClick={() => setShowPostBox(false)} className="px-4 py-2 rounded-xl text-sm font-bold" style={{ color: 'rgba(255,255,255,0.5)' }}>Cancel</button>
                                <button onClick={handlePost} className="px-6 py-2 rounded-xl text-sm font-black text-white"
                                    style={{ background: 'linear-gradient(135deg, #0891b2, #1d4ed8)' }}>Post</button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Feed */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Search + Filter */}
                        <div className="flex flex-col sm:flex-row gap-3">
                            <div className="relative flex-1">
                                <Search className="absolute left-4 top-3" size={16} style={{ color: 'rgba(34,211,238,0.5)' }} />
                                <input value={search} onChange={e => setSearch(e.target.value)}
                                    placeholder="Search posts..."
                                    className="w-full rounded-2xl py-2.5 pl-10 pr-4 text-sm font-medium outline-none"
                                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(34,211,238,0.1)', color: '#e2f8fd' }} />
                            </div>
                        </div>
                        {/* Tags */}
                        <div className="flex gap-2 flex-wrap">
                            {tags.map(t => (
                                <button key={t} onClick={() => setActiveTag(t)}
                                    className="px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition-all"
                                    style={{
                                        background: activeTag === t ? 'rgba(34,211,238,0.15)' : 'rgba(255,255,255,0.03)',
                                        border: `1px solid ${activeTag === t ? 'rgba(34,211,238,0.4)' : 'rgba(255,255,255,0.06)'}`,
                                        color: activeTag === t ? '#22d3ee' : 'rgba(255,255,255,0.4)',
                                    }}>{t}</button>
                            ))}
                        </div>

                        {/* Posts */}
                        {filtered.map((post, i) => (
                            <motion.div key={post.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                                className="p-6 md:p-8 rounded-3xl group transition-all"
                                style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)' }}>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="h-10 w-10 rounded-2xl flex items-center justify-center font-black text-sm text-white flex-shrink-0"
                                        style={{ background: 'linear-gradient(135deg, #0891b2, #1d4ed8)' }}>{post.avatar}</div>
                                    <div className="flex-1 min-w-0">
                                        <span className="font-bold text-sm text-white">{post.author}</span>
                                        <span className="mx-2 text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
                                        <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>{post.time}</span>
                                    </div>
                                    <span className="text-[10px] font-black px-2.5 py-1 rounded-full flex-shrink-0" style={{ background: `${tagColors[post.tag]}18`, color: tagColors[post.tag], border: `1px solid ${tagColors[post.tag]}30` }}>{post.tag}</span>
                                </div>
                                <h3 className="text-base font-black text-white mb-2">{post.title}</h3>
                                <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.55)' }}>{post.body}</p>
                                <div className="flex items-center gap-5 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                                    <button onClick={() => toggleLike(post.id)} className="flex items-center gap-1.5 text-xs font-bold transition-all hover:scale-110" style={{ color: 'rgba(255,255,255,0.4)' }}>
                                        <Heart size={15} /> {post.likes}
                                    </button>
                                    <button className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'rgba(255,255,255,0.4)' }}>
                                        <MessageCircle size={15} /> {post.comments}
                                    </button>
                                    <button onClick={() => toast.success('Link copied!')} className="flex items-center gap-1.5 text-xs font-bold ml-auto" style={{ color: 'rgba(255,255,255,0.4)' }}>
                                        <Share2 size={15} /> Share
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Trending */}
                        <div className="p-6 rounded-3xl" style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)' }}>
                            <h3 className="text-sm font-black text-white flex items-center gap-2 mb-5"><TrendingUp size={16} style={{ color: '#22d3ee' }} /> Trending Topics</h3>
                            {['#ReactHooks', '#MLPapers', '#SystemDesign', '#DSADaily', '#PythonTips'].map((t, i) => (
                                <div key={t} className="flex items-center justify-between py-2.5" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <button className="text-sm font-bold hover:text-white transition-colors" style={{ color: 'rgba(34,211,238,0.8)' }}>{t}</button>
                                    <span className="text-[10px] font-black" style={{ color: 'rgba(255,255,255,0.25)' }}>{[234, 189, 156, 143, 98][i]} posts</span>
                                </div>
                            ))}
                        </div>

                        {/* Study Groups */}
                        <div className="p-6 rounded-3xl" style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)' }}>
                            <h3 className="text-sm font-black text-white flex items-center gap-2 mb-5"><Users size={16} style={{ color: '#22d3ee' }} /> Study Groups</h3>
                            <div className="space-y-3">
                                {GROUPS.map((g, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 rounded-2xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                                        <div>
                                            <p className="text-sm font-bold text-white">{g.name}</p>
                                            <p className="text-[10px] font-medium" style={{ color: 'rgba(255,255,255,0.3)' }}>{g.members.toLocaleString()} members</p>
                                        </div>
                                        <button onClick={() => toast.success(`Joined ${g.name}!`)} className="text-[10px] font-black px-3 py-1.5 rounded-xl transition-all"
                                            style={{ background: g.active ? 'rgba(34,211,238,0.15)' : 'rgba(255,255,255,0.05)', color: g.active ? '#22d3ee' : 'rgba(255,255,255,0.4)', border: `1px solid ${g.active ? 'rgba(34,211,238,0.3)' : 'rgba(255,255,255,0.08)'}` }}>
                                            {g.active ? 'Joined' : 'Join'}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Community;

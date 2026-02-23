import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import {
    Book, FileText, Upload, Trash2, LayoutDashboard, MessageSquare,
    GraduationCap, Map, Sparkles, LogOut, Search, Bell, Menu, X,
    Layers, StickyNote, TrendingUp, Users, Settings, DollarSign
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const [files, setFiles] = useState([]);
    const [isUploading, setIsUploading] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    useEffect(() => { fetchFiles(); }, []);

    const fetchFiles = async () => {
        try {
            const res = await api.get('/files');
            setFiles(res.data);
        } catch (error) {
            toast.error('Failed to fetch files');
        }
    };

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const formData = new FormData();
        formData.append('file', file);
        setIsUploading(true);
        try {
            await api.post('/files/upload', formData);
            toast.success('Material Uploaded Successfully!');
            fetchFiles();
        } catch (error) {
            toast.error('Upload failed');
        } finally {
            setIsUploading(false);
        }
    };

    const deleteFile = async (id) => {
        try {
            await api.delete(`/files/${id}`);
            toast.success('Document removed');
            fetchFiles();
        } catch (error) {
            toast.error('Delete failed');
        }
    };

    const filteredFiles = files.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()));

    const navItems = [
        { icon: <LayoutDashboard size={18} />, label: 'Overview', to: '/dashboard', active: true },
        { icon: <Book size={18} />, label: 'My Library', to: '/dashboard' },
        { icon: <Layers size={18} />, label: 'Flashcards', to: '/flashcards' },
        { icon: <StickyNote size={18} />, label: 'Study Notes', to: '/notes' },
        { icon: <Map size={18} />, label: 'Learning Path', to: '/roadmap' },
        { icon: <TrendingUp size={18} />, label: 'Progress', to: '/progress' },
        { icon: <Users size={18} />, label: 'Community', to: '/community' },
    ];

    const bottomItems = [
        { icon: <Settings size={18} />, label: 'Settings', to: '/settings' },
        { icon: <DollarSign size={18} />, label: 'Upgrade', to: '/pricing' },
    ];

    return (
        <div className="flex h-screen bg-[#0a0a0c] overflow-hidden selection:bg-indigo-500/30">
            <AnimatePresence>
                {isSidebarOpen && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={() => setIsSidebarOpen(false)}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden" />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-black/20 backdrop-blur-2xl border-r border-white/5 flex flex-col p-5 transition-transform duration-300 lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-between mb-8 px-1">
                    <div className="flex items-center gap-2.5">
                        <div className="p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-600/20">
                            <GraduationCap className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-lg font-black text-white tracking-tight">StudyGenie</span>
                    </div>
                    <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-1.5 text-slate-400 hover:text-white">
                        <X size={20} />
                    </button>
                </div>

                <nav className="flex-1 space-y-1 overflow-y-auto">
                    {navItems.map((item, i) => (
                        <Link key={i} to={item.to} onClick={() => setIsSidebarOpen(false)}
                            className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl transition-all font-semibold text-sm ${item.active ? 'bg-indigo-600 shadow-lg shadow-indigo-600/30 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
                            {item.icon}
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="space-y-1 pt-4 border-t border-white/5 mb-4">
                    {bottomItems.map((item, i) => (
                        <Link key={i} to={item.to} onClick={() => setIsSidebarOpen(false)}
                            className="w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-slate-400 hover:bg-white/5 hover:text-white transition-all font-semibold text-sm">
                            {item.icon}
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </div>

                <div className="flex items-center justify-between px-1 pt-3 border-t border-white/5">
                    <div className="flex items-center gap-2.5">
                        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-rose-500 flex items-center justify-center font-bold text-white text-sm">
                            {user?.name?.[0]}
                        </div>
                        <div>
                            <p className="text-sm font-bold text-white leading-tight">{user?.name}</p>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Free Plan</p>
                        </div>
                    </div>
                    <button onClick={logout} className="p-1.5 text-slate-600 hover:text-rose-400 transition-colors">
                        <LogOut size={16} />
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-4 md:p-8">
                <div className="max-w-6xl mx-auto space-y-8">
                    <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="flex items-center justify-between lg:block">
                            <div>
                                <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight mb-1">My Study Library</h2>
                                <p className="text-sm text-slate-400 font-medium">Manage and transform your educational materials.</p>
                            </div>
                            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2.5 bg-white/5 border border-white/10 rounded-2xl text-white">
                                <Menu size={20} />
                            </button>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-3">
                            <div className="relative group w-full sm:w-auto">
                                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={16} />
                                <input type="text" placeholder="Search documents..."
                                    value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                                    className="bg-white/5 border border-white/10 rounded-2xl py-2.5 pl-10 pr-5 text-sm text-white focus:ring-2 focus:ring-indigo-500/50 outline-none w-full sm:w-56 transition-all" />
                            </div>
                            <label className="btn-premium flex items-center gap-2 cursor-pointer whitespace-nowrap w-full sm:w-auto justify-center py-2.5 text-sm">
                                <Upload size={16} />
                                <span>{isUploading ? 'Uploading...' : 'Upload'}</span>
                                <input type="file" className="hidden" onChange={handleFileUpload} disabled={isUploading} />
                            </label>
                            <button className="hidden sm:block p-2.5 bg-white/5 border border-white/10 rounded-2xl text-slate-400 hover:text-white transition-all">
                                <Bell size={18} />
                            </button>
                        </div>
                    </header>

                    {/* Stats */}
                    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
                        <StatCard label="Total Materials" value={files.length} icon={<Book className="text-indigo-400" size={18} />} />
                        <StatCard label="AI Summaries" value="12" icon={<MessageSquare className="text-violet-400" size={18} />} />
                        <StatCard label="Quizzes Taken" value="8" icon={<GraduationCap className="text-rose-400" size={18} />} />
                        <StatCard label="Knowledge Score" value="92%" icon={<Sparkles className="text-amber-400" size={18} />} />
                    </div>

                    {/* Quick Access */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[
                            { label: 'Flashcards', to: '/flashcards', icon: <Layers size={18} />, color: '#00ffff' },
                            { label: 'Study Notes', to: '/notes', icon: <StickyNote size={18} />, color: '#22c55e' },
                            { label: 'Progress', to: '/progress', icon: <TrendingUp size={18} />, color: '#fb923c' },
                            { label: 'Community', to: '/community', icon: <Users size={18} />, color: '#22d3ee' },
                        ].map((q, i) => (
                            <Link key={i} to={q.to} className="p-4 rounded-2xl flex items-center gap-3 transition-all hover:-translate-y-1 duration-300"
                                style={{ background: `${q.color}08`, border: `1px solid ${q.color}20` }}>
                                <span style={{ color: q.color }}>{q.icon}</span>
                                <span className="text-sm font-bold text-white">{q.label}</span>
                            </Link>
                        ))}
                    </div>

                    {/* Materials Grid */}
                    <div>
                        <div className="flex items-center justify-between mb-5">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <FileText className="text-indigo-500" size={18} /> Recent Materials
                            </h3>
                            <button className="text-sm font-bold text-slate-500 hover:text-white transition-colors">View All</button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                            <AnimatePresence>
                                {filteredFiles.length === 0 ? (
                                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                        className="col-span-full py-20 glass-card flex flex-col items-center justify-center text-center px-6">
                                        <div className="p-5 bg-slate-900 border border-white/5 rounded-3xl mb-5">
                                            <Upload className="h-8 w-8 text-slate-600" />
                                        </div>
                                        <h4 className="text-base font-bold text-white mb-2">No Study Materials Found</h4>
                                        <p className="text-slate-500 max-w-sm mb-6 text-sm">Upload your first PDF or document to start generating AI insights and quizzes.</p>
                                        <label className="btn-premium cursor-pointer py-2.5 px-6 text-sm">
                                            Upload Now
                                            <input type="file" className="hidden" onChange={handleFileUpload} />
                                        </label>
                                    </motion.div>
                                ) : (
                                    filteredFiles.map((file, idx) => (
                                        <motion.div key={file.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}
                                            className="glass-card group p-6 hover:border-indigo-500/30 transition-all duration-500">
                                            <div className="flex items-start justify-between mb-5">
                                                <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-400 group-hover:scale-110 transition-transform">
                                                    <FileText size={20} />
                                                </div>
                                                <button onClick={() => deleteFile(file.id)}
                                                    className="p-2 text-slate-600 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all opacity-100 lg:opacity-0 group-hover:opacity-100">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                            <h4 className="text-base font-bold text-white mb-1 truncate">{file.name}</h4>
                                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 mb-6">
                                                <span>{file.size}</span>
                                                <span className="h-1 w-1 bg-slate-700 rounded-full"></span>
                                                <span>{file.date}</span>
                                            </div>
                                            <div className="grid grid-cols-3 gap-2">
                                                <Link to={`/ai-chat/${file.id}`}
                                                    className="py-2.5 rounded-xl bg-white/5 border border-white/10 text-[11px] font-bold text-white hover:bg-indigo-600 hover:border-indigo-600 transition-all text-center flex items-center justify-center gap-1">
                                                    <MessageSquare size={12} /> Chat
                                                </Link>
                                                <Link to={`/quiz/${file.id}`}
                                                    className="py-2.5 rounded-xl bg-white/5 border border-white/10 text-[11px] font-bold text-white hover:bg-rose-500 hover:border-rose-500 transition-all text-center flex items-center justify-center gap-1">
                                                    <GraduationCap size={12} /> Quiz
                                                </Link>
                                                <Link to={`/flashcards/${file.id}`}
                                                    className="py-2.5 rounded-xl bg-white/5 border border-white/10 text-[11px] font-bold text-white hover:bg-cyan-600 hover:border-cyan-600 transition-all text-center flex items-center justify-center gap-1">
                                                    <Layers size={12} /> Cards
                                                </Link>
                                            </div>
                                        </motion.div>
                                    ))
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

const StatCard = ({ label, value, icon }) => (
    <div className="glass-card p-5 flex items-center gap-4">
        <div className="p-3 bg-white/5 border border-white/10 rounded-2xl">{icon}</div>
        <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">{label}</p>
            <p className="text-xl font-black text-white tracking-tight">{value}</p>
        </div>
    </div>
);

export default Dashboard;

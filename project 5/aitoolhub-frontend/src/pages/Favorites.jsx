import React from 'react';
import { useAuth } from '../context/AuthContext';
import { toolsData } from '../utils/toolsData';
import ToolCard from '../components/ToolCard';
import { Heart, Search, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Favorites = () => {
    const { user } = useAuth();

    // In a real app, we'd fetch these from the user object in localStorage
    // Here we filter the toolsData based on the user's favorite IDs
    const favoriteTools = toolsData.filter(tool => user?.favorites?.includes(tool.id));

    return (
        <div className="pt-32 pb-20 min-h-screen">
            <div className="max-w-7xl mx-auto px-6">
                <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                    <div>
                        <div className="inline-flex items-center gap-2 text-xs font-black text-indigo-600 uppercase tracking-widest mb-4">
                            <Heart size={14} fill="currentColor" /> My Favorites
                        </div>
                        <h1 className="text-4xl font-bold text-slate-900">Saved AI Arsenal</h1>
                    </div>
                    <Link to="/directory" className="flex items-center gap-2 text-slate-400 font-bold hover:text-slate-900 transition-all">
                        <ArrowLeft size={20} /> Back to Directory
                    </Link>
                </header>

                {favoriteTools.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {favoriteTools.map(tool => (
                            <ToolCard key={tool.id} tool={tool} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-40 glass-card bg-slate-50/50 border-none shadow-none">
                        <div className="h-20 w-20 bg-white shadow-xl shadow-indigo-600/5 rounded-3xl flex items-center justify-center mx-auto mb-8 text-slate-200">
                            <Heart size={40} />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">No tools saved yet.</h2>
                        <p className="text-slate-500 font-medium mb-10">Start exploring the directory to build your perfect AI stack.</p>
                        <Link to="/directory" className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all">Explore Trends</Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Favorites;

import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { toolsData } from '../utils/toolsData';
import { motion } from 'framer-motion';
import { Star, ExternalLink, Heart, Globe, Github, Twitter, Share2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ToolDetails = () => {
    const { id } = useParams();
    const { user, toggleFavorite } = useAuth();
    const tool = toolsData.find(t => t.id === parseInt(id));
    const isFavorite = user?.favorites?.includes(tool?.id);

    if (!tool) return null;

    return (
        <div className="pt-32 pb-20 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Tool Breadcrumb/Nav */}
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400 mb-12 uppercase tracking-widest">
                    <Link to="/directory" className="hover:text-indigo-600">Directory</Link>
                    <span>/</span>
                    <span className="text-slate-900">{tool.category}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left Column: Visuals & Links */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="card-modern aspect-square flex flex-col items-center justify-center p-12 bg-slate-50 border-none relative group overflow-hidden">
                            <img
                                src={`https://api.dicebear.com/7.x/shapes/svg?seed=${tool.name}`}
                                alt={tool.name}
                                className="w-48 h-48 object-contain opacity-90 group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent"></div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <a href={tool.link} target="_blank" className="bg-indigo-600 text-white rounded-2xl py-4 flex items-center justify-center gap-2 font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20">
                                Official Site <ExternalLink size={18} />
                            </a>
                            <button
                                onClick={() => toggleFavorite(tool.id)}
                                className={`rounded-2xl py-4 flex items-center justify-center gap-2 font-bold transition-all ${isFavorite ? 'bg-rose-50 text-rose-500 border border-rose-100' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'}`}
                            >
                                {isFavorite ? 'Saved' : 'Save Tool'} <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
                            </button>
                        </div>
                    </div>

                    {/* Right Column: Info */}
                    <div className="lg:col-span-8 space-y-12">
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <h1 className="text-5xl font-bold text-slate-900 tracking-tight">{tool.name}</h1>
                                <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                                    {tool.category}
                                </span>
                            </div>

                            <div className="flex items-center gap-6 mb-8">
                                <div className="flex items-center gap-2">
                                    <div className="flex text-amber-400">
                                        {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < 4 ? 'currentColor' : 'none'} />)}
                                    </div>
                                    <span className="font-bold text-slate-700">{tool.rating}</span>
                                    <span className="text-slate-400 text-sm">(12,403 reviews)</span>
                                </div>
                                <div className="h-4 w-px bg-slate-200"></div>
                                <div className="text-slate-400 text-sm font-bold uppercase tracking-widest">Free Trial Available</div>
                            </div>

                            <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-3xl mb-12">
                                {tool.description} No other tool offers this level of precision and ease of use in the realm of {tool.category.toLowerCase()}. Highly recommended for professionals and enthusiasts alike.
                            </p>
                        </div>

                        <section>
                            <h3 className="text-2xl font-bold text-slate-900 mb-8 tracking-tight">Core Features</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {tool.features.map((feature, idx) => (
                                    <div key={idx} className="flex items-start gap-3 p-4 bg-white border border-slate-100 rounded-2xl hover:border-indigo-200 transition-colors">
                                        <div className="p-1 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">
                                            <CheckCircle2 size={16} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900 text-sm">{feature}</p>
                                            <p className="text-slate-400 text-xs mt-1">Enterprise-grade performance and reliability.</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ToolDetails;

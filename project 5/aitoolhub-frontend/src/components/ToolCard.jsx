import React from 'react';
import { Star, ExternalLink, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ToolCard = ({ tool }) => {
    const { user, toggleFavorite } = useAuth();
    const isFavorite = user?.favorites?.includes(tool.id);

    return (
        <div className="card-modern group flex flex-col h-full bg-white hover:border-indigo-200 transition-all duration-300">
            <div className="flex items-start justify-between mb-6">
                <div className="h-14 w-14 bg-slate-50 rounded-2xl flex items-center justify-center p-3 group-hover:bg-indigo-50 transition-colors">
                    <img
                        src={`https://api.dicebear.com/7.x/shapes/svg?seed=${tool.name}`}
                        alt={tool.name}
                        className="w-full h-full object-contain opacity-80"
                    />
                </div>
                <button
                    onClick={() => toggleFavorite(tool.id)}
                    className={`p-2 rounded-xl transition-all ${isFavorite ? 'bg-rose-50 text-rose-500' : 'bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-500'}`}
                >
                    <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
                </button>
            </div>

            <div className="flex-grow">
                <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-bold text-slate-900 line-clamp-1">{tool.name}</h3>
                    {tool.rating >= 4.8 && (
                        <span className="flex items-center gap-1 bg-amber-50 text-amber-600 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider">
                            <Star size={10} fill="currentColor" /> Featured
                        </span>
                    )}
                </div>
                <p className="text-slate-500 text-sm font-medium leading-relaxed mb-4 line-clamp-2">
                    {tool.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                    <span className="bg-slate-50 text-slate-500 px-2 py-1 rounded-lg text-[10px] font-bold border border-slate-100 uppercase">
                        {tool.category}
                    </span>
                </div>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                <Link to={`/tool/${tool.id}`} className="flex items-center gap-1.5 text-xs font-black text-indigo-600 uppercase tracking-wider hover:gap-2.5 transition-all">
                    Details <ArrowRight size={14} />
                </Link>
                <a
                    href={tool.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-black text-slate-400 hover:text-slate-900 transition-colors cursor-pointer uppercase tracking-wider"
                >
                    Visit <ExternalLink size={14} />
                </a>
            </div>
        </div>
    );
};

export default ToolCard;

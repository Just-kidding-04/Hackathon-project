import React from 'react';
import { Users2, Search, Plus, ExternalLink } from 'lucide-react';

const Groups = () => {
    const groups = [
        { id: 1, name: 'Advanced Algorithms', members: 124, category: 'Computer Science', active: true },
        { id: 2, name: 'Modern UI/UX Design', members: 89, category: 'Design', active: true },
        { id: 3, name: 'Data Science Study Hall', members: 256, category: 'Data Science', active: false },
        { id: 4, name: 'Business Ethics 101', members: 45, category: 'Business', active: true },
        { id: 5, name: 'Creative Writing Workshop', members: 67, category: 'Humanities', active: true },
        { id: 6, name: 'Quantum Physics Hub', members: 32, category: 'Science', active: false },
    ];

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Study Groups</h1>
                    <p className="text-slate-500 font-bold">Find your tribe and study better together.</p>
                </div>
                <button className="btn-primary">
                    <Plus size={20} /> Create Group
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {groups.map(group => (
                    <div key={group.id} className="glass-card p-6 group cursor-pointer hover:border-indigo-200 transition-all">
                        <div className="flex justify-between items-start mb-6">
                            <div className="h-14 w-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                <Users2 size={28} />
                            </div>
                            {group.active && (
                                <span className="bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase px-3 py-1.5 rounded-full flex items-center gap-1.5">
                                    <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse"></span> Active Now
                                </span>
                            )}
                        </div>
                        <h3 className="text-xl font-black text-slate-900 mb-2">{group.name}</h3>
                        <p className="text-slate-500 font-bold text-sm mb-6">{group.category}</p>
                        <div className="flex items-center justify-between border-t border-slate-50 pt-6">
                            <span className="text-sm font-black text-slate-400">{group.members} Members</span>
                            <button className="text-indigo-600 font-black text-sm flex items-center gap-1.5 hover:gap-3 transition-all">
                                Join Group <ExternalLink size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Groups;

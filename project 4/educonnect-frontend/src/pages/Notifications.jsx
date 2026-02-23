import React from 'react';
import { Bell, Heart, MessageSquare, UserPlus, Star, ChevronRight, Check } from 'lucide-react';

const Notifications = () => {
    const notifications = [
        { id: 1, type: 'connection', user: 'Alex Morgan', content: 'sent you a connection request', time: '5m ago', icon: <UserPlus className="text-indigo-600" />, unread: true },
        { id: 2, type: 'like', user: 'Sarah Chen', content: 'liked your post "Efficient Study Strategies"', time: '2h ago', icon: <Heart className="text-emerald-500" />, unread: true },
        { id: 3, type: 'message', user: 'Prof. Wilson', content: 'replied to your project inquiry', time: '5h ago', icon: <MessageSquare className="text-purple-600" />, unread: false },
        { id: 4, type: 'group', user: 'Design Hub', content: 'added a new event "UX Workshop"', time: '1d ago', icon: <Star className="text-amber-500" />, unread: false },
        { id: 5, type: 'connection', user: 'James Blake', content: 'accepted your connection request', time: '2d ago', icon: <UserPlus className="text-indigo-600" />, unread: false },
    ];

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-4">Notifications</h1>
                    <p className="text-slate-500 font-bold">Stay updated with your academic circle.</p>
                </div>
                <button className="flex items-center gap-2 text-sm font-black text-indigo-600 hover:opacity-75 transition-opacity px-4 py-2 rounded-xl bg-indigo-50">
                    <Check size={18} /> Mark all as read
                </button>
            </div>

            <div className="space-y-4 mb-20">
                {notifications.map(note => (
                    <div key={note.id} className={`glass-card p-6 flex gap-6 items-center group cursor-pointer transition-all ${note.unread ? 'border-l-4 border-l-indigo-600' : 'opacity-80'}`}>
                        <div className={`h-14 w-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm transition-transform group-hover:scale-110 ${note.unread ? 'bg-indigo-50' : 'bg-slate-50'}`}>
                            {note.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-slate-900 font-bold leading-tight flex items-center gap-2">
                                <span className="font-black truncate">{note.user}</span>
                                <span className="text-slate-500 font-bold">{note.content}</span>
                            </p>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1.5">{note.time}</p>
                        </div>
                        <button className="h-10 w-10 flex items-center justify-center text-slate-300 hover:text-indigo-600 hover:bg-slate-50 rounded-xl transition-all opacity-0 group-hover:opacity-100">
                            <ChevronRight size={20} />
                        </button>
                    </div>
                ))}
            </div>

            <div className="text-center p-12 border-2 border-dashed border-slate-100 rounded-3xl">
                <p className="text-slate-400 font-black text-sm uppercase tracking-widest">You're all caught up!</p>
            </div>
        </div>
    );
};

export default Notifications;

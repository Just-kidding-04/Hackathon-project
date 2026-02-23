import React from 'react';
import { MessageSquare, Search, Phone, Video, Info, Send } from 'lucide-react';

const Messages = () => {
    const chats = [
        { id: 1, name: 'Prof. Sarah Johnson', lastMsg: 'I reviewed your project proposal. Great work!', time: '10:24 AM', unread: 2, online: true },
        { id: 2, name: 'Study Group: Algorithms', lastMsg: 'Alex: Did anyone solve question 4?', time: '9:45 AM', unread: 0, online: true },
        { id: 3, name: 'Mark Wilson', lastMsg: 'Let\'s meet at the library at 2 PM.', time: 'Yesterday', unread: 0, online: false },
        { id: 4, name: 'Emily Chen', lastMsg: 'Can you share the notes from today?', time: 'Yesterday', unread: 5, online: true },
    ];

    return (
        <div className="h-[calc(100vh-64px)] flex overflow-hidden">
            {/* Thread List */}
            <div className="w-96 border-r border-slate-100 flex flex-col bg-white">
                <div className="p-6 border-b border-slate-100">
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-6">Messages</h2>
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search conversations..."
                            className="w-full bg-slate-50 border-none rounded-2xl py-3 pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500 transition-all"
                        />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {chats.map(chat => (
                        <div key={chat.id} className="p-4 border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors relative flex gap-4">
                            <div className="relative">
                                <div className="h-14 w-14 bg-slate-200 rounded-2xl overflow-hidden shadow-inner">
                                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${chat.name}`} alt="" />
                                </div>
                                {chat.online && <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-emerald-500 border-2 border-white rounded-full"></div>}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center mb-1">
                                    <h4 className="font-black text-slate-900 truncate">{chat.name}</h4>
                                    <span className="text-[10px] font-black text-slate-400">{chat.time}</span>
                                </div>
                                <p className="text-sm font-bold text-slate-500 truncate">{chat.lastMsg}</p>
                            </div>
                            {chat.unread > 0 && (
                                <div className="bg-indigo-600 text-white text-[10px] font-black h-5 w-5 rounded-full flex items-center justify-center shadow-lg shadow-indigo-600/20">
                                    {chat.unread}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Active Chat */}
            <div className="flex-1 flex flex-col bg-slate-50">
                <div className="h-16 bg-white border-b border-slate-100 px-8 flex justify-between items-center shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="h-10 w-10 bg-slate-200 rounded-xl overflow-hidden">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed= Sarah" alt="" />
                        </div>
                        <div>
                            <h3 className="text-sm font-black text-slate-900">Prof. Sarah Johnson</h3>
                            <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Online</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"><Phone size={20} /></button>
                        <button className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"><Video size={20} /></button>
                        <button className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"><Info size={20} /></button>
                    </div>
                </div>

                <div className="flex-1 p-8 overflow-y-auto space-y-6">
                    <div className="flex gap-4 max-w-2xl">
                        <div className="h-10 w-10 bg-slate-200 rounded-xl flex-shrink-0"></div>
                        <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-100">
                            <p className="text-sm font-bold text-slate-700 leading-relaxed">
                                Hello! I've had a look at your research proposal. It's quite interesting. I have some suggestions regarding the methodology section.
                            </p>
                        </div>
                    </div>
                    <div className="flex flex-row-reverse gap-4 max-w-2xl ml-auto">
                        <div className="h-10 w-10 bg-indigo-600 rounded-xl flex-shrink-0"></div>
                        <div className="bg-indigo-600 p-4 rounded-2xl rounded-tr-none shadow-lg shadow-indigo-600/20">
                            <p className="text-sm font-bold text-white leading-relaxed">
                                Thank you, Professor! I'd love to hear your feedback. Are you available for a brief meeting tomorrow morning?
                            </p>
                        </div>
                    </div>
                </div>

                <div className="p-8 pb-10">
                    <div className="max-w-4xl mx-auto relative group">
                        <input
                            type="text"
                            placeholder="Type your message here..."
                            className="w-full bg-white border border-slate-200 rounded-2xl py-6 pl-8 pr-20 text-sm font-bold shadow-xl shadow-slate-200/50 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
                        />
                        <button className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/30 hover:scale-105 active:scale-95 transition-all">
                            <Send size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Messages;

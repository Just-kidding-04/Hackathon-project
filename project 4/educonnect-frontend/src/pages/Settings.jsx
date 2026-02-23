import React, { useState } from 'react';
import { User, Shield, Bell, Lock, Palette, HelpCircle, Save, LogOut } from 'lucide-react';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('profile');

    const tabs = [
        { id: 'profile', label: 'My Profile', icon: <User size={18} /> },
        { id: 'security', label: 'Security', icon: <Shield size={18} /> },
        { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
        { id: 'privacy', label: 'Privacy', icon: <Lock size={18} /> },
        { id: 'appearance', label: 'Appearance', icon: <Palette size={18} /> },
    ];

    return (
        <div className="p-8 lg:p-12">
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-12">Account Settings</h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-3">
                    <div className="space-y-2 sticky top-24">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 group
                  ${activeTab === tab.id
                                        ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20'
                                        : 'text-slate-500 hover:bg-slate-100 hover:text-indigo-600'}`}
                            >
                                <span className={`${activeTab === tab.id ? 'text-white' : 'text-slate-400 group-hover:text-indigo-600'}`}>{tab.icon}</span>
                                <span className="text-sm font-black">{tab.label}</span>
                            </button>
                        ))}
                        <div className="pt-8 mt-8 border-t border-slate-100">
                            <button className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-rose-500 hover:bg-rose-50 transition-all font-black text-sm">
                                <LogOut size={18} /> Sign Out
                            </button>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-9">
                    <div className="glass-card p-10 max-w-4xl">
                        {activeTab === 'profile' && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex items-center gap-8 mb-12 pb-12 border-b border-slate-50">
                                    <div className="h-28 w-28 bg-indigo-50 border-4 border-white shadow-xl rounded-3xl overflow-hidden group cursor-pointer relative">
                                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" alt="" />
                                        <div className="absolute inset-0 bg-indigo-600/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px] font-black uppercase">Change</div>
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-slate-900 tracking-tight">Public Information</h3>
                                        <p className="text-slate-500 font-bold">This is how community members see you.</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Display Name</label>
                                        <input type="text" defaultValue="John Doe" className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-black focus:ring-4 focus:ring-indigo-500/10 transition-all" />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Major / Area of Study</label>
                                        <input type="text" defaultValue="Computer Science & AI" className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-black focus:ring-4 focus:ring-indigo-500/10 transition-all" />
                                    </div>
                                    <div className="md:col-span-2 space-y-3">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Short Biography</label>
                                        <textarea
                                            className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-black focus:ring-4 focus:ring-indigo-500/10 transition-all h-32 resize-none"
                                            defaultValue="Passionate about building intuitive software and collaborative learning. Looking for research partners in LLM safety."
                                        ></textarea>
                                    </div>
                                </div>

                                <div className="pt-10 flex justify-end">
                                    <button className="btn-primary shadow-indigo-600/30">
                                        <Save size={18} /> Save Changes
                                    </button>
                                </div>
                            </div>
                        )}

                        {activeTab !== 'profile' && (
                            <div className="flex flex-col items-center justify-center py-24 text-center">
                                <div className="h-20 w-20 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-300 mb-6">
                                    <Shield size={40} />
                                </div>
                                <h3 className="text-xl font-black text-slate-900 mb-2">Module Under Construction</h3>
                                <p className="text-slate-500 font-bold max-w-xs">We're working hard to bring you the best security and privacy controls!</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;

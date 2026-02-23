import React, { useState, useEffect } from 'react';
import { storage } from '../utils/storage';
import { useAuth } from '../context/AuthContext';
import { Users, UserPlus, Check, X, Search, Globe, MoreVertical } from 'lucide-react';
import { motion } from 'framer-motion';

const Connections = () => {
    const { user } = useAuth();
    const [requests, setRequests] = useState([]);
    const [connections, setConnections] = useState([]);

    useEffect(() => {
        setConnections([
            { id: 101, name: 'Sarah Chen', role: 'UX Research', school: 'MIT', image: 'S' },
            { id: 102, name: 'Marcus Miller', role: 'Data Science', school: 'Stanford', image: 'M' },
            { id: 103, name: 'Aisha Gupta', role: 'Soft Dev', school: 'Harvard', image: 'A' },
        ]);
        setRequests([
            { id: 201, name: 'David Smith', role: 'AI Student' },
            { id: 202, name: 'Elena Rodriguez', role: 'Psychology Major' },
        ]);
    }, []);

    return (
        <div className="section-padding bg-slate-50/50 min-h-screen">
            <div className="max-w-6xl mx-auto space-y-12">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 mb-2">My Network</h1>
                        <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Connect with top-tier students globally</p>
                    </div>
                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input type="text" placeholder="Search connections..." className="w-full bg-white border border-slate-100 rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 shadow-sm" />
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Connections List */}
                    <div className="lg:col-span-8 space-y-6">
                        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-4">Connections (248)</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {connections.map((conn) => (
                                <ConnectionCard key={conn.id} conn={conn} />
                            ))}
                        </div>
                    </div>

                    {/* Pending Requests */}
                    <div className="lg:col-span-4 space-y-6">
                        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-4">Pending Requests (2)</h3>
                        <div className="space-y-4">
                            {requests.map(req => (
                                <div key={req.id} className="glass-card p-4 flex items-center justify-between border-slate-100">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-bold">{req.name[0]}</div>
                                        <div>
                                            <p className="text-sm font-black text-slate-900 leading-none">{req.name}</p>
                                            <p className="text-[10px] font-bold text-slate-400 mt-1">{req.role}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-1">
                                        <button className="p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"><Check size={14} /></button>
                                        <button className="p-1.5 bg-slate-100 text-slate-400 rounded-lg hover:bg-slate-200 transition-colors"><X size={14} /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ConnectionCard = ({ conn }) => (
    <div className="glass-card p-6 flex items-start justify-between border-slate-100 group hover:border-indigo-200 transition-all">
        <div className="flex items-center gap-4">
            <div className="h-14 w-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center text-xl font-black">{conn.image}</div>
            <div>
                <h4 className="font-black text-slate-900 text-sm mb-1">{conn.name}</h4>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed mb-1">{conn.role}</p>
                <p className="text-xs font-medium text-slate-500 flex items-center gap-1">
                    <Globe size={10} /> {conn.school}
                </p>
            </div>
        </div>
        <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors"><MoreVertical size={16} /></button>
    </div>
);

export default Connections;

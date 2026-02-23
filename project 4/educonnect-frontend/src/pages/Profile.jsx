import React from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Book, MapPin, Award, Shield, Mail, Phone, Calendar } from 'lucide-react';

const Profile = () => {
    const { user } = useAuth();

    return (
        <div className="section-padding bg-slate-50/50 min-h-screen">
            <div className="max-w-5xl mx-auto space-y-8">
                {/* Profile Header */}
                <div className="glass-card overflow-hidden">
                    <div className="h-48 bg-gradient-to-r from-indigo-600 to-purple-600 relative">
                        <div className="absolute -bottom-16 left-10 p-2 bg-white rounded-[2rem] shadow-xl">
                            <div className="h-32 w-32 bg-indigo-50 rounded-[1.8rem] flex items-center justify-center text-5xl font-black text-indigo-600 uppercase border-4 border-indigo-50">
                                {user.name?.[0]}
                            </div>
                        </div>
                    </div>
                    <div className="pt-20 pb-10 px-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 mb-1">{user.name}</h2>
                            <p className="text-slate-500 font-bold flex items-center gap-2">
                                <Book size={16} /> Computer Science Student @ Stanford
                            </p>
                        </div>
                        <button className="btn-primary w-full md:w-auto">Edit Academic Profile</button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Sidebar Info */}
                    <div className="space-y-6">
                        <div className="glass-card p-6">
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6 border-b border-slate-50 pb-4">Personal Info</h3>
                            <div className="space-y-4">
                                <InfoItem icon={<Mail size={16} />} label="Email" value={user.email} />
                                <InfoItem icon={<MapPin size={16} />} label="Location" value="Palo Alto, CA" />
                                <InfoItem icon={<Calendar size={16} />} label="Joined" value="Feb 2026" />
                            </div>
                        </div>

                        <div className="glass-card p-6">
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6 border-b border-slate-50 pb-4">Skills & Interests</h3>
                            <div className="flex flex-wrap gap-2">
                                {['React', 'Python', 'Machine Learning', 'UX Design', 'Algorithmic Trading'].map(skill => (
                                    <span key={skill} className="bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-xl text-xs font-black">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="glass-card p-8">
                            <h3 className="text-xl font-black text-slate-900 mb-6">About My Studies</h3>
                            <p className="text-slate-500 font-medium leading-relaxed">
                                I'm focused on developing high-impact AI applications that solve real-world logistical problems. Currently looking for collaborators for a new study group centered around distributed systems.
                            </p>
                        </div>

                        <div className="glass-card p-8">
                            <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3">
                                <Award className="text-indigo-600" /> Academic Achievements
                            </h3>
                            <div className="space-y-6">
                                <AchievementItem
                                    title="Dean's List 2025"
                                    desc="Maintained a 4.0 GPA throughout the academic year."
                                />
                                <AchievementItem
                                    title="Hackathon Winner"
                                    desc="Awarded 1st place in the Global Innovation Student Tech Challenge."
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const InfoItem = ({ icon, label, value }) => (
    <div className="flex items-center gap-3">
        <div className="p-2 bg-slate-50 rounded-lg text-slate-400">{icon}</div>
        <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter leading-none mb-1">{label}</p>
            <p className="text-sm font-bold text-slate-700">{value}</p>
        </div>
    </div>
);

const AchievementItem = ({ title, desc }) => (
    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-indigo-200 transition-all">
        <h4 className="font-black text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors uppercase text-sm tracking-tight">{title}</h4>
        <p className="text-xs font-medium text-slate-500">{desc}</p>
    </div>
);

export default Profile;

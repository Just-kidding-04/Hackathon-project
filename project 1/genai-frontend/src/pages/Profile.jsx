import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, Save, Camera } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const Profile = () => {
    const { user, login } = useAuth();
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        bio: 'AI enthusiast and software developer building the future.',
    });
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = (e) => {
        e.preventDefault();
        setIsSaving(true);
        setTimeout(() => {
            login({ ...user, ...formData });
            setIsSaving(false);
            toast.success('Profile updated successfully!');
        }, 1000);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-white">Profile Settings</h1>
                <p className="text-slate-400">Manage your personal information and preferences.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                    <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 flex flex-col items-center text-center">
                        <div className="relative mb-6">
                            <div className="h-32 w-32 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold border-4 border-slate-800 shadow-2xl">
                                {formData.name.charAt(0).toUpperCase()}
                            </div>
                            <button className="absolute bottom-1 right-1 h-10 w-10 bg-indigo-600 rounded-full border-4 border-slate-900 flex items-center justify-center text-white hover:bg-indigo-500 transition-colors">
                                <Camera className="h-5 w-5" />
                            </button>
                        </div>
                        <h3 className="text-xl font-bold text-white">{formData.name}</h3>
                        <p className="text-sm text-slate-400 mb-6">{formData.email}</p>
                        <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-400 border border-indigo-500/20`}>
                            Pro Member
                        </div>
                    </div>
                </div>

                <div className="md:col-span-2">
                    <form onSubmit={handleSave} className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium text-slate-300">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full rounded-xl bg-slate-950 border border-slate-800 pl-11 pr-4 py-3 text-slate-200 outline-none focus:ring-2 focus:ring-indigo-500/50"
                                    />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium text-slate-300">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        disabled
                                        className="w-full rounded-xl bg-slate-950/50 border border-slate-800 pl-11 pr-4 py-3 text-slate-500 cursor-not-allowed"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-slate-300">Bio</label>
                            <textarea
                                value={formData.bio}
                                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                rows="4"
                                className="w-full rounded-xl bg-slate-950 border border-slate-800 p-4 text-slate-200 outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none"
                            />
                        </div>

                        <div className="pt-4 flex justify-end">
                            <button
                                type="submit"
                                disabled={isSaving}
                                className="flex items-center gap-2 rounded-xl bg-indigo-600 px-8 py-3.5 text-sm font-bold text-white shadow-xl shadow-indigo-500/20 transition-all hover:bg-indigo-500 disabled:opacity-50"
                            >
                                {isSaving ? 'Saving...' : (
                                    <>
                                        <Save className="h-4 w-4" />
                                        Save Changes
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;

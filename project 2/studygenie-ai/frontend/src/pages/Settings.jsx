import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, User, Bell, Key, Palette, Shield, ChevronRight, Save, Eye, EyeOff, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { useAuth } from '../context/AuthContext';

const SECTIONS = ['Profile', 'Notifications', 'API Keys', 'Appearance', 'Privacy'];
const SECTION_ICONS = { Profile: User, Notifications: Bell, 'API Keys': Key, Appearance: Palette, Privacy: Shield };

const Settings = () => {
    const { user } = useAuth();
    const [activeSection, setActiveSection] = useState('Profile');
    const [showKey, setShowKey] = useState(false);
    const [saved, setSaved] = useState(false);
    const [form, setForm] = useState({
        name: user?.name || 'Student User',
        email: user?.email || 'user@studygenie.ai',
        bio: 'Passionate learner. Turning documents into knowledge.',
        apiKey: 'sg-••••••••••••••••••••••••••••••••',
        notifNewContent: true,
        notifQuizReminders: true,
        notifCommunity: false,
        notifMarketing: false,
        theme: 'dark',
        accentColor: 'indigo',
        fontSize: 'medium',
    });

    const update = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

    const handleSave = () => {
        setSaved(true);
        toast.success('Settings saved!');
        setTimeout(() => setSaved(false), 2000);
    };

    const accentColors = [
        { name: 'indigo', color: '#6366f1' }, { name: 'violet', color: '#8b5cf6' },
        { name: 'rose', color: '#f43f5e' }, { name: 'emerald', color: '#10b981' },
        { name: 'amber', color: '#f59e0b' }, { name: 'cyan', color: '#06b6d4' },
    ];

    return (
        <div className="min-h-screen" style={{ background: '#0c0c10' }}>
            <div className="fixed inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(100,116,139,0.06) 0, transparent 60%)' }} />

            <div className="relative z-10 max-w-5xl mx-auto p-6 md:p-12">
                <header className="flex items-center gap-4 mb-12">
                    <Link to="/dashboard" className="p-2.5 rounded-2xl transition-all" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)' }}>
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">Settings</h1>
                        <p className="text-xs font-bold uppercase tracking-widest mt-0.5" style={{ color: 'rgba(255,255,255,0.3)' }}>Manage your account & preferences</p>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar nav */}
                    <div className="lg:col-span-1">
                        <nav className="p-2 rounded-3xl space-y-1" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
                            {SECTIONS.map(s => {
                                const Icon = SECTION_ICONS[s];
                                const isActive = activeSection === s;
                                return (
                                    <button key={s} onClick={() => setActiveSection(s)}
                                        className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all"
                                        style={{
                                            background: isActive ? 'rgba(255,255,255,0.06)' : 'transparent',
                                            color: isActive ? 'white' : 'rgba(255,255,255,0.4)',
                                        }}>
                                        <Icon size={16} style={{ flexShrink: 0 }} />
                                        {s}
                                        {isActive && <ChevronRight size={14} className="ml-auto" />}
                                    </button>
                                );
                            })}
                        </nav>
                    </div>

                    {/* Content */}
                    <div className="lg:col-span-3">
                        <motion.div key={activeSection} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                            className="p-8 rounded-3xl space-y-8"
                            style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>

                            {activeSection === 'Profile' && (
                                <>
                                    <h2 className="text-lg font-black text-white">Profile Information</h2>
                                    <div className="flex items-center gap-5 pb-6" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                                        <div className="h-16 w-16 rounded-2xl flex items-center justify-center text-2xl font-black text-white"
                                            style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' }}>
                                            {form.name[0]}
                                        </div>
                                        <button onClick={() => toast.info('Photo upload coming soon!')} className="px-4 py-2 rounded-xl text-xs font-black" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)' }}>Change Photo</button>
                                    </div>
                                    {[
                                        { label: 'Full Name', key: 'name', type: 'text' },
                                        { label: 'Email', key: 'email', type: 'email' },
                                    ].map(f => (
                                        <div key={f.key}>
                                            <label className="block text-xs font-black uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>{f.label}</label>
                                            <input type={f.type} value={form[f.key]} onChange={e => update(f.key, e.target.value)}
                                                className="w-full rounded-2xl py-3 px-4 text-sm font-medium outline-none transition-all"
                                                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'white' }} />
                                        </div>
                                    ))}
                                    <div>
                                        <label className="block text-xs font-black uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>Bio</label>
                                        <textarea value={form.bio} onChange={e => update('bio', e.target.value)} rows={3}
                                            className="w-full rounded-2xl py-3 px-4 text-sm font-medium outline-none resize-none transition-all"
                                            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'white' }} />
                                    </div>
                                </>
                            )}

                            {activeSection === 'Notifications' && (
                                <>
                                    <h2 className="text-lg font-black text-white">Notification Preferences</h2>
                                    {[
                                        { key: 'notifNewContent', label: 'New AI Content Ready', desc: 'When your documents finish processing' },
                                        { key: 'notifQuizReminders', label: 'Quiz Reminders', desc: 'Daily reminders to take practice tests' },
                                        { key: 'notifCommunity', label: 'Community Activity', desc: 'Replies and mentions in community' },
                                        { key: 'notifMarketing', label: 'Product Updates', desc: 'New features and announcements' },
                                    ].map(n => (
                                        <div key={n.key} className="flex items-center justify-between p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                            <div>
                                                <p className="text-sm font-bold text-white">{n.label}</p>
                                                <p className="text-xs font-medium mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>{n.desc}</p>
                                            </div>
                                            <button onClick={() => update(n.key, !form[n.key])}
                                                className="relative w-12 h-6 rounded-full transition-all"
                                                style={{ background: form[n.key] ? 'linear-gradient(135deg, #4f46e5, #7c3aed)' : 'rgba(255,255,255,0.1)' }}>
                                                <div className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all"
                                                    style={{ left: form[n.key] ? '26px' : '2px' }} />
                                            </button>
                                        </div>
                                    ))}
                                </>
                            )}

                            {activeSection === 'API Keys' && (
                                <>
                                    <h2 className="text-lg font-black text-white">API Configuration</h2>
                                    <div className="p-4 rounded-2xl text-sm font-medium" style={{ background: 'rgba(234,179,8,0.08)', border: '1px solid rgba(234,179,8,0.2)', color: 'rgba(234,179,8,0.9)' }}>
                                        Your API keys are encrypted and never shared with third parties.
                                    </div>
                                    <div>
                                        <label className="block text-xs font-black uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>OpenAI / Gemini API Key</label>
                                        <div className="relative">
                                            <input type={showKey ? 'text' : 'password'} value={form.apiKey} onChange={e => update('apiKey', e.target.value)}
                                                className="w-full rounded-2xl py-3 pl-4 pr-12 text-sm font-medium outline-none"
                                                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'white', fontFamily: 'monospace' }} />
                                            <button onClick={() => setShowKey(v => !v)} className="absolute right-4 top-3.5" style={{ color: 'rgba(255,255,255,0.4)' }}>
                                                {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}

                            {activeSection === 'Appearance' && (
                                <>
                                    <h2 className="text-lg font-black text-white">Appearance</h2>
                                    <div>
                                        <label className="block text-xs font-black uppercase tracking-widest mb-4" style={{ color: 'rgba(255,255,255,0.4)' }}>Accent Color</label>
                                        <div className="flex gap-3 flex-wrap">
                                            {accentColors.map(ac => (
                                                <button key={ac.name} onClick={() => update('accentColor', ac.name)}
                                                    className="h-9 w-9 rounded-xl transition-all"
                                                    style={{ background: ac.color, boxShadow: form.accentColor === ac.name ? `0 0 15px ${ac.color}80` : 'none', outline: form.accentColor === ac.name ? `2px solid ${ac.color}` : '2px solid transparent', outlineOffset: '2px' }} />
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-black uppercase tracking-widest mb-4" style={{ color: 'rgba(255,255,255,0.4)' }}>Font Size</label>
                                        <div className="flex gap-3">
                                            {['small', 'medium', 'large'].map(s => (
                                                <button key={s} onClick={() => update('fontSize', s)}
                                                    className="px-5 py-2.5 rounded-xl text-sm font-black capitalize transition-all"
                                                    style={{ background: form.fontSize === s ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.03)', border: `1px solid ${form.fontSize === s ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.06)'}`, color: form.fontSize === s ? 'white' : 'rgba(255,255,255,0.4)' }}>
                                                    {s}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </>
                            )}

                            {activeSection === 'Privacy' && (
                                <>
                                    <h2 className="text-lg font-black text-white">Privacy & Security</h2>
                                    {[
                                        { label: 'Public Profile', desc: 'Let others discover your study profile' },
                                        { label: 'Data Sharing', desc: 'Help improve AI models with anonymous usage data' },
                                        { label: 'Two-Factor Auth', desc: 'Add extra security to your account' },
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center justify-between p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                            <div>
                                                <p className="text-sm font-bold text-white">{item.label}</p>
                                                <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>{item.desc}</p>
                                            </div>
                                            <button onClick={() => toast.info(`${item.label} setting updated`)} className="px-4 py-1.5 rounded-xl text-xs font-black" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.6)' }}>Configure</button>
                                        </div>
                                    ))}
                                    <div className="pt-4">
                                        <button onClick={() => toast.error('Account deletion requires email confirmation')}
                                            className="text-sm font-bold px-5 py-2.5 rounded-xl transition-all"
                                            style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: 'rgba(239,68,68,0.8)' }}>
                                            Delete Account
                                        </button>
                                    </div>
                                </>
                            )}

                            {/* Save */}
                            <div className="flex justify-end pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                                <button onClick={handleSave}
                                    className="flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-black transition-all"
                                    style={{ background: saved ? 'rgba(16,185,129,0.2)' : 'rgba(255,255,255,0.07)', border: `1px solid ${saved ? 'rgba(16,185,129,0.4)' : 'rgba(255,255,255,0.12)'}`, color: saved ? '#10b981' : 'white' }}>
                                    {saved ? <><Check size={16} /> Saved!</> : <><Save size={16} /> Save Changes</>}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;

import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Rocket, Menu, X, LogOut, LayoutDashboard, User } from 'lucide-react';

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const loc = useLocation();

    const handleLogout = () => { logout(); navigate('/'); };

    return (
        <nav className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-100/80 shadow-sm shadow-slate-100/50">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2.5 group">
                    <div className="h-9 w-9 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center shadow-md shadow-indigo-300/30 group-hover:shadow-indigo-300/50 transition-all">
                        <Rocket size={17} className="text-white" />
                    </div>
                    <span className="text-lg font-black tracking-tighter text-slate-900">PitchSpark</span>
                </Link>
                <div className="hidden md:flex items-center gap-1">
                    {[
                        { to: '/', label: 'Home' },
                        { to: '/pitch-builder', label: 'Build Pitch' },
                        { to: '/investors', label: 'Investors' },
                    ].map(l => (
                        <Link key={l.to} to={l.to}
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${loc.pathname === l.to ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}`}>
                            {l.label}
                        </Link>
                    ))}
                </div>
                <div className="flex items-center gap-2">
                    {user ? (
                        <>
                            <Link to="/dashboard" className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all"><LayoutDashboard size={15} /> Dashboard</Link>
                            <button onClick={handleLogout} className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-bold text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all"><LogOut size={15} /> Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="hidden md:block px-4 py-2 rounded-xl text-sm font-bold text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-all">Sign In</Link>
                            <Link to="/signup" className="btn-primary text-sm px-5 py-2.5">Get Started</Link>
                        </>
                    )}
                    <button className="md:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors text-slate-600" onClick={() => setOpen(!open)}>
                        {open ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>
            {open && (
                <div className="md:hidden px-4 pb-4 pt-2 bg-white/95 border-t border-slate-100 space-y-1">
                    {[{ to: '/', label: 'Home' }, { to: '/pitch-builder', label: 'Build Pitch' }, { to: '/investors', label: 'Investors' }].map(l => (
                        <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="flex px-4 py-3 rounded-xl font-bold text-sm text-slate-700 hover:bg-slate-50 transition-colors">{l.label}</Link>
                    ))}
                    <div className="pt-2 border-t border-slate-100">
                        {user ? (
                            <>
                                <Link to="/dashboard" onClick={() => setOpen(false)} className="flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-sm text-slate-700 hover:bg-slate-50"><LayoutDashboard size={15} /> Dashboard</Link>
                                <button onClick={() => { handleLogout(); setOpen(false); }} className="w-full text-left flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-sm text-rose-500 hover:bg-rose-50"><LogOut size={15} /> Logout</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" onClick={() => setOpen(false)} className="flex px-4 py-3 rounded-xl font-bold text-sm text-slate-700 hover:bg-slate-50">Sign In</Link>
                                <Link to="/signup" onClick={() => setOpen(false)} className="flex px-4 py-3 rounded-xl font-bold text-sm text-indigo-600 hover:bg-indigo-50">Create Account →</Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;

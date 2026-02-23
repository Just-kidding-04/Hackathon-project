import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Menu, X, LogOut, LayoutDashboard, GraduationCap } from 'lucide-react';

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const loc = useLocation();

    const handleLogout = () => { logout(); navigate('/'); };

    const links = [
        { to: '/', label: 'Home' },
        { to: '/courses', label: 'Courses' },
        { to: '/my-courses', label: 'My Learning' },
    ];

    return (
        <nav className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-xl border-b border-violet-100/60 shadow-sm shadow-violet-100/40">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2.5 group">
                    <div className="h-9 w-9 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md shadow-violet-300/30 group-hover:shadow-violet-300/50 transition-all">
                        <BookOpen size={18} className="text-white" />
                    </div>
                    <span className="text-lg font-black tracking-tighter text-slate-900">LearnSphere</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-1">
                    {links.map(l => (
                        <Link key={l.to} to={l.to}
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${loc.pathname === l.to
                                    ? 'bg-violet-50 text-violet-700'
                                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                                }`}>
                            {l.label}
                        </Link>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    {user ? (
                        <>
                            <Link to="/dashboard" className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all">
                                <LayoutDashboard size={15} /> Dashboard
                            </Link>
                            <button onClick={handleLogout} className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all">
                                <LogOut size={15} /> Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="hidden md:block px-4 py-2 rounded-xl text-sm font-bold text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-all">
                                Sign In
                            </Link>
                            <Link to="/signup" className="btn-primary text-sm px-5 py-2.5">
                                Start Free
                            </Link>
                        </>
                    )}
                    <button className="md:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors text-slate-600" onClick={() => setOpen(!open)}>
                        {open ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {open && (
                <div className="md:hidden px-4 pb-4 pt-2 bg-white/95 backdrop-blur-xl border-t border-violet-100/60 space-y-1">
                    {links.map(l => (
                        <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
                            className={`flex items-center px-4 py-3 rounded-xl font-bold text-sm transition-all ${loc.pathname === l.to ? 'bg-violet-50 text-violet-700' : 'text-slate-600 hover:bg-slate-50'
                                }`}>
                            {l.label}
                        </Link>
                    ))}
                    <div className="pt-2 border-t border-slate-100 mt-2">
                        {user ? (
                            <>
                                <Link to="/dashboard" onClick={() => setOpen(false)} className="flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-sm text-slate-600 hover:bg-slate-50"><LayoutDashboard size={15} /> Dashboard</Link>
                                <button onClick={() => { handleLogout(); setOpen(false); }} className="w-full text-left flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-sm text-rose-500 hover:bg-rose-50"><LogOut size={15} /> Logout</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" onClick={() => setOpen(false)} className="flex px-4 py-3 rounded-xl font-bold text-sm text-slate-600 hover:bg-slate-50">Sign In</Link>
                                <Link to="/signup" onClick={() => setOpen(false)} className="flex px-4 py-3 rounded-xl font-bold text-sm text-violet-600 hover:bg-violet-50">Start Free →</Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;

import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, Menu, X, LogOut, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const loc = useLocation();

    const handleLogout = () => { logout(); navigate('/'); };

    return (
        <nav className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-xl border-b border-stone-200/70 shadow-sm shadow-stone-100/60">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2.5 group">
                    <div className="h-9 w-9 bg-gradient-to-br from-slate-900 to-slate-700 rounded-xl flex items-center justify-center shadow-md shadow-slate-300/30 group-hover:shadow-slate-400/40 transition-all">
                        <Briefcase size={17} className="text-white" />
                    </div>
                    <span className="text-lg font-black tracking-tighter text-slate-900">ConsultPro</span>
                </Link>
                <div className="hidden md:flex items-center gap-1">
                    {[
                        { to: '/', label: 'Home' },
                        { to: '/services', label: 'Services' },
                        { to: '/consultants', label: 'Consultants' },
                    ].map(l => (
                        <Link key={l.to} to={l.to}
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${loc.pathname === l.to ? 'bg-stone-100 text-stone-900' : 'text-stone-500 hover:text-stone-900 hover:bg-stone-50'}`}>
                            {l.label}
                        </Link>
                    ))}
                </div>
                <div className="flex items-center gap-2">
                    {user ? (
                        <>
                            <Link to="/dashboard" className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-stone-600 hover:bg-stone-50 hover:text-stone-900 transition-all"><LayoutDashboard size={15} /> Portal</Link>
                            <button onClick={handleLogout} className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-bold text-stone-400 hover:text-rose-500 hover:bg-rose-50 transition-all"><LogOut size={15} /> Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="hidden md:block px-4 py-2 rounded-xl text-sm font-bold text-stone-500 hover:text-stone-900 hover:bg-stone-50 transition-all">Client Portal</Link>
                            <Link to="/signup" className="btn-primary text-sm px-5 py-2.5">Book Consultation</Link>
                        </>
                    )}
                    <button className="md:hidden p-2 rounded-xl hover:bg-stone-100 transition-colors text-stone-600" onClick={() => setOpen(!open)}>
                        {open ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>
            {open && (
                <div className="md:hidden px-4 pb-4 pt-2 bg-white border-t border-stone-100 space-y-1">
                    {[{ to: '/', label: 'Home' }, { to: '/services', label: 'Services' }, { to: '/consultants', label: 'Consultants' }].map(l => (
                        <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="flex px-4 py-3 rounded-xl font-bold text-sm text-stone-700 hover:bg-stone-50 transition-colors">{l.label}</Link>
                    ))}
                    <div className="pt-2 border-t border-stone-100">
                        {user ? (
                            <>
                                <Link to="/dashboard" onClick={() => setOpen(false)} className="flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-sm text-stone-700 hover:bg-stone-50"><LayoutDashboard size={15} /> Client Portal</Link>
                                <button onClick={() => { handleLogout(); setOpen(false); }} className="w-full text-left flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-sm text-rose-500 hover:bg-rose-50"><LogOut size={15} /> Logout</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" onClick={() => setOpen(false)} className="flex px-4 py-3 rounded-xl font-bold text-sm text-stone-700 hover:bg-stone-50">Client Portal</Link>
                                <Link to="/signup" onClick={() => setOpen(false)} className="flex px-4 py-3 rounded-xl font-bold text-sm text-amber-800 hover:bg-amber-50">Book Consultation →</Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Cpu, Menu, X, LogOut, ShoppingCart, Heart, Search, User } from 'lucide-react';
import { storage } from '../utils/storage';

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const cart = storage.getCart();

    const handleLogout = () => { logout(); navigate('/'); };

    return (
        <nav className="fixed top-0 inset-x-0 z-50" style={{ background: 'rgba(2,11,24,0.95)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(14,165,233,0.12)' }}>
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
                <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
                    <div className="h-9 w-9 bg-gradient-to-br from-sky-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-md shadow-cyan-500/30 group-hover:shadow-cyan-500/50 transition-all">
                        <Cpu size={18} className="text-white" />
                    </div>
                    <span className="text-lg font-black tracking-tighter text-white">ElectroMart</span>
                </Link>

                {/* Search */}
                <div className="hidden md:flex flex-1 max-w-md">
                    <div className="flex w-full items-center rounded-xl px-4 gap-3 transition-all" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(14,165,233,0.15)' }}>
                        <Search size={16} className="text-slate-500 shrink-0" />
                        <input
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                            placeholder="Search products, brands..."
                            className="flex-1 py-2.5 bg-transparent text-sm font-medium text-white placeholder-slate-500 focus:outline-none"
                        />
                    </div>
                </div>

                {/* Page links */}
                <div className="hidden md:flex items-center gap-1">
                    <Link to="/products" className="px-4 py-2 rounded-xl text-sm font-bold text-slate-400 hover:text-sky-400 hover:bg-white/5 transition-all">Products</Link>
                    <Link to="/deals" className="px-4 py-2 rounded-xl text-sm font-bold text-amber-400 hover:text-amber-300 hover:bg-white/5 transition-all">🔥 Deals</Link>
                </div>

                {/* Icons */}
                <div className="flex items-center gap-2">
                    <Link to="/products" className="relative h-9 w-9 flex items-center justify-center rounded-xl transition-all hover:bg-white/8" style={{}}>
                        <Heart size={18} className="text-slate-400 hover:text-rose-400" />
                    </Link>
                    <Link to="/products" className="relative h-9 w-9 flex items-center justify-center rounded-xl transition-all hover:bg-white/8">
                        <ShoppingCart size={18} className="text-slate-400" />
                        {cart.length > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 h-4 w-4 bg-gradient-to-br from-sky-500 to-cyan-500 text-white text-[9px] font-black rounded-full flex items-center justify-center">
                                {cart.length}
                            </span>
                        )}
                    </Link>
                    {user ? (
                        <>
                            <Link to="/dashboard" className="hidden md:flex h-9 px-4 items-center gap-2 rounded-xl text-sm font-bold text-slate-300 transition-all" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(14,165,233,0.12)' }}>
                                <User size={14} /> Account
                            </Link>
                            <button onClick={handleLogout} className="hidden md:flex p-2 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-white/5 transition-all">
                                <LogOut size={14} />
                            </button>
                        </>
                    ) : (
                        <Link to="/signup" className="btn-primary text-sm px-5 py-2">Sign In</Link>
                    )}
                    <button className="md:hidden p-2 rounded-xl text-slate-300 hover:bg-white/10 transition-colors" onClick={() => setOpen(!open)}>
                        {open ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile */}
            {open && (
                <div className="md:hidden px-4 pb-4 pt-2 border-t space-y-1" style={{ background: 'rgba(2,11,24,0.98)', borderColor: 'rgba(14,165,233,0.12)' }}>
                    <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..." className="w-full rounded-xl px-4 py-3 mb-2 text-sm text-white placeholder-slate-500 focus:outline-none" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(14,165,233,0.15)' }} />
                    <Link to="/products" onClick={() => setOpen(false)} className="flex px-4 py-3 rounded-xl font-bold text-sm text-slate-400 hover:text-sky-400 hover:bg-white/5">Products</Link>
                    <Link to="/deals" onClick={() => setOpen(false)} className="flex px-4 py-3 rounded-xl font-bold text-sm text-amber-400 hover:bg-white/5">🔥 Deals</Link>
                    <div className="pt-2" style={{ borderTop: '1px solid rgba(14,165,233,0.1)' }}>
                        {user
                            ? <>
                                <Link to="/dashboard" onClick={() => setOpen(false)} className="flex px-4 py-3 rounded-xl font-bold text-sm text-slate-300 hover:bg-white/5">My Account</Link>
                                <button onClick={() => { handleLogout(); setOpen(false); }} className="w-full text-left px-4 py-3 rounded-xl font-bold text-sm text-rose-400 hover:bg-white/5">Logout</button>
                            </>
                            : <Link to="/signup" onClick={() => setOpen(false)} className="flex px-4 py-3 rounded-xl font-bold text-sm text-sky-400 hover:bg-white/5">Sign In / Register →</Link>
                        }
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;

import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Package, Menu, X, LogOut, ShoppingCart, Heart, User, LayoutDashboard } from 'lucide-react';
import { storage } from '../utils/storage';

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const loc = useLocation();
    const cart = storage.getCart();

    const handleLogout = () => { logout(); navigate('/'); };

    const navLinks = [
        { to: '/', label: 'Home' },
        { to: '/shop', label: 'Shop' },
    ];

    return (
        <nav className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-xl border-b border-stone-200/70 shadow-sm shadow-stone-100/50">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2.5 group">
                    <div className="h-9 w-9 bg-gradient-to-br from-amber-700 to-amber-800 rounded-xl flex items-center justify-center shadow-md shadow-amber-300/30 group-hover:shadow-amber-300/50 transition-all">
                        <Package size={18} className="text-white" />
                    </div>
                    <span className="text-lg font-black tracking-tighter text-stone-900">FurniCraft</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-1">
                    {navLinks.map(l => (
                        <Link key={l.to} to={l.to}
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${loc.pathname === l.to
                                    ? 'bg-amber-50 text-amber-800'
                                    : 'text-stone-500 hover:text-stone-900 hover:bg-stone-50'
                                }`}>
                            {l.label}
                        </Link>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    {/* Wishlist */}
                    <Link to="/shop" className="relative h-9 w-9 flex items-center justify-center hover:bg-stone-100 rounded-xl transition-colors">
                        <Heart size={18} className="text-stone-500" />
                    </Link>

                    {/* Cart */}
                    <Link to="/shop" className="relative h-9 w-9 flex items-center justify-center hover:bg-stone-100 rounded-xl transition-colors">
                        <ShoppingCart size={18} className="text-stone-500" />
                        {cart.length > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 h-4 w-4 bg-amber-700 text-white text-[9px] font-black rounded-full flex items-center justify-center">
                                {cart.length}
                            </span>
                        )}
                    </Link>

                    {user ? (
                        <>
                            <Link to="/dashboard" className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-stone-600 hover:bg-stone-100 hover:text-stone-900 transition-all">
                                <LayoutDashboard size={15} /> Account
                            </Link>
                            <button onClick={handleLogout} className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-bold text-stone-400 hover:text-rose-500 hover:bg-rose-50 transition-all">
                                <LogOut size={15} />
                            </button>
                        </>
                    ) : (
                        <Link to="/signup" className="btn-primary text-sm px-5 py-2.5">
                            Shop Now
                        </Link>
                    )}

                    <button className="md:hidden p-2 rounded-xl hover:bg-stone-100 transition-colors text-stone-600" onClick={() => setOpen(!open)}>
                        {open ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {open && (
                <div className="md:hidden px-4 pb-4 pt-2 bg-white border-t border-stone-100 space-y-1">
                    {navLinks.map(l => (
                        <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
                            className="flex px-4 py-3 rounded-xl font-bold text-sm text-stone-700 hover:bg-stone-50 transition-all">
                            {l.label}
                        </Link>
                    ))}
                    <Link to="/shop" onClick={() => setOpen(false)} className="flex px-4 py-3 rounded-xl font-bold text-sm text-stone-700 hover:bg-stone-50">
                        Cart ({cart.length})
                    </Link>
                    <div className="pt-2 border-t border-stone-100">
                        {user ? (
                            <>
                                <Link to="/dashboard" onClick={() => setOpen(false)} className="flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-sm text-stone-700 hover:bg-stone-50">Account</Link>
                                <button onClick={() => { handleLogout(); setOpen(false); }} className="w-full text-left px-4 py-3 rounded-xl font-bold text-sm text-rose-500 hover:bg-rose-50">Logout</button>
                            </>
                        ) : (
                            <Link to="/signup" onClick={() => setOpen(false)} className="flex px-4 py-3 rounded-xl font-bold text-sm text-amber-700 hover:bg-amber-50">Shop Now →</Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;

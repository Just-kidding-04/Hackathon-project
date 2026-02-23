import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Cpu, Search, Heart, User, LogOut, Menu, X, PlusCircle } from 'lucide-react';

const Navbar = ({ toggleSidebar }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-xl border-b border-slate-100 px-6 py-3 shadow-sm shadow-slate-100/50">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <Link to="/" className="flex items-center gap-2.5 group">
                        <div className="p-2 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-xl shadow-md shadow-indigo-300/30 group-hover:shadow-indigo-300/50 transition-all">
                            <Cpu className="h-4 w-4 text-white" />
                        </div>
                        <span className="text-lg font-black text-slate-900 tracking-tight">AIToolHub</span>
                    </Link>

                    <div className="hidden md:flex items-center gap-1">
                        <NavLink to="/directory">Explore Tools</NavLink>
                        <NavLink to="/categories">Categories</NavLink>
                        <NavLink to="/pricing">Pricing</NavLink>
                    </div>
                </div>

                <div className="flex-1 max-w-sm mx-8 hidden lg:block">
                    <div className="relative">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search 5,000+ AI tools..."
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm font-medium text-slate-700 placeholder-slate-400 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 outline-none transition-all"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {user ? (
                        <div className="flex items-center gap-2">
                            <Link to="/favorites" className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all hidden sm:flex">
                                <Heart size={18} />
                            </Link>
                            <Link to="/dashboard" className="h-9 w-9 bg-gradient-to-br from-indigo-500 to-violet-600 text-white rounded-full flex items-center justify-center font-black text-sm shadow-md shadow-indigo-300/30 hover:shadow-indigo-300/50 transition-all">
                                {user.name?.[0]?.toUpperCase() || 'U'}
                            </Link>
                            <button onClick={logout} className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all">
                                <LogOut size={18} />
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Link to="/login" className="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all">Sign In</Link>
                            <Link to="/signup" className="btn-primary text-sm px-5 py-2.5">Join Free</Link>
                        </div>
                    )}
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors md:hidden">
                        {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-b border-slate-100 p-4 flex flex-col gap-1 shadow-lg">
                    <Link to="/directory" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 rounded-xl font-bold text-sm text-slate-600 hover:bg-slate-50 transition-colors">Explore Tools</Link>
                    <Link to="/categories" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 rounded-xl font-bold text-sm text-slate-600 hover:bg-slate-50 transition-colors">Categories</Link>
                    <Link to="/submit" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-sm text-indigo-600 hover:bg-indigo-50 transition-colors"><PlusCircle size={16} /> Submit a Tool</Link>
                </div>
            )}
        </nav>
    );
};

const NavLink = ({ to, children }) => (
    <Link to={to} className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">
        {children}
    </Link>
);

export default Navbar;

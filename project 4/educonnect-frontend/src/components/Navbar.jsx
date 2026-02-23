import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, Bell, MessageSquare, User, LogOut, Menu, X, Search } from 'lucide-react';

const Navbar = ({ toggleSidebar }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full z-50 bg-white border-b border-slate-100 px-4 py-3">
            <div className="max-w-[1600px] mx-auto flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button onClick={toggleSidebar} className="p-2 hover:bg-slate-50 rounded-lg lg:hidden">
                        <Menu size={20} />
                    </button>
                    <Link to="/dashboard" className="flex items-center gap-2">
                        <div className="p-2 bg-indigo-600 rounded-xl">
                            <GraduationCap className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-xl font-black text-slate-900 tracking-tight hidden sm:block">EduConnect</span>
                    </Link>
                </div>

                <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
                    <div className="relative w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Find peers, groups, or interests..."
                            className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-2 md:gap-4">
                    <NavIcon icon={<Bell size={20} />} />
                    <NavIcon icon={<MessageSquare size={20} />} onClick={() => navigate('/messages')} />

                    <div className="relative">
                        <button
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                            className="flex items-center gap-2 p-1 hover:bg-slate-50 rounded-xl transition-all"
                        >
                            <div className="h-8 w-8 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 font-bold text-xs uppercase">
                                {user?.name?.charAt(0) || 'U'}
                            </div>
                        </button>

                        {isProfileOpen && (
                            <div className="absolute right-0 mt-2 w-48 glass-card border-slate-100 p-2 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
                                <Link to="/profile" className="flex items-center gap-3 px-3 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
                                    <User size={16} /> Profile
                                </Link>
                                <button
                                    onClick={logout}
                                    className="w-full flex items-center gap-3 px-3 py-2 text-sm font-bold text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                                >
                                    <LogOut size={16} /> Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

const NavIcon = ({ icon, onClick }) => (
    <button onClick={onClick} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
        {icon}
    </button>
);

export default Navbar;

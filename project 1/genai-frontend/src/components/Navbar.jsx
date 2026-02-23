import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Bell, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/50 backdrop-blur-xl">
            <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-4">
                    <Link to="/" className="sm:hidden">
                        <img src={logo} alt="Logo" className="h-8 w-auto" />
                    </Link>
                    <div className="relative group hidden sm:block">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="h-10 w-64 rounded-lg bg-slate-900 pl-9 pr-4 text-sm text-slate-200 outline-none ring-1 ring-slate-800 transition-all focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button className="relative p-2 text-slate-400 hover:text-slate-100 transition-colors">
                        <Bell className="h-5 w-5" />
                        <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-indigo-500 border-2 border-slate-950"></span>
                    </button>

                    <div className="h-8 w-px bg-slate-800 mx-2"></div>

                    <div className="flex items-center gap-3">
                        <Link to="/profile" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-medium text-slate-200">{user?.name || 'User'}</p>
                                <p className="text-xs text-slate-400">{user?.email || 'user@example.com'}</p>
                            </div>
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white border border-white/10 shadow-lg">
                                <User className="h-6 w-6" />
                            </div>
                        </Link>
                        <button
                            onClick={logout}
                            className="p-2 text-slate-400 hover:text-red-400 transition-colors"
                            title="Logout"
                        >
                            <LogOut className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

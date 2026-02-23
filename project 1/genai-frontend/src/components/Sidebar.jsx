import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
    LayoutDashboard,
    MessageSquare,
    UploadCloud,
    User,
    Layers,
    Sparkles
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { toast } from 'sonner';
import logo from '../assets/images/logo.png';

const cn = (...inputs) => twMerge(clsx(inputs));

const Sidebar = () => {
    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
        { name: 'AI Chat', icon: MessageSquare, path: '/chat' },
        { name: 'Upload', icon: UploadCloud, path: '/upload' },
        { name: 'History', icon: Layers, path: '/history' },
        { name: 'Templates', icon: Sparkles, path: '/templates' },
        { name: 'Profile', icon: User, path: '/profile' },
    ];

    return (
        <aside className="fixed left-0 top-0 z-50 h-screen w-64 border-r border-slate-800 bg-slate-950 px-3 py-4 transition-transform sm:translate-x-0">
            <Link to="/" className="mb-10 flex items-center gap-3 px-2 transition-opacity hover:opacity-80">
                <img src={logo} alt="Logo" className="h-10 w-auto" />
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                    GenAI SaaS
                </span>
            </Link>

            <nav className="space-y-1.5">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) => cn(
                            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 group",
                            isActive
                                ? "bg-indigo-600/10 text-indigo-400 shadow-sm ring-1 ring-indigo-500/20"
                                : "text-slate-400 hover:bg-slate-900 hover:text-slate-100"
                        )}
                    >
                        <item.icon className={cn(
                            "h-5 w-5 transition-colors",
                            "group-hover:text-inherit"
                        )} />
                        {item.name}
                    </NavLink>
                ))}
            </nav>

            <div className="absolute bottom-4 left-3 right-3">
                <div className="rounded-xl bg-gradient-to-br from-slate-900 to-slate-950 p-4 border border-slate-800">
                    <div className="flex items-center gap-2 mb-3">
                        <Layers className="h-4 w-4 text-indigo-400" />
                        <span className="text-xs font-semibold text-slate-200 uppercase tracking-wider">Storage Plan</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-800 mb-2 overflow-hidden">
                        <div className="h-full w-2/3 bg-indigo-500"></div>
                    </div>
                    <p className="text-[10px] text-slate-400">6.4 GB of 10 GB used</p>
                    <button
                        onClick={() => toast.info('Redirecting to payment gateway...')}
                        className="mt-3 w-full rounded-lg bg-indigo-600 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors"
                    >
                        Upgrade Plan
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;

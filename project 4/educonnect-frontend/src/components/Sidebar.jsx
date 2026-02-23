import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Users, MessageSquare, Settings, Users2, Search, Bell, Calendar } from 'lucide-react';

const Sidebar = ({ isOpen }) => {
    const location = useLocation();

    const links = [
        { icon: <Home size={20} />, label: 'Home Feed', path: '/dashboard' },
        { icon: <Users size={20} />, label: 'Connections', path: '/connections' },
        { icon: <Users2 size={20} />, label: 'Study Groups', path: '/groups' },
        { icon: <MessageSquare size={20} />, label: 'Messages', path: '/messages' },
        { icon: <Search size={20} />, label: 'Explore', path: '/explore' },
        { icon: <Bell size={20} />, label: 'Notifications', path: '/notifications' },
        { icon: <Calendar size={20} />, label: 'Events', path: '/events' },
        { icon: <Settings size={20} />, label: 'Settings', path: '/settings' },
    ];

    return (
        <aside className={`fixed left-0 top-0 h-full w-64 bg-white border-r border-slate-100 pt-20 transition-transform duration-300 z-40 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
            <div className="px-4 py-6">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 px-4">Menu</p>
                <div className="space-y-1">
                    {links.map((link) => (
                        <SidebarLink
                            key={link.path}
                            icon={link.icon}
                            label={link.label}
                            path={link.path}
                            isActive={location.pathname === link.path}
                        />
                    ))}
                </div>
            </div>

            <div className="absolute bottom-8 left-0 w-full px-8">
                <div className="p-6 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl text-white shadow-lg shadow-indigo-600/20 overflow-hidden relative group cursor-pointer hover:scale-[1.02] transition-transform">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-700"></div>
                    <p className="text-xs font-bold opacity-80 mb-2">Upgrade to Pro</p>
                    <p className="text-sm font-black leading-tight">Access premium study resources</p>
                </div>
            </div>
        </aside>
    );
};

const SidebarLink = ({ icon, label, path, isActive }) => (
    <Link
        to={path}
        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600'}`}
    >
        <span className={`${isActive ? 'text-white' : 'text-slate-400 group-hover:text-indigo-600'}`}>{icon}</span>
        <span className="text-sm font-bold">{label}</span>
    </Link>
);

export default Sidebar;

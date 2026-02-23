import React from 'react';
import { useAuth } from '../context/AuthContext';
import { storage } from '../utils/storage';
import { Cpu, ShoppingCart, Heart, Package, Star, ArrowRight, MapPin, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useAuth();
    const orders = storage.getOrders();
    const wishlist = storage.getWishlist();
    const cart = storage.getCart();

    return (
        <div className="min-h-screen bg-slate-50 pt-20">
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">My Account</h1>
                        <p className="text-slate-500 font-medium mt-2">Hey {user?.name?.split(' ')[0] || 'there'} 👋 — Ready to find your next favorite gadget?</p>
                    </div>
                    <Link to="/products" className="btn-primary gap-2"><Zap size={18} /> Shop Now</Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                    {[
                        { label: 'Total Orders', val: orders.length || '0', icon: <Package size={20} className="text-blue-600" />, bg: 'bg-blue-50' },
                        { label: 'Cart Items', val: cart.length || '0', icon: <ShoppingCart size={20} className="text-violet-600" />, bg: 'bg-violet-50' },
                        { label: 'Wishlist', val: wishlist.length || '0', icon: <Heart size={20} className="text-rose-500" />, bg: 'bg-rose-50' },
                        { label: 'EM Points', val: '4,200', icon: <Star size={20} className="text-amber-500" />, bg: 'bg-amber-50' },
                    ].map((s, i) => (
                        <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                            <div className={`h-11 w-11 ${s.bg} rounded-xl flex items-center justify-center mb-5`}>{s.icon}</div>
                            <p className="text-3xl font-black text-slate-900">{s.val}</p>
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mt-1">{s.label}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Orders */}
                    <div className="lg:col-span-2 bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-xl font-black text-slate-900">Order History</h2>
                        </div>
                        {orders.length > 0 ? (
                            <div className="space-y-4">
                                {orders.slice(0, 5).map((o, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-all">
                                        <div>
                                            <p className="font-black text-slate-900 text-sm font-mono">{o.id}</p>
                                            <p className="text-xs text-slate-400 font-medium">{new Date(o.date).toLocaleDateString()}</p>
                                        </div>
                                        <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-black rounded-xl border border-blue-100">{o.status}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16 bg-slate-50 rounded-2xl">
                                <Package size={40} className="text-slate-200 mx-auto mb-4" />
                                <p className="font-black text-slate-600 mb-2">No orders yet</p>
                                <p className="text-sm text-slate-400 mb-6">Your order history will appear here after your first purchase.</p>
                                <Link to="/" className="btn-primary text-sm px-8 py-3">Start Shopping</Link>
                            </div>
                        )}
                    </div>

                    {/* Wishlist + Pro */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-4">Wishlist ({wishlist.length})</h3>
                            {wishlist.length > 0 ? wishlist.slice(0, 3).map((w, i) => (
                                <div key={i} className="flex items-center gap-3 mb-3 p-3 hover:bg-slate-50 rounded-xl">
                                    <div className="h-12 w-12 bg-slate-100 rounded-xl overflow-hidden"><img src={w.img} alt={w.name} className="w-full h-full object-cover" /></div>
                                    <div>
                                        <p className="text-xs font-black text-slate-800 leading-tight">{w.name}</p>
                                        <p className="text-xs font-bold text-blue-600">${w.price?.toLocaleString()}</p>
                                    </div>
                                </div>
                            )) : (
                                <div className="text-center py-6">
                                    <Heart size={24} className="text-slate-200 mx-auto mb-3" />
                                    <p className="text-xs text-slate-400 font-medium">Your wishlist is empty</p>
                                </div>
                            )}
                        </div>

                        <div className="bg-gradient-to-br from-slate-900 to-blue-950 rounded-2xl p-6 text-white border border-blue-900/30">
                            <Zap size={22} className="mb-3 text-blue-400" fill="currentColor" />
                            <h3 className="font-black text-base mb-2">ElectroMart Pro</h3>
                            <p className="text-slate-400 text-xs font-medium mb-4 leading-relaxed">Early access, member pricing & free express shipping from $9.99/month.</p>
                            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-2.5 rounded-xl text-xs uppercase tracking-widest transition-colors">Upgrade to Pro</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

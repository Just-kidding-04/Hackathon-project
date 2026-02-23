import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { storage } from '../utils/storage';
import { Package, ShoppingCart, Heart, Clock, Star, ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useAuth();
    const orders = storage.getOrders();
    const wishlist = storage.getWishlist();
    const cart = storage.getCart();

    return (
        <div className="min-h-screen bg-stone-50 pt-20">
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-black text-stone-900 tracking-tighter">My Account</h1>
                        <p className="text-stone-500 font-medium mt-2">Hello, {user?.name || 'Valued Customer'} 👋 — Welcome to your FurniCraft dashboard.</p>
                    </div>
                    <Link to="/products" className="btn-primary gap-2">Continue Shopping</Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                    {[
                        { label: 'Total Orders', val: orders.length || '0', icon: <Package size={20} className="text-amber-700" />, bg: 'bg-amber-50' },
                        { label: 'Cart Items', val: cart.length || '0', icon: <ShoppingCart size={20} className="text-blue-600" />, bg: 'bg-blue-50' },
                        { label: 'Wishlist', val: wishlist.length || '0', icon: <Heart size={20} className="text-rose-500" />, bg: 'bg-rose-50' },
                        { label: 'FurniPoints', val: '2,450', icon: <Star size={20} className="text-emerald-600" />, bg: 'bg-emerald-50' },
                    ].map((s, i) => (
                        <div key={i} className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm">
                            <div className={`h-11 w-11 ${s.bg} rounded-xl flex items-center justify-center mb-5`}>{s.icon}</div>
                            <p className="text-3xl font-black text-stone-900">{s.val}</p>
                            <p className="text-xs font-black text-stone-400 uppercase tracking-widest mt-1">{s.label}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Orders */}
                    <div className="lg:col-span-2 bg-white rounded-2xl p-8 border border-stone-100 shadow-sm">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-xl font-black text-stone-900">Order History</h2>
                        </div>
                        {orders.length > 0 ? (
                            <div className="space-y-4">
                                {orders.slice(0, 4).map((o, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 bg-stone-50 rounded-2xl">
                                        <div>
                                            <p className="font-black text-stone-900 text-sm">{o.id}</p>
                                            <p className="text-xs text-stone-400 font-medium">{new Date(o.date).toLocaleDateString()}</p>
                                        </div>
                                        <span className="px-3 py-1 bg-amber-50 text-amber-700 text-xs font-black rounded-xl border border-amber-100">{o.status}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16 bg-stone-50 rounded-2xl">
                                <Package size={40} className="text-stone-300 mx-auto mb-4" />
                                <p className="font-black text-stone-600 mb-2">No orders yet</p>
                                <p className="text-sm text-stone-400 mb-6">Your order history will appear here.</p>
                                <Link to="/" className="btn-primary text-sm px-8 py-3">Explore Products</Link>
                            </div>
                        )}
                    </div>

                    {/* Wishlist + Shipping */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm">
                            <h3 className="text-sm font-black text-stone-900 uppercase tracking-widest mb-6">Wishlist ({wishlist.length})</h3>
                            {wishlist.length > 0 ? wishlist.slice(0, 3).map((w, i) => (
                                <div key={i} className="flex items-center gap-3 mb-4 p-3 hover:bg-stone-50 rounded-xl">
                                    <div className="h-12 w-12 bg-stone-100 rounded-xl overflow-hidden"><img src={w.img} alt={w.name} className="w-full h-full object-cover" /></div>
                                    <div>
                                        <p className="text-xs font-black text-stone-800">{w.name}</p>
                                        <p className="text-xs font-bold text-amber-700">${w.price?.toLocaleString()}</p>
                                    </div>
                                </div>
                            )) : (
                                <div className="text-center py-6">
                                    <Heart size={24} className="text-stone-200 mx-auto mb-3" />
                                    <p className="text-xs text-stone-400 font-medium">Your wishlist is empty</p>
                                </div>
                            )}
                        </div>

                        <div className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm">
                            <h3 className="text-sm font-black text-stone-900 uppercase tracking-widest mb-4">Delivery Address</h3>
                            <div className="flex items-start gap-3">
                                <MapPin size={16} className="text-amber-700 mt-0.5 shrink-0" />
                                <p className="text-sm font-medium text-stone-500">No address saved yet.<br />
                                    <button className="text-amber-700 font-black hover:underline">Add your address</button>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

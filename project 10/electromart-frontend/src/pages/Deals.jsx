import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Zap, Timer, ShoppingCart, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const DEALS = [
    { id: 1, name: 'Samsung Galaxy S25 Ultra', category: 'Phones', originalPrice: 1199, salePrice: 899, discount: 25, stock: 12, emoji: '📱', endsIn: '02:14:37', rating: 4.9 },
    { id: 2, name: 'LG OLED 55" C4 Smart TV', category: 'TVs', originalPrice: 1799, salePrice: 1199, discount: 33, stock: 4, emoji: '📺', endsIn: '05:48:22', rating: 4.8 },
    { id: 3, name: 'Apple AirPods Pro 4', category: 'Audio', originalPrice: 249, salePrice: 179, discount: 28, stock: 29, emoji: '🎧', endsIn: '12:00:00', rating: 4.9 },
    { id: 4, name: 'Asus ROG Flow Z13 Laptop', category: 'Laptops', originalPrice: 2299, salePrice: 1699, discount: 26, stock: 7, emoji: '💻', endsIn: '08:33:15', rating: 4.7 },
    { id: 5, name: 'Sony PlayStation 5 Pro', category: 'Gaming', originalPrice: 699, salePrice: 499, discount: 29, stock: 2, emoji: '🎮', endsIn: '01:05:44', rating: 4.9 },
    { id: 6, name: 'Logitech MX Master 5', category: 'Peripherals', originalPrice: 129, salePrice: 89, discount: 31, stock: 48, emoji: '🖱️', endsIn: '23:59:59', rating: 4.8 },
];

const Deals = () => {
    const [bought, setBought] = useState(new Set());

    const handleBuy = (id, name) => {
        setBought(prev => new Set([...prev, id]));
        toast.success(`🎉 Deal locked in for "${name}"!`);
    };

    return (
        <div className="min-h-screen overflow-x-hidden pt-20" style={{
            background: 'linear-gradient(160deg, #010610 0%, #020c18 50%, #010610 100%)',
            backgroundImage: 'radial-gradient(at 50% 0%, rgba(239,68,68,0.08) 0, transparent 60%)',
        }}>
            <div className="relative z-10 max-w-7xl mx-auto p-6 md:p-12">
                <header className="text-center mb-14">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-xs font-black uppercase tracking-widest"
                        style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', color: '#ef4444' }}>
                        <Zap size={12} /> Flash Deals · Updated Every 24h
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-3">Today's Best Deals</h1>
                    <p className="font-medium" style={{ color: 'rgba(255,255,255,0.4)' }}>Limited stock, unbeatable prices. Don't miss out.</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {DEALS.map((d, i) => (
                        <motion.div key={d.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                            className="p-6 rounded-3xl" style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(0,212,255,0.08)' }}>
                            {/* Badge + timer */}
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-[10px] font-black px-2.5 py-1 rounded-full" style={{ background: 'rgba(239,68,68,0.15)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.3)' }}>
                                    -{d.discount}% OFF
                                </span>
                                <div className="flex items-center gap-1.5 text-xs font-black" style={{ color: '#00d4ff' }}>
                                    <Timer size={12} /> {d.endsIn}
                                </div>
                            </div>

                            {/* Product */}
                            <div className="flex items-center justify-center h-28 mb-5 rounded-2xl"
                                style={{ background: 'rgba(0,212,255,0.04)', border: '1px solid rgba(0,212,255,0.06)' }}>
                                <span className="text-5xl">{d.emoji}</span>
                            </div>

                            <p className="text-[10px] font-black uppercase tracking-widest mb-1" style={{ color: '#00d4ff' }}>{d.category}</p>
                            <h3 className="text-sm font-black text-white mb-1">{d.name}</h3>
                            <div className="flex items-center gap-2 text-xs font-bold mb-3" style={{ color: 'rgba(255,255,255,0.35)' }}>
                                <Star size={12} className="text-amber-400" fill="currentColor" /> {d.rating}
                                <span style={{ color: d.stock < 10 ? '#ef4444' : 'inherit' }}>· {d.stock} left</span>
                            </div>

                            <div className="flex items-center justify-between mb-5">
                                <div>
                                    <span className="text-2xl font-black text-white">${d.salePrice}</span>
                                    <span className="text-sm ml-2 line-through" style={{ color: 'rgba(255,255,255,0.25)' }}>${d.originalPrice}</span>
                                </div>
                            </div>

                            {d.stock > 0 ? (
                                <button onClick={() => handleBuy(d.id, d.name)} disabled={bought.has(d.id)}
                                    className="w-full py-3 rounded-2xl font-black text-sm transition-all"
                                    style={{
                                        background: bought.has(d.id) ? 'rgba(34,197,94,0.15)' : 'linear-gradient(135deg, #00d4ff, #0066ff)',
                                        color: bought.has(d.id) ? '#22c55e' : '#000',
                                        border: bought.has(d.id) ? '1px solid rgba(34,197,94,0.3)' : 'none',
                                        boxShadow: bought.has(d.id) ? 'none' : '0 4px 15px rgba(0,212,255,0.2)',
                                        cursor: bought.has(d.id) ? 'default' : 'pointer',
                                    }}>
                                    {bought.has(d.id) ? '✓ Deal Locked In' : <span className="flex items-center justify-center gap-2"><ShoppingCart size={14} /> Grab This Deal</span>}
                                </button>
                            ) : (
                                <div className="w-full py-3 rounded-2xl font-black text-sm text-center" style={{ background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.25)' }}>Sold Out</div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Deals;

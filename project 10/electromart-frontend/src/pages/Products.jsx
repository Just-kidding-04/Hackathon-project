import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Zap, ShoppingCart, Star, Search, SlidersHorizontal, Clock } from 'lucide-react';

const PRODUCTS = [
    { id: 1, name: 'MacBook Pro 16" M4 Max', category: 'Laptops', price: 3499, originalPrice: 3999, rating: 4.9, reviews: 4321, deal: true, emoji: '💻', discount: 13 },
    { id: 2, name: 'Sony WH-1000XM6', category: 'Audio', price: 349, originalPrice: 449, rating: 4.8, reviews: 8902, deal: true, emoji: '🎧', discount: 22 },
    { id: 3, name: 'ASUS ROG Swift OLED 32"', category: 'Monitors', price: 1299, originalPrice: 1499, rating: 4.7, reviews: 2134, deal: false, emoji: '🖥️', discount: 13 },
    { id: 4, name: 'iPhone 17 Pro 512GB', category: 'Phones', price: 1299, originalPrice: 1299, rating: 4.9, reviews: 12400, deal: false, emoji: '📱', discount: 0 },
    { id: 5, name: 'Samsung 65" QLED 4K', category: 'TVs', price: 1799, originalPrice: 2499, rating: 4.8, reviews: 3201, deal: true, emoji: '📺', discount: 28 },
    { id: 6, name: 'Keychron Q6 Pro Keyboard', category: 'Peripherals', price: 199, originalPrice: 249, rating: 4.9, reviews: 5670, deal: true, emoji: '⌨️', discount: 20 },
];

const CATEGORIES = ['All', 'Laptops', 'Phones', 'Monitors', 'Audio', 'TVs', 'Peripherals'];

const Products = () => {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [cart, setCart] = useState([]);
    const [showDeals, setShowDeals] = useState(false);

    const filtered = PRODUCTS.filter(p => {
        const matchCat = category === 'All' || p.category === category;
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
        const matchDeal = !showDeals || p.deal;
        return matchCat && matchSearch && matchDeal;
    });

    const addToCart = (p) => {
        setCart(prev => [...prev, p]);
        toast.success(`⚡ "${p.name}" added to cart!`, { description: `$${p.price.toLocaleString()}` });
    };

    return (
        <div className="min-h-screen overflow-x-hidden" style={{
            background: 'linear-gradient(160deg, #010610 0%, #020c18 50%, #010610 100%)',
            backgroundImage: 'radial-gradient(at 20% 10%, rgba(0,200,255,0.06) 0, transparent 50%), radial-gradient(at 80% 80%, rgba(0,100,255,0.05) 0, transparent 50%)',
        }}>
            <div className="relative z-10 max-w-7xl mx-auto p-6 md:p-12">
                <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Zap size={22} style={{ color: '#00d4ff' }} />
                            <h1 className="text-2xl md:text-4xl font-black text-white tracking-tight">All Products</h1>
                        </div>
                        <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'rgba(0,212,255,0.5)' }}>{PRODUCTS.length} items · Free next-day delivery</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl" style={{ background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.15)', color: '#00d4ff' }}>
                            <ShoppingCart size={14} />
                            <span className="text-xs font-black">{cart.length}</span>
                        </div>
                        <button onClick={() => setShowDeals(v => !v)}
                            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all"
                            style={{ background: showDeals ? 'rgba(0,212,255,0.12)' : 'rgba(255,255,255,0.04)', border: `1px solid ${showDeals ? 'rgba(0,212,255,0.35)' : 'rgba(255,255,255,0.08)'}`, color: showDeals ? '#00d4ff' : 'rgba(255,255,255,0.5)' }}>
                            <Zap size={12} /> {showDeals ? 'Deals Only ✓' : 'Show Deals'}
                        </button>
                    </div>
                </header>

                {/* Search */}
                <div className="relative max-w-lg mb-8">
                    <Search className="absolute left-4 top-3" size={16} style={{ color: 'rgba(0,212,255,0.4)' }} />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..."
                        className="w-full rounded-2xl py-2.5 pl-10 pr-4 text-sm font-medium outline-none"
                        style={{ background: 'rgba(0,212,255,0.04)', border: '1px solid rgba(0,212,255,0.12)', color: 'white' }} />
                </div>

                {/* Categories */}
                <div className="flex flex-wrap gap-2 mb-10">
                    {CATEGORIES.map(c => (
                        <button key={c} onClick={() => setCategory(c)}
                            className="px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all"
                            style={{ background: category === c ? 'rgba(0,212,255,0.15)' : 'rgba(255,255,255,0.03)', border: `1px solid ${category === c ? 'rgba(0,212,255,0.4)' : 'rgba(255,255,255,0.06)'}`, color: category === c ? '#00d4ff' : 'rgba(255,255,255,0.4)' }}>
                            {c}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((p, i) => (
                        <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                            className="group p-6 rounded-3xl" style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(0,212,255,0.08)' }}>
                            <div className="relative flex items-center justify-center h-36 mb-5 rounded-2xl"
                                style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.04), rgba(0,100,255,0.03))' }}>
                                <span className="text-6xl">{p.emoji}</span>
                                {p.deal && (
                                    <div className="absolute top-3 right-3 text-[9px] font-black px-2 py-1 rounded-lg uppercase tracking-widest"
                                        style={{ background: 'rgba(239,68,68,0.15)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.3)' }}>
                                        -{p.discount}%
                                    </div>
                                )}
                            </div>
                            <p className="text-[10px] font-black uppercase tracking-widest mb-1" style={{ color: '#00d4ff' }}>{p.category}</p>
                            <h3 className="text-sm font-black text-white mb-2 leading-tight">{p.name}</h3>
                            <div className="flex items-center gap-2 text-xs font-bold mb-4" style={{ color: 'rgba(255,255,255,0.35)' }}>
                                <Star size={12} style={{ color: '#fbbf24' }} fill="#fbbf24" /> {p.rating} ({p.reviews.toLocaleString()})
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <span className="text-xl font-black text-white">${p.price.toLocaleString()}</span>
                                    {p.discount > 0 && <span className="text-xs ml-1.5 line-through" style={{ color: 'rgba(255,255,255,0.25)' }}>${p.originalPrice.toLocaleString()}</span>}
                                </div>
                                <button onClick={() => addToCart(p)}
                                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black text-black transition-all"
                                    style={{ background: 'linear-gradient(135deg, #00d4ff, #0066ff)', boxShadow: '0 4px 15px rgba(0,212,255,0.2)' }}>
                                    <ShoppingCart size={13} /> Add
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Products;

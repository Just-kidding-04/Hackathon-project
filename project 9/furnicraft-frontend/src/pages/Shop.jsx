import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { ShoppingBag, Search, Filter, Star, Heart, ShoppingCart } from 'lucide-react';

const PRODUCTS = [
    { id: 1, name: 'Oslo Solid Walnut Desk', category: 'Desks', price: 1299, rating: 4.9, reviews: 124, emoji: '🪑', material: 'Walnut', sold: 234 },
    { id: 2, name: 'Bergen Sofa in Cream Boucle', category: 'Sofas', price: 3499, rating: 4.8, reviews: 89, emoji: '🛋️', material: 'Fabric', sold: 89 },
    { id: 3, name: 'Fjord Oak Dining Table', category: 'Dining', price: 2199, rating: 4.9, reviews: 203, emoji: '🍽️', material: 'Oak', sold: 156 },
    { id: 4, name: 'Luna Velvet Armchair', category: 'Chairs', price: 849, rating: 4.7, reviews: 67, emoji: '💺', material: 'Velvet', sold: 312 },
    { id: 5, name: 'Cove Rattan Pendant Light', category: 'Lighting', price: 349, rating: 4.8, reviews: 148, emoji: '💡', material: 'Rattan', sold: 421 },
    { id: 6, name: 'Ember Marble Coffee Table', category: 'Tables', price: 1599, rating: 4.6, reviews: 54, emoji: '☕', material: 'Marble', sold: 78 },
];

const CATEGORIES = ['All', 'Desks', 'Sofas', 'Dining', 'Chairs', 'Lighting', 'Tables'];

const Shop = () => {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [wishlist, setWishlist] = useState(new Set());
    const [cart, setCart] = useState(new Set());

    const filtered = PRODUCTS.filter(p => {
        const matchCat = category === 'All' || p.category === category;
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
        return matchCat && matchSearch;
    });

    const toggleWishlist = (id) => {
        setWishlist(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
        toast.success(wishlist.has(id) ? 'Removed from wishlist' : '♥ Added to wishlist');
    };
    const addToCart = (name) => {
        toast.success(`🛒 "${name}" added to cart!`);
    };

    return (
        <div className="min-h-screen overflow-x-hidden" style={{
            background: 'linear-gradient(160deg, #1a130a 0%, #1f180d 50%, #150f08 100%)',
            backgroundImage: 'radial-gradient(at 30% 10%, rgba(180,127,73,0.08) 0, transparent 50%)',
        }}>
            <div className="relative z-10 max-w-7xl mx-auto p-6 md:p-12">
                <header className="mb-12 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-black uppercase tracking-widest"
                        style={{ background: 'rgba(180,127,73,0.1)', border: '1px solid rgba(180,127,73,0.25)', color: '#b47f49' }}>
                        <ShoppingBag size={12} /> Handcrafted Since 1986
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4">Timeless Furniture,<br />
                        <span style={{ color: '#b47f49' }}>Crafted to Last</span>
                    </h1>
                    <p className="font-medium text-lg max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.4)' }}>Sustainably sourced. Handmade by artisans. Delivered to your door.</p>
                </header>

                {/* Search */}
                <div className="relative max-w-lg mx-auto mb-8">
                    <Search className="absolute left-4 top-3" size={16} style={{ color: 'rgba(180,127,73,0.5)' }} />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search furniture..."
                        className="w-full rounded-2xl py-3 pl-10 pr-4 text-sm outline-none font-medium"
                        style={{ background: 'rgba(180,127,73,0.05)', border: '1px solid rgba(180,127,73,0.15)', color: 'white' }} />
                </div>

                {/* Category pills */}
                <div className="flex flex-wrap gap-2 justify-center mb-12">
                    {CATEGORIES.map(c => (
                        <button key={c} onClick={() => setCategory(c)}
                            className="px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all"
                            style={{ background: category === c ? '#b47f49' : 'rgba(255,255,255,0.03)', color: category === c ? '#1a130a' : 'rgba(255,255,255,0.4)', border: `1px solid ${category === c ? 'transparent' : 'rgba(180,127,73,0.12)'}` }}>
                            {c}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((p, i) => (
                        <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                            className="group rounded-3xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(180,127,73,0.1)' }}>
                            {/* Image area */}
                            <div className="relative h-48 flex items-center justify-center"
                                style={{ background: 'linear-gradient(135deg, rgba(180,127,73,0.06), rgba(255,255,255,0.02))' }}>
                                <span className="text-7xl">{p.emoji}</span>
                                <button onClick={() => toggleWishlist(p.id)}
                                    className="absolute top-4 right-4 h-9 w-9 rounded-xl flex items-center justify-center transition-all"
                                    style={{ background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(8px)' }}>
                                    <Heart size={16} fill={wishlist.has(p.id) ? '#ef4444' : 'none'} className={wishlist.has(p.id) ? 'text-red-400' : 'text-white'} />
                                </button>
                            </div>
                            <div className="p-6">
                                <p className="text-[10px] font-black uppercase tracking-widest mb-1.5" style={{ color: '#b47f49' }}>{p.category} · {p.material}</p>
                                <h3 className="text-sm font-black text-white mb-2">{p.name}</h3>
                                <div className="flex items-center gap-2 text-xs font-bold mb-5" style={{ color: 'rgba(255,255,255,0.35)' }}>
                                    <Star size={12} style={{ color: '#f59e0b' }} fill="#f59e0b" /> {p.rating} ({p.reviews} reviews)
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-xl font-black text-white">${p.price.toLocaleString()}</span>
                                    <button onClick={() => addToCart(p.name)}
                                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black text-white transition-all"
                                        style={{ background: 'linear-gradient(135deg, #92612a, #b47f49)', boxShadow: '0 4px 15px rgba(180,127,73,0.2)' }}>
                                        <ShoppingCart size={13} /> Add to Cart
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Shop;

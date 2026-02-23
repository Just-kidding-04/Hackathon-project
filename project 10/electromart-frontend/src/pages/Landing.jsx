import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Star, ChevronRight, Twitter, Linkedin, Instagram, Youtube, Mail, ArrowRight, Zap, Shield, Truck, RefreshCw, Cpu } from 'lucide-react';

const PRODUCTS = [
    { id: 1, name: 'MacBook Pro M4 Max', category: 'Laptops', price: 2499, original: 2999, rating: 4.9, reviews: 1284, tag: 'New', badge: 'bg-blue-600', img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=400&auto=format&fit=crop' },
    { id: 2, name: 'Sony WH-1000XM6 Headphones', category: 'Audio', price: 349, original: 399, rating: 4.8, reviews: 3041, tag: 'Best Seller', badge: 'bg-emerald-600', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop' },
    { id: 3, name: 'Samsung 4K OLED 65"', category: 'TVs', price: 1799, original: 2200, rating: 4.7, reviews: 892, tag: '18% OFF', badge: 'bg-rose-600', img: 'https://images.unsplash.com/photo-1593359677879-a4bb92f4834a?q=80&w=400&auto=format&fit=crop' },
    { id: 4, name: 'RTX 5080 Ti Graphics Card', category: 'PC Parts', price: 899, original: 1099, rating: 4.9, reviews: 2180, tag: 'Hot Deal', badge: 'bg-orange-600', img: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=400&auto=format&fit=crop' },
];

const CATEGORIES = ['All', 'Laptops', 'Smartphones', 'Audio', 'TVs', 'Gaming', 'PC Parts', 'Cameras', 'Smart Home'];

const Landing = () => (
    <div className="bg-slate-50 overflow-hidden">
        {/* Hero */}
        <section className="relative min-h-screen flex items-center pt-16 px-6">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 -z-10" />
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.15),transparent_60%)] -z-10" />
            <div className="max-w-7xl mx-auto w-full py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-300 text-xs font-black uppercase tracking-widest mb-8">
                        <Zap size={12} fill="currentColor" /> Next-Gen Tech — Now Available
                    </div>
                    <h1 className="text-6xl md:text-7xl font-black text-white tracking-tighter leading-[0.9] mb-8">
                        The Future of Tech is <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Here.</span>
                    </h1>
                    <p className="text-xl text-slate-400 font-medium leading-relaxed mb-12 max-w-lg">
                        ElectroMart brings you the latest and greatest in consumer electronics — from cutting-edge AI laptops and 8K TVs to pro audio gear and smart home systems.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link to="/signup" className="btn-primary text-lg px-10 py-5 shadow-2xl shadow-blue-600/30">
                            Shop Now <ArrowRight size={20} />
                        </Link>
                        <Link to="/products" className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 text-white font-black rounded-xl px-10 py-5 transition-all border border-white/10">
                            View All Deals
                        </Link>
                    </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="hidden lg:block">
                    <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">🔥 Today's Flash Deals</p>
                        <div className="space-y-4">
                            {[
                                { name: 'iPhone 17 Pro Max', save: 'Save $200', time: '02:14:33' },
                                { name: 'ASUS ROG Zephyrus G16', save: 'Save $450', time: '04:51:02' },
                                { name: 'Sonos Era 300', save: 'Save $120', time: '01:08:15' },
                            ].map((d, i) => (
                                <div key={i} className="flex items-center justify-between bg-slate-700/50 rounded-2xl px-4 py-3 border border-white/5">
                                    <div>
                                        <p className="font-black text-white text-sm">{d.name}</p>
                                        <p className="text-blue-400 text-xs font-bold">{d.save}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Ends in</p>
                                        <p className="font-black text-amber-400 font-mono">{d.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-6 py-3 bg-blue-600 text-white font-black text-xs uppercase tracking-widest rounded-xl hover:bg-blue-700 transition-colors">Claim Deals Now</button>
                    </div>
                </motion.div>
            </div>
        </section>

        {/* Categories */}
        <section className="py-10 bg-white border-b border-slate-100 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
                    {CATEGORIES.map((c, i) => (
                        <button key={i} className={`shrink-0 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${i === 0 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-600'}`}>{c}</button>
                    ))}
                </div>
            </div>
        </section>

        {/* Trust Badges */}
        <section className="py-8 bg-slate-900 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                    { icon: <Truck size={22} className="text-blue-400" />, t: 'Free Shipping', d: 'On orders over $99' },
                    { icon: <Shield size={22} className="text-emerald-400" />, t: '2-Year Warranty', d: 'All branded products' },
                    { icon: <RefreshCw size={22} className="text-amber-400" />, t: '30-Day Returns', d: 'Free, no hassle' },
                    { icon: <Cpu size={22} className="text-rose-400" />, t: 'Expert Support', d: '24/7 tech assistance' },
                ].map((b, i) => (
                    <div key={i} className="flex items-center gap-3">
                        <div className="h-10 w-10 bg-slate-800 rounded-xl flex items-center justify-center shrink-0">{b.icon}</div>
                        <div>
                            <p className="text-xs font-black text-white uppercase tracking-widest">{b.t}</p>
                            <p className="text-[10px] text-slate-500 font-medium">{b.d}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>

        {/* Featured Products */}
        <section className="section-padding px-6 bg-slate-50">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-end justify-between mb-16">
                    <div>
                        <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-4">Trending Now.</h2>
                        <p className="text-slate-500 font-medium text-lg">The hottest products picked by our tech editors.</p>
                    </div>
                    <Link to="/products" className="btn-secondary px-8 py-4 hidden md:flex">All Products</Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {PRODUCTS.map(p => (
                        <div key={p.id} className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                            <div className="aspect-square overflow-hidden relative bg-slate-50">
                                <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                <div className={`absolute top-3 left-3 px-3 py-1 ${p.badge} text-white text-[10px] font-black uppercase tracking-widest rounded-lg`}>{p.tag}</div>
                                <button className="absolute top-3 right-3 h-9 w-9 bg-white rounded-xl flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-all hover:bg-rose-50">
                                    <Heart size={16} className="text-rose-400" />
                                </button>
                            </div>
                            <div className="p-5">
                                <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-2">{p.category}</p>
                                <h3 className="font-black text-slate-900 mb-3 leading-tight">{p.name}</h3>
                                <div className="flex items-center gap-2 mb-4">
                                    {Array.from({ length: 5 }).map((_, j) => <Star key={j} size={12} className="text-amber-400" fill="currentColor" />)}
                                    <span className="text-xs text-slate-400 font-bold">({p.reviews.toLocaleString()})</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <span className="text-xl font-black text-slate-900">${p.price.toLocaleString()}</span>
                                        <span className="text-sm text-slate-300 line-through ml-2">${p.original.toLocaleString()}</span>
                                    </div>
                                    <button className="h-10 w-10 bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-700 transition-colors shadow-md">
                                        <ShoppingCart size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Promo Banner */}
        <section className="section-padding px-6 bg-slate-900 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/50 to-transparent" />
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                <div>
                    <p className="text-blue-400 text-xs font-black uppercase tracking-[0.4em] mb-6">Exclusive Member Perks</p>
                    <h2 className="text-5xl font-black text-white tracking-tighter mb-8">Unlock Early Access to Every Drop.</h2>
                    <p className="text-slate-400 text-lg font-medium mb-12 leading-relaxed">ElectroMart Pro members get 24-hour early access to new launches, exclusive member pricing, and priority support — starting at $9.99/month.</p>
                    <Link to="/signup" className="inline-flex items-center gap-3 bg-blue-600 text-white font-black rounded-xl px-10 py-5 hover:bg-blue-700 transition-all">
                        Join Pro Today <ChevronRight size={20} />
                    </Link>
                </div>
                <div className="hidden lg:grid grid-cols-2 gap-4">
                    {[
                        { val: '24h', label: 'Early Access to Launches' },
                        { val: '15%', label: 'Exclusive Member Discounts' },
                        { val: '∞', label: 'Free Express Shipping' },
                        { val: '24/7', label: 'Dedicated Support Line' },
                    ].map((s, i) => (
                        <div key={i} className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
                            <p className="text-4xl font-black text-blue-400 mb-2">{s.val}</p>
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{s.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Reviews */}
        <section className="section-padding px-6 bg-white">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-16 text-center">Trusted by Tech Enthusiasts.</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { name: 'Aaron Liu', role: 'Tech YouTuber · 2.3M Subscribers', text: 'ElectroMart is my go-to for every product I review. Their stock is always up-to-date, prices are competitive, and delivery is remarkably fast. I genuinely recommend them to my audience.', stars: 5 },
                        { name: 'Nadia K.', role: 'Software Engineer', text: 'The RTX 5080 Ti I ordered arrived next day in perfect condition. Their tech support team also helped me diagnose a driver issue over chat in under 20 minutes. Exceptional service.', stars: 5 },
                        { name: 'Tom Fitzgerald', role: 'Home Automation Enthusiast', text: 'Built my entire smart home using ElectroMart — from Philips Hue to the Nest Hub. One platform, great prices, and the Pro membership paid for itself in 2 orders. Highly recommend.', stars: 5 },
                    ].map((r, i) => (
                        <div key={i} className="card-modern bg-slate-50 border-slate-100">
                            <div className="flex gap-1 mb-6">{Array.from({ length: r.stars }).map((_, j) => <Star key={j} size={16} className="text-amber-400" fill="currentColor" />)}</div>
                            <p className="text-slate-600 font-medium leading-relaxed italic mb-8">"{r.text}"</p>
                            <div>
                                <p className="font-black text-slate-900">{r.name}</p>
                                <p className="text-xs font-bold text-blue-500 uppercase tracking-widest mt-1">{r.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Footer */}
        <footer className="bg-slate-950 text-white px-6 pt-20 pb-10">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <div className="h-9 w-9 bg-blue-600 rounded-xl flex items-center justify-center"><Cpu size={20} /></div>
                            <span className="text-xl font-black tracking-tighter">ElectroMart</span>
                        </div>
                        <p className="text-slate-400 font-medium text-sm leading-relaxed mb-8">Your trusted destination for the latest in consumer electronics and smart technology.</p>
                        <div className="flex gap-3">
                            {[<Twitter size={18} />, <Instagram size={18} />, <Youtube size={18} />, <Linkedin size={18} />].map((icon, i) => (
                                <a key={i} href="#" className="h-10 w-10 bg-slate-800 hover:bg-blue-600 rounded-xl flex items-center justify-center transition-colors">{icon}</a>
                            ))}
                        </div>
                    </div>
                    {[
                        { title: 'Shop', links: ['Laptops', 'Smartphones', 'Audio', 'TVs', 'Gaming', 'PC Parts', 'Cameras'] },
                        { title: 'Account', links: ['My Profile', 'Orders', 'Wishlist', 'ElectroMart Pro', 'Gift Cards'] },
                        { title: 'Help', links: ['Shipping Policy', 'Returns', 'Warranty Claims', 'Track Order', 'Contact Support'] },
                    ].map((col, i) => (
                        <div key={i}>
                            <h4 className="text-xs font-black uppercase tracking-widest mb-6 text-slate-300">{col.title}</h4>
                            <ul className="space-y-3">
                                {col.links.map(l => <li key={l}><Link to="/" className="text-sm font-medium text-slate-500 hover:text-white transition-colors">{l}</Link></li>)}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">© 2026 ElectroMart Inc. The Future of Shopping.</p>
                    <div className="flex items-center gap-2 text-xs text-slate-600 font-medium"><Mail size={14} /> support@electromart.tech</div>
                </div>
            </div>
        </footer>
    </div>
);

export default Landing;

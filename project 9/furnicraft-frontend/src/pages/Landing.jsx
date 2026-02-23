import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Star, ChevronRight, Twitter, Linkedin, Instagram, Mail, ArrowRight, Truck, ShieldCheck, RefreshCw, Headphones, Package } from 'lucide-react';

const PRODUCTS = [
    { id: 1, name: 'Oslo Lounge Chair', price: 1299, original: 1799, rating: 4.9, reviews: 284, tag: 'New Arrival', img: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=400&auto=format&fit=crop', category: 'Seating' },
    { id: 2, name: 'Nordic Solid Oak Dining Table', price: 2499, original: 3100, rating: 4.8, reviews: 196, tag: 'Best Seller', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=400&auto=format&fit=crop', category: 'Tables' },
    { id: 3, name: 'Velvet Accent Sofa — Sage', price: 3199, original: 4200, rating: 4.7, reviews: 140, tag: 'Editor\'s Pick', img: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=400&auto=format&fit=crop', category: 'Sofas' },
    { id: 4, name: 'Walnut Bedside Cabinet', price: 549, original: 799, rating: 4.9, reviews: 322, tag: '30% OFF', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=400&auto=format&fit=crop', category: 'Bedroom' },
];

const Landing = () => (
    <div className="bg-stone-50 overflow-hidden">
        {/* Hero */}
        <section className="relative min-h-screen flex items-center pt-16 px-6 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-stone-100 to-amber-50/50 -z-10" />
            <div className="absolute bottom-0 right-0 w-1/2 h-full bg-[url('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center opacity-20 -z-10" />
            <div className="max-w-7xl mx-auto w-full py-24">
                <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 border border-amber-200 text-amber-800 text-xs font-black uppercase tracking-widest mb-8">
                        <Package size={12} /> New Arrivals — Summer 2026 Collection
                    </div>
                    <h1 className="text-6xl md:text-7xl font-black text-stone-900 tracking-tighter leading-[0.9] mb-8">
                        Design Your <span className="text-amber-700">Perfect</span> Living Space.
                    </h1>
                    <p className="text-xl text-stone-500 font-medium leading-relaxed mb-12">
                        FurniCraft curates the world's finest handcrafted furniture — from sustainable Scandinavian designs to bespoke luxury pieces crafted by master artisans across 30+ countries.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link to="/signup" className="btn-primary text-lg px-10 py-5 shadow-xl shadow-amber-700/20">
                            Shop New Collection <ArrowRight size={20} />
                        </Link>
                        <Link to="/products" className="btn-secondary text-lg px-10 py-5">
                            Browse Catalogue
                        </Link>
                    </div>
                    <div className="mt-12 flex gap-8">
                        {[{ n: '12,000+', l: 'Products' }, { n: '190+', l: 'Countries Ship To' }, { n: '4.9★', l: '50k+ Reviews' }].map((s, i) => (
                            <div key={i}>
                                <p className="text-2xl font-black text-stone-900">{s.n}</p>
                                <p className="text-xs font-black text-stone-400 uppercase tracking-widest">{s.l}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>

        {/* Trust Badges */}
        <section className="py-10 bg-white border-y border-stone-100 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                    { icon: <Truck className="text-amber-700" size={24} />, title: 'Free Delivery', desc: 'On all orders over $199' },
                    { icon: <RefreshCw className="text-amber-700" size={24} />, title: '60-Day Returns', desc: 'Hassle-free, no questions asked' },
                    { icon: <ShieldCheck className="text-amber-700" size={24} />, title: '5-Year Warranty', desc: 'On all solid wood furniture' },
                    { icon: <Headphones className="text-amber-700" size={24} />, title: 'Expert Styling', desc: 'Free interior design consultation' },
                ].map((b, i) => (
                    <div key={i} className="flex items-center gap-4">
                        <div className="h-12 w-12 bg-amber-50 rounded-xl flex items-center justify-center shrink-0">{b.icon}</div>
                        <div>
                            <p className="font-black text-stone-900 text-sm">{b.title}</p>
                            <p className="text-xs font-medium text-stone-400">{b.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>

        {/* Best Sellers */}
        <section className="section-padding px-6 bg-stone-50">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-end justify-between mb-16">
                    <div>
                        <h2 className="text-5xl font-black text-stone-900 tracking-tighter mb-4">Best Sellers.</h2>
                        <p className="text-stone-500 font-medium text-lg">Loved by interior designers and homeowners alike.</p>
                    </div>
                    <Link to="/products" className="btn-secondary px-8 py-4 hidden md:flex">View All Products</Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {PRODUCTS.map(p => (
                        <div key={p.id} className="group bg-white rounded-2xl overflow-hidden border border-stone-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                            <div className="aspect-square overflow-hidden relative">
                                <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute top-3 left-3 px-3 py-1 bg-amber-700 text-white text-[10px] font-black uppercase tracking-widest rounded-lg">{p.tag}</div>
                                <Link to="/shop" className="absolute top-3 right-3 h-9 w-9 bg-white rounded-xl flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-all hover:bg-rose-50">
                                    <Heart size={16} className="text-rose-400" />
                                </Link>
                            </div>
                            <div className="p-5">
                                <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2">{p.category}</p>
                                <h3 className="font-black text-stone-900 mb-3 leading-tight">{p.name}</h3>
                                <div className="flex items-center gap-2 mb-4">
                                    {Array.from({ length: 5 }).map((_, j) => <Star key={j} size={12} className="text-amber-400" fill="currentColor" />)}
                                    <span className="text-xs text-stone-400 font-bold">({p.reviews})</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <span className="text-lg font-black text-stone-900">${p.price.toLocaleString()}</span>
                                        <span className="text-sm text-stone-300 line-through ml-2">${p.original.toLocaleString()}</span>
                                    </div>
                                    <Link to="/shop" className="h-10 w-10 bg-amber-700 text-white rounded-xl flex items-center justify-center hover:bg-amber-800 transition-colors shadow-md">
                                        <ShoppingCart size={18} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Promo Banner */}
        <section className="section-padding px-6 bg-amber-900 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
            <div className="max-w-4xl mx-auto text-center relative z-10">
                <p className="text-amber-300 text-xs font-black uppercase tracking-[0.4em] mb-6">Limited Time Collection</p>
                <h2 className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-8">The Art of Handcrafted Living.</h2>
                <p className="text-amber-200 text-xl font-medium mb-12 leading-relaxed max-w-2xl mx-auto">Each FurniCraft piece is made by artisans using sustainably sourced materials. Own something that tells a story — and lasts a lifetime.</p>
                <Link to="/signup" className="inline-flex items-center gap-3 bg-white text-amber-900 font-black rounded-xl px-12 py-5 text-lg hover:bg-amber-50 transition-all">
                    Shop the Collection <ChevronRight size={20} />
                </Link>
            </div>
        </section>

        {/* Reviews */}
        <section className="section-padding px-6 bg-white">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-5xl font-black text-stone-900 tracking-tighter mb-16 text-center">What Our Customers Say.</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { name: 'Isabella M.', loc: 'London, UK', text: 'The Oslo chair is stunning in person — photos do not do it justice. The craftsmanship is extraordinary, and delivery was incredibly smooth. I\'ve now bought 6 FurniCraft pieces.', stars: 5 },
                        { name: 'Carlos R.', loc: 'Austin, TX', text: 'I redesigned my entire living room with FurniCraft. The design consultation service helped me pair pieces I would never have thought of. Results are breathtaking. My guests ask about it constantly.', stars: 5 },
                        { name: 'Yuki S.', loc: 'Tokyo, Japan', text: 'The Nordic dining table is exactly as described. Solid oak, beautiful grain, and the finish is perfect. FurniCraft ships internationally with great care — arrived in perfect condition.', stars: 5 },
                    ].map((r, i) => (
                        <div key={i} className="card-modern bg-stone-50 border-stone-100">
                            <div className="flex gap-1 mb-6">{Array.from({ length: r.stars }).map((_, j) => <Star key={j} size={16} className="text-amber-400" fill="currentColor" />)}</div>
                            <p className="text-stone-600 font-medium leading-relaxed italic mb-8">"{r.text}"</p>
                            <div>
                                <p className="font-black text-stone-900">{r.name}</p>
                                <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mt-1">{r.loc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Footer */}
        <footer className="bg-stone-900 text-white px-6 pt-20 pb-10">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <div className="h-9 w-9 bg-amber-700 rounded-xl flex items-center justify-center"><Package size={20} /></div>
                            <span className="text-xl font-black tracking-tighter">FurniCraft</span>
                        </div>
                        <p className="text-stone-400 font-medium text-sm leading-relaxed mb-8">Handcrafted furniture for the modern home. Sustainability at the core, beauty at every level.</p>
                        <div className="flex gap-3">
                            {[<Instagram size={18} />, <Twitter size={18} />, <Linkedin size={18} />].map((icon, i) => (
                                <Link key={i} to="/shop" className="h-10 w-10 bg-stone-800 hover:bg-amber-700 rounded-xl flex items-center justify-center transition-colors">{icon}</Link>
                            ))}
                        </div>
                    </div>
                    {[
                        { title: 'Shop', links: [{ label: 'All Products', to: '/shop' }, { label: 'New Arrivals', to: '/shop' }, { label: 'Best Sellers', to: '/shop' }] },
                        { title: 'Services', links: [{ label: 'Sign Up', to: '/signup' }, { label: 'Sign In', to: '/login' }, { label: 'Dashboard', to: '/dashboard' }] },
                        { title: 'Help', links: [{ label: 'Shop Now', to: '/shop' }, { label: 'Contact', to: '/signup' }, { label: 'Login', to: '/login' }] },
                    ].map((col, i) => (
                        <div key={i}>
                            <h4 className="text-xs font-black uppercase tracking-widest mb-6 text-stone-300">{col.title}</h4>
                            <ul className="space-y-3">
                                {col.links.map(l => <li key={l.label}><Link to={l.to} className="text-sm font-medium text-stone-500 hover:text-white transition-colors">{l.label}</Link></li>)}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs font-bold text-stone-600 uppercase tracking-widest">© 2026 FurniCraft Ltd. Crafted with care. Designed to last.</p>
                    <div className="flex items-center gap-2 text-xs text-stone-600 font-medium"><Mail size={14} /> hello@furnicraft.co</div>
                </div>
            </div>
        </footer>
    </div>
);

export default Landing;

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Briefcase, Star, Calendar, Clock, MapPin, Search, Filter, ChevronDown, ArrowRight } from 'lucide-react';

const CONSULTANTS = [
    { id: 1, name: 'Dr. Victoria Hayes', specialty: 'Digital Transformation', exp: 18, rating: 4.98, sessions: 342, rate: 450, tags: ['Strategy', 'IT', 'Change Mgmt'], avatar: '👩‍💼', available: true },
    { id: 2, name: 'Marcus J. Wellington', specialty: 'M&A Advisory', exp: 24, rating: 4.95, sessions: 210, rate: 750, tags: ['Finance', 'Legal', 'Valuation'], avatar: '👨‍💼', available: false },
    { id: 3, name: 'Priya Krishnamurthy', specialty: 'Growth Strategy', exp: 12, rating: 4.92, sessions: 418, rate: 320, tags: ['Marketing', 'GTM', 'SaaS'], avatar: '👩‍🏫', available: true },
    { id: 4, name: 'James O\'Brien', specialty: 'Operations & Lean', exp: 20, rating: 4.89, sessions: 287, rate: 380, tags: ['Operations', 'Supply Chain'], avatar: '🧑‍💼', available: true },
    { id: 5, name: 'Aiko Tanaka', specialty: 'ESG & Sustainability', exp: 15, rating: 4.96, sessions: 195, rate: 420, tags: ['ESG', 'Risk', 'Policy'], avatar: '👩‍🌾', available: false },
    { id: 6, name: 'Carlos Mendez', specialty: 'Tech & AI Strategy', exp: 10, rating: 4.90, sessions: 523, rate: 280, tags: ['AI', 'Tech', 'Innovation'], avatar: '👨‍🔬', available: true },
];

const Consultants = () => {
    const [search, setSearch] = useState('');
    const [showAvailable, setShowAvailable] = useState(false);

    const filtered = CONSULTANTS.filter(c => {
        const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.specialty.toLowerCase().includes(search.toLowerCase());
        const matchAvail = !showAvailable || c.available;
        return matchSearch && matchAvail;
    });

    return (
        <div className="min-h-screen overflow-x-hidden" style={{
            background: 'linear-gradient(160deg, #020810 0%, #030c18 50%, #010610 100%)',
            backgroundImage: 'radial-gradient(at 20% 20%, rgba(161,138,77,0.07) 0, transparent 50%), radial-gradient(at 80% 70%, rgba(30,58,138,0.06) 0, transparent 50%)',
        }}>
            <div className="relative z-10 max-w-7xl mx-auto p-6 md:p-12">
                <header className="mb-12">
                    <h1 className="text-2xl md:text-4xl font-black text-white tracking-tight flex items-center gap-3 mb-2">
                        <Briefcase size={32} style={{ color: '#d4af60' }} /> Expert Consultants
                    </h1>
                    <p className="font-medium" style={{ color: 'rgba(212,175,96,0.6)' }}>Engage world-class advisors. Book a session in under 60 seconds.</p>
                </header>

                {/* Controls */}
                <div className="flex flex-col sm:flex-row gap-3 mb-10">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-3" size={16} style={{ color: 'rgba(212,175,96,0.4)' }} />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search consultant or specialty..."
                            className="w-full rounded-2xl py-2.5 pl-10 pr-4 text-sm font-medium outline-none"
                            style={{ background: 'rgba(212,175,96,0.04)', border: '1px solid rgba(212,175,96,0.12)', color: 'white' }} />
                    </div>
                    <button onClick={() => setShowAvailable(v => !v)}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-black transition-all whitespace-nowrap"
                        style={{ background: showAvailable ? 'rgba(212,175,96,0.15)' : 'rgba(255,255,255,0.04)', border: `1px solid ${showAvailable ? 'rgba(212,175,96,0.4)' : 'rgba(255,255,255,0.08)'}`, color: showAvailable ? '#d4af60' : 'rgba(255,255,255,0.5)' }}>
                        <Filter size={14} /> {showAvailable ? 'Available Now ✓' : 'Show Available'}
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filtered.map((c, i) => (
                        <motion.div key={c.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                            className="p-6 md:p-8 rounded-3xl" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(212,175,96,0.08)' }}>
                            <div className="flex items-start gap-4 mb-5">
                                <div className="h-14 w-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0" style={{ background: 'rgba(212,175,96,0.08)' }}>{c.avatar}</div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-sm font-black text-white truncate">{c.name}</h3>
                                    <p className="text-xs font-bold mt-0.5" style={{ color: '#d4af60' }}>{c.specialty}</p>
                                    <div className={`inline-flex items-center gap-1 mt-1.5 text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${c.available ? '' : ''}`}
                                        style={{ background: c.available ? 'rgba(34,197,94,0.1)' : 'rgba(255,255,255,0.05)', color: c.available ? '#22c55e' : 'rgba(255,255,255,0.3)' }}>
                                        <div className={`h-1.5 w-1.5 rounded-full ${c.available ? 'bg-green-400' : 'bg-slate-600'}`} />
                                        {c.available ? 'Available' : 'Booked'}
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-xs font-bold mb-4" style={{ color: 'rgba(255,255,255,0.35)' }}>
                                <span><Star size={12} className="inline text-amber-400 mr-0.5" fill="currentColor" />{c.rating}</span>
                                <span>{c.exp}y exp</span>
                                <span>{c.sessions} sessions</span>
                            </div>
                            <div className="flex flex-wrap gap-1.5 mb-6">
                                {c.tags.map(t => (
                                    <span key={t} className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: 'rgba(212,175,96,0.07)', color: '#d4af60', border: '1px solid rgba(212,175,96,0.15)' }}>{t}</span>
                                ))}
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <span className="text-xl font-black text-white">${c.rate}</span>
                                    <span className="text-xs font-medium ml-1" style={{ color: 'rgba(255,255,255,0.3)' }}>/hr</span>
                                </div>
                                <button onClick={() => toast.success(`Booking request sent to ${c.name}!`)} disabled={!c.available}
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black text-white transition-all"
                                    style={{ background: c.available ? 'linear-gradient(135deg, #92742a, #d4af60)' : 'rgba(255,255,255,0.05)', color: c.available ? 'white' : 'rgba(255,255,255,0.2)', cursor: c.available ? 'pointer' : 'not-allowed' }}>
                                    <Calendar size={12} /> {c.available ? 'Book Now' : 'Waitlist'}
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Consultants;

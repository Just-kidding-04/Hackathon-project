import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { BookOpen, Users, Clock, Calendar, ChevronRight, MapPin, Mic, Star } from 'lucide-react';

const EVENTS = [
    { id: 1, title: 'React Summit 2026', type: 'Conference', date: 'Mar 15–17, 2026', location: 'Amsterdam, Netherlands', speaker: 'Ryan Florence', attendees: 3200, tags: ['React', 'Frontend'], emoji: '⚛️', price: 0 },
    { id: 2, title: 'ML for Educators Workshop', type: 'Workshop', date: 'Mar 22, 2026', location: 'Online (Zoom)', speaker: 'Andrew Ng', attendees: 780, tags: ['AI', 'Teaching'], emoji: '🤖', price: 29 },
    { id: 3, title: 'EduTech Innovation Forum', type: 'Summit', date: 'Apr 5–6, 2026', location: 'Singapore', speaker: 'Multiple', attendees: 1500, tags: ['EdTech', 'Strategy'], emoji: '🎓', price: 149 },
    { id: 4, title: 'Python in Education Bootcamp', type: 'Workshop', date: 'Apr 12, 2026', location: 'Online', speaker: 'Guido van Rossum', attendees: 490, tags: ['Python', 'Beginner'], emoji: '🐍', price: 49 },
    { id: 5, title: 'Open Source + Education', type: 'Hackathon', date: 'Apr 19–20, 2026', location: 'San Francisco, CA', speaker: 'Various', attendees: 860, tags: ['Open Source', 'Hackathon'], emoji: '💻', price: 0 },
    { id: 6, title: 'Inclusive Classroom Design', type: 'Webinar', date: 'May 1, 2026', location: 'Online', speaker: 'Dr. Carol Dweck', attendees: 1200, tags: ['Accessibility', 'Design'], emoji: '♿', price: 0 },
];

const TYPES = ['All', 'Conference', 'Workshop', 'Summit', 'Hackathon', 'Webinar'];

const Events = () => {
    const [type, setType] = useState('All');
    const [rsvp, setRsvp] = useState(new Set());

    const filtered = type === 'All' ? EVENTS : EVENTS.filter(e => e.type === type);

    const handleRsvp = (id, title) => {
        setRsvp(prev => new Set([...prev, id]));
        toast.success(`You're registered for "${title}"! Check your email.`);
    };

    return (
        <div className="min-h-screen overflow-x-hidden" style={{
            background: 'linear-gradient(160deg, #030b1a 0%, #050f22 50%, #020810 100%)',
            backgroundImage: 'radial-gradient(at 20% 0%, rgba(14,165,233,0.07) 0, transparent 50%), radial-gradient(at 80% 100%, rgba(139,92,246,0.06) 0, transparent 50%)',
        }}>
            <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 py-20">

                {/* Header */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-14">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-black uppercase tracking-widest"
                        style={{ background: 'rgba(14,165,233,0.1)', border: '1px solid rgba(14,165,233,0.25)', color: '#38bdf8' }}>
                        <Calendar size={12} /> Upcoming Events
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4">
                        Learn Together,<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-violet-400">Grow Together</span>
                    </h1>
                    <p className="text-lg font-medium max-w-xl" style={{ color: 'rgba(255,255,255,0.45)' }}>
                        Workshops, conferences, hackathons — connect with educators and learners worldwide.
                    </p>
                </motion.div>

                {/* Filters */}
                <div className="flex flex-wrap gap-2 mb-10">
                    {TYPES.map(t => (
                        <button key={t} onClick={() => setType(t)}
                            className="px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all"
                            style={{ background: type === t ? 'rgba(14,165,233,0.15)' : 'rgba(255,255,255,0.03)', border: `1px solid ${type === t ? 'rgba(14,165,233,0.4)' : 'rgba(255,255,255,0.06)'}`, color: type === t ? '#38bdf8' : 'rgba(255,255,255,0.4)' }}>
                            {t}
                        </button>
                    ))}
                </div>

                {/* Events list */}
                <div className="space-y-5">
                    {filtered.map((ev, i) => (
                        <motion.div key={ev.id} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                            className="flex flex-col md:flex-row gap-5 p-6 rounded-3xl"
                            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                            {/* Emoji + type */}
                            <div className="flex-shrink-0 flex flex-row md:flex-col items-center gap-3 md:gap-2 md:text-center">
                                <div className="h-14 w-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
                                    style={{ background: 'rgba(14,165,233,0.08)' }}>
                                    {ev.emoji}
                                </div>
                                <span className="text-[10px] font-black px-2.5 py-1 rounded-full whitespace-nowrap"
                                    style={{ background: 'rgba(139,92,246,0.1)', color: '#a78bfa', border: '1px solid rgba(139,92,246,0.2)' }}>
                                    {ev.type}
                                </span>
                            </div>

                            {/* Details */}
                            <div className="flex-1">
                                <h3 className="text-base font-black text-white mb-2">{ev.title}</h3>
                                <div className="flex flex-wrap gap-4 text-xs font-bold mb-3" style={{ color: 'rgba(255,255,255,0.35)' }}>
                                    <span className="flex items-center gap-1"><Calendar size={12} /> {ev.date}</span>
                                    <span className="flex items-center gap-1"><MapPin size={12} /> {ev.location}</span>
                                    <span className="flex items-center gap-1"><Mic size={12} /> {ev.speaker}</span>
                                    <span className="flex items-center gap-1"><Users size={12} /> {ev.attendees.toLocaleString()} registered</span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {ev.tags.map(t => (
                                        <span key={t} className="text-[10px] font-black px-2 py-0.5 rounded-full"
                                            style={{ background: 'rgba(14,165,233,0.08)', color: '#38bdf8', border: '1px solid rgba(14,165,233,0.15)' }}>{t}</span>
                                    ))}
                                </div>
                            </div>

                            {/* Price + CTA */}
                            <div className="flex-shrink-0 flex flex-row md:flex-col items-center gap-3 md:items-end justify-between md:justify-start">
                                <p className="text-xl font-black text-white">{ev.price === 0 ? 'FREE' : `$${ev.price}`}</p>
                                {rsvp.has(ev.id) ? (
                                    <div className="px-4 py-2 rounded-xl text-xs font-black"
                                        style={{ background: 'rgba(34,197,94,0.1)', color: '#22c55e', border: '1px solid rgba(34,197,94,0.25)' }}>
                                        ✓ Registered
                                    </div>
                                ) : (
                                    <button onClick={() => handleRsvp(ev.id, ev.title)}
                                        className="px-4 py-2 rounded-xl text-xs font-black text-white transition-all"
                                        style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)', boxShadow: '0 4px 15px rgba(14,165,233,0.2)' }}>
                                        RSVP Now <ChevronRight size={12} className="inline" />
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Events;

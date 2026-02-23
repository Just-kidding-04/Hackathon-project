import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { BookOpen, Search, Star, Clock, Users, ArrowRight, Filter, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const COURSES = [
    { id: 1, title: 'Complete React 19 Bootcamp', instructor: 'Sarah Mitchell', level: 'Beginner', duration: '32h', students: 14200, rating: 4.9, price: 89, tag: 'Frontend', emoji: '⚛️' },
    { id: 2, title: 'Python for Data Science & ML', instructor: 'Dr. Raj Patel', level: 'Intermediate', duration: '45h', students: 22100, rating: 4.8, price: 99, tag: 'Data Science', emoji: '🐍' },
    { id: 3, title: 'AWS Cloud Architect Pro', instructor: 'James Crawford', level: 'Advanced', duration: '28h', students: 8900, rating: 4.7, price: 129, tag: 'Cloud', emoji: '☁️' },
    { id: 4, title: 'Full-Stack with Next.js 14', instructor: 'Maria Santos', level: 'Intermediate', duration: '38h', students: 11600, rating: 4.9, price: 79, tag: 'Full-Stack', emoji: '🌐' },
    { id: 5, title: 'UI/UX Design Fundamentals', instructor: 'Alex Chen', level: 'Beginner', duration: '20h', students: 18400, rating: 4.8, price: 69, tag: 'Design', emoji: '🎨' },
    { id: 6, title: 'System Design Masterclass', instructor: 'Priya Sharma', level: 'Advanced', duration: '16h', students: 6300, rating: 5.0, price: 119, tag: 'Backend', emoji: '🏗️' },
];

const TAGS = ['All', 'Frontend', 'Backend', 'Data Science', 'Cloud', 'Full-Stack', 'Design'];
const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];

const Courses = () => {
    const [search, setSearch] = useState('');
    const [tag, setTag] = useState('All');
    const [level, setLevel] = useState('All');

    const filtered = COURSES.filter(c => {
        const matchTag = tag === 'All' || c.tag === tag;
        const matchLevel = level === 'All' || c.level === level;
        const matchSearch = c.title.toLowerCase().includes(search.toLowerCase());
        return matchTag && matchLevel && matchSearch;
    });

    return (
        <div className="min-h-screen overflow-x-hidden" style={{
            background: 'linear-gradient(160deg, #0d1a2e 0%, #0a1520 50%, #060e18 100%)',
            backgroundImage: 'radial-gradient(at 20% 20%, rgba(249,115,22,0.08) 0, transparent 50%), radial-gradient(at 80% 80%, rgba(14,165,233,0.06) 0, transparent 50%)',
        }}>
            <div className="relative z-10 max-w-7xl mx-auto p-6 md:p-12">
                <header className="mb-12 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-black uppercase tracking-widest"
                        style={{ background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', color: '#f97316' }}>
                        <BookOpen size={12} /> 120+ Expert-Led Courses
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4">Learn Without Limits</h1>
                    <p className="text-lg font-medium max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.5)' }}>World-class instruction from industry experts. Learn at your own pace.</p>
                </header>

                {/* Search */}
                <div className="relative max-w-lg mx-auto mb-8">
                    <Search className="absolute left-4 top-3" size={18} style={{ color: 'rgba(249,115,22,0.5)' }} />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courses..."
                        className="w-full rounded-2xl py-3 pl-12 pr-4 outline-none text-sm font-medium"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(249,115,22,0.15)', color: 'white' }} />
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-2 justify-center mb-10">
                    {TAGS.map(t => (
                        <button key={t} onClick={() => setTag(t)}
                            className="px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition-all"
                            style={{ background: tag === t ? 'rgba(249,115,22,0.15)' : 'rgba(255,255,255,0.03)', border: `1px solid ${tag === t ? 'rgba(249,115,22,0.4)' : 'rgba(255,255,255,0.06)'}`, color: tag === t ? '#f97316' : 'rgba(255,255,255,0.4)' }}>
                            {t}
                        </button>
                    ))}
                </div>

                {/* Course Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((course, i) => (
                        <motion.div key={course.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                            className="group p-6 rounded-3xl transition-all hover:-translate-y-1 duration-300"
                            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                            <div className="flex items-center justify-between mb-5">
                                <div className="text-4xl">{course.emoji}</div>
                                <span className="text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider"
                                    style={{ background: course.level === 'Beginner' ? 'rgba(34,197,94,0.12)' : course.level === 'Intermediate' ? 'rgba(249,115,22,0.12)' : 'rgba(239,68,68,0.12)', color: course.level === 'Beginner' ? '#22c55e' : course.level === 'Intermediate' ? '#f97316' : '#ef4444' }}>
                                    {course.level}
                                </span>
                            </div>
                            <h3 className="text-sm font-black text-white mb-1">{course.title}</h3>
                            <p className="text-xs font-medium mb-4" style={{ color: 'rgba(249,115,22,0.7)' }}>by {course.instructor}</p>
                            <div className="flex items-center gap-4 text-xs font-bold mb-5" style={{ color: 'rgba(255,255,255,0.35)' }}>
                                <span className="flex items-center gap-1"><Star size={12} className="text-amber-400" fill="currentColor" /> {course.rating}</span>
                                <span className="flex items-center gap-1"><Clock size={12} /> {course.duration}</span>
                                <span className="flex items-center gap-1"><Users size={12} /> {course.students.toLocaleString()}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-xl font-black text-white">${course.price}</span>
                                <button onClick={() => toast.success(`Enrolled in "${course.title}"!`)}
                                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black text-white"
                                    style={{ background: 'linear-gradient(135deg, #f97316, #0ea5e9)', boxShadow: '0 0 15px rgba(249,115,22,0.25)' }}>
                                    <Play size={12} fill="currentColor" /> Enroll
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Courses;

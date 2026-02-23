import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { BookOpen, Star, Clock, Users, Play, CheckCircle, Lock, ChevronDown } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const CURRICULUM = [
    { section: 'Getting Started', lessons: [{ title: 'Course Overview', duration: '8:24', free: true }, { title: 'Setting Up Your Environment', duration: '12:10', free: true }] },
    { section: 'Core Concepts', lessons: [{ title: 'Fundamentals Deep Dive', duration: '24:36', free: false }, { title: 'Advanced Patterns', duration: '31:08', free: false }] },
    { section: 'Real Projects', lessons: [{ title: 'Build Project #1', duration: '45:20', free: false }, { title: 'Build Project #2', duration: '52:14', free: false }] },
    { section: 'Final Section', lessons: [{ title: 'Deployment & Beyond', duration: '18:44', free: false }, { title: 'Course Summary', duration: '6:12', free: false }] },
];

const MyCourses = () => {
    const { user } = useAuth();
    const [expanded, setExpanded] = useState(0);

    const enrolled = [
        { id: 1, title: 'Complete React 19 Bootcamp', progress: 45, total: 48, next: 'Lesson 22 — useContext deep dive', emoji: '⚛️', instructor: 'Sarah Mitchell' },
        { id: 2, title: 'Python for Data Science', progress: 12, total: 64, next: 'Lesson 13 — Pandas DataFrames', emoji: '🐍', instructor: 'Dr. Raj Patel' },
    ];

    return (
        <div className="min-h-screen overflow-x-hidden pt-20" style={{
            background: 'linear-gradient(160deg, #0d1a2e 0%, #0a1520 50%, #060e18 100%)',
        }}>
            <div className="relative z-10 max-w-5xl mx-auto p-6 md:p-12">
                <header className="mb-12">
                    <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-2 mb-2">
                        <BookOpen size={28} style={{ color: '#f97316' }} /> My Learning
                    </h1>
                    <p className="font-medium" style={{ color: 'rgba(255,255,255,0.4)' }}>Continue where you left off.</p>
                </header>

                <div className="space-y-5 mb-14">
                    {enrolled.map((course, i) => (
                        <motion.div key={course.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                            className="p-6 rounded-3xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(249,115,22,0.1)' }}>
                            <div className="flex items-start gap-5">
                                <div className="text-4xl">{course.emoji}</div>
                                <div className="flex-1">
                                    <h3 className="text-base font-black text-white mb-1">{course.title}</h3>
                                    <p className="text-xs font-medium mb-3" style={{ color: 'rgba(249,115,22,0.7)' }}>by {course.instructor}</p>
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="flex-1 h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                                            <div className="h-full rounded-full transition-all" style={{ width: `${(course.progress / course.total) * 100}%`, background: 'linear-gradient(90deg, #f97316, #0ea5e9)' }} />
                                        </div>
                                        <span className="text-xs font-black whitespace-nowrap" style={{ color: '#f97316' }}>{course.progress}/{course.total} lessons</span>
                                    </div>
                                    <p className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.35)' }}>Up next: {course.next}</p>
                                </div>
                                <button onClick={() => toast.success('Resuming course!')}
                                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black text-white flex-shrink-0"
                                    style={{ background: 'linear-gradient(135deg, #f97316, #0ea5e9)' }}>
                                    <Play size={12} fill="white" /> Resume
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Sample curriculum */}
                <div>
                    <h2 className="text-lg font-black text-white mb-6">Course Curriculum Preview</h2>
                    <div className="space-y-3">
                        {CURRICULUM.map((section, i) => (
                            <div key={i} className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
                                <button onClick={() => setExpanded(expanded === i ? -1 : i)}
                                    className="w-full flex items-center justify-between p-4 text-sm font-black text-white"
                                    style={{ background: 'rgba(255,255,255,0.03)' }}>
                                    {section.section}
                                    <ChevronDown size={16} className={`transition-transform ${expanded === i ? 'rotate-180' : ''}`} style={{ color: '#f97316' }} />
                                </button>
                                {expanded === i && (
                                    <div className="px-4 pb-4 space-y-2">
                                        {section.lessons.map((lesson, j) => (
                                            <div key={j} className="flex items-center justify-between p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.02)' }}>
                                                <div className="flex items-center gap-3">
                                                    {lesson.free ? <Play size={14} style={{ color: '#f97316' }} /> : <Lock size={14} style={{ color: 'rgba(255,255,255,0.3)' }} />}
                                                    <span className="text-sm font-medium text-white">{lesson.title}</span>
                                                    {lesson.free && <span className="text-[9px] font-black px-1.5 py-0.5 rounded" style={{ background: 'rgba(249,115,22,0.15)', color: '#f97316' }}>FREE</span>}
                                                </div>
                                                <span className="text-xs font-bold" style={{ color: 'rgba(255,255,255,0.3)' }}>{lesson.duration}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MyCourses;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2, Save, FileText, Search, Leaf, Sparkles, Edit3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const SAMPLE_NOTES = [
    { id: 1, title: 'React Hooks Deep Dive', content: 'useState, useEffect, useCallback, useMemo... Learn the mental model behind hooks. Every hook call must be at the top level of your component.', tag: 'React', updatedAt: 'Today' },
    { id: 2, title: 'CSS Grid Mastery', content: 'Grid areas, auto-fill vs auto-fit, minmax function. The fr unit is key — it allocates remaining space proportionally.', tag: 'CSS', updatedAt: 'Yesterday' },
    { id: 3, title: 'Python Data Structures', content: 'Lists, Tuples, Dicts, Sets. Lists are mutable, tuples are immutable. Dict comprehensions are extremely powerful for transformations.', tag: 'Python', updatedAt: '2 days ago' },
];

const Notes = () => {
    const [notes, setNotes] = useState(SAMPLE_NOTES);
    const [activeNote, setActiveNote] = useState(null);
    const [draft, setDraft] = useState({ title: '', content: '', tag: '' });
    const [isCreating, setIsCreating] = useState(false);
    const [search, setSearch] = useState('');
    const [aiSummarizing, setAiSummarizing] = useState(false);

    const filteredNotes = notes.filter(n =>
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.content.toLowerCase().includes(search.toLowerCase())
    );

    const createNote = () => {
        setDraft({ title: 'Untitled Note', content: '', tag: 'General' });
        setActiveNote(null);
        setIsCreating(true);
    };

    const saveNote = () => {
        if (!draft.title.trim()) return toast.error('Please add a title');
        if (isCreating) {
            const newNote = { id: Date.now(), ...draft, updatedAt: 'Just now' };
            setNotes(prev => [newNote, ...prev]);
            setActiveNote(newNote);
        } else {
            setNotes(prev => prev.map(n => n.id === activeNote.id ? { ...n, ...draft, updatedAt: 'Now' } : n));
            setActiveNote(prev => ({ ...prev, ...draft }));
        }
        setIsCreating(false);
        toast.success('Note saved!');
    };

    const deleteNote = (id) => {
        setNotes(prev => prev.filter(n => n.id !== id));
        if (activeNote?.id === id) { setActiveNote(null); setIsCreating(false); }
        toast.success('Note removed');
    };

    const openNote = (note) => {
        setActiveNote(note);
        setDraft({ title: note.title, content: note.content, tag: note.tag });
        setIsCreating(false);
    };

    const aiSummarize = async () => {
        if (!draft.content.trim()) return toast.error('Write some content first');
        setAiSummarizing(true);
        await new Promise(r => setTimeout(r, 1500));
        setDraft(prev => ({
            ...prev,
            content: prev.content + '\n\n📌 AI Summary: ' + prev.content.split('.')[0] + '. Key concepts highlighted for efficient revision.'
        }));
        setAiSummarizing(false);
        toast.success('AI summary appended!');
    };

    const tagColors = { 'React': '#22c55e', 'CSS': '#84cc16', 'Python': '#10b981', 'General': '#6ee7b7', 'Math': '#34d399' };
    const tagColor = (tag) => tagColors[tag] || '#6ee7b7';

    return (
        <div className="flex h-screen overflow-hidden" style={{
            background: 'linear-gradient(135deg, #051a0a 0%, #071e10 50%, #030f06 100%)',
        }}>
            {/* Organic bg elements */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-20 right-20 w-96 h-96 rounded-full blur-3xl" style={{ background: 'rgba(34,197,94,0.04)' }} />
                <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full blur-3xl" style={{ background: 'rgba(16,185,129,0.04)' }} />
            </div>

            {/* Sidebar */}
            <div className="relative z-10 w-80 flex-shrink-0 flex flex-col border-r" style={{ borderColor: 'rgba(34,197,94,0.1)', background: 'rgba(5,26,10,0.8)', backdropFilter: 'blur(20px)' }}>
                <div className="p-6 border-b" style={{ borderColor: 'rgba(34,197,94,0.1)' }}>
                    <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-3">
                            <Link to="/dashboard" className="p-2 rounded-xl transition-all" style={{ background: 'rgba(34,197,94,0.1)', color: '#22c55e' }}>
                                <ArrowLeft size={18} />
                            </Link>
                            <div className="flex items-center gap-2">
                                <Leaf size={20} style={{ color: '#22c55e' }} />
                                <span className="text-lg font-black text-white">Study Notes</span>
                            </div>
                        </div>
                        <button onClick={createNote} className="p-2 rounded-xl transition-all" style={{ background: 'rgba(34,197,94,0.2)', color: '#22c55e' }}>
                            <Plus size={18} />
                        </button>
                    </div>
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5" size={16} style={{ color: 'rgba(34,197,94,0.5)' }} />
                        <input
                            value={search} onChange={e => setSearch(e.target.value)}
                            placeholder="Search notes..."
                            className="w-full rounded-xl py-2.5 pl-9 pr-4 text-sm font-medium outline-none transition-all"
                            style={{ background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.15)', color: '#e2f5e9' }}
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    <AnimatePresence>
                        {filteredNotes.length === 0 ? (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-16 text-center">
                                <Leaf size={32} className="mx-auto mb-3" style={{ color: 'rgba(34,197,94,0.3)' }} />
                                <p className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.3)' }}>No notes yet. Start writing!</p>
                            </motion.div>
                        ) : filteredNotes.map((note, i) => (
                            <motion.div key={note.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                                onClick={() => openNote(note)}
                                className="p-4 rounded-2xl cursor-pointer transition-all group relative"
                                style={{
                                    background: activeNote?.id === note.id ? 'rgba(34,197,94,0.12)' : 'rgba(255,255,255,0.02)',
                                    border: `1px solid ${activeNote?.id === note.id ? 'rgba(34,197,94,0.4)' : 'rgba(255,255,255,0.05)'}`,
                                }}>
                                <div className="flex items-start justify-between mb-2">
                                    <h4 className="text-sm font-bold text-white truncate flex-1">{note.title}</h4>
                                    <button onClick={e => { e.stopPropagation(); deleteNote(note.id); }}
                                        className="opacity-0 group-hover:opacity-100 p-1 rounded-lg transition-all ml-2"
                                        style={{ color: 'rgba(239,68,68,0.7)' }}>
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                                <p className="text-xs line-clamp-2 mb-3" style={{ color: 'rgba(255,255,255,0.4)' }}>{note.content}</p>
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: `${tagColor(note.tag)}18`, color: tagColor(note.tag), border: `1px solid ${tagColor(note.tag)}30` }}>{note.tag}</span>
                                    <span className="text-[10px] font-medium" style={{ color: 'rgba(255,255,255,0.25)' }}>{note.updatedAt}</span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* Main Editor */}
            <div className="relative z-10 flex-1 flex flex-col overflow-hidden">
                {activeNote || isCreating ? (
                    <>
                        <div className="flex items-center justify-between px-8 py-5 border-b" style={{ borderColor: 'rgba(34,197,94,0.1)', background: 'rgba(5,26,10,0.6)', backdropFilter: 'blur(20px)' }}>
                            <input
                                value={draft.title} onChange={e => setDraft(prev => ({ ...prev, title: e.target.value }))}
                                className="text-2xl font-black text-white bg-transparent outline-none flex-1"
                                placeholder="Note title..."
                            />
                            <div className="flex items-center gap-3">
                                <select value={draft.tag} onChange={e => setDraft(prev => ({ ...prev, tag: e.target.value }))}
                                    className="text-xs font-bold px-3 py-2 rounded-xl outline-none"
                                    style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', color: '#22c55e' }}>
                                    {['General', 'React', 'CSS', 'Python', 'Math'].map(t => <option key={t} value={t}>{t}</option>)}
                                </select>
                                <button onClick={aiSummarize} disabled={aiSummarizing}
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all disabled:opacity-50"
                                    style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', color: '#22c55e' }}>
                                    <Sparkles size={14} className={aiSummarizing ? 'animate-spin' : ''} />
                                    {aiSummarizing ? 'Summarizing...' : 'AI Summary'}
                                </button>
                                <button onClick={saveNote}
                                    className="flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-black"
                                    style={{ background: 'linear-gradient(135deg, #22c55e, #10b981)', color: '#000', boxShadow: '0 0 20px rgba(34,197,94,0.3)' }}>
                                    <Save size={14} /> Save
                                </button>
                            </div>
                        </div>
                        <textarea
                            value={draft.content} onChange={e => setDraft(prev => ({ ...prev, content: e.target.value }))}
                            className="flex-1 p-8 text-base font-medium leading-relaxed outline-none resize-none"
                            placeholder="Start writing your notes here... Use AI Summary to get a quick digest."
                            style={{ background: 'transparent', color: 'rgba(255,255,255,0.85)', caretColor: '#22c55e' }}
                        />
                        <div className="px-8 py-3 border-t text-xs font-bold" style={{ borderColor: 'rgba(34,197,94,0.1)', color: 'rgba(34,197,94,0.4)' }}>
                            {draft.content.split(/\s+/).filter(Boolean).length} words · {draft.content.length} characters
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-12">
                        <div className="p-8 rounded-3xl mb-8" style={{ background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.1)' }}>
                            <Edit3 size={48} style={{ color: 'rgba(34,197,94,0.4)' }} />
                        </div>
                        <h3 className="text-2xl font-black text-white mb-3">Your Study Notes</h3>
                        <p className="text-sm font-medium max-w-sm mb-8" style={{ color: 'rgba(255,255,255,0.4)' }}>
                            Select a note to view, or create a new one to start capturing your thoughts and insights.
                        </p>
                        <button onClick={createNote}
                            className="flex items-center gap-2 px-6 py-3 rounded-2xl font-black"
                            style={{ background: 'linear-gradient(135deg, #22c55e, #10b981)', color: '#000', boxShadow: '0 0 20px rgba(34,197,94,0.3)' }}>
                            <Plus size={18} /> New Note
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Notes;

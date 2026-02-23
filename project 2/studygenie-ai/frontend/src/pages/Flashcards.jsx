import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import { ArrowLeft, ArrowRight, RotateCcw, Zap, ChevronLeft, ChevronRight, Loader2, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const Flashcards = () => {
    const { fileId } = useParams();
    const [cards, setCards] = useState([]);
    const [currentIdx, setCurrentIdx] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [fileName, setFileName] = useState('');
    const [progress, setProgress] = useState(new Set());

    useEffect(() => {
        if (fileId) {
            fetchFileInfo();
            generateFlashcards();
        } else {
            setCards(sampleCards);
        }
    }, [fileId]);

    const sampleCards = [
        { front: "What is Machine Learning?", back: "A branch of AI that allows systems to learn and improve from experience without being explicitly programmed." },
        { front: "Define Neural Network", back: "A computing system inspired by biological neural networks, composed of interconnected nodes (neurons) that process information." },
        { front: "What is Supervised Learning?", back: "A type of ML where the model is trained on labeled data, learning to map inputs to known outputs." },
        { front: "What is Overfitting?", back: "When a model learns the training data too well including noise, resulting in poor performance on new data." },
        { front: "Define Gradient Descent", back: "An optimization algorithm used to minimize a function by iteratively moving in the direction of steepest descent." },
        { front: "What is a Loss Function?", back: "A method of evaluating how well a model's predictions match the actual outputs. Lower loss = better model." },
    ];

    const fetchFileInfo = async () => {
        try {
            const res = await api.get('/files');
            const file = res.data.find(f => f.id == fileId);
            if (file) setFileName(file.name);
        } catch (e) { }
    };

    const generateFlashcards = async () => {
        if (!fileId) return;
        setIsLoading(true);
        try {
            const res = await api.post('/ai/flashcards', { fileId });
            setCards(res.data.flashcards || sampleCards);
            setCurrentIdx(0);
            setIsFlipped(false);
            setProgress(new Set());
        } catch (error) {
            setCards(sampleCards);
            toast.info('Showing sample flashcards. Connect your document for AI-generated cards.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleNext = () => {
        if (currentIdx < cards.length - 1) {
            setIsFlipped(false);
            setTimeout(() => setCurrentIdx(prev => prev + 1), 150);
        }
    };

    const handlePrev = () => {
        if (currentIdx > 0) {
            setIsFlipped(false);
            setTimeout(() => setCurrentIdx(prev => prev - 1), 150);
        }
    };

    const markKnown = () => {
        setProgress(prev => new Set([...prev, currentIdx]));
        handleNext();
    };

    const card = cards[currentIdx];
    const knownCount = progress.size;

    return (
        <div className="min-h-screen overflow-x-hidden" style={{
            background: 'linear-gradient(135deg, #0a0014 0%, #00111a 50%, #0a0014 100%)',
            backgroundImage: 'radial-gradient(at 20% 20%, rgba(0,255,255,0.07) 0, transparent 50%), radial-gradient(at 80% 80%, rgba(255,0,255,0.07) 0, transparent 50%)',
        }}>
            {/* Cyber grid overlay */}
            <div className="fixed inset-0 pointer-events-none" style={{
                backgroundImage: 'linear-gradient(rgba(0,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.03) 1px, transparent 1px)',
                backgroundSize: '50px 50px',
            }} />

            <div className="relative z-10 max-w-5xl mx-auto p-6 md:p-12">
                {/* Header */}
                <header className="flex items-center justify-between mb-12">
                    <Link to="/dashboard" className="flex items-center gap-2 px-4 py-2.5 rounded-2xl border transition-all font-bold text-sm" style={{
                        background: 'rgba(0,255,255,0.05)', borderColor: 'rgba(0,255,255,0.2)', color: '#00ffff'
                    }}>
                        <ArrowLeft size={18} /> Back
                    </Link>
                    <div className="text-center">
                        <h1 className="text-2xl md:text-3xl font-black tracking-tight" style={{
                            background: 'linear-gradient(90deg, #00ffff, #ff00ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
                        }}>⚡ Flashcard Matrix</h1>
                        <p className="text-xs font-bold uppercase tracking-widest mt-1" style={{ color: 'rgba(0,255,255,0.5)' }}>
                            {fileName || 'Neural Recall Engine'}
                        </p>
                    </div>
                    <button onClick={generateFlashcards} disabled={isLoading || !fileId}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-2xl border font-bold text-sm transition-all disabled:opacity-40"
                        style={{ background: 'rgba(255,0,255,0.05)', borderColor: 'rgba(255,0,255,0.2)', color: '#ff00ff' }}>
                        <RotateCcw size={16} className={isLoading ? 'animate-spin' : ''} /> Regenerate
                    </button>
                </header>

                {/* Progress Bar */}
                <div className="mb-10">
                    <div className="flex justify-between text-xs font-bold mb-2" style={{ color: 'rgba(0,255,255,0.6)' }}>
                        <span>CARD {currentIdx + 1} / {cards.length}</span>
                        <span>{knownCount} KNOWN</span>
                    </div>
                    <div className="h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.05)' }}>
                        <div className="h-full rounded-full transition-all duration-500" style={{
                            width: cards.length ? `${((currentIdx + 1) / cards.length) * 100}%` : '0%',
                            background: 'linear-gradient(90deg, #00ffff, #ff00ff)'
                        }} />
                    </div>
                </div>

                {/* Card Area */}
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-40">
                        <div className="relative mb-8">
                            <Loader2 className="h-16 w-16 animate-spin" style={{ color: '#00ffff' }} />
                            <div className="absolute inset-0 blur-2xl rounded-full" style={{ background: 'rgba(0,255,255,0.2)' }} />
                        </div>
                        <p className="font-black text-lg tracking-widest uppercase" style={{ color: '#00ffff' }}>Generating Cards...</p>
                    </div>
                ) : card ? (
                    <>
                        {/* Flip Card */}
                        <div className="flex justify-center mb-10" style={{ perspective: '1200px' }}>
                            <div
                                onClick={() => setIsFlipped(f => !f)}
                                className="relative w-full max-w-2xl cursor-pointer select-none"
                                style={{ height: '360px', transformStyle: 'preserve-3d', transition: 'transform 0.6s cubic-bezier(0.4,0,0.2,1)', transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
                            >
                                {/* Front */}
                                <div className="absolute inset-0 rounded-3xl flex flex-col items-center justify-center p-10 text-center"
                                    style={{ backfaceVisibility: 'hidden', background: 'linear-gradient(135deg, rgba(0,255,255,0.08), rgba(0,0,20,0.95))', border: '1px solid rgba(0,255,255,0.3)', boxShadow: '0 0 40px rgba(0,255,255,0.1), inset 0 0 40px rgba(0,255,255,0.03)' }}>
                                    <div className="absolute top-4 left-4 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full" style={{ background: 'rgba(0,255,255,0.1)', color: '#00ffff', border: '1px solid rgba(0,255,255,0.2)' }}>QUESTION</div>
                                    <p className="text-2xl md:text-3xl font-black text-white leading-snug">{card.front}</p>
                                    <p className="mt-6 text-xs font-bold uppercase tracking-widest" style={{ color: 'rgba(0,255,255,0.4)' }}>Click to reveal answer</p>
                                </div>
                                {/* Back */}
                                <div className="absolute inset-0 rounded-3xl flex flex-col items-center justify-center p-10 text-center"
                                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', background: 'linear-gradient(135deg, rgba(255,0,255,0.08), rgba(20,0,20,0.95))', border: '1px solid rgba(255,0,255,0.3)', boxShadow: '0 0 40px rgba(255,0,255,0.1), inset 0 0 40px rgba(255,0,255,0.03)' }}>
                                    <div className="absolute top-4 left-4 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full" style={{ background: 'rgba(255,0,255,0.1)', color: '#ff00ff', border: '1px solid rgba(255,0,255,0.2)' }}>ANSWER</div>
                                    <p className="text-lg md:text-xl font-semibold leading-relaxed" style={{ color: 'rgba(255,255,255,0.9)' }}>{card.back}</p>
                                </div>
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <button onClick={handlePrev} disabled={currentIdx === 0}
                                className="flex items-center gap-2 px-6 py-3 rounded-2xl border font-bold transition-all disabled:opacity-30"
                                style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)' }}>
                                <ChevronLeft size={20} /> Prev
                            </button>
                            <button onClick={markKnown}
                                className="flex items-center gap-2 px-8 py-3 rounded-2xl font-black text-black"
                                style={{ background: 'linear-gradient(135deg, #00ffff, #00ccff)', boxShadow: '0 0 30px rgba(0,255,255,0.3)' }}>
                                <Zap size={18} /> Got It!
                            </button>
                            <button onClick={handleNext} disabled={currentIdx === cards.length - 1}
                                className="flex items-center gap-2 px-6 py-3 rounded-2xl border font-bold transition-all disabled:opacity-30"
                                style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)' }}>
                                Next <ChevronRight size={20} />
                            </button>
                        </div>

                        {/* Card Dots */}
                        <div className="flex justify-center flex-wrap gap-2 mt-8">
                            {cards.map((_, i) => (
                                <button key={i} onClick={() => { setIsFlipped(false); setCurrentIdx(i); }}
                                    className="h-2 rounded-full transition-all duration-300"
                                    style={{
                                        width: i === currentIdx ? '24px' : '8px',
                                        background: progress.has(i) ? '#00ffff' : i === currentIdx ? '#ff00ff' : 'rgba(255,255,255,0.15)'
                                    }} />
                            ))}
                        </div>
                    </>
                ) : null}

                {/* Summary when done */}
                {!isLoading && knownCount === cards.length && cards.length > 0 && (
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                        className="mt-8 p-10 rounded-3xl text-center"
                        style={{ background: 'linear-gradient(135deg, rgba(0,255,255,0.08), rgba(255,0,255,0.08))', border: '1px solid rgba(0,255,255,0.3)' }}>
                        <p className="text-4xl mb-4">⚡</p>
                        <h3 className="text-2xl font-black text-white mb-2">Deck Complete!</h3>
                        <p className="font-medium mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>You've mastered all {cards.length} cards in this session.</p>
                        <button onClick={() => { setProgress(new Set()); setCurrentIdx(0); setIsFlipped(false); }}
                            className="px-8 py-3 rounded-2xl font-black"
                            style={{ background: 'linear-gradient(135deg, #00ffff, #ff00ff)', color: '#000' }}>
                            Restart Deck
                        </button>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Flashcards;

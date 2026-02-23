import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import { ArrowLeft, Sparkles, CheckCircle2, XCircle, RefreshCw, HelpCircle, Trophy, Brain } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const QuizGenerator = () => {
    const { fileId } = useParams();
    const [quiz, setQuiz] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [answers, setAnswers] = useState({});
    const [showResults, setShowResults] = useState(false);

    useEffect(() => {
        generateQuiz();
    }, [fileId]);

    const generateQuiz = async () => {
        setIsLoading(true);
        try {
            const res = await api.post('/ai/quiz', { fileId });
            let quizData;
            try {
                quizData = typeof res.data.quiz === 'string' ? JSON.parse(res.data.quiz.match(/\[.*\]/s)[0]) : res.data.quiz;
            } catch (e) {
                toast.error('Genie returned invalid quiz data. Retrying...');
                return;
            }
            setQuiz(quizData);
            setAnswers({});
            setShowResults(false);
        } catch (error) {
            toast.error('Failed to generate study test.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleOptionSelect = (qIdx, option) => {
        if (showResults) return;
        setAnswers(prev => ({ ...prev, [qIdx]: option }));
    };

    const calculateScore = () => {
        let score = 0;
        quiz.forEach((q, i) => {
            if (answers[i] === q.correctAnswer) score++;
        });
        return score;
    };

    return (
        <div className="min-h-screen bg-[#0a0a0c] selection:bg-indigo-500/30 p-6 md:p-12 overflow-x-hidden">
            <div className="max-w-4xl mx-auto">
                <header className="flex items-center justify-between mb-16">
                    <Link to="/dashboard" className="p-3 bg-white/5 border border-white/10 rounded-2xl text-slate-400 hover:text-white transition-all flex items-center gap-3">
                        <ArrowLeft size={20} />
                        <span className="text-sm font-bold">Library</span>
                    </Link>

                    <div className="flex items-center gap-3">
                        <div className="hidden md:flex flex-col items-end mr-4">
                            <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Workspace Mode</span>
                            <span className="text-xs font-bold text-white">Advanced Assessment</span>
                        </div>
                        <button
                            onClick={generateQuiz}
                            disabled={isLoading}
                            className="flex items-center gap-2 pr-6 pl-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-sm font-bold text-slate-300 hover:bg-white/10 hover:text-white transition-all disabled:opacity-50"
                        >
                            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin text-indigo-400' : ''}`} />
                            Regenerate
                        </button>
                    </div>
                </header>

                {isLoading ? (
                    <div className="py-32 text-center relative">
                        <div className="relative inline-block mb-10">
                            <div className="absolute inset-0 bg-indigo-500/20 blur-3xl rounded-full"></div>
                            <Brain className="h-20 w-20 text-indigo-500 relative animate-pulse" />
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                className="absolute top-[-10px] left-[-10px] right-[-10px] bottom-[-10px] border-2 border-dashed border-indigo-500/30 rounded-full"
                            ></motion.div>
                        </div>
                        <h3 className="text-3xl font-black text-white mb-4 tracking-tight">AI Assessment in Progress</h3>
                        <p className="text-slate-500 font-medium max-w-sm mx-auto leading-relaxed">Genie is analyzing document semantics to generate challenging questions.</p>
                    </div>
                ) : quiz ? (
                    <div className="space-y-10 pb-20">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-12 glass-card border-indigo-500/20 text-center relative overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-rose-500"></div>
                            <Sparkles className="h-10 w-10 text-indigo-400 mx-auto mb-6" />
                            <h2 className="text-4xl font-black text-white mb-3 tracking-tight">Intelligent Quiz Center</h2>
                            <p className="text-slate-400 font-medium italic">"Real learning happens when you test your limits."</p>
                        </motion.div>

                        {quiz.map((q, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="p-10 glass-card group hover:border-white/20 transition-all duration-500"
                            >
                                <div className="flex items-center justify-between mb-8">
                                    <span className="px-4 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-black text-indigo-400 uppercase tracking-widest">Question {i + 1}</span>
                                    <HelpCircle size={18} className="text-slate-700" />
                                </div>
                                <h4 className="text-xl font-bold text-white mb-10 leading-snug">
                                    {q.question}
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {q.options.map((opt, optIdx) => {
                                        const isSelected = answers[i] === opt;
                                        const isCorrect = opt === q.correctAnswer;
                                        const isWrong = isSelected && !isCorrect;

                                        let styles = "bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:border-indigo-500/50";
                                        if (showResults) {
                                            if (isCorrect) styles = "bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.1)]";
                                            else if (isWrong) styles = "bg-rose-500/10 border-rose-500 text-rose-400";
                                            else styles = "bg-white/5 border-white/5 text-slate-600 opacity-40";
                                        } else if (isSelected) {
                                            styles = "bg-indigo-600/10 border-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.1)]";
                                        }

                                        return (
                                            <button
                                                key={optIdx}
                                                onClick={() => handleOptionSelect(i, opt)}
                                                className={`text-left p-6 rounded-2xl border-2 transition-all font-bold text-sm flex items-center justify-between group ${styles}`}
                                            >
                                                <span>{opt}</span>
                                                {showResults && isCorrect && <CheckCircle2 className="h-5 w-5 shrink-0" />}
                                                {showResults && isWrong && <XCircle className="h-5 w-5 shrink-0" />}
                                            </button>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        ))}

                        {!showResults ? (
                            <button
                                onClick={() => setShowResults(true)}
                                disabled={Object.keys(answers).length < quiz.length}
                                className="w-full btn-premium py-6 md:text-xl shadow-2xl shadow-indigo-600/40 sticky bottom-10 z-20 group"
                            >
                                <div className="flex items-center justify-center gap-3">
                                    Validate Assessment <ArrowLeft className="rotate-180 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </button>
                        ) : (
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="p-16 glass-card bg-indigo-600/5 border-indigo-500/30 text-center relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent"></div>
                                <Trophy className="h-20 w-20 text-amber-400 mx-auto mb-8 drop-shadow-[0_0_20px_rgba(251,191,36,0.3)]" />
                                <h3 className="text-5xl font-black text-white mb-4 tracking-tighter">
                                    Final Score: {calculateScore()} / {quiz.length}
                                </h3>
                                <div className="w-24 h-1 bg-indigo-600 mx-auto mb-6 rounded-full"></div>
                                <p className="text-xl text-slate-400 mb-10 font-medium italic">
                                    {calculateScore() === quiz.length ? "Absolute Master! Your focus is unmatched." : "Valuable learning attempt. Progress is inevitable."}
                                </p>
                                <button
                                    onClick={generateQuiz}
                                    className="px-10 py-4 bg-white/5 border border-white/10 hover:bg-indigo-600 hover:border-indigo-600 text-white font-bold rounded-2xl transition-all shadow-xl"
                                >
                                    Start New Session
                                </button>
                            </motion.div>
                        )}
                    </div>
                ) : null}
            </div>
        </div>
    );
};

export default QuizGenerator;

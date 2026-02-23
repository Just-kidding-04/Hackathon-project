import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Rocket, ArrowRight, Play, TrendingUp, Star, Check, X, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const PITCH_DECK_STEPS = [
    { step: 1, title: 'Problem & Solution', content: 'Rift helps remote teams coordinate async tasks better than Slack or email.' },
    { step: 2, title: 'Market Size', content: '$45B addressable market. 12M remote teams globally by 2026.' },
    { step: 3, title: 'Traction', content: '2,400 beta users. 68% weekly retention. $14k MRR after 3 months.' },
    { step: 4, title: 'Business Model', content: '$29/team/month. No credit card free trial. Land and expand within orgs.' },
    { step: 5, title: 'Ask', content: 'Raising $1.2M pre-seed at $6M cap. 18-month runway for product-market fit.' },
];

const PitchBuilder = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [editedSteps, setEditedSteps] = useState(PITCH_DECK_STEPS.map(s => s.content));
    const [isGenerating, setIsGenerating] = useState(false);

    const generate = () => {
        setIsGenerating(true);
        setTimeout(() => {
            setIsGenerating(false);
            toast.success('AI pitch feedback generated! Your deck scores 87/100.');
        }, 2500);
    };

    return (
        <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #0d0005 0%, #1a0010 50%, #0d0005 100%)' }}>
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-80" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(225,29,72,0.08) 0, transparent 70%)' }} />
            </div>
            <div className="relative z-10 max-w-5xl mx-auto p-6 md:p-12">
                <header className="flex items-center justify-between mb-12">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-2">
                            <Rocket size={28} style={{ color: '#f43f5e' }} /> Pitch Builder
                        </h1>
                        <p className="text-xs font-bold uppercase tracking-widest mt-1" style={{ color: 'rgba(244,63,94,0.5)' }}>Build your perfect funding pitch</p>
                    </div>
                    <button onClick={generate} disabled={isGenerating}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-2xl font-black text-sm text-white"
                        style={{ background: 'linear-gradient(135deg, #e11d48, #9333ea)', boxShadow: '0 0 25px rgba(225,29,72,0.35)' }}>
                        {isGenerating ? '✨ Analyzing...' : '✨ AI Score My Pitch'}
                    </button>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Steps nav */}
                    <div className="lg:col-span-1 space-y-2">
                        {PITCH_DECK_STEPS.map((s, i) => (
                            <button key={i} onClick={() => setCurrentStep(i)}
                                className="w-full text-left p-4 rounded-2xl transition-all"
                                style={{ background: currentStep === i ? 'rgba(244,63,94,0.12)' : 'rgba(255,255,255,0.02)', border: `1px solid ${currentStep === i ? 'rgba(244,63,94,0.35)' : 'rgba(255,255,255,0.06)'}` }}>
                                <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: currentStep === i ? '#f43f5e' : 'rgba(255,255,255,0.3)' }}>Slide {s.step}</span>
                                <p className="text-sm font-bold mt-1" style={{ color: currentStep === i ? 'white' : 'rgba(255,255,255,0.5)' }}>{s.title}</p>
                            </button>
                        ))}
                    </div>

                    {/* Editor */}
                    <div className="lg:col-span-2 p-8 rounded-3xl" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(244,63,94,0.1)' }}>
                        <h3 className="text-lg font-black text-white mb-2">{PITCH_DECK_STEPS[currentStep].title}</h3>
                        <p className="text-xs font-bold mb-4 uppercase tracking-widest" style={{ color: 'rgba(244,63,94,0.6)' }}>Slide {currentStep + 1} of {PITCH_DECK_STEPS.length}</p>
                        <textarea value={editedSteps[currentStep]}
                            onChange={e => { const copy = [...editedSteps]; copy[currentStep] = e.target.value; setEditedSteps(copy); }}
                            className="w-full h-40 rounded-2xl p-4 text-sm font-medium outline-none resize-none"
                            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(244,63,94,0.1)', color: 'white' }}
                        />
                        <div className="flex justify-between mt-6">
                            <button onClick={() => setCurrentStep(s => Math.max(0, s - 1))} className="px-4 py-2 rounded-xl text-sm font-bold" style={{ color: 'rgba(255,255,255,0.4)', border: '1px solid rgba(255,255,255,0.08)' }}>← Previous</button>
                            {currentStep < PITCH_DECK_STEPS.length - 1
                                ? <button onClick={() => setCurrentStep(s => s + 1)} className="px-5 py-2 rounded-xl text-sm font-black text-white" style={{ background: 'rgba(244,63,94,0.15)', border: '1px solid rgba(244,63,94,0.3)' }}>Next Slide →</button>
                                : <button onClick={() => toast.success('Pitch deck complete! Share link generated.')} className="px-5 py-2 rounded-xl text-sm font-black text-white" style={{ background: 'linear-gradient(135deg, #e11d48, #9333ea)' }}>Finish & Share 🚀</button>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PitchBuilder;

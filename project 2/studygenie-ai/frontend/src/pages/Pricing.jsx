import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, X, Zap, Crown, Sparkles, ArrowRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const PLANS = [
    {
        name: 'Free', price: { monthly: 0, yearly: 0 }, icon: <Sparkles size={24} />,
        color: 'rgba(148,163,184,1)', gradient: 'linear-gradient(135deg, rgba(100,116,139,0.2), rgba(71,85,105,0.1))',
        border: 'rgba(100,116,139,0.3)',
        features: [
            { text: '5 document uploads/month', included: true },
            { text: 'AI Chat (10 messages/day)', included: true },
            { text: 'Basic quiz generation', included: true },
            { text: 'Community access', included: true },
            { text: 'Unlimited flashcards', included: false },
            { text: 'Advanced roadmaps', included: false },
            { text: 'Priority AI response', included: false },
            { text: 'Export & download', included: false },
        ]
    },
    {
        name: 'Pro', price: { monthly: 12, yearly: 9 }, icon: <Zap size={24} />, popular: true,
        color: 'rgba(167,139,250,1)', gradient: 'linear-gradient(135deg, rgba(109,40,217,0.25), rgba(124,58,237,0.15))',
        border: 'rgba(139,92,246,0.5)',
        features: [
            { text: 'Unlimited document uploads', included: true },
            { text: 'Unlimited AI Chat', included: true },
            { text: 'Advanced quiz generation', included: true },
            { text: 'Community + groups', included: true },
            { text: 'Unlimited flashcards', included: true },
            { text: 'AI Learning roadmaps', included: true },
            { text: 'Priority AI response', included: false },
            { text: 'Export & download', included: false },
        ]
    },
    {
        name: 'Elite', price: { monthly: 29, yearly: 22 }, icon: <Crown size={24} />,
        color: 'rgba(251,191,36,1)', gradient: 'linear-gradient(135deg, rgba(161,98,7,0.2), rgba(234,179,8,0.1))',
        border: 'rgba(234,179,8,0.4)',
        features: [
            { text: 'Everything in Pro', included: true },
            { text: 'GPT-4 powered AI', included: true },
            { text: 'Priority AI response', included: true },
            { text: 'Export & download', included: true },
            { text: 'Custom study plans', included: true },
            { text: 'Team collaboration', included: true },
            { text: 'Analytics dashboard', included: true },
            { text: 'Dedicated support', included: true },
        ]
    }
];

const Pricing = () => {
    const [isYearly, setIsYearly] = useState(false);

    return (
        <div className="min-h-screen overflow-x-hidden" style={{
            background: 'linear-gradient(160deg, #0d0019 0%, #120020 50%, #0a0015 100%)',
            backgroundImage: 'radial-gradient(at 50% 0%, rgba(109,40,217,0.15) 0, transparent 60%), radial-gradient(at 80% 80%, rgba(124,58,237,0.08) 0, transparent 50%)',
        }}>
            {/* Glow orbs */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-80" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(124,58,237,0.12) 0, transparent 70%)' }} />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-6 py-16 md:py-24">
                {/* Back */}
                <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold mb-12 transition-all"
                    style={{ color: 'rgba(167,139,250,0.7)' }}>
                    <ArrowRight size={16} className="rotate-180" /> Back to home
                </Link>

                {/* Hero */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-black uppercase tracking-widest"
                        style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(167,139,250,0.2)', color: '#a78bfa' }}>
                        <Star size={12} /> Simple, Transparent Pricing
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-5 tracking-tighter">
                        Invest in Your <span style={{ background: 'linear-gradient(90deg, #a78bfa, #c084fc, #e879f9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Learning</span>
                    </h1>
                    <p className="text-lg font-medium max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.5)' }}>
                        Start free, upgrade when you're ready. Cancel anytime.
                    </p>

                    {/* Toggle */}
                    <div className="flex items-center justify-center gap-4 mt-8">
                        <span className="text-sm font-bold" style={{ color: isYearly ? 'rgba(255,255,255,0.4)' : 'white' }}>Monthly</span>
                        <button onClick={() => setIsYearly(v => !v)}
                            className="relative w-14 h-7 rounded-full transition-all"
                            style={{ background: isYearly ? 'linear-gradient(135deg, #7c3aed, #a21caf)' : 'rgba(255,255,255,0.1)' }}>
                            <div className="absolute top-1 w-5 h-5 rounded-full bg-white transition-all"
                                style={{ left: isYearly ? '30px' : '4px', boxShadow: '0 2px 8px rgba(0,0,0,0.3)' }} />
                        </button>
                        <span className="text-sm font-bold flex items-center gap-2" style={{ color: isYearly ? 'white' : 'rgba(255,255,255,0.4)' }}>
                            Yearly
                            {isYearly && <span className="text-[10px] font-black px-2 py-0.5 rounded-full" style={{ background: 'rgba(124,58,237,0.2)', color: '#a78bfa', border: '1px solid rgba(167,139,250,0.3)' }}>Save 25%</span>}
                        </span>
                    </div>
                </div>

                {/* Plans */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {PLANS.map((plan, i) => (
                        <motion.div key={plan.name} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                            className="relative p-8 rounded-3xl flex flex-col"
                            style={{ background: plan.gradient, border: `1px solid ${plan.border}`, boxShadow: plan.popular ? `0 0 40px ${plan.color}18` : 'none' }}>
                            {plan.popular && (
                                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full"
                                    style={{ background: 'linear-gradient(135deg, #7c3aed, #a21caf)', color: 'white', boxShadow: '0 0 20px rgba(124,58,237,0.4)' }}>
                                    Most Popular
                                </div>
                            )}
                            <div className="flex items-center gap-3 mb-6" style={{ color: plan.color }}>
                                {plan.icon}
                                <span className="text-xl font-black text-white">{plan.name}</span>
                            </div>
                            <div className="mb-8">
                                <div className="flex items-end gap-1">
                                    <span className="text-5xl font-black text-white">${isYearly ? plan.price.yearly : plan.price.monthly}</span>
                                    {plan.price.monthly > 0 && <span className="text-sm font-bold mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>/mo</span>}
                                </div>
                                {isYearly && plan.price.monthly > 0 && (
                                    <p className="text-xs font-medium mt-1" style={{ color: 'rgba(255,255,255,0.3)' }}>Billed as ${plan.price.yearly * 12}/year</p>
                                )}
                            </div>
                            <ul className="space-y-3 mb-8 flex-1">
                                {plan.features.map((feat, fi) => (
                                    <li key={fi} className="flex items-center gap-3 text-sm font-medium"
                                        style={{ color: feat.included ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.25)' }}>
                                        {feat.included
                                            ? <Check size={15} style={{ color: plan.color, flexShrink: 0 }} />
                                            : <X size={15} style={{ flexShrink: 0 }} />}
                                        {feat.text}
                                    </li>
                                ))}
                            </ul>
                            <button onClick={() => toast.success(`${plan.name} plan selected!`)}
                                className="w-full py-3.5 rounded-2xl font-black text-sm transition-all active:scale-95"
                                style={{
                                    background: plan.popular ? 'linear-gradient(135deg, #7c3aed, #a21caf)' : `${plan.color}15`,
                                    color: plan.popular ? 'white' : plan.color,
                                    border: `1px solid ${plan.border}`,
                                    boxShadow: plan.popular ? '0 0 25px rgba(124,58,237,0.3)' : 'none',
                                }}>
                                {plan.price.monthly === 0 ? 'Get Started Free' : `Choose ${plan.name}`}
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* FAQ */}
                <div className="mt-20 text-center">
                    <p className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.4)' }}>
                        Questions? <Link to="/community" className="font-black" style={{ color: '#a78bfa' }}>Ask in our community</Link> or <span className="font-black cursor-pointer" style={{ color: '#a78bfa' }} onClick={() => toast.info('Support chat coming soon!')}>chat with us</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Pricing;

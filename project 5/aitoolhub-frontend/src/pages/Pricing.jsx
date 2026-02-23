import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Check, X, Zap, Shield, Star } from 'lucide-react';

const PLANS = [
    {
        name: 'Starter',
        price: 0,
        period: 'forever',
        desc: 'For indie makers and hobby projects',
        color: '#64748b',
        features: [
            { text: '5 AI tools per day', included: true },
            { text: '3 favorites saved', included: true },
            { text: 'Basic tool ratings', included: true },
            { text: 'Community access', included: true },
            { text: 'API keys (personal use)', included: false },
            { text: 'Team collections', included: false },
            { text: 'Priority support', included: false },
            { text: 'Early access to new tools', included: false },
        ],
        cta: 'Get Started Free',
    },
    {
        name: 'Pro',
        price: 19,
        period: 'month',
        desc: 'For professionals and power users',
        color: '#6366f1',
        popular: true,
        features: [
            { text: 'Unlimited AI tools', included: true },
            { text: 'Unlimited favorites', included: true },
            { text: 'Advanced tool analytics', included: true },
            { text: 'Community access', included: true },
            { text: 'API keys (commercial use)', included: true },
            { text: 'Team collections (up to 5)', included: true },
            { text: 'Priority support', included: false },
            { text: 'Early access to new tools', included: false },
        ],
        cta: 'Start Pro Trial',
    },
    {
        name: 'Team',
        price: 49,
        period: 'month',
        desc: 'For agencies and growing teams',
        color: '#8b5cf6',
        features: [
            { text: 'Unlimited AI tools', included: true },
            { text: 'Unlimited favorites', included: true },
            { text: 'Custom tool analytics', included: true },
            { text: 'Private community', included: true },
            { text: 'API keys (team-wide)', included: true },
            { text: 'Unlimited team collections', included: true },
            { text: '24/7 priority support', included: true },
            { text: 'Early access to new tools', included: true },
        ],
        cta: 'Start Team Trial',
    },
];

const Pricing = () => {
    const [annual, setAnnual] = useState(false);

    const price = (p) => annual ? Math.round(p * 0.8) : p;

    return (
        <div className="min-h-screen overflow-x-hidden" style={{
            background: 'linear-gradient(160deg, #09090f 0%, #0f0a2e 50%, #09090f 100%)',
            backgroundImage: 'radial-gradient(at 50% 0%, rgba(99,102,241,0.1) 0, transparent 60%)',
        }}>
            <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 pt-20 pb-24">

                {/* Header */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-black uppercase tracking-widest"
                        style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.25)', color: '#818cf8' }}>
                        <Zap size={12} /> Simple, Transparent Pricing
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4">
                        Find Your Perfect Plan
                    </h1>
                    <p className="text-lg font-medium mb-8" style={{ color: 'rgba(255,255,255,0.45)' }}>
                        Start free, scale as you grow. No hidden fees.
                    </p>
                    {/* Toggle */}
                    <div className="inline-flex items-center gap-3 p-1.5 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                        <button onClick={() => setAnnual(false)} className="px-5 py-2 rounded-xl text-sm font-black transition-all"
                            style={{ background: !annual ? '#6366f1' : 'transparent', color: !annual ? 'white' : 'rgba(255,255,255,0.4)' }}>
                            Monthly
                        </button>
                        <button onClick={() => setAnnual(true)} className="px-5 py-2 rounded-xl text-sm font-black transition-all flex items-center gap-2"
                            style={{ background: annual ? '#6366f1' : 'transparent', color: annual ? 'white' : 'rgba(255,255,255,0.4)' }}>
                            Annual
                            <span className="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-emerald-500 text-black">-20%</span>
                        </button>
                    </div>
                </motion.div>

                {/* Plans */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {PLANS.map((plan, i) => (
                        <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                            className="relative p-7 rounded-3xl flex flex-col"
                            style={{
                                background: plan.popular ? 'rgba(99,102,241,0.08)' : 'rgba(255,255,255,0.025)',
                                border: `1px solid ${plan.popular ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.07)'}`,
                            }}>
                            {plan.popular && (
                                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-white"
                                    style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
                                    ✦ Most Popular
                                </div>
                            )}
                            <div className="h-1 w-12 rounded-full mb-6" style={{ background: plan.color }} />
                            <h3 className="text-lg font-black text-white">{plan.name}</h3>
                            <p className="text-xs font-medium mt-1 mb-6" style={{ color: 'rgba(255,255,255,0.4)' }}>{plan.desc}</p>
                            <div className="mb-8">
                                <span className="text-4xl font-black text-white">${price(plan.price)}</span>
                                {plan.price > 0 && <span className="text-sm font-medium ml-1" style={{ color: 'rgba(255,255,255,0.35)' }}>/{plan.period}</span>}
                                {plan.price === 0 && <span className="text-sm font-medium ml-1" style={{ color: 'rgba(255,255,255,0.35)' }}> free</span>}
                            </div>
                            <ul className="space-y-3 mb-8 flex-1">
                                {plan.features.map((f, fi) => (
                                    <li key={fi} className="flex items-center gap-2.5 text-sm font-medium"
                                        style={{ color: f.included ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.2)', textDecoration: f.included ? 'none' : 'line-through' }}>
                                        {f.included
                                            ? <Check size={14} style={{ color: plan.color }} />
                                            : <X size={14} className="text-slate-700" />}
                                        {f.text}
                                    </li>
                                ))}
                            </ul>
                            <button onClick={() => toast.success(`${plan.name} plan selected!`)}
                                className="w-full py-3.5 rounded-2xl font-black text-sm transition-all"
                                style={{
                                    background: plan.popular ? `linear-gradient(135deg, ${plan.color}, #8b5cf6)` : 'rgba(255,255,255,0.06)',
                                    color: plan.popular ? 'white' : 'rgba(255,255,255,0.5)',
                                    border: plan.popular ? 'none' : '1px solid rgba(255,255,255,0.08)',
                                    boxShadow: plan.popular ? `0 0 25px ${plan.color}40` : 'none',
                                }}>
                                {plan.cta}
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* FAQ teaser */}
                <div className="mt-16 flex items-center justify-center gap-2 text-sm font-medium" style={{ color: 'rgba(255,255,255,0.4)' }}>
                    <Shield size={16} className="text-indigo-400" />
                    All plans include 14-day free trial · No credit card required · Cancel anytime
                </div>
            </div>
        </div>
    );
};

export default Pricing;

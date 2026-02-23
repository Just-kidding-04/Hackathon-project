import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [showPwd, setShowPwd] = useState(false);
    const { login, signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.email || !form.password) return toast.error('All fields required.');
        if (isLogin) { login(form); toast.success('Welcome back, learner!'); }
        else { if (!form.name) return toast.error('Name required.'); signup(form); toast.success('Your journey begins now!'); }
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-indigo-50 flex items-center justify-center px-6 py-16">
            <div className="bg-white rounded-[2.5rem] p-10 w-full max-w-md shadow-2xl border border-violet-100">
                <div className="text-center mb-10">
                    <div className="h-14 w-14 bg-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-4"><BookOpen size={28} className="text-white" /></div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tighter">{isLogin ? 'Welcome Back' : 'Join LearnSphere'}</h1>
                    <p className="text-slate-500 font-medium mt-2">{isLogin ? 'Continue your learning journey' : 'Start learning for free today'}</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLogin && (
                        <div>
                            <label className="text-xs font-black uppercase tracking-widest text-slate-500 block mb-2">Full Name</label>
                            <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your Name" className="w-full border border-slate-200 rounded-xl p-4 focus:outline-none focus:border-violet-500 font-medium text-slate-900" />
                        </div>
                    )}
                    <div>
                        <label className="text-xs font-black uppercase tracking-widest text-slate-500 block mb-2">Email</label>
                        <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" className="w-full border border-slate-200 rounded-xl p-4 focus:outline-none focus:border-violet-500 font-medium text-slate-900" />
                    </div>
                    <div>
                        <label className="text-xs font-black uppercase tracking-widest text-slate-500 block mb-2">Password</label>
                        <div className="relative">
                            <input type={showPwd ? 'text' : 'password'} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="••••••••" className="w-full border border-slate-200 rounded-xl p-4 focus:outline-none focus:border-violet-500 font-medium text-slate-900 pr-12" />
                            <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">{showPwd ? <EyeOff size={18} /> : <Eye size={18} />}</button>
                        </div>
                    </div>
                    <button type="submit" className="w-full btn-primary justify-center py-4 mt-2">{isLogin ? 'Sign In' : 'Create Free Account'}</button>
                </form>
                <p className="text-center text-sm text-slate-500 font-medium mt-8">
                    {isLogin ? "Don't have an account? " : 'Already on LearnSphere? '}
                    <button onClick={() => setIsLogin(!isLogin)} className="text-violet-600 font-black hover:underline">{isLogin ? 'Sign up free' : 'Sign in'}</button>
                </p>
            </div>
        </div>
    );
};

export default Auth;

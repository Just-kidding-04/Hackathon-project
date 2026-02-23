import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Cpu, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [showPwd, setShowPwd] = useState(false);
    const { login, signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.email || !form.password) return toast.error('Please fill all fields.');
        if (isLogin) { login(form); toast.success('Logged in. Welcome back!'); }
        else { if (!form.name) return toast.error('Name required.'); signup(form); toast.success('Account created! Happy shopping.'); }
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center px-6 py-16">
            <div className="bg-slate-800 rounded-2xl p-10 w-full max-w-md shadow-2xl border border-slate-700">
                <div className="text-center mb-10">
                    <div className="h-14 w-14 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4"><Cpu size={28} className="text-white" /></div>
                    <h1 className="text-3xl font-black text-white tracking-tighter">{isLogin ? 'Sign In' : 'Create Account'}</h1>
                    <p className="text-slate-400 font-medium mt-2">{isLogin ? 'Access your ElectroMart account' : 'Join 4M+ tech shoppers today'}</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLogin && (
                        <div>
                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 block mb-2">Full Name</label>
                            <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your Name" className="w-full border border-slate-600 bg-slate-700 rounded-xl p-4 focus:outline-none focus:border-blue-500 font-medium text-white placeholder-slate-500" />
                        </div>
                    )}
                    <div>
                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 block mb-2">Email</label>
                        <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" className="w-full border border-slate-600 bg-slate-700 rounded-xl p-4 focus:outline-none focus:border-blue-500 font-medium text-white placeholder-slate-500" />
                    </div>
                    <div>
                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 block mb-2">Password</label>
                        <div className="relative">
                            <input type={showPwd ? 'text' : 'password'} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="••••••••" className="w-full border border-slate-600 bg-slate-700 rounded-xl p-4 focus:outline-none focus:border-blue-500 font-medium text-white placeholder-slate-500 pr-12" />
                            <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">{showPwd ? <EyeOff size={18} /> : <Eye size={18} />}</button>
                        </div>
                    </div>
                    <button type="submit" className="w-full btn-primary justify-center py-4 mt-2">{isLogin ? 'Sign In' : 'Create Account'}</button>
                </form>
                <p className="text-center text-sm text-slate-500 font-medium mt-8">
                    {isLogin ? "New to ElectroMart? " : 'Have an account? '}
                    <button onClick={() => setIsLogin(!isLogin)} className="text-blue-400 font-black hover:underline">{isLogin ? 'Sign up free' : 'Sign in'}</button>
                </p>
            </div>
        </div>
    );
};

export default Auth;

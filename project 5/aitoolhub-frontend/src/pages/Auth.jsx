import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Cpu, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

const Auth = ({ type }) => {
    const isLogin = type === 'login';
    const { login, signup } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        const res = isLogin ? login(formData) : signup(formData);

        if (res.success) {
            toast.success(isLogin ? 'Welcome back to AIToolHub!' : 'Welcome to the future of AI tools!');
            navigate('/dashboard');
        } else {
            toast.error('Authentication failed. Check your credentials.');
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-[440px]"
            >
                <div className="bg-white border border-slate-200 shadow-xl rounded-[2rem] p-10 overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-cyan-400"></div>

                    <div className="text-center mb-10">
                        <div className="inline-flex p-3 bg-indigo-600 rounded-2xl mb-4 shadow-lg shadow-indigo-600/20">
                            <Cpu className="h-6 w-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-slate-900 mb-2">
                            {isLogin ? 'Sign In' : 'Join AIToolHub'}
                        </h1>
                        <p className="text-slate-500 text-sm font-medium">
                            {isLogin ? 'Access your favorites and tools.' : 'Explore and contribute to the AI ecosystem.'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {!isLogin && (
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 ml-1">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                    <input
                                        required
                                        type="text"
                                        placeholder="Tech Enthusiast"
                                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-10 text-sm outline-none focus:border-indigo-500 focus:bg-white transition-all"
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-500 ml-1">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                <input
                                    required
                                    type="email"
                                    placeholder="hello@example.com"
                                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-10 text-sm outline-none focus:border-indigo-500 focus:bg-white transition-all"
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-500 ml-1">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                <input
                                    required
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-10 text-sm outline-none focus:border-indigo-500 focus:bg-white transition-all"
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        <button className="w-full bg-indigo-600 text-white font-bold py-3.5 rounded-2xl mt-6 shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2">
                            {isLogin ? 'Sign In' : 'Create Account'} <ArrowRight size={18} />
                        </button>
                    </form>
                </div>

                <p className="text-center mt-6 text-sm font-medium text-slate-500">
                    {isLogin ? "New here?" : "Already joined?"}
                    <Link to={isLogin ? "/signup" : "/login"} className="ml-2 text-indigo-600 font-bold hover:underline">
                        {isLogin ? 'Create Account' : 'Sign In'}
                    </Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Auth;

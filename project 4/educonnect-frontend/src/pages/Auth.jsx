import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { GraduationCap, Mail, Lock, User, ArrowRight } from 'lucide-react';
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
            toast.success(isLogin ? 'Welcome back!' : 'Account created successfully!');
            navigate('/dashboard');
        } else {
            toast.error(res.message || 'Authentication failed');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-white p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-50 rounded-full blur-[100px] -z-10 opacity-50 translate-x-1/2 -translate-y-1/2"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md"
            >
                <div className="text-center mb-8">
                    <div className="inline-flex p-3 bg-indigo-600 rounded-2xl mb-4">
                        <GraduationCap className="h-6 w-6 text-white" />
                    </div>
                    <h1 className="text-3xl font-black text-slate-900 mb-2">
                        {isLogin ? 'Sign In to EduConnect' : 'Create Student Account'}
                    </h1>
                    <p className="text-slate-500 font-medium">
                        {isLogin ? "Welcome back, scholar!" : "Join the top academic network."}
                    </p>
                </div>

                <div className="glass-card p-8 border-slate-100 shadow-2xl shadow-indigo-600/5">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {!isLogin && (
                            <div>
                                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input
                                        required
                                        type="text"
                                        className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-indigo-500 transition-all font-medium"
                                        placeholder="John Doe"
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                            </div>
                        )}

                        <div>
                            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    required
                                    type="email"
                                    className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-indigo-500 transition-all font-medium"
                                    placeholder="scholar@university.edu"
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    required
                                    type="password"
                                    className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-indigo-500 transition-all font-medium"
                                    placeholder="••••••••"
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        <button className="btn-primary w-full py-4 mt-8 justify-center">
                            {isLogin ? 'Sign In Now' : 'Create Academic Profile'}
                            <ArrowRight size={18} />
                        </button>
                    </form>
                </div>

                <p className="text-center mt-8 text-sm font-bold text-slate-400">
                    {isLogin ? "New to the network?" : "Already have an account?"}
                    <Link to={isLogin ? "/signup" : "/login"} className="ml-2 text-indigo-600 hover:text-indigo-700 underline underline-offset-4">
                        {isLogin ? "Sign Up Free" : "Sign In Here"}
                    </Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Auth;

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Send, Globe, Phone, MapPin, Loader2, CheckCircle2 } from 'lucide-react';
import api from '../utils/api';
import { toast } from 'sonner';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', contactType: 'general', message: '' });
    const [isLoading, setIsLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await api.post('/contact/submit', formData);
            setSubmitted(true);
            toast.success('Message sent! We will reach out shortly.');
        } catch (error) {
            toast.error('Failed to send message. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    if (submitted) {
        return (
            <div className="section-padding pt-48 text-center max-w-xl mx-auto">
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card p-12">
                    <div className="h-20 w-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                        <CheckCircle2 size={40} />
                    </div>
                    <h2 className="text-3xl font-black mb-4">Request Received!</h2>
                    <p className="text-slate-500 font-medium mb-10 leading-relaxed">Your message has been safely delivered to our executive team. Expect a response via email within 24 business hours.</p>
                    <button onClick={() => setSubmitted(false)} className="btn-secondary w-full">Send Another Message</button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="section-padding pt-32 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                <h1 className="text-5xl font-black text-slate-900 mb-6 tracking-tight">Let's build the <br /><span className="text-indigo-600">future together.</span></h1>
                <p className="text-lg text-slate-500 font-medium mb-12 leading-relaxed max-w-lg">
                    Ready to transform your enterprise? Our consultants are waiting to help you design and deploy elite IT infrastructure.
                </p>

                <div className="space-y-8">
                    <ContactInfo icon={<Mail className="text-indigo-600" />} label="Email Us" value="solutions@nexatech.it" />
                    <ContactInfo icon={<Phone className="text-indigo-600" />} label="Call Support" value="+1 (555) 902-3401" />
                    <ContactInfo icon={<MapPin className="text-indigo-600" />} label="Visit HQ" value="88 Innovation Way, Silicon Valley, CA" />
                </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                            <input
                                required
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
                                placeholder="Jane Smith"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email</label>
                            <input
                                type="email"
                                required
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
                                placeholder="jane@company.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Request Type</label>
                        <select
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all appearance-none"
                            value={formData.contactType}
                            onChange={(e) => setFormData({ ...formData, contactType: e.target.value })}
                        >
                            <option value="general">General Inquiry</option>
                            <option value="service">Service Request</option>
                            <option value="support">Technical Support</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Message</label>
                        <textarea
                            required
                            rows="4"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all resize-none"
                            placeholder="Tell us about your project or needs..."
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        ></textarea>
                    </div>

                    <button disabled={isLoading} className="btn-primary w-full flex items-center justify-center gap-2">
                        {isLoading ? <Loader2 className="animate-spin" size={18} /> : (
                            <>
                                <Send size={18} />
                                <span>Send Request</span>
                            </>
                        )}
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

const ContactInfo = ({ icon, label, value }) => (
    <div className="flex items-center gap-5">
        <div className="p-3 bg-indigo-50 rounded-xl">{icon}</div>
        <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
            <p className="text-sm font-bold text-slate-700">{value}</p>
        </div>
    </div>
);

export default Contact;

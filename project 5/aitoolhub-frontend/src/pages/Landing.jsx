import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, Cpu, Zap, Heart, ArrowRight, Grid, Layout, ShieldCheck, Star, Users, Globe, ExternalLink, HelpCircle, MessageCircle } from 'lucide-react';
import { toolsData } from '../utils/toolsData';
import ToolCard from '../components/ToolCard';

const Landing = () => {
    return (
        <div className="pt-24 min-h-screen bg-white relative overflow-hidden">
            {/* Dynamic Pattern Background */}
            <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

            {/* Colorful Blurs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-100 rounded-full blur-[120px] opacity-20 -z-10 translate-x-1/4 -translate-y-1/4"></div>
            <div className="absolute bottom-1/3 left-0 w-[400px] h-[400px] bg-cyan-100 rounded-full blur-[120px] opacity-20 -z-10 -translate-x-1/4"></div>

            {/* Hero Section */}
            <section className="section-padding text-center relative z-10 pt-16 md:pt-24">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-10 shadow-sm"
                >
                    <div className="h-2 w-2 bg-indigo-600 rounded-full animate-pulse shadow-[0_0_8px_indigo]"></div>
                    <span>Discover 5,000+ Verified AI Tools</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-6xl md:text-[5.5rem] font-black text-slate-900 mb-10 tracking-tight leading-[0.95]"
                >
                    Build the Future <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500">with Advanced AI.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-slate-500 max-w-2xl mx-auto mb-16 font-medium leading-relaxed"
                >
                    AIToolHub is the industry-standard database for AI technological breakthroughs. Find, evaluate, and deploy the world's most powerful AI models.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <div className="relative w-full max-w-xl group">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={24} />
                        <input
                            type="text"
                            placeholder="Search Image Gen, LLMs, Writing Assistants..."
                            className="w-full bg-white border-2 border-slate-100 shadow-2xl shadow-indigo-600/5 rounded-3xl py-6 pl-16 pr-8 text-lg font-bold focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 transition-all outline-none"
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 bg-indigo-600 text-white p-3 rounded-2xl shadow-lg shadow-indigo-600/20 active:scale-95 transition-all cursor-pointer">
                            <ArrowRight size={20} />
                        </div>
                    </div>
                </motion.div>

                <div className="mt-20 flex flex-wrap justify-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg" alt="OpenAI" className="h-8" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/2/2d/Google-logo.svg" alt="Google" className="h-8" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/bb/Microsoft_logo.svg" alt="Microsoft" className="h-8" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Meta_Platforms_Inc._logo.svg" alt="Meta" className="h-8" />
                </div>
            </section>

            {/* Why AIToolHub */}
            <section className="section-padding relative">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    <WhyCard icon={<Zap size={32} />} title="Lightning Fast Curation" desc="Our team updates the directory every 6 hours with the latest API drops and open-source models." />
                    <WhyCard icon={<ShieldCheck size={32} />} title="Enterprise Security" desc="Every tool undergoes a 50-point security check before being listed in our directory." />
                    <WhyCard icon={<Users size={32} />} title="Community Insights" desc="Access 500k+ user reviews and implementation guides from fellow developers." />
                </div>
            </section>

            {/* Featured Tools Grid */}
            <section className="section-padding bg-slate-50/50">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
                        <div className="text-left w-full">
                            <h2 className="text-5xl font-black text-slate-900 mb-6 tracking-tighter">Daily Trending</h2>
                            <p className="text-slate-500 text-lg font-bold max-w-xl">Curated list of the world's most disruptive AI tools being launched today.</p>
                        </div>
                        <Link to="/directory" className="flex items-center gap-3 bg-white text-indigo-600 font-extrabold px-8 py-4 rounded-2xl shadow-xl shadow-indigo-600/5 hover:bg-slate-900 hover:text-white transition-all duration-500 whitespace-nowrap">
                            Browse Entire Directory <ArrowRight size={20} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {toolsData.slice(0, 4).map((tool) => (
                            <div key={tool.id} className="group relative">
                                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-3xl blur opacity-0 group-hover:opacity-10 transition duration-1000 group-hover:duration-200"></div>
                                <ToolCard tool={tool} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Global Reach Stats */}
            <section className="section-padding bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-slate-900 rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-16">
                            <Stat number="500k+" label="Monthly Visitors" />
                            <Stat number="12k+" label="Tools Listed" />
                            <Stat number="85k+" label="Verified Reviews" />
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="section-padding bg-white">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-5xl font-black text-slate-900 mb-16 tracking-tighter text-center">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        <FAQItem question="How do I submit a new AI tool?" answer="You can submit your tool via our submission portal. Every submission undergoes a 48-hour review process to ensure quality and relevance." />
                        <FAQItem question="Is there an API for developers?" answer="Yes, we offer a RESTful API for enterprise partners who wish to integrate our database into their own discovery platforms." />
                        <FAQItem question="How is the performance rating calculated?" answer="Rating is a weighted average of user reviews, reliability metrics, and speed tests conducted by our technical team." />
                    </div>
                </div>
            </section>

            {/* Newsletter CTA */}
            <section className="section-padding pb-32">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-gradient-to-br from-indigo-600 to-indigo-900 rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl shadow-indigo-600/30">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-400 rounded-full blur-[150px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
                        <div className="max-w-3xl mx-auto relative z-10">
                            <h2 className="text-5xl font-black mb-8 tracking-tighter leading-tight">Join the largest AI <br /> community in the world.</h2>
                            <p className="opacity-70 text-xl font-medium mb-16 max-w-xl mx-auto">Get the best new AI tools, industry reports, and tutorials delivered to your inbox every Tuesday.</p>
                            <div className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto bg-white/10 p-2 rounded-[2rem] border border-white/10 backdrop-blur-md">
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    className="flex-1 bg-transparent px-6 py-4 text-white outline-none placeholder:text-white/40 font-bold"
                                />
                                <button className="bg-white text-indigo-900 px-10 py-5 rounded-[1.5rem] font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-xl">Join Now</button>
                            </div>
                            <p className="mt-8 text-xs font-bold opacity-40 uppercase tracking-widest">Join 85,000+ subscribers today</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

const WhyCard = ({ icon, title, desc }) => (
    <div className="p-10 rounded-[2.5rem] bg-slate-50 border-2 border-transparent hover:border-indigo-100 hover:bg-white hover:shadow-2xl hover:shadow-indigo-600/5 transition-all duration-500 group">
        <div className="mb-8 text-indigo-600 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">{icon}</div>
        <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{title}</h3>
        <p className="text-slate-500 font-bold text-sm leading-relaxed leading-relaxed">{desc}</p>
    </div>
);

const Stat = ({ number, label }) => (
    <div>
        <p className="text-6xl font-black mb-2 tracking-tighter">{number}</p>
        <p className="text-xs font-black uppercase tracking-[0.3em] opacity-50">{label}</p>
    </div>
);

const FAQItem = ({ question, answer }) => (
    <div className="p-8 border-2 border-slate-50 rounded-3xl hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-600/5 transition-all group">
        <div className="flex justify-between items-center mb-4">
            <h4 className="text-xl font-black text-slate-800 tracking-tight group-hover:text-indigo-600 transition-colors">{question}</h4>
            <div className="h-10 w-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <HelpCircle size={20} />
            </div>
        </div>
        <p className="text-slate-500 font-bold text-sm leading-relaxed">{answer}</p>
    </div>
);

export default Landing;

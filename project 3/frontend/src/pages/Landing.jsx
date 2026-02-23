import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Globe, Rocket, Users, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Landing = () => {
    return (
        <div className="relative">
            {/* Hero Section */}
            <section className="section-padding pt-32 text-center max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold mb-8"
                >
                    <Zap className="h-3.5 w-3.5 fill-indigo-600" />
                    <span>Revolutionizing IT infrastructure for the modern age</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tight leading-[1.1]"
                >
                    Elite IT Solutions for <br />
                    <span className="text-indigo-600">Ambitious Enterprises.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-slate-500 max-w-2xl mx-auto mb-12 font-medium leading-relaxed"
                >
                    NexaTech provides cutting-edge software engineering, AI integration, and cloud architecture to propel your business into the future.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Link to="/signup" className="btn-primary w-full sm:w-auto">Get Started Today</Link>
                    <Link to="/contact" className="btn-secondary w-full sm:w-auto">Request a Quote</Link>
                </motion.div>
            </section>

            {/* Services Grid */}
            <section id="services" className="section-padding bg-slate-50/50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4">Our Core Services</h2>
                        <p className="text-slate-500 font-medium">Industry-leading expertise across the stack.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <ServiceCard
                            icon={<Rocket className="h-8 w-8 text-indigo-500" />}
                            title="Software Engineering"
                            description="Bespoke web and mobile applications built with modern frameworks and scalable architecture."
                        />
                        <ServiceCard
                            icon={<Zap className="h-8 w-8 text-indigo-500" />}
                            title="AI & Automation"
                            description="Leverage LLMs and machine learning to automate complex workflows and gain competitive edge."
                        />
                        <ServiceCard
                            icon={<Shield className="h-8 w-8 text-indigo-500" />}
                            title="Cloud & DevOps"
                            description="Seamless cloud migrations, infrastructure management, and secure CI/CD pipelines."
                        />
                    </div>
                </div>
            </section>
            {/* Stats Section */}
            <section className="section-padding relative overflow-hidden">
                <div className="absolute inset-0 bg-indigo-600 -z-10 skew-y-1 origin-right scale-110"></div>
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
                    <StatBox number="250+" label="Enterprises Enabled" />
                    <StatBox number="99.9%" label="Service Uptime" />
                    <StatBox number="15+" label="Industry Awards" />
                    <StatBox number="24/7" label="Elite Support" />
                </div>
            </section>

            {/* About / Mission Section */}
            <section className="section-padding max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex-1"
                >
                    <div className="p-3 bg-indigo-50 rounded-2xl inline-block mb-6">
                        <Users className="h-6 w-6 text-indigo-600" />
                    </div>
                    <h2 className="text-4xl font-black mb-6 leading-tight">Driven by Innovation, <br />Powered by <span className="text-indigo-600">Integrity.</span></h2>
                    <p className="text-slate-500 font-medium leading-relaxed mb-8">
                        At NexaTech, we don't just build software; we engineer competitive advantages. Our team of world-class architects and developers work around the clock to ensure your infrastructure is not just functional, but revolutionary.
                    </p>
                    <div className="space-y-4">
                        <CheckItem text="Global Reach, Local Expertise" />
                        <CheckItem text="Proprietary AI Acceleration Tools" />
                        <CheckItem text="Uncompromising Security Standards" />
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="flex-1 glass-card p-4 aspect-square bg-slate-100/50 flex items-center justify-center"
                >
                    <div className="h-full w-full bg-white rounded-2xl shadow-inner flex items-center justify-center p-12 text-center">
                        <div>
                            <Rocket size={80} className="text-indigo-200 mb-6 mx-auto animate-float" />
                            <p className="text-sm font-black text-indigo-600 uppercase tracking-widest">Est. 2018</p>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Testimonials */}
            <section className="section-padding bg-slate-50/50 overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4">Trusted by Market Leaders</h2>
                        <p className="text-slate-500 font-medium">Hear from the enterprises we've transformed.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <TestimonialCard
                            quote="NexaTech accelerated our cloud migration by 40%. Their technical depth is unparalleled in the industry."
                            author="Marcus Thorne"
                            role="CTO, Global Logistics Corp"
                        />
                        <TestimonialCard
                            quote="The AI integration provided by NexaTech wasn't just a tool; it redefined our entire customer service pipeline."
                            author="Sarah Jenkins"
                            role="Head of Tech, Zenith Retail"
                        />
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="section-padding text-center">
                <div className="max-w-4xl mx-auto glass-card p-16 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-700"></div>
                    <h2 className="text-4xl font-black mb-6">Ready to scale your <span className="text-indigo-600">Enterprise?</span></h2>
                    <p className="text-slate-500 font-medium mb-10 max-w-xl mx-auto">
                        Join 250+ companies already utilizing NexaTech's elite infrastructure to drive growth.
                    </p>
                    <Link to="/signup" className="btn-primary inline-flex items-center gap-2">
                        Get Started Free <ChevronRight size={18} />
                    </Link>
                </div>
            </section>
        </div>
    );
};

const StatBox = ({ number, label }) => (
    <div>
        <h4 className="text-4xl font-black mb-1">{number}</h4>
        <p className="text-indigo-100 text-xs font-bold uppercase tracking-widest">{label}</p>
    </div>
);

const CheckItem = ({ text }) => (
    <div className="flex items-center gap-3">
        <CheckCircle2 size={18} className="text-emerald-500" />
        <span className="text-sm font-bold text-slate-700">{text}</span>
    </div>
);

const TestimonialCard = ({ quote, author, role }) => (
    <div className="glass-card p-10 bg-white shadow-sm border-slate-100 hover:border-indigo-100 transition-colors">
        <div className="flex gap-1 mb-6">
            {[...Array(5)].map((_, i) => <Zap key={i} size={14} className="fill-amber-400 text-amber-400" />)}
        </div>
        <p className="text-lg font-medium text-slate-800 italic leading-relaxed mb-8">"{quote}"</p>
        <div>
            <h5 className="font-black text-slate-900">{author}</h5>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{role}</p>
        </div>
    </div>
);

const ServiceCard = ({ icon, title, description }) => (
    <div className="glass-card p-10 hover:-translate-y-2 transition-all duration-300 border-transparent hover:border-slate-200">
        <div className="mb-6 p-4 bg-indigo-50 rounded-2xl inline-block">
            {icon}
        </div>
        <h3 className="text-xl font-bold mb-4">{title}</h3>
        <p className="text-slate-500 leading-relaxed text-sm font-medium">{description}</p>
        <Link to="/contact" className="inline-flex items-center gap-2 text-indigo-600 font-bold mt-8 text-sm group">
            Learn More <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </Link>
    </div>
);

export default Landing;

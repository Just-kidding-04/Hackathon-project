import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Users, BookOpen, MessageCircle, Star, ChevronRight, Globe, Zap, ShieldCheck, CheckCircle2, PlayCircle, Quote, HelpCircle } from 'lucide-react';

const Landing = () => {
    return (
        <div className="relative pt-24 overflow-hidden">
            {/* Geometric Background Decors */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-50 rounded-full blur-3xl -z-10 opacity-50 translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-purple-50 rounded-full blur-3xl -z-10 opacity-50 -translate-x-1/2"></div>

            {/* Hero Section */}
            <section className="section-padding max-w-7xl mx-auto text-center relative">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-[10px] font-black uppercase tracking-widest mb-8"
                >
                    <Star size={12} fill="currentColor" />
                    <span>The #1 Networking Platform for Students</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-6xl md:text-8xl font-black text-slate-900 mb-8 tracking-tighter leading-[0.9]"
                >
                    Connect. Study. <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Succeed Together.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-slate-500 max-w-2xl mx-auto mb-12 font-medium leading-relaxed"
                >
                    EduConnect is the premier space for ambitious students to build academic networks, share insights, and collaborate on world-changing projects. Join 50,000+ students today.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Link to="/signup" className="btn-primary px-8 py-5 text-base shadow-2xl shadow-indigo-600/40">Join the Community</Link>
                    <button className="btn-secondary px-8 py-5 text-base flex items-center gap-2">
                        <PlayCircle size={20} className="text-indigo-600" /> Watch Demo
                    </button>
                </motion.div>

                <div className="mt-20 pt-10 border-t border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-8">
                    <StatBox label="Active Users" value="50k+" />
                    <StatBox label="Study Groups" value="12k+" />
                    <StatBox label="Universities" value="450+" />
                    <StatBox label="Daily Posts" value="100k+" />
                </div>
            </section>

            {/* How It Works */}
            <section className="section-padding bg-slate-50 relative">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-4">How It Works</h2>
                        <p className="text-slate-500 font-bold">Three simple steps to accelerate your learning.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <StepCard number="01" title="Create Profile" desc="Set up your academic interests, goals, and university details." />
                        <StepCard number="02" title="Find Peers" desc="Our algorithm matches you with students sharing your interests." />
                        <StepCard number="03" title="Start Growing" desc="Join groups, share notes, and collaborate on projects instantly." />
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section-padding bg-white relative">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16 px-4">
                        <h2 className="text-4xl font-bold text-slate-900 tracking-tight mb-4">Powerful Features for Modern Scholars</h2>
                        <p className="text-slate-500 font-bold max-w-2xl mx-auto">Everything you need to stay organized and connected in your academic journey.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <FeatureCard
                            icon={<Users className="w-8 h-8 text-indigo-600" />}
                            title="Peer Networking"
                            description="Connect with top-tier students across various disciplines and academic interests."
                        />
                        <FeatureCard
                            icon={<BookOpen className="w-8 h-8 text-purple-600" />}
                            title="Study Groups"
                            description="Create or join subject-specific groups to collaborate on assignments and exams."
                        />
                        <FeatureCard
                            icon={<MessageCircle className="w-8 h-8 text-cyan-600" />}
                            title="Instant Discussions"
                            description="Start trending academic threads and get real-time feedback from the community."
                        />
                        <FeatureCard
                            icon={<CheckCircle2 className="w-8 h-8 text-emerald-600" />}
                            title="Resource Library"
                            description="Access a curated collection of student-shared notes and research papers."
                        />
                        <FeatureCard
                            icon={<Globe className="w-8 h-8 text-rose-600" />}
                            title="Global Workshops"
                            description="Join live webinars and study sessions hosted by top university scholars."
                        />
                        <FeatureCard
                            icon={<ShieldCheck className="w-8 h-8 text-amber-600" />}
                            title="Verified Mentors"
                            description="Get guidance from PhD students and industry professionals in your field."
                        />
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section-padding bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600 rounded-full blur-[150px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col md:flex-row items-end justify-between mb-16">
                        <div className="max-w-xl">
                            <Quote className="text-indigo-400 mb-6" size={48} />
                            <h2 className="text-4xl font-black tracking-tight leading-tight">Hear from our thriving community members.</h2>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <TestimonialCard
                            name="Sophia Loren"
                            role="Master's Student, MIT"
                            content="EduConnect changed how I approach research. I found three collaborators for my thesis project in just one week!"
                        />
                        <TestimonialCard
                            name="David Park"
                            role="AI Researcher, Stanford"
                            content="The mentor network here is unparalleled. Having direct access to PhD candidates has saved me months of trial and error."
                        />
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="section-padding bg-white">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-16">
                        <HelpCircle className="text-indigo-600 mx-auto mb-6" size={40} />
                        <h2 className="text-4xl font-black mb-4">Common Questions</h2>
                    </div>
                    <div className="space-y-6">
                        <FAQItem question="Is EduConnect free for university students?" answer="Yes! All basic networking, group joining, and messaging features are 100% free for students with a valid university email." />
                        <FAQItem question="Can I join groups from other universities?" answer="Absolutely. We encourage cross-campus collaboration to foster diverse academic perspectives." />
                        <FAQItem question="How do I become a verified mentor?" answer="Verified status is granted to PhD students and working professionals after a brief credential validation process." />
                    </div>
                </div>
            </section>

            {/* Modern CTA */}
            <section className="section-padding pb-32">
                <div className="max-w-5xl mx-auto glass-card p-12 md:p-20 text-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 to-purple-600/10 -z-10 group-hover:scale-110 transition-transform duration-700"></div>
                    <h2 className="text-5xl font-black mb-6 tracking-tighter">Ready to join the scholar circle?</h2>
                    <p className="text-slate-500 font-bold mb-10 max-w-xl mx-auto text-lg leading-relaxed">Stop studying in isolation. Connect with the best minds today and achieve your academic goals faster.</p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/signup" className="btn-primary inline-flex px-10 py-5 text-lg shadow-xl shadow-indigo-600/30">Get Started Now <ChevronRight size={20} /></Link>
                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">No credit card required</span>
                    </div>
                </div>
            </section>
        </div>
    );
};

const StatBox = ({ label, value }) => (
    <div className="text-center">
        <p className="text-4xl font-black text-slate-900 mb-1">{value}</p>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
    </div>
);

const FeatureCard = ({ icon, title, description }) => (
    <div className="p-8 rounded-3xl hover:bg-slate-50 transition-all group border border-transparent hover:border-slate-100">
        <div className="mb-6 p-4 bg-slate-50 rounded-2xl inline-block group-hover:bg-white group-hover:shadow-xl group-hover:shadow-indigo-600/5 transition-all">
            {icon}
        </div>
        <h3 className="text-xl font-black text-slate-900 mb-4">{title}</h3>
        <p className="text-slate-500 font-medium leading-relaxed text-sm">{description}</p>
    </div>
);

const StepCard = ({ number, title, desc }) => (
    <div className="glass-card p-8 hover:border-indigo-200 transition-all">
        <span className="text-5xl font-black text-indigo-600/10 block mb-6">{number}</span>
        <h3 className="text-xl font-black text-slate-900 mb-4">{title}</h3>
        <p className="text-slate-500 font-bold text-sm leading-relaxed">{desc}</p>
    </div>
);

const TestimonialCard = ({ name, role, content }) => (
    <div className="p-10 bg-white/5 border border-white/10 rounded-3xl">
        <p className="text-xl font-medium text-slate-200 leading-relaxed mb-8 italic">"{content}"</p>
        <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-indigo-500 rounded-xl overflow-hidden shadow-lg">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`} alt={name} />
            </div>
            <div>
                <p className="font-bold text-white">{name}</p>
                <p className="text-xs font-bold text-indigo-400">{role}</p>
            </div>
        </div>
    </div>
);

const FAQItem = ({ question, answer }) => (
    <div className="p-6 border border-slate-100 rounded-2xl hover:border-indigo-100 hover:bg-indigo-50/10 transition-all">
        <h4 className="text-lg font-black text-slate-900 mb-3">{question}</h4>
        <p className="text-slate-500 font-bold text-sm leading-relaxed">{answer}</p>
    </div>
);

export default Landing;

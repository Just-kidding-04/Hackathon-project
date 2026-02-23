import React from 'react';
import { motion } from 'framer-motion';
import { Code, Cloud, Database, Shield, Cpu, BarChart, Globe, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
    const services = [
        {
            icon: <Code className="w-10 h-10 text-indigo-600" />,
            title: "Custom Software Development",
            description: "High-performance web and mobile applications tailored to your specific business needs using modern tech stacks.",
            features: ["React/Next.js", "Node.js & Go", "Native Mobile Apps"]
        },
        {
            icon: <Cloud className="w-10 h-10 text-indigo-600" />,
            title: "Cloud Infrastructure",
            description: "Enterprise-grade cloud architecture, migration, and management across AWS, Azure, and Google Cloud.",
            features: ["Serverless Architecture", "Kubernetes Management", "Auto-scaling"]
        },
        {
            icon: <Cpu className="w-10 h-10 text-indigo-600" />,
            title: "AI & Machine Learning",
            description: "Implementing cutting-edge LLMs and custom ML models to automate processes and unlock deep data insights.",
            features: ["LLM Integration", "Predictive Analytics", "NLP Solutions"]
        },
        {
            icon: <Shield className="w-10 h-10 text-indigo-600" />,
            title: "Cybersecurity Services",
            description: "Protecting your digital assets with advanced threat detection, penetration testing, and compliance audits.",
            features: ["Security Audits", "Managed Detection", "Data Protection"]
        },
        {
            icon: <Database className="w-10 h-10 text-indigo-600" />,
            title: "Data Engineering",
            description: "Designing robust data pipelines and warehousing solutions for high-volume real-time processing.",
            features: ["Big Data Pipelines", "Real-time Processing", "Data Warehousing"]
        },
        {
            icon: <BarChart className="w-10 h-10 text-indigo-600" />,
            title: "Digital Transformation",
            description: "Modernizing legacy systems and workflows to increase efficiency and competitiveness in the digital age.",
            features: ["Legacy Modernization", "Workflow Automation", "IT Consulting"]
        }
    ];

    return (
        <div className="pt-32">
            {/* Header */}
            <section className="section-padding text-center max-w-4xl mx-auto">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight"
                >
                    Our <span className="text-indigo-600">Specialized</span> Services
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-lg text-slate-500 font-medium leading-relaxed"
                >
                    We deliver high-impact technology solutions that solve complex enterprise challenges and drive sustainable growth.
                </motion.p>
            </section>

            {/* Services Grid */}
            <section className="section-padding max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card p-10 hover:border-indigo-200 transition-all group flex flex-col h-full"
                        >
                            <div className="mb-8 p-4 bg-indigo-50 rounded-2xl inline-block group-hover:bg-indigo-600 transition-colors">
                                {React.cloneElement(service.icon, { className: "w-10 h-10 text-indigo-600 group-hover:text-white transition-colors" })}
                            </div>
                            <h3 className="text-xl font-black text-slate-900 mb-4">{service.title}</h3>
                            <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8 flex-grow">
                                {service.description}
                            </p>
                            <div className="space-y-3 mb-10">
                                {service.features.map((feature, idx) => (
                                    <div key={idx} className="flex items-center gap-2 text-xs font-bold text-slate-700">
                                        <Zap size={14} className="text-indigo-500" />
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>
                            <Link to="/contact" className="inline-flex items-center gap-2 text-indigo-600 font-black text-sm hover:gap-3 transition-all">
                                Request Details <ArrowRight size={16} />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Bottom Section */}
            <section className="section-padding bg-slate-50/50">
                <div className="max-w-4xl mx-auto text-center glass-card p-16">
                    <h2 className="text-3xl font-black mb-6">Need a <span className="text-indigo-600">Custom</span> Solution?</h2>
                    <p className="text-slate-500 font-medium mb-10">
                        Our architects are ready to design a bespoke infrastructure tailored to your unique enterprise requirements.
                    </p>
                    <Link to="/contact" className="btn-primary">Consult with an Executive</Link>
                </div>
            </section>
        </div>
    );
};

export default Services;

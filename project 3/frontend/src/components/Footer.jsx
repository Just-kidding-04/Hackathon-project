import React from 'react';
import { GraduationCap, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-6">
                            <div className="p-2 bg-indigo-600 rounded-xl">
                                <GraduationCap className="h-5 w-5 text-white" />
                            </div>
                            <span className="text-xl font-black text-slate-900 tracking-tight">NexaTech</span>
                        </Link>
                        <p className="text-sm text-slate-500 font-medium leading-relaxed mb-6">
                            Empowering the next generation of enterprises with elite IT infrastructure and AI-driven solutions.
                        </p>
                        <div className="flex items-center gap-4">
                            <SocialLink icon={<Twitter size={18} />} href="#" />
                            <SocialLink icon={<Github size={18} />} href="#" />
                            <SocialLink icon={<Linkedin size={18} />} href="#" />
                        </div>
                    </div>

                    <div>
                        <FooterHeading>Services</FooterHeading>
                        <ul className="space-y-3">
                            <FooterLink to="/#services">Software Engineering</FooterLink>
                            <FooterLink to="/#services">Cloud Architecture</FooterLink>
                            <FooterLink to="/#services">AI Strategy</FooterLink>
                            <FooterLink to="/#services">Cyber Security</FooterLink>
                        </ul>
                    </div>

                    <div>
                        <FooterHeading>Company</FooterHeading>
                        <ul className="space-y-3">
                            <FooterLink to="/">About Us</FooterLink>
                            <FooterLink to="/contact">Contact</FooterLink>
                            <FooterLink to="/">Careers</FooterLink>
                            <FooterLink to="/">Global Impact</FooterLink>
                        </ul>
                    </div>

                    <div>
                        <FooterHeading>Newsletter</FooterHeading>
                        <p className="text-xs font-bold text-slate-400 mb-4 uppercase tracking-widest">Get elite tech insights</p>
                        <form className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                            />
                            <button className="p-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors">
                                <Mail size={18} />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs font-bold text-slate-400">© 2026 NexaTech IT Solutions Inc. All rights reserved.</p>
                    <div className="flex items-center gap-6 text-xs font-bold text-slate-400">
                        <Link to="/" className="hover:text-indigo-600 transition-colors">Privacy Policy</Link>
                        <Link to="/" className="hover:text-indigo-600 transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const FooterHeading = ({ children }) => (
    <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6">{children}</h4>
);

const FooterLink = ({ to, children }) => (
    <li>
        <Link to={to} className="text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors">
            {children}
        </Link>
    </li>
);

const SocialLink = ({ icon, href }) => (
    <a href={href} className="p-2.5 bg-slate-50 text-slate-400 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-all border border-transparent hover:border-indigo-100">
        {icon}
    </a>
);

export default Footer;

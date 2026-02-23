import React from 'react';
import { GraduationCap, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-slate-100 pt-16 pb-8 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-6">
                            <div className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
                                <GraduationCap className="text-white" size={24} />
                            </div>
                            <span className="text-xl font-black text-slate-900 tracking-tighter">EduConnect</span>
                        </Link>
                        <p className="text-slate-500 font-medium text-sm leading-relaxed mb-6">
                            The premier academic networking platform for students to connect, collaborate, and succeed together.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-slate-50 rounded-lg text-slate-400 hover:text-indigo-600 transition-colors"><Twitter size={18} /></a>
                            <a href="#" className="p-2 bg-slate-50 rounded-lg text-slate-400 hover:text-indigo-600 transition-colors"><Github size={18} /></a>
                            <a href="#" className="p-2 bg-slate-50 rounded-lg text-slate-400 hover:text-indigo-600 transition-colors"><Linkedin size={18} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-6">Platform</h4>
                        <ul className="space-y-4 text-sm font-bold text-slate-500">
                            <li><Link to="/directory" className="hover:text-indigo-600 transition-colors">Study Groups</Link></li>
                            <li><Link to="/mentors" className="hover:text-indigo-600 transition-colors">Find Mentors</Link></li>
                            <li><Link to="/resources" className="hover:text-indigo-600 transition-colors">Resources</Link></li>
                            <li><Link to="/events" className="hover:text-indigo-600 transition-colors">Academic Events</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-6">Community</h4>
                        <ul className="space-y-4 text-sm font-bold text-slate-500">
                            <li><Link to="/guidelines" className="hover:text-indigo-600 transition-colors">Guidelines</Link></li>
                            <li><Link to="/partners" className="hover:text-indigo-600 transition-colors">University Partners</Link></li>
                            <li><Link to="/blog" className="hover:text-indigo-600 transition-colors">Student Blog</Link></li>
                            <li><Link to="/careers" className="hover:text-indigo-600 transition-colors">Careers</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-6">Support</h4>
                        <ul className="space-y-4 text-sm font-bold text-slate-500">
                            <li><Link to="/help" className="hover:text-indigo-600 transition-colors">Help Center</Link></li>
                            <li><Link to="/privacy" className="hover:text-indigo-600 transition-colors">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="hover:text-indigo-600 transition-colors">Terms of Service</Link></li>
                            <li><Link to="/contact" className="hover:text-indigo-600 transition-colors">Contact Support</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs font-bold text-slate-400 italic">© 2026 EduConnect. Empowering the next generation of scholars.</p>
                    <div className="flex items-center gap-2 text-xs font-black text-slate-400">
                        <Mail size={12} /> support@educonnect.com
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

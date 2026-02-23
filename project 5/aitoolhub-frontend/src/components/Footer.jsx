import React from 'react';
import { Cpu, Github, Twitter, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-slate-100 pt-20 pb-10 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
                    <div className="md:col-span-4">
                        <Link to="/" className="flex items-center gap-2 mb-6">
                            <div className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
                                <Cpu className="text-white" size={24} />
                            </div>
                            <span className="text-2xl font-bold text-slate-900 tracking-tight">AIToolHub</span>
                        </Link>
                        <p className="text-slate-500 font-medium leading-relaxed mb-8 max-w-sm">
                            The world's largest directory of AI tools and resources. Stay ahead of the curve with our curated daily updates.
                        </p>
                        <div className="flex gap-4">
                            <SocialLink icon={<Twitter size={20} />} />
                            <SocialLink icon={<Github size={20} />} />
                            <SocialLink icon={<Linkedin size={20} />} />
                        </div>
                    </div>

                    <div className="md:col-span-2">
                        <FooterHeading>Directory</FooterHeading>
                        <FooterList items={['Text Generators', 'Image Gen', 'Video Tools', 'Voice & Music', 'Marketing']} />
                    </div>

                    <div className="md:col-span-2">
                        <FooterHeading>Company</FooterHeading>
                        <FooterList items={['About Us', 'Submit Tool', 'Advertise', 'Blog', 'Careers']} />
                    </div>

                    <div className="md:col-span-2">
                        <FooterHeading>Legal</FooterHeading>
                        <FooterList items={['Privacy Policy', 'Terms of Use', 'Cookie Policy', 'Disclaimer']} />
                    </div>

                    <div className="md:col-span-2">
                        <FooterHeading>Support</FooterHeading>
                        <FooterList items={['Help Center', 'API Docs', 'Community', 'Contact']} />
                    </div>
                </div>

                <div className="pt-10 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-sm font-medium text-slate-400">© 2026 AIToolHub. All rights reserved.</p>
                    <div className="flex items-center gap-6 text-sm font-bold text-slate-400">
                        <span className="flex items-center gap-2 hover:text-indigo-600 cursor-pointer transition-colors"><Mail size={16} /> newsletter@aitoolhub.com</span>
                        <span className="flex items-center gap-2 hover:text-indigo-600 cursor-pointer transition-colors"><ExternalLink size={16} /> Partner with us</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const FooterHeading = ({ children }) => (
    <h4 className="text-sm font-bold text-slate-900 mb-6 uppercase tracking-wider">{children}</h4>
);

const FooterList = ({ items }) => (
    <ul className="space-y-4">
        {items.map(item => (
            <li key={item}>
                <Link to="/" className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors">{item}</Link>
            </li>
        ))}
    </ul>
);

const SocialLink = ({ icon }) => (
    <a href="#" className="h-10 w-10 flex items-center justify-center bg-slate-50 border border-slate-100 rounded-xl text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-all">
        {icon}
    </a>
);

export default Footer;

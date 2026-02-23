import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useAuth, AuthProvider } from './context/AuthContext';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import ServicesPage from './pages/Services';
import Contact from './pages/Contact';
import Portfolio from './pages/Portfolio';
import Team from './pages/Team';
import MeshGradient from './components/MeshGradient';
import Footer from './components/Footer';
import { GraduationCap, LayoutDashboard, LogOut, Menu, X } from 'lucide-react';
import { Toaster } from 'sonner';

const AppContent = () => {
    const { user, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    const navLinks = [
        { to: '/services', label: 'Services' },
        { to: '/portfolio', label: 'Portfolio' },
        { to: '/team', label: 'Team' },
        { to: '/contact', label: 'Contact' },
    ];

    return (
        <Router>
            <div className="min-h-screen">
                <MeshGradient />
                <Toaster position="top-center" richColors />

                <nav className="fixed top-0 w-full z-50 glass-card mx-auto rounded-none border-t-0 border-x-0 bg-white/50 backdrop-blur-md px-6 py-4">
                    <div className="max-w-7xl mx-auto flex items-center justify-between">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="p-2 bg-indigo-600 rounded-xl">
                                <GraduationCap className="h-6 w-6 text-white" />
                            </div>
                            <span className="text-xl font-black text-slate-900 tracking-tight">NexaTech</span>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center gap-6 text-sm font-bold text-slate-600">
                            {navLinks.map(l => (
                                <Link key={l.to} to={l.to} className="hover:text-indigo-600 transition-colors">{l.label}</Link>
                            ))}
                            {user ? (
                                <>
                                    <Link to="/dashboard" className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl hover:bg-slate-200 transition-all">
                                        <LayoutDashboard size={14} /> Dashboard
                                    </Link>
                                    <button onClick={logout} className="p-2 text-slate-400 hover:text-rose-500 transition-colors">
                                        <LogOut size={18} />
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="hover:text-slate-900">Sign In</Link>
                                    <Link to="/signup" className="btn-primary py-2 px-5 text-sm">Join NexaTech</Link>
                                </>
                            )}
                        </div>

                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-slate-600">
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>

                    {isMenuOpen && (
                        <div className="md:hidden mt-4 py-4 border-t border-slate-100 flex flex-col gap-4">
                            {navLinks.map(l => (
                                <Link key={l.to} to={l.to} onClick={() => setIsMenuOpen(false)} className="px-2 font-bold text-slate-600">{l.label}</Link>
                            ))}
                            {user ? (
                                <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="px-2 font-bold text-indigo-600">Dashboard</Link>
                            ) : (
                                <>
                                    <Link to="/login" onClick={() => setIsMenuOpen(false)} className="px-2 font-bold text-slate-600">Sign In</Link>
                                    <Link to="/signup" onClick={() => setIsMenuOpen(false)} className="btn-primary text-center">Join NexaTech</Link>
                                </>
                            )}
                        </div>
                    )}
                </nav>

                <main>
                    <Routes>
                        {/* All public routes */}
                        <Route path="/" element={<Landing />} />
                        <Route path="/services" element={<ServicesPage />} />
                        <Route path="/portfolio" element={<Portfolio />} />
                        <Route path="/team" element={<Team />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/login" element={<Auth type="login" />} />
                        <Route path="/signup" element={<Auth type="signup" />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="*" element={<Landing />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
};

const App = () => (
    <AuthProvider>
        <AppContent />
    </AuthProvider>
);

export default App;

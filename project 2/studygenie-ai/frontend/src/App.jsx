import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Landing from './pages/Landing';
import AIChat from './pages/AIChat';
import QuizGenerator from './pages/QuizGenerator';
import Roadmap from './pages/Roadmap';
import Flashcards from './pages/Flashcards';
import Notes from './pages/Notes';
import Progress from './pages/Progress';
import Community from './pages/Community';
import Pricing from './pages/Pricing';
import Settings from './pages/Settings';

function App() {
    return (
        <AuthProvider>
            <Toaster position="top-right" richColors theme="dark" />
            <Router>
                <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-indigo-500/30">
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/" element={<Landing />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="/pricing" element={<Pricing />} />
                        <Route path="/community" element={<Community />} />

                        {/* Protected Routes */}
                        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                        <Route path="/ai-chat/:fileId" element={<ProtectedRoute><AIChat /></ProtectedRoute>} />
                        <Route path="/quiz/:fileId" element={<ProtectedRoute><QuizGenerator /></ProtectedRoute>} />
                        <Route path="/flashcards/:fileId" element={<ProtectedRoute><Flashcards /></ProtectedRoute>} />
                        <Route path="/flashcards" element={<ProtectedRoute><Flashcards /></ProtectedRoute>} />
                        <Route path="/roadmap" element={<ProtectedRoute><Roadmap /></ProtectedRoute>} />
                        <Route path="/notes" element={<ProtectedRoute><Notes /></ProtectedRoute>} />
                        <Route path="/progress" element={<ProtectedRoute><Progress /></ProtectedRoute>} />
                        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

                        <Route path="*" element={<Landing />} />
                    </Routes>
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;

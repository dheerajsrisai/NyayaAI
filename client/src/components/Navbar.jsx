import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Scale, LogOut, LayoutDashboard, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
        setMobileOpen(false);
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-gold-500/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-9 h-9 rounded-lg gradient-gold flex items-center justify-center shadow-lg group-hover:shadow-gold-500/30 transition-shadow">
                            <Scale className="w-5 h-5 text-navy-900" />
                        </div>
                        <span className="font-display font-bold text-xl text-white">
                            Nyaya<span className="text-gold-500">AI</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-6">
                        {isAuthenticated ? (
                            <>
                                <Link to="/dashboard" className="flex items-center gap-1.5 text-sm text-gray-300 hover:text-gold-400 transition-colors">
                                    <LayoutDashboard className="w-4 h-4" /> Dashboard
                                </Link>
                                <Link to="/analyze" className="flex items-center gap-1.5 text-sm text-gray-300 hover:text-gold-400 transition-colors">
                                    <Search className="w-4 h-4" /> Analyze Case
                                </Link>
                                <div className="h-6 w-px bg-navy-600" />
                                <span className="text-sm text-gray-400">Hi, {user?.name?.split(' ')[0]}</span>
                                <button onClick={handleLogout} className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-red-400 transition-colors">
                                    <LogOut className="w-4 h-4" /> Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-sm text-gray-300 hover:text-gold-400 transition-colors">Login</Link>
                                <Link to="/register" className="px-4 py-2 rounded-lg gradient-gold text-navy-900 text-sm font-semibold hover:opacity-90 transition-opacity">
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-gray-300 hover:text-gold-400">
                        {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Nav */}
                {mobileOpen && (
                    <div className="md:hidden pb-4 border-t border-navy-700/50 mt-2 pt-4 space-y-3">
                        {isAuthenticated ? (
                            <>
                                <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="block text-sm text-gray-300 hover:text-gold-400 py-1">Dashboard</Link>
                                <Link to="/analyze" onClick={() => setMobileOpen(false)} className="block text-sm text-gray-300 hover:text-gold-400 py-1">Analyze Case</Link>
                                <button onClick={handleLogout} className="block text-sm text-red-400 py-1">Logout</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" onClick={() => setMobileOpen(false)} className="block text-sm text-gray-300 py-1">Login</Link>
                                <Link to="/register" onClick={() => setMobileOpen(false)} className="block text-sm text-gold-400 py-1">Get Started</Link>
                            </>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
}

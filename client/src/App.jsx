import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Disclaimer from './components/Disclaimer';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import AnalyzePage from './pages/AnalyzePage';
import CaseDetailPage from './pages/CaseDetailPage';

function ProtectedRoute({ children }) {
    const { isAuthenticated, loading } = useAuth();
    if (loading) return <div className="min-h-screen flex items-center justify-center bg-navy-950"><div className="text-gold-500 text-lg">Loading...</div></div>;
    return isAuthenticated ? children : <Navigate to="/login" />;
}

export default function App() {
    return (
        <div className="min-h-screen bg-navy-950">
            <Navbar />
            <Disclaimer />
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
                <Route path="/analyze" element={<ProtectedRoute><AnalyzePage /></ProtectedRoute>} />
                <Route path="/case/:id" element={<ProtectedRoute><CaseDetailPage /></ProtectedRoute>} />
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </div>
    );
}

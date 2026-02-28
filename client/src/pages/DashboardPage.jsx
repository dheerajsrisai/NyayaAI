import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, ArrowRight, Plus, Clock, AlertTriangle, CheckCircle, Scale } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const statusConfig = {
    analyzed: { icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    pending: { icon: Clock, color: 'text-amber-400', bg: 'bg-amber-500/10' },
    error: { icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10' },
};

const riskColors = { Low: 'text-emerald-400', Medium: 'text-amber-400', High: 'text-red-400' };

export default function DashboardPage() {
    const { user } = useAuth();
    const [cases, setCases] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/cases/user')
            .then(res => setCases(res.data.cases))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="min-h-screen pt-20 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
                <div>
                    <h1 className="font-display font-bold text-3xl text-white">
                        Welcome, <span className="text-gradient-gold">{user?.name?.split(' ')[0] || 'User'}</span>
                    </h1>
                    <p className="text-gray-400 text-sm mt-1">Manage your legal cases and AI analyses</p>
                </div>
                <Link
                    to="/analyze"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg gradient-gold text-navy-900 font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                    <Plus className="w-4 h-4" /> New Analysis
                </Link>
            </div>

            {/* Cases List */}
            {loading ? (
                <div className="flex items-center justify-center py-20">
                    <div className="text-gold-500 animate-pulse flex items-center gap-2">
                        <Scale className="w-5 h-5" /> Loading your cases...
                    </div>
                </div>
            ) : cases.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="glass-card rounded-2xl p-16 text-center"
                >
                    <FileText className="w-16 h-16 text-navy-600 mx-auto mb-4" />
                    <h2 className="text-xl font-semibold text-white mb-2">No Cases Yet</h2>
                    <p className="text-gray-400 mb-6 text-sm">Submit your first legal case for AI-powered analysis.</p>
                    <Link
                        to="/analyze"
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg gradient-gold text-navy-900 font-semibold text-sm hover:opacity-90"
                    >
                        <Plus className="w-4 h-4" /> Analyze a Case
                    </Link>
                </motion.div>
            ) : (
                <div className="grid gap-4">
                    {cases.map((c, i) => {
                        const StatusIcon = statusConfig[c.status]?.icon || Clock;
                        const statusColor = statusConfig[c.status]?.color || 'text-gray-400';
                        const statusBg = statusConfig[c.status]?.bg || 'bg-gray-500/10';

                        return (
                            <motion.div
                                key={c._id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                            >
                                <Link to={`/case/${c._id}`} className="block glass-card rounded-xl p-5 hover:border-gold-500/25 transition-all group">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-3 mb-2">
                                                <h3 className="font-semibold text-white truncate group-hover:text-gold-400 transition-colors">{c.title}</h3>
                                                <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${statusBg} ${statusColor}`}>
                                                    <StatusIcon className="w-3 h-3" /> {c.status}
                                                </span>
                                            </div>
                                            <p className="text-sm text-gray-400 line-clamp-1 mb-2">{c.description}</p>
                                            <div className="flex items-center gap-4 text-xs text-gray-500">
                                                <span>📍 {c.location}</span>
                                                {c.analysis?.case_type && <span className="text-gold-500/70">⚖️ {c.analysis.case_type}</span>}
                                                {c.analysis?.risk_level && (
                                                    <span className={riskColors[c.analysis.risk_level]}>
                                                        Risk: {c.analysis.risk_level}
                                                    </span>
                                                )}
                                                <span>{new Date(c.createdAt).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                        <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-gold-400 transition-colors flex-shrink-0 mt-1" />
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

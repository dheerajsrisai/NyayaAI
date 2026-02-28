import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Scale, BookOpen, Shield, AlertTriangle, ListChecks, Users } from 'lucide-react';
import api from '../services/api';
import RiskMeter from '../components/RiskMeter';
import LawyerCard from '../components/LawyerCard';

export default function CaseDetailPage() {
    const { id } = useParams();
    const [caseData, setCaseData] = useState(null);
    const [lawyers, setLawyers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [lawyersLoading, setLawyersLoading] = useState(false);

    useEffect(() => {
        // Fetch case
        api.get(`/cases/${id}`)
            .then(res => {
                setCaseData(res.data.case);
                // Fetch lawyer recommendations
                setLawyersLoading(true);
                return api.get(`/lawyers/recommend/${id}`);
            })
            .then(res => setLawyers(res.data.lawyers))
            .catch(console.error)
            .finally(() => { setLoading(false); setLawyersLoading(false); });
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen pt-20 flex items-center justify-center">
                <div className="text-gold-500 animate-pulse flex items-center gap-2">
                    <Scale className="w-5 h-5" /> Loading case details...
                </div>
            </div>
        );
    }

    if (!caseData) {
        return (
            <div className="min-h-screen pt-20 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-xl text-white mb-4">Case not found</h2>
                    <Link to="/dashboard" className="text-gold-400 hover:underline">Go to Dashboard</Link>
                </div>
            </div>
        );
    }

    const a = caseData.analysis || {};

    const sections = [
        { icon: BookOpen, title: 'Detected Laws & Sections', items: a.detected_laws },
        { icon: Shield, title: 'Your Legal Rights', items: a.user_rights },
        { icon: AlertTriangle, title: 'Mistakes to Avoid', items: a.mistakes },
        { icon: Shield, title: 'Defense Options', items: a.defense_options },
        { icon: ListChecks, title: 'Recommended Next Steps', items: a.next_steps },
    ];

    return (
        <div className="min-h-screen pt-20 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
            {/* Back */}
            <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gold-400 transition-colors mb-6">
                <ArrowLeft className="w-4 h-4" /> Back to Dashboard
            </Link>

            {/* Case Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass rounded-2xl p-6 mb-6 glow-gold-sm"
            >
                <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-4">
                    <div>
                        <h1 className="font-display font-bold text-2xl text-white mb-1">{caseData.title}</h1>
                        <p className="text-sm text-gray-400">📍 {caseData.location} • {new Date(caseData.createdAt).toLocaleDateString()}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-gold-500/10 text-gold-400 text-xs font-semibold">
                        {a.case_type || 'Pending'}
                    </span>
                </div>

                <p className="text-sm text-gray-300 mb-5 leading-relaxed">{caseData.description}</p>

                {a.summary && (
                    <div className="p-4 rounded-lg bg-navy-900/50 border-l-2 border-gold-500/40 mb-5">
                        <p className="text-sm text-gray-300 italic">{a.summary}</p>
                    </div>
                )}

                <RiskMeter level={a.risk_level} />
            </motion.div>

            {/* Analysis Sections */}
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
                {sections.map((section, i) => (
                    <motion.div
                        key={section.title}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + i * 0.08 }}
                        className="glass-card rounded-xl p-5"
                    >
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 rounded-lg bg-gold-500/10 flex items-center justify-center">
                                <section.icon className="w-4 h-4 text-gold-400" />
                            </div>
                            <h3 className="font-semibold text-white text-sm">{section.title}</h3>
                        </div>
                        <ul className="space-y-2">
                            {(section.items || []).map((item, j) => (
                                <li key={j} className="flex items-start gap-2 text-sm text-gray-300">
                                    <span className="text-gold-500 mt-0.5 flex-shrink-0">›</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>

            {/* Lawyer Recommendations */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                <div className="flex items-center gap-2 mb-6">
                    <Users className="w-5 h-5 text-gold-400" />
                    <h2 className="font-display font-bold text-xl text-white">Recommended Lawyers</h2>
                </div>

                {lawyersLoading ? (
                    <div className="text-sm text-gray-400 animate-pulse">Finding the best lawyers for your case...</div>
                ) : lawyers.length > 0 ? (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {lawyers.map((lawyer, i) => (
                            <LawyerCard key={lawyer._id} lawyer={lawyer} index={i} />
                        ))}
                    </div>
                ) : (
                    <div className="glass-card rounded-xl p-8 text-center">
                        <Users className="w-10 h-10 text-navy-600 mx-auto mb-3" />
                        <p className="text-gray-400 text-sm">No lawyer recommendations available for this case type yet.</p>
                    </div>
                )}
            </motion.div>
        </div>
    );
}

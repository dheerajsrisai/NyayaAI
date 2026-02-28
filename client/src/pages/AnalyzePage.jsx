import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MapPin, FileText, BookOpen, Shield, AlertTriangle, ListChecks, Scale } from 'lucide-react';
import api from '../services/api';
import LoadingAnalysis from '../components/LoadingAnalysis';
import RiskMeter from '../components/RiskMeter';

export default function AnalyzePage() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ title: '', description: '', location: '' });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [caseId, setCaseId] = useState(null);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        setResult(null);

        try {
            const res = await api.post('/cases/analyze', form);
            setResult(res.data.case);
            setCaseId(res.data.case._id);
        } catch (err) {
            setError(err.response?.data?.error || 'Analysis failed. Please try again.');
        }
        setLoading(false);
    };

    const sections = result?.analysis ? [
        { icon: Scale, title: 'Case Type', content: result.analysis.case_type, type: 'text' },
        { icon: BookOpen, title: 'Detected Laws & Sections', content: result.analysis.detected_laws, type: 'list' },
        { icon: Shield, title: 'Your Rights', content: result.analysis.user_rights, type: 'list' },
        { icon: AlertTriangle, title: 'Common Mistakes to Avoid', content: result.analysis.mistakes, type: 'list' },
        { icon: Shield, title: 'Defense Options', content: result.analysis.defense_options, type: 'list' },
        { icon: ListChecks, title: 'Recommended Next Steps', content: result.analysis.next_steps, type: 'list' },
    ] : [];

    return (
        <div className="min-h-screen pt-20 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
            <AnimatePresence>{loading && <LoadingAnalysis />}</AnimatePresence>

            {/* Header */}
            <div className="mb-10">
                <h1 className="font-display font-bold text-3xl text-white mb-2">
                    AI Legal <span className="text-gradient-gold">Analysis</span>
                </h1>
                <p className="text-gray-400 text-sm">Describe your legal situation and our AI will analyze it against Indian law.</p>
            </div>

            {/* Form */}
            {!result && (
                <motion.form
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    onSubmit={handleSubmit}
                    className="glass rounded-2xl p-8 space-y-6"
                >
                    {error && (
                        <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 text-sm text-red-400">
                            <AlertTriangle className="w-4 h-4" /> {error}
                        </div>
                    )}

                    <div>
                        <label className="block text-xs font-medium text-gray-400 mb-1.5">Case Title</label>
                        <div className="relative">
                            <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                            <input
                                type="text"
                                required
                                value={form.title}
                                onChange={(e) => setForm({ ...form, title: e.target.value })}
                                className="w-full pl-10 pr-4 py-3 bg-navy-900/50 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/20 transition-all"
                                placeholder="e.g., Traffic challan dispute"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-gray-400 mb-1.5">Describe Your Legal Situation</label>
                        <textarea
                            required
                            rows={6}
                            minLength={20}
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                            className="w-full px-4 py-3 bg-navy-900/50 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/20 transition-all resize-none"
                            placeholder="Explain your legal problem in detail. Include what happened, when, where, and any actions you've already taken..."
                        />
                        <div className="text-right text-xs text-gray-600 mt-1">{form.description.length}/5000</div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-gray-400 mb-1.5">Location (City)</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                            <input
                                type="text"
                                required
                                value={form.location}
                                onChange={(e) => setForm({ ...form, location: e.target.value })}
                                className="w-full pl-10 pr-4 py-3 bg-navy-900/50 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/20 transition-all"
                                placeholder="e.g., Delhi, Mumbai, Bangalore"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 rounded-lg gradient-gold text-navy-900 font-semibold text-base hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                        <Send className="w-4 h-4" /> Analyze My Case
                    </button>
                </motion.form>
            )}

            {/* Results */}
            {result && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-6"
                >
                    {/* Summary Card */}
                    <div className="glass rounded-2xl p-6 glow-gold-sm">
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <h2 className="font-display font-bold text-xl text-white">{result.title}</h2>
                                <p className="text-sm text-gray-400 mt-1">📍 {result.location}</p>
                            </div>
                            <span className="px-3 py-1 rounded-full bg-gold-500/10 text-gold-400 text-xs font-medium">
                                {result.analysis.case_type}
                            </span>
                        </div>

                        {result.analysis.summary && (
                            <p className="text-sm text-gray-300 leading-relaxed mb-4 p-4 rounded-lg bg-navy-900/50 border-l-2 border-gold-500/40">
                                {result.analysis.summary}
                            </p>
                        )}

                        <RiskMeter level={result.analysis.risk_level} />
                    </div>

                    {/* Analysis Sections */}
                    <div className="grid sm:grid-cols-2 gap-4">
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
                                {section.type === 'text' ? (
                                    <p className="text-sm text-gold-400 font-medium">{section.content}</p>
                                ) : (
                                    <ul className="space-y-2">
                                        {(section.content || []).map((item, j) => (
                                            <li key={j} className="flex items-start gap-2 text-sm text-gray-300">
                                                <span className="text-gold-500 mt-0.5 flex-shrink-0">›</span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </motion.div>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-3">
                        <button
                            onClick={() => navigate(`/case/${caseId}`)}
                            className="flex-1 py-3 rounded-lg gradient-gold text-navy-900 font-semibold text-sm hover:opacity-90 transition-opacity text-center"
                        >
                            View Full Case & Get Lawyer Recommendations
                        </button>
                        <button
                            onClick={() => { setResult(null); setForm({ title: '', description: '', location: '' }); }}
                            className="flex-1 py-3 rounded-lg border border-navy-600 text-gray-300 font-medium text-sm hover:border-gold-500/40 transition-all text-center"
                        >
                            Analyze Another Case
                        </button>
                    </div>
                </motion.div>
            )}
        </div>
    );
}

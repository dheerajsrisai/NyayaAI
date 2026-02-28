import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Scale, Shield, Search, Users, Zap, BookOpen, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const features = [
    { icon: Search, title: 'AI Case Analysis', desc: 'Describe your legal situation and get instant AI-powered analysis with applicable laws and sections.' },
    { icon: Shield, title: 'Know Your Rights', desc: 'Understand your legal rights, defenses, and remedies specific to your situation under Indian law.' },
    { icon: Users, title: 'Lawyer Matching', desc: 'Get matched with top verified lawyers based on case type, location, and expertise.' },
    { icon: Zap, title: 'Instant Insights', desc: 'Risk assessment, next steps, and common mistakes — all within seconds.' },
    { icon: BookOpen, title: 'Legal Knowledge Base', desc: 'Built on comprehensive Indian legal data covering IPC, traffic, cyber, harassment, and more.' },
    { icon: Scale, title: 'RAG-Powered Analysis', desc: 'Retrieval-Augmented Generation ensures accurate, context-aware legal assessments.' },
];

const fadeUp = { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 } };

export default function LandingPage() {
    const { isAuthenticated } = useAuth();

    return (
        <div className="pt-16 pb-20">
            {/* ─── Hero ─────────────────────────────────────── */}
            <section className="relative min-h-[90vh] flex items-center overflow-hidden">
                {/* Background effects */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-1/4 -left-32 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
                    <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-navy-500/20 rounded-full blur-3xl" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/3 rounded-full blur-3xl" />
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div {...fadeUp} transition={{ duration: 0.8 }}>
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 text-xs">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="text-gray-400">AI-Powered Legal Intelligence</span>
                        </div>

                        {/* Heading */}
                        <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-tight mb-6">
                            <span className="text-white">Your Legal Rights,</span>
                            <br />
                            <span className="text-gradient-gold">Decoded by AI</span>
                        </h1>

                        <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                            Nyaya AI analyzes your legal situation, identifies applicable laws, explains your rights,
                            and connects you with the best lawyers — all in seconds.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                to={isAuthenticated ? '/analyze' : '/register'}
                                className="px-8 py-3.5 rounded-xl gradient-gold text-navy-900 font-semibold text-base hover:opacity-90 transition-opacity glow-gold flex items-center gap-2 group"
                            >
                                {isAuthenticated ? 'Analyze a Case' : 'Get Started Free'}
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link
                                to={isAuthenticated ? '/dashboard' : '/login'}
                                className="px-8 py-3.5 rounded-xl border border-navy-600 text-gray-300 font-medium text-base hover:border-gold-500/40 hover:text-gold-400 transition-all"
                            >
                                {isAuthenticated ? 'View Dashboard' : 'Sign In'}
                            </Link>
                        </div>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto"
                    >
                        {[
                            { value: '22+', label: 'Legal Provisions' },
                            { value: '15+', label: 'Verified Lawyers' },
                            { value: '10+', label: 'Case Categories' },
                            { value: '<30s', label: 'Analysis Time' },
                        ].map((stat) => (
                            <div key={stat.label} className="text-center">
                                <div className="text-2xl font-display font-bold text-gold-400">{stat.value}</div>
                                <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ─── Features ─────────────────────────────────── */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">
                        Intelligent Legal <span className="text-gradient-gold">Assistance</span>
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        Powered by advanced AI and a comprehensive Indian legal knowledge base.
                    </p>
                </motion.div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, i) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-card rounded-xl p-6 hover:border-gold-500/25 transition-all duration-300 group"
                        >
                            <div className="w-11 h-11 rounded-lg bg-gold-500/10 flex items-center justify-center mb-4 group-hover:bg-gold-500/20 transition-colors">
                                <feature.icon className="w-5 h-5 text-gold-400" />
                            </div>
                            <h3 className="font-semibold text-white text-lg mb-2">{feature.title}</h3>
                            <p className="text-sm text-gray-400 leading-relaxed">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* ─── How It Works ─────────────────────────────── */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">
                        How <span className="text-gradient-gold">Nyaya AI</span> Works
                    </h2>
                </motion.div>

                <div className="grid sm:grid-cols-3 gap-8">
                    {[
                        { step: '01', title: 'Describe Your Case', desc: 'Enter the details of your legal situation in plain language.' },
                        { step: '02', title: 'AI Analyzes', desc: 'Our RAG pipeline retrieves relevant laws and generates a structured assessment.' },
                        { step: '03', title: 'Get Results', desc: 'Receive rights, defenses, next steps, risk level, and matched lawyer recommendations.' },
                    ].map((item, i) => (
                        <motion.div
                            key={item.step}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15 }}
                            className="text-center"
                        >
                            <div className="text-5xl font-display font-extrabold text-gold-500/20 mb-3">{item.step}</div>
                            <h3 className="font-semibold text-white text-lg mb-2">{item.title}</h3>
                            <p className="text-sm text-gray-400">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* ─── CTA ──────────────────────────────────────── */}
            <section className="py-16 px-4 max-w-4xl mx-auto">
                <div className="glass rounded-2xl p-10 text-center glow-gold-sm">
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mb-4">
                        Ready to Understand Your Legal Rights?
                    </h2>
                    <p className="text-gray-400 mb-8 max-w-lg mx-auto">
                        Join Nyaya AI and get instant AI-powered legal analysis tailored to Indian law.
                    </p>
                    <Link
                        to={isAuthenticated ? '/analyze' : '/register'}
                        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl gradient-gold text-navy-900 font-semibold hover:opacity-90 transition-opacity group"
                    >
                        {isAuthenticated ? 'Analyze a Case Now' : 'Create Free Account'}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </section>

            {/* ─── Footer ───────────────────────────────────── */}
            <footer className="py-8 border-t border-navy-800 text-center">
                <div className="flex items-center justify-center gap-2 mb-3">
                    <Scale className="w-5 h-5 text-gold-500" />
                    <span className="font-display font-bold text-white">Nyaya<span className="text-gold-500">AI</span></span>
                </div>
                <p className="text-xs text-gray-600">
                    © {new Date().getFullYear()} Nyaya AI. For informational purposes only. Not a substitute for professional legal advice.
                </p>
            </footer>
        </div>
    );
}

import { motion } from 'framer-motion';
import { Scale } from 'lucide-react';

export default function LoadingAnalysis() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/90 backdrop-blur-sm"
        >
            <div className="text-center space-y-6">
                {/* Animated scales icon */}
                <motion.div
                    animate={{ rotate: [0, -10, 10, -10, 0], scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-20 h-20 mx-auto rounded-2xl gradient-gold flex items-center justify-center shadow-lg glow-gold"
                >
                    <Scale className="w-10 h-10 text-navy-900" />
                </motion.div>

                {/* Text */}
                <div>
                    <h3 className="text-xl font-display font-semibold text-white mb-2">
                        Analyzing Legal Framework
                    </h3>
                    <p className="text-sm text-gray-400 max-w-xs mx-auto">
                        Our AI is reviewing relevant laws, rights, and precedents for your case...
                    </p>
                </div>

                {/* Progress dots */}
                <div className="loading-dots flex items-center justify-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-gold-500" />
                    <span className="w-2 h-2 rounded-full bg-gold-500" />
                    <span className="w-2 h-2 rounded-full bg-gold-500" />
                </div>

                {/* Steps */}
                <div className="space-y-2 text-xs text-gray-500">
                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity }}>
                        🔍 Searching legal knowledge base...
                    </motion.div>
                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}>
                        ⚖️ Identifying applicable laws & sections...
                    </motion.div>
                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 1 }}>
                        📋 Generating structured legal assessment...
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}

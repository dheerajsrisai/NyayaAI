import { motion } from 'framer-motion';

const levels = {
    Low: { color: 'text-emerald-400', bg: 'bg-emerald-500', width: 'w-1/3', label: 'Low Risk' },
    Medium: { color: 'text-amber-400', bg: 'bg-amber-500', width: 'w-2/3', label: 'Medium Risk' },
    High: { color: 'text-red-400', bg: 'bg-red-500', width: 'w-full', label: 'High Risk' },
};

export default function RiskMeter({ level = 'Medium' }) {
    const config = levels[level] || levels.Medium;

    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Risk Level</span>
                <span className={`text-sm font-bold ${config.color}`}>{config.label}</span>
            </div>
            <div className="h-2.5 rounded-full bg-navy-700 overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className={`h-full rounded-full ${config.bg} ${config.width}`}
                />
            </div>
            <div className="flex justify-between text-[10px] text-gray-600">
                <span>Low</span><span>Medium</span><span>High</span>
            </div>
        </div>
    );
}

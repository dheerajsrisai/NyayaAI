import { AlertTriangle } from 'lucide-react';
import { useState } from 'react';

export default function Disclaimer() {
    const [visible, setVisible] = useState(true);
    if (!visible) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-navy-800/95 backdrop-blur-sm border-t border-gold-500/20 px-4 py-2.5">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                    <AlertTriangle className="w-4 h-4 text-gold-500 flex-shrink-0" />
                    <span>
                        <strong className="text-gold-400">Legal Disclaimer:</strong> This platform provides informational assistance and is not a substitute for professional legal advice.
                    </span>
                </div>
                <button onClick={() => setVisible(false)} className="text-xs text-gray-500 hover:text-gray-300 flex-shrink-0">
                    Dismiss
                </button>
            </div>
        </div>
    );
}

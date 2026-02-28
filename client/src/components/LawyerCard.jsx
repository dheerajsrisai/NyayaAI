import { Star, MapPin, Briefcase, BadgeCheck, Mail, Phone, Bookmark, BookmarkCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import api from '../services/api';

export default function LawyerCard({ lawyer, index = 0 }) {
    const [saved, setSaved] = useState(false);
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        setSaving(true);
        try {
            const res = await api.post(`/lawyers/${lawyer._id}/save`);
            setSaved(res.data.saved);
        } catch (err) {
            console.error('Save failed');
        }
        setSaving(false);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="glass-card rounded-xl p-5 hover:border-gold-500/30 transition-all duration-300 group"
        >
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                    {/* Avatar */}
                    <div className="w-12 h-12 rounded-full gradient-gold flex items-center justify-center text-navy-900 font-bold text-lg">
                        {lawyer.name.charAt(0)}
                    </div>
                    <div>
                        <div className="flex items-center gap-1.5">
                            <h3 className="font-semibold text-white">{lawyer.name}</h3>
                            {lawyer.verified && (
                                <BadgeCheck className="w-4 h-4 text-gold-500" />
                            )}
                        </div>
                        <span className="text-xs text-gold-400 font-medium">{lawyer.specialization}</span>
                    </div>
                </div>
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="text-gray-500 hover:text-gold-400 transition-colors"
                    title={saved ? 'Remove bookmark' : 'Bookmark lawyer'}
                >
                    {saved ? <BookmarkCheck className="w-5 h-5 text-gold-400" /> : <Bookmark className="w-5 h-5" />}
                </button>
            </div>

            {/* Bio */}
            <p className="text-sm text-gray-400 mb-4 line-clamp-2">{lawyer.bio}</p>

            {/* Stats */}
            <div className="flex flex-wrap gap-3 mb-4">
                <div className="flex items-center gap-1 text-xs text-gray-400">
                    <MapPin className="w-3.5 h-3.5 text-gold-500/70" />
                    {lawyer.location}
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Briefcase className="w-3.5 h-3.5 text-gold-500/70" />
                    {lawyer.experience_years} yrs
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Star className="w-3.5 h-3.5 text-gold-400 fill-gold-400" />
                    {lawyer.rating.toFixed(1)}
                </div>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-1.5 pt-3 border-t border-navy-700/50">
                <a href={`mailto:${lawyer.contact_email}`} className="flex items-center gap-2 text-xs text-gray-400 hover:text-gold-400 transition-colors">
                    <Mail className="w-3.5 h-3.5" /> {lawyer.contact_email}
                </a>
                <a href={`tel:${lawyer.phone}`} className="flex items-center gap-2 text-xs text-gray-400 hover:text-gold-400 transition-colors">
                    <Phone className="w-3.5 h-3.5" /> {lawyer.phone}
                </a>
            </div>
        </motion.div>
    );
}

/**
 * Lawyer Controller – Recommend lawyers based on case analysis
 */
const Lawyer = require('../models/Lawyer');
const Case = require('../models/Case');

/**
 * GET /api/lawyers/recommend/:caseId
 * Recommend top lawyers matching the case type and location
 */
exports.recommendLawyers = async (req, res) => {
    try {
        const { caseId } = req.params;

        // Fetch the case
        const caseDoc = await Case.findOne({ _id: caseId, userId: req.userId });
        if (!caseDoc) {
            return res.status(404).json({ error: 'Case not found.' });
        }

        if (caseDoc.status !== 'analyzed' || !caseDoc.analysis.case_type) {
            return res.status(400).json({ error: 'Case has not been analyzed yet.' });
        }

        const { case_type } = caseDoc.analysis;
        const caseLocation = caseDoc.location;

        // Build specialization matching keywords from case_type
        const caseTypeWords = case_type.toLowerCase().split(/[\s,/]+/);

        // Step 1: Find lawyers matching specialization AND location
        let lawyers = await Lawyer.find({
            $or: caseTypeWords.map(word => ({
                specialization: { $regex: word, $options: 'i' }
            }))
        })
            .sort({ rating: -1, experience_years: -1 })
            .lean();

        // Step 2: Score and rank lawyers (prefer same location)
        const scored = lawyers.map(lawyer => {
            let score = lawyer.rating * 2 + lawyer.experience_years * 0.5;

            // Location boost – same city gets +10
            if (lawyer.location.toLowerCase().includes(caseLocation.toLowerCase()) ||
                caseLocation.toLowerCase().includes(lawyer.location.toLowerCase())) {
                score += 10;
            }

            // Verified boost
            if (lawyer.verified) score += 3;

            return { ...lawyer, matchScore: score };
        });

        // Sort by match score descending, take top 3
        scored.sort((a, b) => b.matchScore - a.matchScore);
        const topLawyers = scored.slice(0, 3);

        // If no specialized match found, return top rated lawyers
        if (topLawyers.length === 0) {
            const fallback = await Lawyer.find({})
                .sort({ rating: -1, experience_years: -1 })
                .limit(3)
                .lean();

            // Save recommended lawyers to case
            caseDoc.recommendedLawyers = fallback.map(l => l._id);
            await caseDoc.save();

            return res.json({ lawyers: fallback });
        }

        // Save recommended lawyers to case
        caseDoc.recommendedLawyers = topLawyers.map(l => l._id);
        await caseDoc.save();

        res.json({ lawyers: topLawyers });
    } catch (error) {
        console.error('Lawyer recommendation error:', error.message);
        res.status(500).json({ error: 'Failed to recommend lawyers.' });
    }
};

/**
 * GET /api/lawyers
 * Get all lawyers (for browse/search)
 */
exports.getAllLawyers = async (req, res) => {
    try {
        const lawyers = await Lawyer.find({}).sort({ rating: -1 }).lean();
        res.json({ lawyers });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch lawyers.' });
    }
};

/**
 * POST /api/lawyers/:lawyerId/save
 * Save/bookmark a lawyer to user's profile
 */
exports.saveLawyer = async (req, res) => {
    try {
        const User = require('../models/User');
        const user = await User.findById(req.userId);

        if (!user) return res.status(404).json({ error: 'User not found.' });

        const { lawyerId } = req.params;
        const idx = user.savedLawyers.indexOf(lawyerId);

        if (idx > -1) {
            user.savedLawyers.splice(idx, 1); // Unsave
            await user.save();
            return res.json({ message: 'Lawyer removed from saved list.', saved: false });
        }

        user.savedLawyers.push(lawyerId);
        await user.save();
        res.json({ message: 'Lawyer saved successfully.', saved: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to save lawyer.' });
    }
};

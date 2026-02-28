/**
 * Case Controller – Submit case for AI analysis & retrieve user cases
 */
const { validationResult } = require('express-validator');
const Case = require('../models/Case');
const { analyzeCase } = require('../services/aiService');

/**
 * POST /api/cases/analyze
 * Submit a case for AI-powered legal analysis
 */
exports.analyzeCase = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { title, description, location } = req.body;

        // Create the case record first (status: pending)
        const caseDoc = await Case.create({
            userId: req.userId,
            title,
            description,
            location,
            status: 'pending'
        });

        // Run AI analysis via RAG pipeline
        console.log(`🔍 Analyzing case: "${title}" for user ${req.userId}`);
        const analysis = await analyzeCase(description, location);

        // Update case with analysis results
        caseDoc.analysis = analysis;
        caseDoc.status = 'analyzed';
        await caseDoc.save();

        res.status(201).json({
            message: 'Case analyzed successfully',
            case: caseDoc
        });
    } catch (error) {
        console.error('Case analysis error:', error.message);
        res.status(500).json({ error: 'Failed to analyze case. Please try again.' });
    }
};

/**
 * GET /api/cases/user
 * Get all cases for the authenticated user
 */
exports.getUserCases = async (req, res) => {
    try {
        const cases = await Case.find({ userId: req.userId })
            .populate('recommendedLawyers')
            .sort({ createdAt: -1 })
            .lean();

        res.json({ cases });
    } catch (error) {
        console.error('Get cases error:', error.message);
        res.status(500).json({ error: 'Failed to fetch cases.' });
    }
};

/**
 * GET /api/cases/:id
 * Get a single case by ID
 */
exports.getCaseById = async (req, res) => {
    try {
        const caseDoc = await Case.findOne({ _id: req.params.id, userId: req.userId })
            .populate('recommendedLawyers')
            .lean();

        if (!caseDoc) {
            return res.status(404).json({ error: 'Case not found.' });
        }

        res.json({ case: caseDoc });
    } catch (error) {
        console.error('Get case error:', error.message);
        res.status(500).json({ error: 'Failed to fetch case.' });
    }
};

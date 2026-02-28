/**
 * Case Routes
 */
const express = require('express');
const { body } = require('express-validator');
const { analyzeCase, getUserCases, getCaseById } = require('../controllers/caseController');
const auth = require('../middleware/auth');

const router = express.Router();

// POST /api/cases/analyze – Submit case for AI analysis (protected)
router.post('/analyze', auth, [
    body('title').trim().isLength({ min: 3, max: 200 }).withMessage('Title must be 3-200 characters'),
    body('description').trim().isLength({ min: 20, max: 5000 }).withMessage('Description must be 20-5000 characters'),
    body('location').trim().notEmpty().withMessage('Location is required')
], analyzeCase);

// GET /api/cases/user – Get all user cases (protected)
router.get('/user', auth, getUserCases);

// GET /api/cases/:id – Get single case (protected)
router.get('/:id', auth, getCaseById);

module.exports = router;

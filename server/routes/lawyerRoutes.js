/**
 * Lawyer Routes
 */
const express = require('express');
const { recommendLawyers, getAllLawyers, saveLawyer } = require('../controllers/lawyerController');
const auth = require('../middleware/auth');

const router = express.Router();

// GET /api/lawyers/recommend/:caseId – Get lawyer recommendations for a case (protected)
router.get('/recommend/:caseId', auth, recommendLawyers);

// GET /api/lawyers – List all lawyers
router.get('/', getAllLawyers);

// POST /api/lawyers/:lawyerId/save – Save/unsave a lawyer (protected)
router.post('/:lawyerId/save', auth, saveLawyer);

module.exports = router;

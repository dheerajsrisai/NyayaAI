const mongoose = require('mongoose');

const caseSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    title: {
        type: String,
        required: [true, 'Case title is required'],
        trim: true,
        maxlength: 200
    },
    description: {
        type: String,
        required: [true, 'Case description is required'],
        trim: true,
        maxlength: 5000
    },
    location: {
        type: String,
        required: [true, 'Location is required'],
        trim: true
    },
    // AI Analysis Result
    analysis: {
        case_type: { type: String, default: '' },
        detected_laws: [{ type: String }],
        user_rights: [{ type: String }],
        mistakes: [{ type: String }],
        defense_options: [{ type: String }],
        next_steps: [{ type: String }],
        risk_level: {
            type: String,
            enum: ['Low', 'Medium', 'High', ''],
            default: ''
        },
        summary: { type: String, default: '' }
    },
    recommendedLawyers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Lawyer'
    }],
    status: {
        type: String,
        enum: ['pending', 'analyzed', 'error'],
        default: 'pending'
    }
}, { timestamps: true });

module.exports = mongoose.model('Case', caseSchema);

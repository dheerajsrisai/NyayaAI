const mongoose = require('mongoose');

const legalKnowledgeSchema = new mongoose.Schema({
    category: {
        type: String,
        required: true,
        trim: true,
        index: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    section: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    keywords: [{
        type: String,
        trim: true,
        lowercase: true
    }],
    penalties: {
        type: String,
        default: ''
    },
    applicability: {
        type: String,
        default: ''
    }
}, { timestamps: true });

// Text index for keyword-based search (RAG retrieval)
legalKnowledgeSchema.index({
    title: 'text',
    description: 'text',
    content: 'text',
    keywords: 'text',
    category: 'text'
});

module.exports = mongoose.model('LegalKnowledge', legalKnowledgeSchema);

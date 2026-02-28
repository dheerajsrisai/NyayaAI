const mongoose = require('mongoose');

const lawyerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    specialization: {
        type: String,
        required: true,
        trim: true
    },
    location: {
        type: String,
        required: true,
        trim: true
    },
    experience_years: {
        type: Number,
        required: true,
        min: 0
    },
    rating: {
        type: Number,
        required: true,
        min: 0,
        max: 5,
        default: 4.0
    },
    contact_email: {
        type: String,
        required: true,
        trim: true
    },
    phone: {
        type: String,
        required: true,
        trim: true
    },
    verified: {
        type: Boolean,
        default: false
    },
    bio: {
        type: String,
        default: '',
        maxlength: 500
    },
    image_url: {
        type: String,
        default: ''
    }
}, { timestamps: true });

// Index for efficient lawyer matching queries
lawyerSchema.index({ specialization: 1, location: 1, rating: -1 });

module.exports = mongoose.model('Lawyer', lawyerSchema);

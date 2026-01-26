const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    questionText: {
        type: String,
        required: true
    },
    questionType: {
        type: String,
        enum: ['motivational', 'technical', 'behavioral', 'visa-awareness'],
        default: 'motivational'
    },
    starExpected: {
        type: Boolean,
        default: false
    },
    industryTags: {
        type: [String],
        default: ['all']
    },
    seniority: {
        type: [String],
        default: ['all']
    },
    skillArea: {
        type: [String],
        default: ['all']
    },
    source: {
        type: String,
        default: 'internal-curated'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Question', questionSchema);

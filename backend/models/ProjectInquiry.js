const mongoose = require('mongoose');

const ProjectInquirySchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    projectType: { type: String, required: true },
    footageSize: { type: String, required: true },
    deadline: { type: String, required: true },
    budgetRange: { type: String, required: true },
    description: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ProjectInquiry', ProjectInquirySchema);

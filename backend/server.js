require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const ProjectInquiry = require('./models/ProjectInquiry');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch((err) => {
        console.error('❌ MongoDB connection error:', err.message);
        console.log('\nMake sure you have replaced <YOUR_CLUSTER_ADDRESS_HERE> in the .env file with your actual cluster address (e.g. cluster0.xxxxx.mongodb.net)');
    });

// Routes
app.post('/api/inquiries', async (req, res) => {
    try {
        const { name, email, projectType, footageSize, deadline, budgetRange, description } = req.body;
        
        const newInquiry = new ProjectInquiry({
            name,
            email,
            projectType,
            footageSize,
            deadline,
            budgetRange,
            description
        });

        await newInquiry.save();
        res.status(201).json({ message: 'Project inquiry submitted successfully!', inquiry: newInquiry });
    } catch (error) {
        console.error('Error saving inquiry:', error);
        res.status(500).json({ error: 'Failed to submit project inquiry.', details: error.message });
    }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

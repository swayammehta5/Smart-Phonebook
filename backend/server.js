const express = require('express');
const cors = require('cors');
const path = require('path');
const contactRoutes = require('./routes/contactRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS so the React app can communicate with the backend
app.use(cors());

// Parse incoming JSON requests
app.use(express.json());

// Main API endpoints for phonebook operations
app.use('/api/contacts', contactRoutes);

// Simple health-check endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'Smart Phonebook API is operational' });
});

// Serve static assets if in production (optional hook)
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '../frontend/dist')));
    app.get('*', (req, res) => {
        res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
    });
}

// Start Server
app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`Smart Phonebook Backend Running on Port ${PORT}`);
    console.log(`Address: http://localhost:${PORT}`);
    console.log(`=========================================`);
});

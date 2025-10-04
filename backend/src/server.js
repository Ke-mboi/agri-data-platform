// src/server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

// Create Express app
const app = express();

// Middleware
app.use(cors());          // allow frontend on different port
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/agri')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err));

// Import routes
const farmerRoutes = require('./routes/farmerRoutes');
const cropRoutes = require('./routes/cropRoutes');
const soilRoutes = require('./routes/soilRoutes');

// Use routes
app.use('/api/farmers', farmerRoutes);
console.log("📌 Farmer routes loaded...");
app.use('/api/crops', cropRoutes);
console.log("📌 Crop routes loaded...");
app.use('/api/soil', soilRoutes);
console.log("📌 Soil routes loaded...");

// Basic test route
app.get('/', (req, res) => {
  res.send('🌱 Agri Data Platform Backend is running');
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

/**
 * server.js
 * Main entry point for the MoodTunes backend API.
 * Configures Express, middleware, and connects routes.
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const moodRoutes = require('./routes/moodRoutes');
const musicRoutes = require('./routes/musicRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Enable CORS for frontend communication
app.use(express.json()); // Parse incoming JSON requests

// Root Route
app.get('/', (req, res) => {
  res.json({ message: 'MoodTunes API Running' });
});

// API Routes
app.use('/api/moods', moodRoutes);
// We mount musicRoutes on /api/recommend as requested
app.use('/api/recommend', musicRoutes); 
app.use('/api/users', userRoutes);

// Global Error Handler Middleware
// Must be registered after all routes
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

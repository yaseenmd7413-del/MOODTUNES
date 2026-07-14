/**
 * server.js
 * Main entry point for the MoodTunes Node.js/Express backend.
 * This file configures the server and defines basic routes.
 */

const express = require('express');
const path = require('path');

// Initialize the Express application
const app = express();

// Define the port, defaulting to 3000 if not specified in environment variables
const PORT = process.env.PORT || 3000;

// Middleware to serve static files from the 'client' directory
// This allows the frontend HTML, CSS, and JS to be served by the backend
app.use(express.static(path.join(__dirname, '../client')));

// Middleware to parse incoming JSON requests
app.use(express.json());

// Basic API route for health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'success', message: 'MoodTunes API is running!' });
});

// Start the server and listen on the specified port
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

/**
 * moodRoutes.js
 * Defines the Express router for mood-related API endpoints.
 */

const express = require('express');
const router = express.Router();
const { getMoods } = require('../controllers/moodController');

// Route: GET /api/moods
router.get('/', getMoods);

module.exports = router;

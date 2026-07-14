/**
 * musicRoutes.js (Mounted at /api/recommend)
 * Defines the Express router for music recommendation API endpoints.
 */

const express = require('express');
const router = express.Router();
const { getRecommendationsPost, getRecommendationsGet } = require('../controllers/musicController');

// Route: POST /api/recommend
router.post('/', getRecommendationsPost);

// Route: GET /api/recommend/:mood
router.get('/:mood', getRecommendationsGet);

module.exports = router;

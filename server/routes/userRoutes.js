/**
 * userRoutes.js
 * Defines the Express router for user-related API endpoints.
 */

const express = require('express');
const router = express.Router();
const { getUserProfile } = require('../controllers/userController');

// Route: GET /api/users/profile
router.get('/profile', getUserProfile);

module.exports = router;

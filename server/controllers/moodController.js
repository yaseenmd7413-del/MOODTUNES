/**
 * moodController.js
 * Handles requests related to moods.
 */

const { availableMoods } = require('../data/songs');

/**
 * @desc    Get all available moods
 * @route   GET /api/moods
 * @access  Public
 */
const getMoods = (req, res, next) => {
  try {
    // Return the list of moods in the requested format
    res.status(200).json({
      success: true,
      data: availableMoods
    });
  } catch (error) {
    // Pass error to the global error handler
    next(error);
  }
};

module.exports = {
  getMoods,
};

/**
 * musicController.js
 * Handles requests related to music recommendations based on moods.
 */

const { songs, availableMoods } = require('../data/songs');

/**
 * @desc    Get music recommendations via POST
 * @route   POST /api/recommend
 * @access  Public
 */
const getRecommendationsPost = (req, res, next) => {
  try {
    const { mood } = req.body;

    // Validate if mood is provided and is a valid mood
    if (!mood || !availableMoods.includes(mood)) {
      return res.status(400).json({
        success: false,
        message: "Invalid mood selected."
      });
    }

    // Return the songs for the selected mood
    res.status(200).json({
      success: true,
      data: songs[mood]
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get music recommendations via GET parameter
 * @route   GET /api/recommend/:mood
 * @access  Public
 */
const getRecommendationsGet = (req, res, next) => {
  try {
    const { mood } = req.params;

    // Validate if mood is a valid mood
    if (!mood || !availableMoods.includes(mood)) {
      return res.status(400).json({
        success: false,
        message: "Invalid mood selected."
      });
    }

    // Return the songs for the selected mood
    res.status(200).json({
      success: true,
      data: songs[mood]
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRecommendationsPost,
  getRecommendationsGet
};

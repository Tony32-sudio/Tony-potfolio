const Achievement = require('../models/Achievement');

// @desc    Get all achievements
// @route   GET /api/achievements
// @access  Public
const getAchievements = async (req, res, next) => {
  try {
    const { category, year } = req.query;
    let query = {};

    if (category) {
      query.category = category;
    }

    if (year) {
      query.year = year;
    }

    const achievements = await Achievement.find(query).sort({ year: -1 });
    res.json({
      success: true,
      count: achievements.length,
      achievements
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single achievement
// @route   GET /api/achievements/:id
// @access  Public
const getAchievement = async (req, res, next) => {
  try {
    const achievement = await Achievement.findById(req.params.id);

    if (!achievement) {
      return res.status(404).json({ message: 'Achievement not found' });
    }

    res.json({
      success: true,
      achievement
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new achievement
// @route   POST /api/achievements
// @access  Private (Admin)
const createAchievement = async (req, res, next) => {
  try {
    const { title, description, icon, year, category } = req.body;

    const achievement = await Achievement.create({
      title,
      description,
      icon,
      year,
      category
    });

    res.status(201).json({
      success: true,
      achievement
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update achievement
// @route   PUT /api/achievements/:id
// @access  Private (Admin)
const updateAchievement = async (req, res, next) => {
  try {
    const { title, description, icon, year, category } = req.body;

    const achievement = await Achievement.findByIdAndUpdate(
      req.params.id,
      { title, description, icon, year, category },
      { new: true, runValidators: true }
    );

    if (!achievement) {
      return res.status(404).json({ message: 'Achievement not found' });
    }

    res.json({
      success: true,
      achievement
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete achievement
// @route   DELETE /api/achievements/:id
// @access  Private (Admin)
const deleteAchievement = async (req, res, next) => {
  try {
    const achievement = await Achievement.findByIdAndDelete(req.params.id);

    if (!achievement) {
      return res.status(404).json({ message: 'Achievement not found' });
    }

    res.json({
      success: true,
      message: 'Achievement deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAchievements,
  getAchievement,
  createAchievement,
  updateAchievement,
  deleteAchievement
};

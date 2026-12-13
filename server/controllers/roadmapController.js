const LearningRoadmap = require('../models/LearningRoadmap');

const DEFAULT_MILESTONES = [
  {
    stage: 'Beginner',
    title: 'Foundations',
    topics: ['Programming Fundamentals', 'Basic Aptitude', 'HTML and CSS'],
    weeklyGoal: 'Complete 3 core topics',
  },
  {
    stage: 'Intermediate',
    title: 'Core Development & DSA',
    topics: ['JavaScript', 'React', 'SQL', 'Data Structures'],
    weeklyGoal: 'Solve 10 problems & build 1 mini-project',
  },
  {
    stage: 'Advanced',
    title: 'Placement Readiness',
    topics: ['Problem-solving', 'Projects', 'Mock Interviews', 'Company Preparation'],
    weeklyGoal: 'Complete 2 full mock tests per week',
  },
];

// @desc    Get current student's roadmap
// @route   GET /api/roadmap
// @access  Private (STUDENT)
const getRoadmap = async (req, res, next) => {
  try {
    const roadmap = await LearningRoadmap.findOne({ userId: req.user._id }).sort({
      updatedAt: -1,
    });
    res.status(200).json({ success: true, roadmap });
  } catch (error) {
    next(error);
  }
};

// @desc    Create or reset roadmap for a career goal
// @route   POST /api/roadmap
// @access  Private (STUDENT)
const createRoadmap = async (req, res, next) => {
  try {
    const { careerGoal } = req.body;
    const roadmap = await LearningRoadmap.create({
      userId: req.user._id,
      careerGoal,
      milestones: DEFAULT_MILESTONES,
      completedTopics: [],
      progress: 0,
    });

    res.status(201).json({
      success: true,
      message: 'Learning roadmap created',
      roadmap,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update roadmap (completed topics, milestones, progress)
// @route   PUT /api/roadmap/:id
// @access  Private (STUDENT)
const updateRoadmap = async (req, res, next) => {
  try {
    const roadmap = await LearningRoadmap.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!roadmap) {
      return res.status(404).json({ success: false, message: 'Roadmap not found' });
    }

    if (req.body.completedTopics) {
      roadmap.completedTopics = req.body.completedTopics;
    }
    if (req.body.milestones) {
      roadmap.milestones = req.body.milestones;
    }

    const totalTopics = roadmap.milestones.reduce(
      (acc, m) => acc + (m.topics?.length || 0),
      0
    );
    roadmap.progress =
      totalTopics > 0
        ? Math.min(100, Math.round((roadmap.completedTopics.length / totalTopics) * 100))
        : 0;

    await roadmap.save();

    res.status(200).json({
      success: true,
      message: 'Roadmap updated',
      roadmap,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRoadmap,
  createRoadmap,
  updateRoadmap,
};

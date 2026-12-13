const InterviewQuestion = require('../models/InterviewQuestion');
const StudentProgress = require('../models/StudentProgress');

// @desc    Get all interview questions with filters
// @route   GET /api/interviews
// @access  Private
const getInterviewQuestions = async (req, res, next) => {
  try {
    const { category, topic, difficulty, search } = req.query;
    const query = {};

    if (category) query.category = category;
    if (topic) query.topic = topic;
    if (difficulty) query.difficulty = difficulty;
    if (search) query.question = { $regex: search, $options: 'i' };

    const questions = await InterviewQuestion.find(query).sort({ createdAt: -1 });
    const progress = await StudentProgress.findOne({
      userId: req.user._id,
      category: 'Interview Preparation',
    });

    res.status(200).json({
      success: true,
      questions,
      favorites: (progress?.favoriteQuestions || []).map(String),
      completed: (progress?.completedInterviewQuestions || []).map(String),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single interview question
// @route   GET /api/interviews/:id
// @access  Private
const getInterviewQuestionById = async (req, res, next) => {
  try {
    const question = await InterviewQuestion.findById(req.params.id);
    if (!question) {
      return res.status(404).json({ success: false, message: 'Interview question not found' });
    }
    res.status(200).json({ success: true, question });
  } catch (error) {
    next(error);
  }
};

// @desc    Create interview question (Admin)
// @route   POST /api/interviews
// @access  Private (ADMIN)
const createInterviewQuestion = async (req, res, next) => {
  try {
    const question = await InterviewQuestion.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Interview question created',
      question,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update interview question (Admin)
// @route   PUT /api/interviews/:id
// @access  Private (ADMIN)
const updateInterviewQuestion = async (req, res, next) => {
  try {
    const question = await InterviewQuestion.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!question) {
      return res.status(404).json({ success: false, message: 'Interview question not found' });
    }
    res.status(200).json({ success: true, question });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete interview question (Admin)
// @route   DELETE /api/interviews/:id
// @access  Private (ADMIN)
const deleteInterviewQuestion = async (req, res, next) => {
  try {
    const question = await InterviewQuestion.findByIdAndDelete(req.params.id);
    if (!question) {
      return res.status(404).json({ success: false, message: 'Interview question not found' });
    }
    res.status(200).json({ success: true, message: 'Interview question deleted' });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle favorite or completed for student
// @route   POST /api/interviews/:id/toggle
// @access  Private (STUDENT)
const toggleInterviewStatus = async (req, res, next) => {
  try {
    const { type } = req.body; // 'favorite' | 'complete'
    const field =
      type === 'favorite' ? 'favoriteQuestions' : 'completedInterviewQuestions';

    let progress = await StudentProgress.findOne({
      userId: req.user._id,
      category: 'Interview Preparation',
    });

    if (!progress) {
      progress = await StudentProgress.create({
        userId: req.user._id,
        category: 'Interview Preparation',
      });
    }

    const exists = progress[field].some((id) => String(id) === req.params.id);
    if (exists) {
      progress[field] = progress[field].filter((id) => String(id) !== req.params.id);
    } else {
      progress[field].push(req.params.id);
    }
    await progress.save();

    res.status(200).json({
      success: true,
      favorites: progress.favoriteQuestions.map(String),
      completed: progress.completedInterviewQuestions.map(String),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getInterviewQuestions,
  getInterviewQuestionById,
  createInterviewQuestion,
  updateInterviewQuestion,
  deleteInterviewQuestion,
  toggleInterviewStatus,
};

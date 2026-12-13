const Question = require('../models/Question');
const StudentProgress = require('../models/StudentProgress');

// @desc    Get all questions with filters (category, topic, difficulty, search)
// @route   GET /api/questions
// @access  Private
const getQuestions = async (req, res, next) => {
  try {
    const { category, topic, difficulty, search, page = 1, limit = 20 } = req.query;
    const query = {};

    if (category) query.category = category;
    if (topic) query.topic = topic;
    if (difficulty) query.difficulty = difficulty;
    if (search) {
      query.questionText = { $regex: search, $options: 'i' };
    }

    const skip = (Number(page) - 1) * Number(limit);

    // Hide correctAnswer from list for students unless they are ADMIN
    const projection = req.user.role === 'ADMIN' ? '' : '-correctAnswer -explanation';

    const [questions, total] = await Promise.all([
      Question.find(query)
        .select(projection)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Question.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      count: questions.length,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      questions,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single question by ID
// @route   GET /api/questions/:id
// @access  Private
const getQuestionById = async (req, res, next) => {
  try {
    const projection = req.user.role === 'ADMIN' ? '' : '-correctAnswer -explanation';
    const question = await Question.findById(req.params.id).select(projection);

    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }

    res.status(200).json({ success: true, question });
  } catch (error) {
    next(error);
  }
};

// @desc    Submit an answer for practice question and return correctness + explanation
// @route   POST /api/questions/:id/check
// @access  Private (STUDENT)
const checkAnswer = async (req, res, next) => {
  try {
    const { selectedOption } = req.body;
    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }

    const isCorrect = question.correctAnswer === selectedOption;

    if (isCorrect) {
      await StudentProgress.findOneAndUpdate(
        { userId: req.user._id, category: question.category },
        {
          $addToSet: { completedTopics: question.topic },
          $set: { updatedAt: new Date() },
        },
        { upsert: true, new: true }
      );
    }

    res.status(200).json({
      success: true,
      isCorrect,
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a question
// @route   POST /api/questions
// @access  Private (ADMIN)
const createQuestion = async (req, res, next) => {
  try {
    const question = await Question.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Question created successfully',
      question,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a question
// @route   PUT /api/questions/:id
// @access  Private (ADMIN)
const updateQuestion = async (req, res, next) => {
  try {
    const question = await Question.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Question updated successfully',
      question,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a question
// @route   DELETE /api/questions/:id
// @access  Private (ADMIN)
const deleteQuestion = async (req, res, next) => {
  try {
    const question = await Question.findByIdAndDelete(req.params.id);

    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Question deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getQuestions,
  getQuestionById,
  checkAnswer,
  createQuestion,
  updateQuestion,
  deleteQuestion,
};

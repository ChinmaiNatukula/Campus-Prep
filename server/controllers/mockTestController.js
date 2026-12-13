const MockTest = require('../models/MockTest');
const TestAttempt = require('../models/TestAttempt');
const StudentProgress = require('../models/StudentProgress');

// @desc    Get all mock tests (students see PUBLISHED; admins see all)
// @route   GET /api/mock-tests
// @access  Private
const getMockTests = async (req, res, next) => {
  try {
    const query = req.user.role === 'ADMIN' ? {} : { status: 'PUBLISHED' };
    const tests = await MockTest.find(query)
      .select('-questions')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      tests,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get student's test results
// @route   GET /api/mock-tests/results
// @access  Private
const getTestResults = async (req, res, next) => {
  try {
    const query = req.user.role === 'ADMIN' ? {} : { userId: req.user._id };
    const results = await TestAttempt.find(query)
      .populate('testId', 'title totalMarks duration')
      .populate('userId', 'name email college')
      .sort({ submittedAt: -1 });

    res.status(200).json({
      success: true,
      results,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single mock test with questions (without correctAnswer for students)
// @route   GET /api/mock-tests/:id
// @access  Private
const getMockTestById = async (req, res, next) => {
  try {
    const selectFields =
      req.user.role === 'ADMIN' ? '' : '-correctAnswer -explanation';

    const test = await MockTest.findById(req.params.id).populate({
      path: 'questions',
      select: selectFields,
    });

    if (!test) {
      return res.status(404).json({ success: false, message: 'Mock test not found' });
    }

    if (req.user.role !== 'ADMIN' && test.status !== 'PUBLISHED') {
      return res.status(403).json({ success: false, message: 'This test is not published' });
    }

    res.status(200).json({
      success: true,
      test,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a mock test
// @route   POST /api/mock-tests
// @access  Private (ADMIN)
const createMockTest = async (req, res, next) => {
  try {
    const test = await MockTest.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Mock test created successfully',
      test,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a mock test
// @route   PUT /api/mock-tests/:id
// @access  Private (ADMIN)
const updateMockTest = async (req, res, next) => {
  try {
    const test = await MockTest.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!test) {
      return res.status(404).json({ success: false, message: 'Mock test not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Mock test updated successfully',
      test,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Submit mock test & evaluate on backend
// @route   POST /api/mock-tests/:id/submit
// @access  Private (STUDENT)
const submitMockTest = async (req, res, next) => {
  try {
    const { answers = [], timeTaken = 0 } = req.body;
    const test = await MockTest.findById(req.params.id).populate('questions');

    if (!test) {
      return res.status(404).json({ success: false, message: 'Mock test not found' });
    }

    if (test.status !== 'PUBLISHED') {
      return res.status(400).json({ success: false, message: 'Test is not active' });
    }

    // Prevent duplicate submissions unless multiple attempts are allowed
    if (!test.allowMultipleAttempts) {
      const existingAttempt = await TestAttempt.findOne({
        userId: req.user._id,
        testId: test._id,
      });
      if (existingAttempt) {
        return res.status(400).json({
          success: false,
          message: 'You have already submitted this mock test',
        });
      }
    }

    const answerMap = new Map();
    answers.forEach((a) => {
      if (a.questionId) {
        answerMap.set(String(a.questionId), a.selectedOption || null);
      }
    });

    let score = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    const evaluatedAnswers = test.questions.map((q) => {
      const selectedOption = answerMap.get(String(q._id)) || null;
      if (!selectedOption) {
        unansweredCount += 1;
        return { questionId: q._id, selectedOption: null, isCorrect: false };
      }

      const isCorrect = selectedOption === q.correctAnswer;
      if (isCorrect) {
        correctCount += 1;
        score += q.marks || 1;
      } else {
        incorrectCount += 1;
      }

      return { questionId: q._id, selectedOption, isCorrect };
    });

    const attempt = await TestAttempt.create({
      userId: req.user._id,
      testId: test._id,
      answers: evaluatedAnswers,
      score,
      correctCount,
      incorrectCount,
      unansweredCount,
      timeTaken,
    });

    const percentage =
      test.totalMarks > 0 ? Math.round((score / test.totalMarks) * 100) : 0;

    // Update StudentProgress
    const allAttempts = await TestAttempt.find({ userId: req.user._id }).populate(
      'testId',
      'totalMarks'
    );
    const avgScore =
      allAttempts.length > 0
        ? Math.round(
            allAttempts.reduce((acc, item) => {
              const max = item.testId?.totalMarks || 1;
              return acc + (item.score / max) * 100;
            }, 0) / allAttempts.length
          )
        : 0;

    await StudentProgress.findOneAndUpdate(
      { userId: req.user._id, category: 'Mock Tests' },
      {
        attemptedTests: allAttempts.length,
        averageScore: avgScore,
        updatedAt: new Date(),
      },
      { upsert: true, new: true }
    );

    res.status(201).json({
      success: true,
      message: 'Mock test submitted and evaluated successfully',
      result: {
        attemptId: attempt._id,
        totalQuestions: test.questions.length,
        correctCount,
        incorrectCount,
        unansweredCount,
        score,
        totalMarks: test.totalMarks,
        percentage,
        timeTaken,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMockTests,
  getTestResults,
  getMockTestById,
  createMockTest,
  updateMockTest,
  submitMockTest,
};

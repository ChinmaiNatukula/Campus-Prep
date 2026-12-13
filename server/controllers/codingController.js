const CodingProblem = require('../models/CodingProblem');
const CodingSubmission = require('../models/CodingSubmission');

// @desc    Get all coding problems with filters
// @route   GET /api/coding/problems
// @access  Private
const getProblems = async (req, res, next) => {
  try {
    const { category, difficulty, search } = req.query;
    const query = {};

    if (category) query.category = category;
    if (difficulty) query.difficulty = difficulty;
    if (search) query.title = { $regex: search, $options: 'i' };

    const problems = await CodingProblem.find(query).sort({ createdAt: -1 });

    // Also fetch solved problem IDs for current user
    const solvedIds = await CodingSubmission.distinct('problemId', {
      userId: req.user._id,
      status: 'SOLVED',
    });

    res.status(200).json({
      success: true,
      problems,
      solvedProblemIds: solvedIds.map(String),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single coding problem
// @route   GET /api/coding/problems/:id
// @access  Private
const getProblemById = async (req, res, next) => {
  try {
    const problem = await CodingProblem.findById(req.params.id);
    if (!problem) {
      return res.status(404).json({ success: false, message: 'Coding problem not found' });
    }
    res.status(200).json({ success: true, problem });
  } catch (error) {
    next(error);
  }
};

// @desc    Create coding problem (Admin)
// @route   POST /api/coding/problems
// @access  Private (ADMIN)
const createProblem = async (req, res, next) => {
  try {
    const problem = await CodingProblem.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Coding problem created successfully',
      problem,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Submit or save code solution (Safe storage - no server-side arbitrary code execution)
// @route   POST /api/coding/submissions
// @access  Private (STUDENT)
const createSubmission = async (req, res, next) => {
  try {
    const { problemId, language, sourceCode, status = 'SOLVED' } = req.body;

    if (!problemId || !language || !sourceCode) {
      return res.status(400).json({
        success: false,
        message: 'problemId, language, and sourceCode are required',
      });
    }

    const problem = await CodingProblem.findById(problemId);
    if (!problem) {
      return res.status(404).json({ success: false, message: 'Coding problem not found' });
    }

    const submission = await CodingSubmission.create({
      userId: req.user._id,
      problemId,
      language,
      sourceCode,
      status: ['SAVED', 'SUBMITTED', 'SOLVED'].includes(status) ? status : 'SUBMITTED',
    });

    res.status(201).json({
      success: true,
      message: 'Solution saved successfully',
      submission,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current student's coding submissions
// @route   GET /api/coding/submissions
// @access  Private
const getSubmissions = async (req, res, next) => {
  try {
    const query = { userId: req.user._id };
    if (req.query.problemId) query.problemId = req.query.problemId;

    const submissions = await CodingSubmission.find(query)
      .populate('problemId', 'title difficulty category')
      .sort({ submittedAt: -1 });

    res.status(200).json({
      success: true,
      submissions,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProblems,
  getProblemById,
  createProblem,
  createSubmission,
  getSubmissions,
};

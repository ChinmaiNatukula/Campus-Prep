const User = require('../models/User');
const Question = require('../models/Question');
const MockTest = require('../models/MockTest');
const CodingProblem = require('../models/CodingProblem');
const TestAttempt = require('../models/TestAttempt');

// @desc    Get admin dashboard stats
// @route   GET /api/admin/dashboard
// @access  Private (ADMIN)
const getAdminDashboard = async (req, res, next) => {
  try {
    const [
      totalStudents,
      totalMockTests,
      totalQuestions,
      totalCodingProblems,
      attempts,
    ] = await Promise.all([
      User.countDocuments({ role: 'STUDENT' }),
      MockTest.countDocuments(),
      Question.countDocuments(),
      CodingProblem.countDocuments(),
      TestAttempt.find().populate('testId', 'totalMarks'),
    ]);

    const totalTestsAttempted = attempts.length;
    const avgStudentPerformance =
      totalTestsAttempted > 0
        ? Math.round(
            attempts.reduce((acc, a) => {
              const max = a.testId?.totalMarks || 1;
              return acc + (a.score / max) * 100;
            }, 0) / totalTestsAttempted
          )
        : 0;

    res.status(200).json({
      success: true,
      stats: {
        totalStudents,
        totalMockTests,
        totalQuestions,
        totalCodingProblems,
        totalTestsAttempted,
        avgStudentPerformance,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all students with search
// @route   GET /api/admin/students
// @access  Private (ADMIN)
const getStudents = async (req, res, next) => {
  try {
    const { search } = req.query;
    const query = { role: 'STUDENT' };
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { college: { $regex: search, $options: 'i' } },
      ];
    }
    const students = await User.find(query).select('-password').sort({ createdAt: -1 });
    res.status(200).json({ success: true, students });
  } catch (error) {
    next(error);
  }
};

// @desc    Update student account status
// @route   PUT /api/admin/students/:id/status
// @access  Private (ADMIN)
const updateStudentStatus = async (req, res, next) => {
  try {
    const { accountStatus } = req.body;
    if (!['ACTIVE', 'INACTIVE', 'SUSPENDED'].includes(accountStatus)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }
    const student = await User.findOneAndUpdate(
      { _id: req.params.id, role: 'STUDENT' },
      { accountStatus },
      { new: true }
    ).select('-password');

    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    res.status(200).json({ success: true, student });
  } catch (error) {
    next(error);
  }
};

// @desc    Get admin reports
// @route   GET /api/admin/reports
// @access  Private (ADMIN)
const getReports = async (req, res, next) => {
  try {
    const recentAttempts = await TestAttempt.find()
      .populate('userId', 'name email college')
      .populate('testId', 'title totalMarks')
      .sort({ submittedAt: -1 })
      .limit(25);

    res.status(200).json({
      success: true,
      recentAttempts,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAdminDashboard,
  getStudents,
  updateStudentStatus,
  getReports,
};

const User = require('../models/User');
const TestAttempt = require('../models/TestAttempt');
const CodingSubmission = require('../models/CodingSubmission');
const StudentProgress = require('../models/StudentProgress');
const LearningRoadmap = require('../models/LearningRoadmap');
const MockTest = require('../models/MockTest');
const Announcement = require('../models/Announcement');

// @desc    Get student profile
// @route   GET /api/students/profile
// @access  Private (STUDENT)
const getProfile = async (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
};

// @desc    Update student profile
// @route   PUT /api/students/profile
// @access  Private (STUDENT)
const updateProfile = async (req, res, next) => {
  try {
    const allowedFields = ['name', 'college', 'department', 'graduationYear', 'phone', 'profileImage'];
    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    }).select('-password');

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get student dashboard data from MongoDB
// @route   GET /api/students/dashboard
// @access  Private (STUDENT)
const getDashboard = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const [
      attempts,
      solvedSubmissions,
      progressRecords,
      roadmap,
      upcomingTests,
      announcements,
    ] = await Promise.all([
      TestAttempt.find({ userId })
        .populate('testId', 'title totalMarks duration')
        .sort({ submittedAt: -1 }),
      CodingSubmission.distinct('problemId', { userId, status: 'SOLVED' }),
      StudentProgress.find({ userId }),
      LearningRoadmap.findOne({ userId }).sort({ updatedAt: -1 }),
      MockTest.find({ status: 'PUBLISHED' })
        .select('title description duration totalMarks startDate endDate')
        .sort({ createdAt: -1 })
        .limit(4),
      Announcement.find({ status: 'PUBLISHED' })
        .sort({ publishedAt: -1 })
        .limit(3),
    ]);

    const totalTestsAttempted = attempts.length;
    const totalScorePercent = attempts.reduce((acc, a) => {
      const maxMarks = a.testId?.totalMarks || 1;
      return acc + (a.score / maxMarks) * 100;
    }, 0);
    const averageTestScore =
      totalTestsAttempted > 0 ? Math.round(totalScorePercent / totalTestsAttempted) : 0;

    const codingProblemsSolved = solvedSubmissions.length;

    const interviewProgressRecord = progressRecords.find(
      (p) => p.category === 'Interview Preparation'
    );
    const interviewPrepProgress = interviewProgressRecord
      ? interviewProgressRecord.completedInterviewQuestions.length
      : 0;

    // Placement readiness score computed from real metrics
    const roadmapProgress = roadmap ? roadmap.progress : 0;
    const placementReadinessScore = Math.min(
      100,
      Math.round(
        averageTestScore * 0.4 +
          Math.min(codingProblemsSolved * 5, 30) +
          roadmapProgress * 0.3
      )
    );

    const recentTestResults = attempts.slice(0, 5).map((a) => ({
      _id: a._id,
      testTitle: a.testId?.title || 'Mock Test',
      score: a.score,
      totalMarks: a.testId?.totalMarks || 0,
      correctCount: a.correctCount,
      incorrectCount: a.incorrectCount,
      submittedAt: a.submittedAt,
    }));

    res.status(200).json({
      success: true,
      stats: {
        totalTestsAttempted,
        averageTestScore,
        codingProblemsSolved,
        interviewPrepProgress,
        placementReadinessScore,
      },
      recentTestResults,
      upcomingTests,
      announcements,
      roadmap: roadmap
        ? { careerGoal: roadmap.careerGoal, progress: roadmap.progress }
        : null,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get student progress records
// @route   GET /api/students/progress
// @access  Private (STUDENT)
const getProgress = async (req, res, next) => {
  try {
    const progress = await StudentProgress.find({ userId: req.user._id });
    res.status(200).json({
      success: true,
      progress,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfile,
  updateProfile,
  getDashboard,
  getProgress,
};

const express = require('express');
const router = express.Router();
const {
  getInterviewQuestions,
  getInterviewQuestionById,
  createInterviewQuestion,
  updateInterviewQuestion,
  deleteInterviewQuestion,
  toggleInterviewStatus,
} = require('../controllers/interviewController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getInterviewQuestions);
router.get('/:id', getInterviewQuestionById);
router.post('/:id/toggle', authorize('STUDENT'), toggleInterviewStatus);

router.post('/', authorize('ADMIN'), createInterviewQuestion);
router.put('/:id', authorize('ADMIN'), updateInterviewQuestion);
router.delete('/:id', authorize('ADMIN'), deleteInterviewQuestion);

module.exports = router;

const express = require('express');
const router = express.Router();
const {
  getQuestions,
  getQuestionById,
  checkAnswer,
  createQuestion,
  updateQuestion,
  deleteQuestion,
} = require('../controllers/questionController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getQuestions);
router.get('/:id', getQuestionById);
router.post('/:id/check', checkAnswer);

// Admin only routes
router.post('/', authorize('ADMIN'), createQuestion);
router.put('/:id', authorize('ADMIN'), updateQuestion);
router.delete('/:id', authorize('ADMIN'), deleteQuestion);

module.exports = router;

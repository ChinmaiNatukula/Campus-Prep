const express = require('express');
const router = express.Router();
const {
  getMockTests,
  getTestResults,
  getMockTestById,
  createMockTest,
  updateMockTest,
  submitMockTest,
} = require('../controllers/mockTestController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getMockTests);
router.get('/results', getTestResults);
router.get('/:id', getMockTestById);
router.post('/:id/submit', authorize('STUDENT'), submitMockTest);

// Admin routes
router.post('/', authorize('ADMIN'), createMockTest);
router.put('/:id', authorize('ADMIN'), updateMockTest);

module.exports = router;

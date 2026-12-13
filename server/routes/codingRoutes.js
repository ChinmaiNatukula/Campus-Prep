const express = require('express');
const router = express.Router();
const {
  getProblems,
  getProblemById,
  createProblem,
  createSubmission,
  getSubmissions,
} = require('../controllers/codingController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/problems', getProblems);
router.get('/problems/:id', getProblemById);
router.post('/problems', authorize('ADMIN'), createProblem);

router.post('/submissions', authorize('STUDENT'), createSubmission);
router.get('/submissions', getSubmissions);

module.exports = router;

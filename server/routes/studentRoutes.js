const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  getDashboard,
  getProgress,
} = require('../controllers/studentController');
const { protect, authorize } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateMiddleware');
const { updateProfileValidator } = require('../validators/authValidator');

router.use(protect, authorize('STUDENT'));

router.get('/profile', getProfile);
router.put('/profile', updateProfileValidator, validateRequest, updateProfile);
router.get('/dashboard', getDashboard);
router.get('/progress', getProgress);

module.exports = router;

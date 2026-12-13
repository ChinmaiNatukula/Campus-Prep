const express = require('express');
const router = express.Router();
const {
  getRoadmap,
  createRoadmap,
  updateRoadmap,
} = require('../controllers/roadmapController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect, authorize('STUDENT'));

router.get('/', getRoadmap);
router.post('/', createRoadmap);
router.put('/:id', updateRoadmap);

module.exports = router;

const express = require('express');
const router = express.Router();
const {
  getAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} = require('../controllers/announcementController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getAnnouncements);
router.post('/', authorize('ADMIN'), createAnnouncement);
router.put('/:id', authorize('ADMIN'), updateAnnouncement);
router.delete('/:id', authorize('ADMIN'), deleteAnnouncement);

module.exports = router;

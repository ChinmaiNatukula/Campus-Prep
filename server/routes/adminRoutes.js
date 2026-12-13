const express = require('express');
const router = express.Router();
const {
  getAdminDashboard,
  getStudents,
  updateStudentStatus,
  getReports,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect, authorize('ADMIN'));

router.get('/dashboard', getAdminDashboard);
router.get('/students', getStudents);
router.put('/students/:id/status', updateStudentStatus);
router.get('/reports', getReports);

module.exports = router;

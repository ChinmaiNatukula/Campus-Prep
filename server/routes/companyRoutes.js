const express = require('express');
const router = express.Router();
const {
  getCompanies,
  getCompanyById,
  createCompany,
  updateCompany,
  deleteCompany,
} = require('../controllers/companyController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getCompanies);
router.get('/:id', getCompanyById);

router.post('/', authorize('ADMIN'), createCompany);
router.put('/:id', authorize('ADMIN'), updateCompany);
router.delete('/:id', authorize('ADMIN'), deleteCompany);

module.exports = router;

const express = require('express');
const router = express.Router();
const {
  createInquiry,
  getAllInquiries,
  updateInquiry,
  deleteInquiry
} = require('../controllers/inquiryController');
const { protectAdmin } = require('../middleware/auth');

// Public route: submit inquiry
router.post('/', createInquiry);

// Protected routes (Admin only)
router.get('/', protectAdmin, getAllInquiries);
router.put('/:id', protectAdmin, updateInquiry);
router.delete('/:id', protectAdmin, deleteInquiry);

module.exports = router;


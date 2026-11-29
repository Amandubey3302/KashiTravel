const express = require('express');
const router = express.Router();
const {
  getReviews,
  createReview,
  getAllReviewsAdmin,
  toggleReviewApproval,
  deleteReview
} = require('../controllers/reviewController');
const { protectAdmin } = require('../middleware/auth');

// Public routes
router.get('/', getReviews);
router.post('/', createReview);

// Protected Admin routes
router.get('/admin', protectAdmin, getAllReviewsAdmin);
router.put('/:id', protectAdmin, toggleReviewApproval);
router.delete('/:id', protectAdmin, deleteReview);

module.exports = router;


const express = require('express');
const router = express.Router();
const {
  adminLogin,
  getAdminProfile,
  updateAdminProfile,
  getDashboardStats
} = require('../controllers/authController');
const { protectAdmin } = require('../middleware/auth');

router.post('/login', adminLogin);
router.get('/me', protectAdmin, getAdminProfile);
router.put('/profile', protectAdmin, updateAdminProfile);
router.get('/stats', protectAdmin, getDashboardStats);

module.exports = router;


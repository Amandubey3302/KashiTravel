const express = require('express');
const router = express.Router();
const {
  getPackages,
  getPackageBySlug,
  createPackage,
  updatePackage,
  deletePackage
} = require('../controllers/packageController');
const { protectAdmin } = require('../middleware/auth');

router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

// Public routes
router.get('/', getPackages);
router.get('/:slug', getPackageBySlug);

// Protected routes (Admin only)
router.post('/', protectAdmin, createPackage);
router.put('/:id', protectAdmin, updatePackage);
router.delete('/:id', protectAdmin, deletePackage);

module.exports = router;


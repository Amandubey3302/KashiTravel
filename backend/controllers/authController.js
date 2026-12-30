const Admin = require('../models/Admin');
const Package = require('../models/Package');
const Booking = require('../models/Booking');
const Inquiry = require('../models/Inquiry');
const jwt = require('jsonwebtoken');

// Generate JWT token
const generateToken = (id) => {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error('Set JWT_SECRET to a random value with at least 32 characters before issuing admin tokens.');
  }
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRE || '7d'
    }
  );
};

// @desc    Admin login
// @route   POST /api/admin/login
// @access  Public
exports.adminLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password'
      });
    }

    const admin = await Admin.findOne({ email: email.toLowerCase().trim() });
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const isMatch = await admin.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const token = generateToken(admin._id);

    res.status(200).json({
      success: true,
      token,
      admin: {
        id: admin._id,
        email: admin.email,
        name: admin.name,
        phone: admin.phone || '',
        role: admin.role
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current admin profile
// @route   GET /api/admin/me
// @access  Private (Admin)
exports.getAdminProfile = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      admin: {
        id: req.admin._id,
        email: req.admin.email,
        name: req.admin.name,
        phone: req.admin.phone || '',
        role: req.admin.role
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update Admin Profile (Name, Email, Phone, Password)
// @route   PUT /api/admin/profile
// @access  Private (Admin)
exports.updateAdminProfile = async (req, res, next) => {
  try {
    const admin = await Admin.findById(req.admin._id);

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: 'Admin account not found'
      });
    }

    const { name, email, phone, password } = req.body;

    if (name && name.trim()) {
      admin.name = name.trim();
    }

    if (phone !== undefined) {
      admin.phone = phone.trim();
    }

    if (email && email.toLowerCase().trim() !== admin.email) {
      const emailTrimmed = email.toLowerCase().trim();
      const existing = await Admin.findOne({ email: emailTrimmed, _id: { $ne: admin._id } });
      if (existing) {
        return res.status(400).json({
          success: false,
          message: 'Another admin account already exists with this email address'
        });
      }
      admin.email = emailTrimmed;
    }

    if (password && password.trim().length > 0) {
      if (password.trim().length < 6) {
        return res.status(400).json({
          success: false,
          message: 'New password must be at least 6 characters long'
        });
      }
      admin.password = password.trim(); // Will be hashed by pre('save') hook
    }

    const updatedAdmin = await admin.save();

    res.status(200).json({
      success: true,
      message: 'Admin profile updated successfully',
      admin: {
        id: updatedAdmin._id,
        email: updatedAdmin.email,
        name: updatedAdmin.name,
        phone: updatedAdmin.phone || '',
        role: updatedAdmin.role
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get Admin Dashboard Stats
// @route   GET /api/admin/stats
// @access  Private (Admin)
exports.getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalPackages,
      totalBookings,
      pendingBookings,
      confirmedBookings,
      totalInquiries,
      newInquiries,
      recentBookings,
      revenueResult
    ] = await Promise.all([
      Package.countDocuments(),
      Booking.countDocuments(),
      Booking.countDocuments({ status: 'Pending' }),
      Booking.countDocuments({ status: 'Confirmed' }),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: 'New' }),
      Booking.find().sort({ createdAt: -1 }).limit(5),
      Booking.aggregate([
        { $match: { status: { $in: ['Confirmed', 'Completed'] } } },
        { $group: { _id: null, total: { $sum: '$totalPrice' } } }
      ])
    ]);

    const totalRevenue = revenueResult.length > 0 ? revenueResult[0].total : 0;

    res.status(200).json({
      success: true,
      stats: {
        totalPackages,
        totalBookings,
        pendingBookings,
        confirmedBookings,
        totalInquiries,
        newInquiries,
        totalRevenue
      },
      recentBookings
    });
  } catch (error) {
    next(error);
  }
};

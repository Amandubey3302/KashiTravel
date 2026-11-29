const Review = require('../models/Review');

// @desc    Get all approved reviews (Public)
// @route   GET /api/reviews
// @access  Public
exports.getReviews = async (req, res, next) => {
  try {
    const { limit = 10, packageVisited } = req.query;
    const filter = { approved: true };

    if (packageVisited) {
      filter.packageVisited = { $regex: packageVisited, $options: 'i' };
    }

    const reviews = await Review.find(filter)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit, 10));

    res.status(200).json({
      success: true,
      count: reviews.length,
      reviews
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Submit a new review (Public)
// @route   POST /api/reviews
// @access  Public
exports.createReview = async (req, res, next) => {
  try {
    const { name, location, rating, title, comment, packageVisited } = req.body;

    if (!name || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Name and testimonial comment are required.'
      });
    }

    const review = await Review.create({
      name: name.trim(),
      location: location ? location.trim() : 'India',
      rating: Number(rating) || 5,
      title: title ? title.trim() : 'Blessed Pilgrimage Experience',
      comment: comment.trim(),
      packageVisited: packageVisited || 'Divine Kashi Darshan',
      approved: true // Auto-approved for verified experience
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for sharing your divine experience! Your testimonial is live.',
      review
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all reviews including unapproved (Admin)
// @route   GET /api/reviews/admin
// @access  Private (Admin)
exports.getAllReviewsAdmin = async (req, res, next) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reviews.length,
      reviews
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle review approval
// @route   PUT /api/reviews/:id
// @access  Private (Admin)
exports.toggleReviewApproval = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    if (req.body.approved !== undefined) {
      review.approved = req.body.approved;
    } else {
      review.approved = !review.approved;
    }

    await review.save();

    res.status(200).json({
      success: true,
      message: `Review ${review.approved ? 'approved' : 'hidden'} successfully`,
      review
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private (Admin)
exports.deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Review removed successfully'
    });
  } catch (error) {
    next(error);
  }
};


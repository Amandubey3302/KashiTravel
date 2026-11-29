const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Devotee name is required'],
      trim: true
    },
    location: {
      type: String,
      default: 'India',
      trim: true
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: 1,
      max: 5,
      default: 5
    },
    title: {
      type: String,
      default: 'Blessed Experience',
      trim: true
    },
    comment: {
      type: String,
      required: [true, 'Review comment is required'],
      trim: true
    },
    packageVisited: {
      type: String,
      default: 'Kashi Vishwanath Darshan'
    },
    approved: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Review', ReviewSchema);


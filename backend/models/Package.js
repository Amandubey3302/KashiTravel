const mongoose = require('mongoose');

const ItineraryDaySchema = new mongoose.Schema({
  day: {
    type: Number,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  activities: {
    type: [String],
    default: []
  }
});

const PackageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Package name is required'],
      trim: true
    },
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must contain only lowercase letters, numbers and hyphen-separated words']
    },
    tagline: {
      type: String,
      default: ''
    },
    duration: {
      type: String,
      required: [true, 'Duration is required'] // e.g. "3 Days / 2 Nights"
    },
    destinations: {
      type: [String],
      required: [true, 'At least one destination is required']
    },
    price: {
      type: Number,
      required: [true, 'Package price is required']
    },
    itinerary: {
      type: [ItineraryDaySchema],
      default: []
    },
    included: {
      type: [String],
      required: [true, 'Included items are required']
    },
    excluded: {
      type: [String],
      required: [true, 'Excluded items are required']
    },
    images: {
      type: [String],
      required: [true, 'At least one image is required']
    },
    featured: {
      type: Boolean,
      default: false
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      default: 'Kashi Special'
    },
    type: {
      type: String,
      required: [true, 'Type is required'],
      default: 'Spiritual Yatra'
    },
    overview: {
      type: String,
      default: ''
    },
    highlights: {
      type: [String],
      default: []
    },
    pickupDrop: {
      type: String,
      default: 'Varanasi Airport / Railway Station'
    },
    bestTimeToVisit: {
      type: String,
      default: 'October to March'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Package', PackageSchema);

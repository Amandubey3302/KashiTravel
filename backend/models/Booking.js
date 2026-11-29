const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      unique: true,
      default: () => `MYKT-${Math.floor(100000 + Math.random() * 900000)}`
    },
    packageId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Package',
      required: [true, 'Package ID is required']
    },
    packageName: {
      type: String,
      required: [true, 'Package name is required']
    },
    name: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Customer email is required'],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address']
    },
    phone: {
      type: String,
      required: [true, 'Contact phone number is required'],
      trim: true,
      match: [/^[0-9]{10}$/, 'Phone number must be exactly 10 digits']
    },
    travelDateFrom: {
      type: Date,
      required: [true, 'Travel start date is required']
    },
    travelDateTo: {
      type: Date,
      required: [true, 'Travel end date is required']
    },
    guests: {
      type: Number,
      required: [true, 'Number of guests is required'],
      min: [1, 'At least 1 guest required']
    },
    guestType: {
      type: String,
      enum: ['Solo Pilgrim', 'Family / Group', 'Senior Citizens', 'Couples'],
      default: 'Family / Group'
    },
    pricePerPerson: {
      type: Number,
      required: [true, 'Price per person is required']
    },
    totalPrice: {
      type: Number,
      required: [true, 'Total price is required']
    },
    specialRequests: {
      type: String,
      default: ''
    },
    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
      default: 'Pending'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Booking', BookingSchema);

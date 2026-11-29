const Booking = require('../models/Booking');
const Package = require('../models/Package');

const phoneRegex = /^[0-9]{10}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Public
exports.createBooking = async (req, res, next) => {
  try {
    const {
      packageId,
      packageName,
      name,
      email,
      phone,
      travelDateFrom,
      travelDateTo,
      guests,
      guestType,
      pricePerPerson,
      totalPrice,
      specialRequests
    } = req.body;

    if (!packageId || !name || !email || !phone || !travelDateFrom || !travelDateTo || !guests) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: package, name, email, phone, dates, and number of guests.'
      });
    }

    // Email validation
    const trimmedEmail = email.trim().toLowerCase();
    if (!emailRegex.test(trimmedEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email address. Please enter a valid email format.'
      });
    }

    // Phone validation: exactly 10 digits
    const cleanedPhone = phone.toString().trim().replace(/[\s\-+]/g, '');
    const standardPhone = cleanedPhone.length === 12 && cleanedPhone.startsWith('91')
      ? cleanedPhone.slice(2)
      : cleanedPhone;

    if (!phoneRegex.test(standardPhone)) {
      return res.status(400).json({
        success: false,
        message: 'Phone number must be exactly 10 digits (digits only).'
      });
    }

    // Date validations
    const fromDate = new Date(travelDateFrom);
    const toDate = new Date(travelDateTo);

    if (isNaN(fromDate.getTime()) || isNaN(toDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid travel start and end dates.'
      });
    }

    // Check that travel start date is not in the past (midnight comparison)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const fromDateZero = new Date(fromDate);
    fromDateZero.setHours(0, 0, 0, 0);

    if (fromDateZero < today) {
      return res.status(400).json({
        success: false,
        message: 'Travel start date cannot be in the past. Please select today or a future date.'
      });
    }

    if (toDate < fromDate) {
      return res.status(400).json({
        success: false,
        message: 'Travel end date must be on or after travel start date.'
      });
    }

    // Lookup package to ensure validity and correct pricing
    let targetPkgName = packageName;
    let calculatedPricePerPerson = Number(pricePerPerson) || 0;

    const pkg = await Package.findById(packageId);
    if (pkg) {
      targetPkgName = pkg.name;
      calculatedPricePerPerson = typeof pkg.price === 'number'
        ? pkg.price
        : (pkg.price?.standard || pkg.price?.budget || calculatedPricePerPerson);
    }

    const guestCount = parseInt(guests, 10) || 1;
    const finalTotalPrice = Number(totalPrice) || (guestCount * calculatedPricePerPerson);

    const booking = await Booking.create({
      packageId,
      packageName: targetPkgName,
      name: name.trim(),
      email: trimmedEmail,
      phone: standardPhone,
      travelDateFrom: fromDate,
      travelDateTo: toDate,
      guests: guestCount,
      guestType: guestType || 'Family / Group',
      pricePerPerson: calculatedPricePerPerson,
      totalPrice: finalTotalPrice,
      specialRequests: specialRequests || '',
      status: 'Pending'
    });

    res.status(201).json({
      success: true,
      message: 'Booking request submitted successfully! Our Yatra coordinator will connect with you shortly.',
      booking
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all bookings (with status filter)
// @route   GET /api/bookings
// @access  Private (Admin)
exports.getAllBookings = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const filter = {};

    if (status && status !== 'All') {
      filter.status = status;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { packageName: { $regex: search, $options: 'i' } },
        { bookingId: { $regex: search, $options: 'i' } }
      ];
    }

    const bookings = await Booking.find(filter)
      .populate('packageId', 'name slug images duration')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single booking by ID
// @route   GET /api/bookings/:id
// @access  Private (Admin)
exports.getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('packageId');
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.status(200).json({
      success: true,
      booking
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update booking status / details
// @route   PUT /api/bookings/:id
// @access  Private (Admin)
exports.updateBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Booking updated successfully',
      booking
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete booking
// @route   DELETE /api/bookings/:id
// @access  Private (Admin)
exports.deleteBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found with the specified ID.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Booking permanently deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
};

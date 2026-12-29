const Booking = require('../models/Booking');
const DarshanSlot = require('../models/DarshanSlot');
const Ticket = require('../models/Ticket');

// Helper: generate token number  e.g. "A102"
const generateToken = (position, hour) => {
  const prefix = String.fromCharCode(65 + Math.floor(hour / 3)); // A=0-2h, B=3-5h …
  return `${prefix}${String(position).padStart(3, '0')}`;
};

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
  const { slotId, totalAmount } = req.body;

  try {
    const slot = await DarshanSlot.findById(slotId);
    if (!slot)                    return res.status(404).json({ message: 'Slot not found' });
    if (slot.availableSeats <= 0) return res.status(400).json({ message: 'No seats available' });

    // Queue position = how many confirmed bookings exist for this slot already
    const confirmedCount = await Booking.countDocuments({ slotId, status: 'Confirmed' });
    const queuePosition        = confirmedCount + 1;
    const estimatedWaitMinutes = queuePosition * 2;

    // Parse hour from slot startTime for prefix
    const hour = parseInt((slot.startTime || '00:00').split(':')[0], 10);
    const tokenNumber = generateToken(queuePosition, hour);

    const booking = new Booking({
      userId: req.user._id,
      slotId,
      totalAmount,
      queuePosition,
      estimatedWaitMinutes,
      tokenNumber,
    });

    const createdBooking = await booking.save();

    // Decrease available seats
    slot.availableSeats -= 1;
    await slot.save();

    // Generate Ticket
    const ticket = new Ticket({
      bookingId: createdBooking._id,
      qrCode: `TICKET-${createdBooking._id}-${Date.now()}`,
    });
    await ticket.save();

    // Mark booking as confirmed
    createdBooking.status = 'Confirmed';
    await createdBooking.save();

    res.status(201).json({ booking: createdBooking, ticket });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get user bookings
// @route   GET /api/bookings
// @access  Private
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id })
      .populate({
        path: 'slotId',
        populate: { path: 'templeId', select: 'templeName location image city state' },
      })
      .sort('-createdAt');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('userId', 'name email phone')
      .populate({
        path: 'slotId',
        populate: { path: 'templeId', select: 'templeName location image city state' },
      });

    if (booking) {
      if (
        booking.userId._id.toString() !== req.user._id.toString() &&
        req.user.role !== 'Admin'
      ) {
        return res.status(401).json({ message: 'Not authorized' });
      }
      res.json(booking);
    } else {
      res.status(404).json({ message: 'Booking not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Cancel a booking
// @route   DELETE /api/bookings/:id
// @access  Private
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (booking) {
      if (booking.userId.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
        return res.status(401).json({ message: 'Not authorized' });
      }
      booking.status = 'Cancelled';
      await booking.save();

      const slot = await DarshanSlot.findById(booking.slotId);
      if (slot) { slot.availableSeats += 1; await slot.save(); }

      res.json({ message: 'Booking cancelled' });
    } else {
      res.status(404).json({ message: 'Booking not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get ALL bookings (Admin)
// @route   GET /api/bookings/all
// @access  Private/Admin
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({})
      .populate('userId', 'name email phone')
      .populate({
        path: 'slotId',
        populate: { path: 'templeId', select: 'templeName location' },
      })
      .sort('-createdAt');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
  getAllBookings,
};

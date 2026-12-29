const Booking  = require('../models/Booking');
const DarshanSlot = require('../models/DarshanSlot');
const Temple = require('../models/Temple');
const User = require('../models/User');

// Helper: get date N days ago
const daysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(0, 0, 0, 0);
  return d;
};

// @desc    Admin analytics dashboard data
// @route   GET /api/analytics/dashboard
// @access  Private/Admin
const getDashboardStats = async (req, res) => {
  try {
    const totalBookings   = await Booking.countDocuments({ status: 'Confirmed' });
    const totalRevenue    = await Booking.aggregate([
      { $match: { status: 'Confirmed' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]);
    const totalTemples    = await Temple.countDocuments({ isActive: true });
    const totalUsers      = await User.countDocuments({ role: 'User' });

    // Today's bookings
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayBookings = await Booking.countDocuments({
      status: 'Confirmed',
      createdAt: { $gte: todayStart },
    });

    // Last 7 days daily bookings (for line chart)
    const dailyBookings = [];
    for (let i = 6; i >= 0; i--) {
      const start = daysAgo(i);
      const end   = new Date(start);
      end.setDate(end.getDate() + 1);
      const count = await Booking.countDocuments({
        status: 'Confirmed',
        createdAt: { $gte: start, $lt: end },
      });
      dailyBookings.push({
        date: start.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
        bookings: count,
      });
    }

    // Booking status breakdown (for pie chart)
    const statusBreakdown = await Booking.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // Recent 10 bookings
    const recentBookings = await Booking.find({ status: 'Confirmed' })
      .populate('userId', 'name email')
      .populate({
        path: 'slotId',
        populate: { path: 'templeId', select: 'templeName location' },
      })
      .sort('-createdAt')
      .limit(10);

    res.json({
      stats: {
        totalBookings,
        totalRevenue: totalRevenue[0]?.total || 0,
        totalTemples,
        totalUsers,
        todayBookings,
      },
      dailyBookings,
      statusBreakdown: statusBreakdown.map(s => ({ name: s._id, value: s.count })),
      recentBookings,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Crowd prediction for a specific temple
// @route   GET /api/analytics/crowd/:templeId
// @access  Public
const getCrowdPrediction = async (req, res) => {
  try {
    const { templeId } = req.params;

    // Get all slots for this temple
    const slots = await DarshanSlot.find({ templeId });
    const slotIds = slots.map(s => s._id);

    // Count bookings per hour slot
    const bookingsBySlot = await Booking.aggregate([
      { $match: { slotId: { $in: slotIds }, status: 'Confirmed' } },
      { $group: { _id: '$slotId', count: { $sum: 1 } } },
    ]);

    // Build hour-by-hour crowd data
    const hourMap = {};
    for (let h = 5; h <= 20; h++) {
      hourMap[h] = { hour: `${h.toString().padStart(2,'0')}:00`, count: 0 };
    }

    for (const slot of slots) {
      const hour = parseInt((slot.startTime || '06:00').split(':')[0], 10);
      if (hourMap[hour] === undefined) continue;
      const found = bookingsBySlot.find(b => b._id.toString() === slot._id.toString());
      if (found) hourMap[hour].count += found.count;
    }

    const hourlyData = Object.values(hourMap);
    const maxCount   = Math.max(...hourlyData.map(h => h.count), 1);

    // Normalise to crowd level 0-10
    const crowdData = hourlyData.map(h => ({
      ...h,
      crowdLevel: Math.round((h.count / maxCount) * 10),
      label: h.count === 0 ? 'Very Low' :
             h.count / maxCount < 0.3 ? 'Low' :
             h.count / maxCount < 0.6 ? 'Moderate' :
             h.count / maxCount < 0.85 ? 'High' : 'Very High',
    }));

    // Best time = lowest crowd level
    const bestTimes = [...crowdData]
      .filter(h => {
        const hr = parseInt(h.hour, 10);
        return hr >= 6 && hr <= 18;
      })
      .sort((a, b) => a.crowdLevel - b.crowdLevel)
      .slice(0, 3);

    res.json({ crowdData, bestTimes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDashboardStats, getCrowdPrediction };

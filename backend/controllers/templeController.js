const Temple = require('../models/Temple');

// @desc    Get all temples with search/filter
// @route   GET /api/temples?city=&state=&category=&sort=&q=
// @access  Public
const getTemples = async (req, res) => {
  try {
    const { city, state, category, sort, q } = req.query;
    const filter = { isActive: true };

    if (q)        filter.templeName = { $regex: q, $options: 'i' };
    if (city)     filter.city       = { $regex: city, $options: 'i' };
    if (state)    filter.state      = { $regex: state, $options: 'i' };
    if (category) filter.category   = category;

    let query = Temple.find(filter);

    if (sort === 'rating')   query = query.sort({ rating: -1 });
    else if (sort === 'popular') query = query.sort({ totalVisitors: -1 });
    else                         query = query.sort({ createdAt: -1 });

    const temples = await query;
    res.json(temples);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get temple by ID
// @route   GET /api/temples/:id
// @access  Public
const getTempleById = async (req, res) => {
  try {
    const temple = await Temple.findById(req.params.id);
    if (temple) {
      res.json(temple);
    } else {
      res.status(404).json({ message: 'Temple not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a temple
// @route   POST /api/temples
// @access  Private/Admin
const createTemple = async (req, res) => {
  const {
    templeName, location, city, state, category,
    darshanStartTime, darshanEndTime, description, image,
    rating, dressCode, entryFee, nearbyServices, travelOptions,
  } = req.body;

  try {
    const temple = new Temple({
      templeName, location, city, state, category,
      darshanStartTime, darshanEndTime, description, image,
      rating, dressCode, entryFee, nearbyServices, travelOptions,
    });
    const createdTemple = await temple.save();
    res.status(201).json(createdTemple);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a temple
// @route   PUT /api/temples/:id
// @access  Private/Admin
const updateTemple = async (req, res) => {
  try {
    const temple = await Temple.findById(req.params.id);
    if (temple) {
      Object.assign(temple, req.body);
      const updatedTemple = await temple.save();
      res.json(updatedTemple);
    } else {
      res.status(404).json({ message: 'Temple not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a temple
// @route   DELETE /api/temples/:id
// @access  Private/Admin
const deleteTemple = async (req, res) => {
  try {
    const temple = await Temple.findById(req.params.id);
    if (temple) {
      await temple.deleteOne();
      res.json({ message: 'Temple removed' });
    } else {
      res.status(404).json({ message: 'Temple not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTemples,
  getTempleById,
  createTemple,
  updateTemple,
  deleteTemple,
};

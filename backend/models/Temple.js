const mongoose = require('mongoose');

const nearbyServiceSchema = new mongoose.Schema({
  name: String,
  type: String, // 'hotel' | 'food' | 'parking'
  distance: String,
  rating: Number,
  price: String,
  phone: String,
}, { _id: false });

const travelOptionSchema = new mongoose.Schema({
  mode: String, // 'bus' | 'train' | 'auto'
  from: String,
  route: String,
  frequency: String,
  duration: String,
  fare: String,
}, { _id: false });

const templeSchema = mongoose.Schema(
  {
    templeName:       { type: String, required: true },
    location:         { type: String, required: true },
    city:             { type: String, default: '' },
    state:            { type: String, default: '' },
    category:         { type: String, default: 'Hindu', enum: ['Hindu', 'Jain', 'Buddhist', 'Sikh', 'Other'] },
    darshanStartTime: { type: String, required: true },
    darshanEndTime:   { type: String, required: true },
    description:      { type: String },
    image:            { type: String },
    rating:           { type: Number, default: 4.2, min: 1, max: 5 },
    totalVisitors:    { type: Number, default: 0 },
    dressCode:        { type: String, default: 'Traditional attire recommended. No sleeveless or shorts.' },
    entryFee:         { type: String, default: 'Free' },
    nearbyServices:   { type: [nearbyServiceSchema], default: [] },
    travelOptions:    { type: [travelOptionSchema], default: [] },
    isActive:         { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Temple = mongoose.model('Temple', templeSchema);
module.exports = Temple;

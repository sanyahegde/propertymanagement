const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  property_id: { type: String, required: true, unique: true, trim: true },
  title: { type: String, required: true, trim: true },
  address: { type: String, required: true, trim: true },
  city: { type: String, required: true, trim: true },
  state: { type: String, required: true, trim: true },
  zip: { type: String, required: true, trim: true },
  rent: { type: Number, required: true },
  bedrooms: { type: Number, required: true },
  bathrooms: { type: Number, required: true },
  sqft: { type: Number },
  description: { type: String, trim: true },
  image: { type: String, default: '/images/property-placeholder.jpg' },
  images: [String],
  video: { type: String, trim: true },
  availableFrom: { type: Date },
  status: { type: String, enum: ['For Rent', 'Rented'], default: 'For Rent' },
  active: { type: Boolean, default: true },
  featured: { type: Boolean, default: false },
  amenities: [String],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Property', propertySchema);

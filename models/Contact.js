const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, trim: true },
  propertyAddress: { type: String, trim: true },
  message: { type: String, required: true, trim: true },
  type: { type: String, enum: ['owner', 'tenant', 'general'], default: 'general' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Contact', contactSchema);

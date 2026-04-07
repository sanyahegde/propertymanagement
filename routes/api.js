const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const Property = require('../models/Property');

// Submit contact form
router.post('/contact', async (req, res) => {
  try {
    const { name, email, phone, propertyAddress, message, type } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }
    await Contact.create({ name, email, phone, propertyAddress, message, type });
    res.json({ success: true, message: 'Thank you! We will be in touch shortly.' });
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

// Get started / rental analysis form
router.post('/get-started', async (req, res) => {
  try {
    const { name, email, phone, propertyAddress, message } = req.body;
    if (!name || !email || !propertyAddress) {
      return res.status(400).json({ error: 'Name, email, and property address are required.' });
    }
    await Contact.create({
      name, email, phone, propertyAddress,
      message: message || 'Rental analysis request',
      type: 'owner'
    });
    res.json({ success: true, message: 'Thank you! Your free rental analysis is on its way.' });
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

// Get properties (JSON API)
router.get('/properties', async (req, res) => {
  try {
    const properties = await Property.find({ available: true }).sort({ createdAt: -1 });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch properties.' });
  }
});

module.exports = router;

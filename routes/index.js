const express = require('express');
const router = express.Router();
const Property = require('../models/Property');
const Testimonial = require('../models/Testimonial');

// Home
router.get('/', async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ featured: true }).limit(6);
    res.render('index', { page: 'home', testimonials });
  } catch (err) {
    res.render('index', { page: 'home', testimonials: [] });
  }
});

// Owner Services
router.get('/owner-services', (req, res) => {
  res.render('owner-services', { page: 'owner-services' });
});

// Tenant Services
router.get('/tenant-services', (req, res) => {
  res.render('tenant-services', { page: 'tenant-services' });
});

// Properties / Search Rentals
router.get('/properties', async (req, res) => {
  try {
    const { bedrooms, maxRent, city } = req.query;
    const filter = { available: true };
    if (bedrooms) filter.bedrooms = { $gte: parseInt(bedrooms) };
    if (maxRent) filter.rent = { $lte: parseInt(maxRent) };
    if (city) filter.city = new RegExp(city, 'i');
    const properties = await Property.find(filter).sort({ createdAt: -1 });
    res.render('properties', { page: 'properties', properties, query: req.query });
  } catch (err) {
    res.render('properties', { page: 'properties', properties: [], query: {} });
  }
});

// About
router.get('/about', (req, res) => {
  res.render('about', { page: 'about' });
});

// Contact
router.get('/contact', (req, res) => {
  res.render('contact', { page: 'contact', success: null, error: null });
});

// Get Started
router.get('/get-started', (req, res) => {
  res.render('get-started', { page: 'get-started', success: null, error: null });
});

module.exports = router;

require('dotenv').config();
const mongoose = require('mongoose');
const Property = require('./models/Property');
const Testimonial = require('./models/Testimonial');

const properties = [
  {
    property_id: 'PROP-001',
    title: 'Modern 3BR in Downtown',
    address: '456 Oak Avenue',
    active: true,
    city: 'Phoenix',
    state: 'AZ',
    zip: '85001',
    rent: 2200,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1450,
    description: 'Beautiful modern home with updated kitchen, hardwood floors, and a spacious backyard. Walking distance to restaurants and shops.',
    available: true,
    featured: true,
    amenities: ['Garage', 'Washer/Dryer', 'Central AC', 'Fenced Yard']
  },
  {
    title: 'Cozy 2BR Townhouse',
    address: '789 Elm Street',
    city: 'Scottsdale',
    state: 'AZ',
    zip: '85251',
    rent: 1800,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1100,
    description: 'Charming townhouse in a quiet neighborhood with community pool and close to top-rated schools.',
    available: true,
    featured: true,
    amenities: ['Pool', 'Patio', 'Dishwasher', 'Pet Friendly']
  },
  {
    title: 'Spacious 4BR Family Home',
    address: '123 Maple Drive',
    city: 'Gilbert',
    state: 'AZ',
    zip: '85234',
    rent: 2800,
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2200,
    description: 'Large family home with open floor plan, gourmet kitchen, 3-car garage, and resort-style backyard with pool.',
    available: true,
    featured: true,
    amenities: ['Pool', '3-Car Garage', 'Smart Home', 'Solar Panels']
  },
  {
    title: 'Luxury 1BR Apartment',
    address: '321 Central Ave, Unit 405',
    city: 'Phoenix',
    state: 'AZ',
    zip: '85004',
    rent: 1500,
    bedrooms: 1,
    bathrooms: 1,
    sqft: 750,
    description: 'High-rise luxury apartment with stunning city views, modern finishes, and access to rooftop amenities.',
    available: true,
    featured: true,
    amenities: ['Rooftop Pool', 'Gym', 'Concierge', 'Parking']
  },
  {
    title: '3BR Ranch Style Home',
    address: '555 Desert Rose Lane',
    city: 'Mesa',
    state: 'AZ',
    zip: '85201',
    rent: 1950,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1600,
    description: 'Well-maintained ranch home with large lot, covered patio, and updated bathrooms. Great school district.',
    available: true,
    featured: true,
    amenities: ['Large Lot', 'Covered Patio', 'Storage Shed', 'RV Gate']
  },
  {
    title: '2BR Condo with Mountain Views',
    address: '888 Camelback Rd, Unit 210',
    city: 'Phoenix',
    state: 'AZ',
    zip: '85016',
    rent: 2100,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1050,
    description: 'Stunning condo with panoramic mountain views, granite countertops, and resort-style community amenities.',
    available: true,
    featured: true,
    amenities: ['Mountain Views', 'Pool', 'Fitness Center', 'Gated']
  }
];

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Property Owner',
    text: 'Premier Property Management has been incredible. They found a qualified tenant within two weeks and handle everything seamlessly. My returns have never been better.',
    rating: 5,
    featured: true
  },
  {
    name: 'James Rodriguez',
    role: 'Multi-Property Owner',
    text: 'The online portal is a game changer. I can see statements, approve maintenance, and communicate with my manager all in one place. Truly professional operation.',
    rating: 5,
    featured: true
  },
  {
    name: 'Ronak H.',
    role: 'Resident',
    text: 'As a tenant, the maintenance response time is outstanding. Any issue I report is handled quickly and professionally. Best rental experience I have ever had.',
    rating: 5,
    featured: true
  },
  {
    name: 'Michael Thompson',
    role: 'Property Owner',
    text: 'After trying two other management companies, Premier is night and day. Transparent fees, excellent communication, and they actually care about my property.',
    rating: 5,
    featured: true
  },
  {
    name: 'Amanda Foster',
    role: 'Property Owner',
    text: 'I was nervous about renting my home when I relocated. Premier made the entire process stress-free. Monthly reports are detailed and my property is in great hands.',
    rating: 5,
    featured: true
  },
  {
    name: 'David Park',
    role: 'Resident',
    text: 'Moving in was smooth and organized. The online portal makes paying rent and submitting requests so easy. The team is always friendly and responsive.',
    rating: 5,
    featured: true
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Property.deleteMany({});
    await Testimonial.deleteMany({});
    console.log('Cleared existing data');

    await Property.insertMany(properties);
    console.log(`Inserted ${properties.length} properties`);

    await Testimonial.insertMany(testimonials);
    console.log(`Inserted ${testimonials.length} testimonials`);

    console.log('Seed completed successfully!');
  } catch (err) {
    console.error('Seed error:', err);
  } finally {
    await mongoose.disconnect();
  }
}

seed();

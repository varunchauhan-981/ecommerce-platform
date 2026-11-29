const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

// Get all products (with search & category filter)
router.get('/', async (req, res) => {
  try {
    const { search, category } = req.query;
    const query = {};
    if (search) query.name = { $regex: search, $options: 'i' };
    if (category && category !== 'All') query.category = category;

    const products = await Product.find(query).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add a product
router.post('/', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Seed sample products quickly
router.post('/seed', async (req, res) => {
  const sampleProducts = [
    { name: 'Wireless Noise-Canceling Headphones', category: 'Electronics', price: 2999, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', description: 'Deep bass, 30-hour battery life, Bluetooth 5.3.' },
    { name: 'Mechanical Gaming Keyboard', category: 'Electronics', price: 3499, image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500', description: 'RGB backlit tactile switches with aluminum frame.' },
    { name: 'Classic Cotton Hoodie', category: 'Fashion', price: 1299, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500', description: '100% heavyweight combed cotton fleece.' },
    { name: 'Running Sneakers', category: 'Fashion', price: 2499, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', description: 'Lightweight breathable mesh with cushioned sole.' },
    { name: 'Minimalist Desk Lamp', category: 'Home', price: 899, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500', description: 'Adjustable warm/cool LED lighting with USB port.' },
    { name: 'Insulated Stainless Flask', category: 'Home', price: 699, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500', description: 'Keeps drinks hot for 12 hours and cold for 24 hours.' }
  ];
  await Product.deleteMany({});
  const created = await Product.insertMany(sampleProducts);
  res.json(created);
});

module.exports = router;
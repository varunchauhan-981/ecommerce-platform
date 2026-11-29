const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, default: 'https://via.placeholder.com/300x200' },
  description: { type: String, required: true },
  stock: { type: Number, default: 20 }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
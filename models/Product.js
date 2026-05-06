const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  category: {
    type: String,
    required: true,
    enum: ['dry-fruits', 'shilajit', 'nuts', 'seeds', 'herbs', 'other']
  },
  imageUrl: { type: String, default: '' },
  stock: { type: Number, required: true, default: 0, min: 0 },
  unit: { type: String, default: 'kg' },
  origin: { type: String, default: 'Gilgit Baltistan' },
  featured: { type: Boolean, default: false },
  rating: { type: Number, default: 4.5, min: 0, max: 5 },
  reviews: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);

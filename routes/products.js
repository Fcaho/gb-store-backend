const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// POST seed initial products — YE ROUTE /:id SE PEHLE HONA CHAHIYE
router.post('/admin/seed', async (req, res) => {
  try {
    await Product.deleteMany({});
    const seedProducts = [
      { name: 'Hunza Walnuts', description: 'Premium organic walnuts from Hunza Valley, rich in omega-3 fatty acids and antioxidants. Hand-picked and naturally dried.', price: 1200, category: 'nuts', imageUrl: 'https://images.unsplash.com/photo-1563412886-8b7f6b98ef80?w=600&q=80', stock: 50, unit: 'kg', featured: true, rating: 4.8, reviews: 124 },
      { name: 'Pure Shilajit Resin', description: 'Authentic Gilgit Baltistan Shilajit, sourced from high-altitude rocks at 4000m+. Full-spectrum minerals and fulvic acid.', price: 3500, category: 'shilajit', imageUrl: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&q=80', stock: 30, unit: 'g', featured: true, rating: 4.9, reviews: 89 },
      { name: 'Mulberry Dried', description: 'Sun-dried Hunza mulberries, naturally sweet and packed with vitamins. No preservatives added.', price: 800, category: 'dry-fruits', imageUrl: 'https://images.unsplash.com/photo-1615485500704-8e3b67f1e38e?w=600&q=80', stock: 80, unit: 'kg', featured: true, rating: 4.7, reviews: 67 },
      { name: 'Apricot Kernel Oil', description: 'Cold-pressed apricot kernel oil from organically grown Hunza apricots. Rich in vitamins A and E.', price: 950, category: 'other', imageUrl: 'https://images.unsplash.com/photo-1596042749173-68c0e3e05e2c?w=600&q=80', stock: 40, unit: 'ml', rating: 4.6, reviews: 43 },
      { name: 'Pine Nuts (Chilgoza)', description: 'Rare Chilgoza pine nuts from Gilgit forests. Known for their unique flavor and high nutritional value.', price: 4500, category: 'nuts', imageUrl: 'https://images.unsplash.com/photo-1614066849-71f2b59b1ade?w=600&q=80', stock: 25, unit: 'kg', featured: true, rating: 4.9, reviews: 112 },
      { name: 'Dry Apricots', description: 'Traditional Hunza dry apricots, sun-dried naturally. High in fiber, iron, and potassium.', price: 700, category: 'dry-fruits', imageUrl: 'https://images.unsplash.com/photo-1595475884562-073b63869d79?w=600&q=80', stock: 100, unit: 'kg', rating: 4.5, reviews: 201 },
      { name: 'Almonds Kaghan', description: 'Premium almonds from Kaghan Valley. Crunchy and nutritious, perfect for snacking or cooking.', price: 1800, category: 'nuts', imageUrl: 'https://images.unsplash.com/photo-1574570192994-f7a46cebb3d2?w=600&q=80', stock: 60, unit: 'kg', rating: 4.7, reviews: 78 },
      { name: 'Shilajit Capsules', description: 'Standardized Shilajit extract in easy-to-take capsules. 500mg per capsule, 60 capsules per pack.', price: 2200, category: 'shilajit', imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80', stock: 45, unit: 'pack', featured: false, rating: 4.8, reviews: 56 },
    ];
    const products = await Product.insertMany(seedProducts);
    res.json({ success: true, message: `${products.length} products seeded`, products });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET all products (with optional category filter & search)
router.get('/', async (req, res) => {
  try {
    const { category, search, featured, limit = 50, page = 1 } = req.query;
    let query = {};
    if (category && category !== 'all') query.category = category;
    if (featured === 'true') query.featured = true;
    if (search) query.name = { $regex: search, $options: 'i' };

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const products = await Product.find(query).skip(skip).limit(parseInt(limit)).sort({ createdAt: -1 });
    const total = await Product.countDocuments(query);

    res.json({ success: true, products, total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create product
router.post('/', async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json({ success: true, product });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT update product
router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, product });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE product
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

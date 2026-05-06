const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// POST seed initial products — YE ROUTE /:id SE PEHLE HONA CHAHIYE
router.post('/admin/seed', async (req, res) => {
  try {
    await Product.deleteMany({});
    const seedProducts = [
      {
        name: 'Hunza Walnuts',
        description: 'Premium organic walnuts from Hunza Valley, rich in omega-3 fatty acids and antioxidants. Hand-picked and naturally dried.',
        price: 1200, category: 'nuts', stock: 50, unit: 'kg', featured: true, rating: 4.8, reviews: 124,
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Walnuts_-_whole_and_shelled.jpg/1200px-Walnuts_-_whole_and_shelled.jpg',
      },
      {
        name: 'Pure Shilajit Resin',
        description: 'Authentic Gilgit Baltistan Shilajit, sourced from high-altitude rocks at 4000m+. Full-spectrum minerals and fulvic acid.',
        price: 3500, category: 'shilajit', stock: 30, unit: 'g', featured: true, rating: 4.9, reviews: 89,
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Shilajit_-_the_destroyer_of_weakness.jpg/1200px-Shilajit_-_the_destroyer_of_weakness.jpg',
      },
      {
        name: 'Mulberry Dried',
        description: 'Sun-dried Hunza mulberries, naturally sweet and packed with vitamins. No preservatives added.',
        price: 800, category: 'dry-fruits', stock: 80, unit: 'kg', featured: true, rating: 4.7, reviews: 67,
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Morus-nigra4.jpg/1200px-Morus-nigra4.jpg',
      },
      {
        name: 'Apricot Kernel Oil',
        description: 'Cold-pressed apricot kernel oil from organically grown Hunza apricots. Rich in vitamins A and E.',
        price: 950, category: 'other', stock: 40, unit: 'ml', rating: 4.6, reviews: 43,
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Prunus_armeniaca_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-111.jpg/800px-Prunus_armeniaca_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-111.jpg',
      },
      {
        name: 'Pine Nuts (Chilgoza)',
        description: 'Rare Chilgoza pine nuts from Gilgit forests. Known for their unique flavor and high nutritional value.',
        price: 4500, category: 'nuts', stock: 25, unit: 'kg', featured: true, rating: 4.9, reviews: 112,
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Pine_nuts.jpg/1200px-Pine_nuts.jpg',
      },
      {
        name: 'Dry Apricots',
        description: 'Traditional Hunza dry apricots, sun-dried naturally. High in fiber, iron, and potassium.',
        price: 700, category: 'dry-fruits', stock: 100, unit: 'kg', rating: 4.5, reviews: 201,
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Dried_Apricots.jpg/1200px-Dried_Apricots.jpg',
      },
      {
        name: 'Almonds Kaghan',
        description: 'Premium almonds from Kaghan Valley. Crunchy and nutritious, perfect for snacking or cooking.',
        price: 1800, category: 'nuts', stock: 60, unit: 'kg', rating: 4.7, reviews: 78,
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Almonds_kernel.jpg/1200px-Almonds_kernel.jpg',
      },
      {
        name: 'Shilajit Capsules',
        description: 'Standardized Shilajit extract in easy-to-take capsules. 500mg per capsule, 60 capsules per pack.',
        price: 2200, category: 'shilajit', stock: 45, unit: 'pack', featured: false, rating: 4.8, reviews: 56,
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Pistachio_nuts_in_bowl.jpg/1200px-Pistachio_nuts_in_bowl.jpg',
      },
      {
        name: 'Black Raisins (Kishmish)',
        description: 'Seedless black raisins from the fertile valleys of Gilgit Baltistan. Naturally sweet and rich in iron.',
        price: 650, category: 'dry-fruits', stock: 90, unit: 'kg', rating: 4.6, reviews: 88,
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/01_Raisins.jpg/1200px-01_Raisins.jpg',
      },
      {
        name: 'Hunza Apricot Seeds',
        description: 'Raw apricot kernels from organic Hunza apricots. Traditionally used for their nutritional benefits.',
        price: 550, category: 'seeds', stock: 70, unit: 'kg', rating: 4.4, reviews: 45,
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Flax_seeds.jpg/1200px-Flax_seeds.jpg',
      },
    ];
    const products = await Product.insertMany(seedProducts);
    res.json({ success: true, message: `${products.length} products seeded`, products });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET all products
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

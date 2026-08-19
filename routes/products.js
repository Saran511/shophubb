import express from 'express';
import Product from '../models/Product.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { mockProducts } from '../data/mockData.js';

const router = express.Router();

// Get all products with filters and search
router.get('/', async (req, res) => {
  try {
    const { category, minPrice, maxPrice, search, sort, page = 1, limit = 12 } = req.query;
    
    // Demo mode - return mock products
    if (global.DEMO_MODE) {
      let filtered = [...mockProducts];

      // Merge with real products from database
      try {
        const realProducts = await Product.find({ isActive: true }).sort('-createdAt').populate('reviews');
        realProducts.forEach(rp => {
          if (!filtered.find(p => p._id === rp._id.toString() || p.name === rp.name)) {
            filtered.unshift({ ...rp.toObject(), _id: rp._id.toString() });
          }
        });
      } catch (err) {
        console.error('Error fetching real products in demo mode:', err);
      }

      // Filter by category
      if (category && category !== 'all') {
        filtered = filtered.filter(p => p.category === category);
      }

      // Filter by search
      if (search) {
        filtered = filtered.filter(p => 
          p.name.toLowerCase().includes(search.toLowerCase())
        );
      }

      // Filter by price
      if (minPrice || maxPrice) {
        filtered = filtered.filter(p => {
          if (minPrice && p.price < Number(minPrice)) return false;
          if (maxPrice && p.price > Number(maxPrice)) return false;
          return true;
        });
      }

      // Sort
      if (sort === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (sort === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
      } else if (sort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
      } else {
        filtered.sort((a, b) => b.sales - a.sales);
      }

      // Paginate
      const skip = (page - 1) * limit;
      const paginatedProducts = filtered.slice(skip, skip + Number(limit));

      return res.status(200).json({
        success: true,
        total: filtered.length,
        page: Number(page),
        pages: Math.ceil(filtered.length / limit),
        products: paginatedProducts,
        demoMode: true
      });
    }
    
    let filter = { isActive: true };

    // Search
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }

    // Category filter
    if (category && category !== 'all') {
      filter.category = category;
    }

    // Price filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // Sorting
    let sortBy = '-createdAt';
    if (sort) {
      const sortMap = {
        'newest': '-createdAt',
        'price-low': 'price',
        'price-high': '-price',
        'rating': '-rating',
        'bestseller': '-sales'
      };
      sortBy = sortMap[sort] || '-createdAt';
    }

    // Pagination
    const skip = (page - 1) * limit;

    const products = await Product.find(filter)
      .sort(sortBy)
      .skip(skip)
      .limit(Number(limit))
      .populate('reviews');

    const total = await Product.countDocuments(filter);

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      products
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Get featured products
router.get('/featured', async (req, res) => {
  try {
    // Demo mode - return mock featured products
    if (global.DEMO_MODE) {
      const mockFeaturedProducts = [
        { _id: 'prod1', name: 'Wireless Headphones', category: 'Electronics', price: 79.99, salePrice: null, thumbnail: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop', rating: 4.5, numReviews: 128, stock: 45, sku: 'ELEC-001', description: 'Premium wireless headphones with active noise cancellation.', reviews: [], featured: true },
        { _id: 'prod5', name: 'Smart Coffee Maker', category: 'Home', price: 129.99, salePrice: 89.99, thumbnail: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=300&h=300&fit=crop', rating: 4.7, numReviews: 203, stock: 30, sku: 'HOME-001', description: 'WiFi-enabled smart coffee maker.', reviews: [], featured: true },
        { _id: 'prod7', name: 'JavaScript Mastery Guide', category: 'Books', price: 39.99, salePrice: 29.99, thumbnail: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=300&fit=crop', rating: 4.9, numReviews: 312, stock: 150, sku: 'BOK-001', description: 'Complete guide to modern JavaScript.', reviews: [], featured: true },
        { _id: 'prod12', name: 'Performance Running Shoes', category: 'Sports', price: 129.99, salePrice: 99.99, thumbnail: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop', rating: 4.7, numReviews: 234, stock: 40, sku: 'SPO-002', description: 'Lightweight performance running shoes.', reviews: [], featured: true },
        { _id: 'prod2', name: 'USB-C Fast Charger', category: 'Electronics', price: 24.99, salePrice: 12.99, thumbnail: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&h=300&fit=crop', rating: 4.8, numReviews: 256, stock: 200, sku: 'ELEC-002', description: 'Ultra-fast USB-C charger.', reviews: [], featured: true },
        { _id: 'prod9', name: 'Ergonomic Gaming Mouse', category: 'Electronics', price: 59.99, salePrice: 44.99, thumbnail: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=300&fit=crop', rating: 4.6, numReviews: 178, stock: 55, sku: 'ELEC-003', description: 'High-precision ergonomic gaming mouse.', reviews: [], featured: true },
        { _id: 'prod11', name: 'Modern LED Desk Lamp', category: 'Home', price: 49.99, salePrice: 39.99, thumbnail: 'https://images.unsplash.com/photo-1507473885765-e6ed057ab3fe?w=300&h=300&fit=crop', rating: 4.8, numReviews: 112, stock: 70, sku: 'HOME-002', description: 'Adjustable LED desk lamp.', reviews: [], featured: true },
        { _id: 'prod3', name: 'Premium Cotton T-Shirt', category: 'Clothing', price: 29.99, salePrice: 19.99, thumbnail: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop', rating: 4.3, numReviews: 89, stock: 120, sku: 'CLO-001', description: 'Ultra-soft premium cotton t-shirt.', reviews: [], featured: true }
      ];
      let featured = [...mockFeaturedProducts];
      
      // Merge with real featured products from database
      try {
        const realFeatured = await Product.find({ featured: true, isActive: true }).limit(8).populate('reviews');
        realFeatured.forEach(rp => {
          if (!featured.find(p => p._id === rp._id.toString() || p.name === rp.name)) {
            featured.unshift({ ...rp.toObject(), _id: rp._id.toString() });
          }
        });
      } catch (err) {
        console.error('Error fetching real featured products in demo mode:', err);
      }

      return res.status(200).json({
        success: true,
        products: featured,
        demoMode: true
      });
    }

    const products = await Product.find({ featured: true, isActive: true })
      .limit(8)
      .populate('reviews');

    res.status(200).json({
      success: true,
      products
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    if (req.params.id === 'undefined') {
      return res.status(404).json({ success: false, message: 'Invalid product ID' });
    }

    // Demo mode - return mock product detail
    if (global.DEMO_MODE) {
      const product = mockProducts.find(p => p._id === req.params.id);
      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      return res.status(200).json({ success: true, product, demoMode: true });
    }

    const product = await Product.findById(req.params.id)
      .populate({
        path: 'reviews',
        populate: { path: 'user' }
      });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.status(200).json({
      success: true,
      product
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Create product (admin only)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { name, description, price, category, stock, sku, images } = req.body;

    if (!name || !description || !price || !category || !stock || !sku) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    const product = await Product.create({
      name,
      description,
      price,
      category,
      stock,
      sku,
      images,
      createdBy: req.user._id
    });

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      product
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Update product (admin only)
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (req.params.id === 'undefined') {
      return res.status(404).json({ success: false, message: 'Invalid product ID' });
    }

    let product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      product
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Delete product (admin only)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (req.params.id === 'undefined') {
      return res.status(404).json({ success: false, message: 'Invalid product ID' });
    }

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Get categories
router.get('/categories/list', async (req, res) => {
  try {
    const categories = await Product.distinct('category');
    res.status(200).json({
      success: true,
      categories
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

export default router;

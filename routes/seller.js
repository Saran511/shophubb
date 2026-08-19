import express from 'express';
import Product from '../models/Product.js';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import mongoose from 'mongoose';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const router = express.Router();

// Multer configuration for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../public/uploads/products');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1E9)}${path.extname(file.originalname)}`);
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Middleware to check if user is a seller (disabled for development)
const checkSeller = async (req, res, next) => {
  next();
};

// Helper function to safely convert IDs for MongoDB queries
const convertIdForQuery = (id) => {
  // For demo users (string IDs starting with "demo_"), keep as is
  if (typeof id === 'string' && id.startsWith('demo_')) {
    return id;
  }
  // For valid ObjectId strings, convert to ObjectId
  if (typeof id === 'string' && mongoose.Types.ObjectId.isValid(id)) {
    return new mongoose.Types.ObjectId(id);
  }
  // Otherwise return as is
  return id;
};

// All seller routes require authentication
router.use(protect);

// GET seller dashboard stats
router.get('/dashboard/stats', checkSeller, async (req, res) => {
  try {
    const userId = convertIdForQuery(req.user._id);
    const totalProducts = await Product.countDocuments({ createdBy: userId });
    const activeProducts = await Product.countDocuments({ 
      createdBy: userId, 
      isActive: true 
    });
    
    const products = await Product.find({ createdBy: userId });
    const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);

    res.status(200).json({
      success: true,
      stats: {
        totalProducts,
        activeProducts,
        inactiveProducts: totalProducts - activeProducts,
        totalValue,
        lowStockProducts: products.filter(p => p.stock < 10).length
      }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// GET seller's products
router.get('/products', checkSeller, async (req, res) => {
  try {
    const { category, search, page = 1, limit = 10, status = 'all' } = req.query;
    const userId = convertIdForQuery(req.user._id);
    let filter = { createdBy: userId };

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { sku: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    if (category) {
      filter.category = category;
    }

    if (status === 'active') {
      filter.isActive = true;
    } else if (status === 'inactive') {
      filter.isActive = false;
    }

    const skip = (page - 1) * limit;
    const products = await Product.find(filter)
      .sort('-createdAt')
      .skip(skip)
      .limit(Number(limit));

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

// GET single product
router.get('/products/:id', checkSeller, async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: convertIdForQuery(req.params.id),
      createdBy: convertIdForQuery(req.user._id)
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

// CREATE new product
router.post('/products', checkSeller, upload.array('images', 5), async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      salePrice,
      category,
      subCategory,
      stock,
      sku,
      weight,
      dimensions,
      material,
      colors,
      sizes,
      tags
    } = req.body;

    // Validate required fields
    if (!name || !description || !price || !category || !stock || !sku) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    // Check if SKU is unique
    const existingSku = await Product.findOne({ sku });
    if (existingSku) {
      return res.status(400).json({
        success: false,
        message: 'SKU already exists'
      });
    }

    // Process images
    const images = [];
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        images.push({
          url: `/uploads/products/${file.filename}`,
          alt: name
        });
      });
    }

    // Create product
    const product = new Product({
      name,
      description,
      price: Number(price),
      salePrice: salePrice ? Number(salePrice) : undefined,
      category,
      subCategory,
      stock: Number(stock),
      sku,
      images,
      thumbnail: images.length > 0 ? images[0].url : null,
      specifications: {
        weight,
        dimensions,
        material,
        color: colors ? (typeof colors === 'string' ? [colors] : colors) : [],
        size: sizes ? (typeof sizes === 'string' ? [sizes] : sizes) : []
      },
      tags: tags ? (typeof tags === 'string' ? tags.split(',').map(t => t.trim()) : tags) : [],
      createdBy: convertIdForQuery(req.user._id),
      isActive: true
    });

    await product.save();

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

// UPDATE product
router.put('/products/:id', checkSeller, upload.array('images', 5), async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: convertIdForQuery(req.params.id),
      createdBy: convertIdForQuery(req.user._id)
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    const {
      name,
      description,
      price,
      salePrice,
      category,
      subCategory,
      stock,
      weight,
      dimensions,
      material,
      colors,
      sizes,
      tags
    } = req.body;

    // Update fields
    if (name) product.name = name;
    if (description) product.description = description;
    if (price) product.price = Number(price);
    if (salePrice) product.salePrice = Number(salePrice);
    if (category) product.category = category;
    if (subCategory) product.subCategory = subCategory;
    if (stock !== undefined) product.stock = Number(stock);

    // Update specifications
    if (weight || dimensions || material || colors || sizes) {
      product.specifications = {
        weight: weight || product.specifications?.weight,
        dimensions: dimensions || product.specifications?.dimensions,
        material: material || product.specifications?.material,
        color: colors ? (typeof colors === 'string' ? [colors] : colors) : product.specifications?.color || [],
        size: sizes ? (typeof sizes === 'string' ? [sizes] : sizes) : product.specifications?.size || []
      };
    }

    // Update tags
    if (tags) {
      product.tags = typeof tags === 'string' ? tags.split(',').map(t => t.trim()) : tags;
    }

    // Handle new images
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => ({
        url: `/uploads/products/${file.filename}`,
        alt: name || product.name
      }));
      product.images = newImages;
      product.thumbnail = newImages[0].url;
    }

    product.updatedAt = Date.now();
    await product.save();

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

// DELETE product
router.delete('/products/:id', checkSeller, async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({
      _id: convertIdForQuery(req.params.id),
      createdBy: convertIdForQuery(req.user._id)
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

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

// TOGGLE product active status
router.put('/products/:id/toggle', checkSeller, async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: convertIdForQuery(req.params.id),
      createdBy: convertIdForQuery(req.user._id)
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    product.isActive = !product.isActive;
    await product.save();

    res.status(200).json({
      success: true,
      message: 'Product status updated',
      product
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// GET seller profile
router.get('/profile', checkSeller, async (req, res) => {
  try {
    // For demo users, return the demo user object
    if (typeof req.user._id === 'string' && req.user._id.startsWith('demo_')) {
      return res.status(200).json({
        success: true,
        seller: req.user
      });
    }
    const user = await User.findById(convertIdForQuery(req.user._id)).select('-password');

    res.status(200).json({
      success: true,
      seller: user
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// UPDATE seller profile
router.put('/profile', checkSeller, upload.single('storeImage'), async (req, res) => {
  try {
    const { storeDescription } = req.body;

    // For demo users, return the updated demo user object
    if (typeof req.user._id === 'string' && req.user._id.startsWith('demo_')) {
      const updatedUser = { ...req.user };
      if (storeDescription) updatedUser.storeDescription = storeDescription;
      if (req.file) updatedUser.storeImage = `/uploads/products/${req.file.filename}`;
      return res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        seller: updatedUser
      });
    }

    const updateData = {};
    if (storeDescription) updateData.storeDescription = storeDescription;
    if (req.file) updateData.storeImage = `/uploads/products/${req.file.filename}`;

    const seller = await User.findByIdAndUpdate(
      convertIdForQuery(req.user._id),
      updateData,
      { new: true }
    ).select('-password');

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      seller
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

export default router;

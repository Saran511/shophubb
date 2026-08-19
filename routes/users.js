import express from 'express';
import User from '../models/User.js';
import Product from '../models/Product.js';
import { protect } from '../middleware/auth.js';
import { mockProducts } from '../data/mockData.js';

const router = express.Router();

// In-memory storage for demo mode wishlist
const demoWishlists = {};

// Get user profile
router.get('/profile', protect, async (req, res) => {
  try {
    const userId = req.user._id.toString();

    // Handle demo mode
    if (userId.startsWith('demo_')) {
      return res.status(200).json({
        success: true,
        user: req.user
      });
    }

    const user = await User.findById(userId).populate('wishlist');
    res.status(200).json({
      success: true,
      user
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Get wishlist
router.get('/wishlist', protect, async (req, res) => {
  try {
    const userId = req.user._id.toString();

    // Handle demo mode
    if (userId.startsWith('demo_')) {
      const wishlistIds = demoWishlists[userId] || [];
      
      // Get mock products
      const mockWishlist = mockProducts.filter(p => wishlistIds.includes(p._id));
      
      // Get real products from DB for any IDs not in mock
      const remainingIds = wishlistIds.filter(id => !mockProducts.find(p => p._id === id));
      let realWishlist = [];
      if (remainingIds.length > 0) {
        realWishlist = await Product.find({ _id: { $in: remainingIds } });
      }
      
      return res.status(200).json({
        success: true,
        wishlist: [...mockWishlist, ...realWishlist]
      });
    }

    const user = await User.findById(userId).populate('wishlist');

    res.status(200).json({
      success: true,
      wishlist: user.wishlist
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Add to wishlist
router.post('/wishlist/add', protect, async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user._id.toString();

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: 'Please provide product ID'
      });
    }

    // Handle demo mode
    if (userId.startsWith('demo_')) {
      if (!demoWishlists[userId]) {
        demoWishlists[userId] = [];
      }

      if (demoWishlists[userId].includes(productId)) {
        return res.status(400).json({
          success: false,
          message: 'Product already in wishlist'
        });
      }

      demoWishlists[userId].push(productId);
      return res.status(200).json({
        success: true,
        message: 'Product added to wishlist'
      });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    const user = await User.findById(userId);

    if (user.wishlist.includes(productId)) {
      return res.status(400).json({
        success: false,
        message: 'Product already in wishlist'
      });
    }

    user.wishlist.push(productId);
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Product added to wishlist'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Remove from wishlist
router.delete('/wishlist/:productId', protect, async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user._id.toString();

    // Handle demo mode
    if (userId.startsWith('demo_')) {
      if (!demoWishlists[userId] || !demoWishlists[userId].includes(productId)) {
        return res.status(400).json({
          success: false,
          message: 'Product not in wishlist'
        });
      }

      demoWishlists[userId] = demoWishlists[userId].filter(id => id.toString() !== productId);
      return res.status(200).json({
        success: true,
        message: 'Product removed from wishlist'
      });
    }

    const user = await User.findById(userId);

    if (!user.wishlist.includes(productId)) {
      return res.status(400).json({
        success: false,
        message: 'Product not in wishlist'
      });
    }

    user.wishlist = user.wishlist.filter(id => id.toString() !== productId);
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Product removed from wishlist'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Check if product in wishlist
router.get('/wishlist/check/:productId', protect, async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user._id.toString();

    // Handle demo mode
    if (userId.startsWith('demo_')) {
      const inWishlist = demoWishlists[userId] && demoWishlists[userId].includes(productId);
      return res.status(200).json({
        success: true,
        inWishlist
      });
    }

    const user = await User.findById(userId);

    const inWishlist = user.wishlist.includes(productId);

    res.status(200).json({
      success: true,
      inWishlist
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

export default router;

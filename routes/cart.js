import express from 'express';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import { protect } from '../middleware/auth.js';
import mongoose from 'mongoose';

const router = express.Router();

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

// Get cart
router.get('/', protect, async (req, res) => {
  try {
    // Demo mode - return empty cart
    if (global.DEMO_MODE) {
      return res.status(200).json({
        success: true,
        cart: {
          _id: 'demo_cart_' + req.user._id,
          user: req.user._id,
          items: [],
          total: 0,
          demoMode: true
        },
        demoMode: true
      });
    }

    const userId = convertIdForQuery(req.user._id);
    let cart = await Cart.findOne({ user: userId })
      .populate('items.product');

    if (!cart) {
      cart = await Cart.create({ user: userId, items: [] });
    }

    res.status(200).json({
      success: true,
      cart
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Add to cart
router.post('/add', protect, async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId || productId === 'undefined' || !quantity) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid product and quantity'
      });
    }

    // Demo mode - return success without database operations
    if (global.DEMO_MODE) {
      return res.status(200).json({
        success: true,
        message: 'Product added to cart (Demo Mode)',
        item: {
          product: productId,
          quantity: quantity,
          price: 29.99
        },
        demoMode: true
      });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient stock'
      });
    }

    const userId = convertIdForQuery(req.user._id);
    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      cart = await Cart.create({
        user: userId,
        items: [{
          product: productId,
          quantity,
          price: product.salePrice || product.price
        }]
      });
    } else {
      const existingItem = cart.items.find(item => item.product.toString() === productId);

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        cart.items.push({
          product: productId,
          quantity,
          price: product.salePrice || product.price
        });
      }
    }

    await cart.save();
    await cart.populate('items.product');

    res.status(200).json({
      success: true,
      message: 'Item added to cart',
      cart
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Update cart item
router.put('/update/:productId', protect, async (req, res) => {
  try {
    const { quantity } = req.body;
    const { productId } = req.params;

    if (productId === 'undefined' || !quantity || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid product and quantity'
      });
    }

    const userId = convertIdForQuery(req.user._id);
    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    const item = cart.items.find(item => item.product.toString() === productId);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }

    const product = await Product.findById(productId);
    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient stock'
      });
    }

    item.quantity = quantity;
    await cart.save();
    await cart.populate('items.product');

    res.status(200).json({
      success: true,
      message: 'Cart updated',
      cart
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Remove from cart
router.delete('/remove/:productId', protect, async (req, res) => {
  try {
    const { productId } = req.params;

    if (productId === 'undefined') {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID'
      });
    }

    const userId = convertIdForQuery(req.user._id);
    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    cart.items = cart.items.filter(item => item.product.toString() !== productId);
    await cart.save();
    await cart.populate('items.product');

    res.status(200).json({
      success: true,
      message: 'Item removed from cart',
      cart
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Clear cart
router.delete('/clear', protect, async (req, res) => {
  try {
    const userId = convertIdForQuery(req.user._id);
    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    cart.items = [];
    await cart.save();

    res.status(200).json({
      success: true,
      message: 'Cart cleared'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Apply coupon
router.post('/apply-coupon', protect, async (req, res) => {
  try {
    const { couponCode } = req.body;
    const userId = convertIdForQuery(req.user._id);
    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    // Simple coupon validation (10% discount for SAVE10)
    if (couponCode === 'SAVE10') {
      cart.discount = cart.totalPrice * 0.10;
      cart.couponCode = couponCode;
      await cart.save();

      res.status(200).json({
        success: true,
        message: 'Coupon applied',
        discount: cart.discount,
        cart
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Invalid coupon code'
      });
    }
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

export default router;

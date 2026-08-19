import express from 'express';
import Order from '../models/Order.js';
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

// Helper: check if user is a demo user
const isDemoUser = (user) => typeof user._id === 'string' && user._id.startsWith('demo_');

// In-memory storage for demo orders
const demoOrders = {};

// Create order
router.post('/', protect, async (req, res) => {
  try {
    const { shippingAddress, billingAddress, paymentMethod } = req.body;

    // Handle demo mode
    if (isDemoUser(req.user)) {
      const demoOrder = {
        _id: `demo_order_${Date.now()}`,
        orderNumber: `ORD-DEMO-${Date.now()}`,
        user: req.user._id,
        items: [],
        shippingAddress,
        billingAddress,
        paymentMethod,
        paymentStatus: 'completed',
        itemsPrice: 0,
        shippingCost: 0,
        taxAmount: 0,
        discount: 0,
        totalPrice: 0,
        orderStatus: 'pending',
        createdAt: new Date(),
        updatedAt: new Date()
      };
      if (!demoOrders[req.user._id]) demoOrders[req.user._id] = [];
      demoOrders[req.user._id].push(demoOrder);
      return res.status(201).json({
        success: true,
        message: 'Order created successfully (Demo Mode)',
        order: demoOrder
      });
    }

    // Get user cart
    const userId = convertIdForQuery(req.user._id);
    const cart = await Cart.findOne({ user: userId })
      .populate('items.product');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cart is empty'
      });
    }

    // Verify stock and prepare order items
    const orderItems = [];
    for (const item of cart.items) {
      const product = await Product.findById(item.product._id);
      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}`
        });
      }

      orderItems.push({
        product: product._id,
        name: product.name,
        price: item.price,
        quantity: item.quantity,
        image: product.thumbnail
      });

      // Update product stock
      product.stock -= item.quantity;
      await product.save();
    }

    // Generate order number
    const orderCount = await Order.countDocuments();
    const orderNumber = `ORD-${Date.now()}-${orderCount + 1}`;

    // Create order
    const order = await Order.create({
      orderNumber,
      user: userId,
      items: orderItems,
      shippingAddress: {
        fullName: shippingAddress.fullName,
        street: shippingAddress.street,
        city: shippingAddress.city,
        state: shippingAddress.state,
        zipCode: shippingAddress.zipCode,
        country: shippingAddress.country,
        phone: shippingAddress.phone
      },
      billingAddress,
      paymentMethod,
      itemsPrice: cart.totalPrice,
      shippingCost: cart.shippingCost || 0,
      taxAmount: cart.taxAmount || 0,
      discount: cart.discount || 0,
      totalPrice: cart.finalPrice
    });

    // Clear cart
    cart.items = [];
    await cart.save();

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Get user orders
router.get('/', protect, async (req, res) => {
  try {
    // Handle demo mode
    if (isDemoUser(req.user)) {
      const orders = demoOrders[req.user._id] || [];
      return res.status(200).json({
        success: true,
        total: orders.length,
        orders
      });
    }

    const userId = convertIdForQuery(req.user._id);
    const orders = await Order.find({ user: userId })
      .populate('items.product')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      total: orders.length,
      orders
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Get single order
router.get('/:id', protect, async (req, res) => {
  try {
    // Handle demo mode
    if (isDemoUser(req.user)) {
      const orders = demoOrders[req.user._id] || [];
      const order = orders.find(o => o._id === req.params.id);
      if (!order) {
        return res.status(404).json({ success: false, message: 'Order not found' });
      }
      return res.status(200).json({ success: true, order });
    }

    const order = await Order.findById(req.params.id)
      .populate('items.product')
      .populate('user');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if user owns this order
    if (order.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this order'
      });
    }

    res.status(200).json({
      success: true,
      order
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Cancel order
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    // Handle demo mode
    if (isDemoUser(req.user)) {
      const orders = demoOrders[req.user._id] || [];
      const order = orders.find(o => o._id === req.params.id);
      if (!order) {
        return res.status(404).json({ success: false, message: 'Order not found' });
      }
      order.orderStatus = 'cancelled';
      return res.status(200).json({
        success: true,
        message: 'Order cancelled successfully (Demo Mode)',
        order
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    if (['shipped', 'delivered', 'cancelled'].includes(order.orderStatus)) {
      return res.status(400).json({
        success: false,
        message: 'Cannot cancel this order'
      });
    }

    order.orderStatus = 'cancelled';
    await order.save();

    // Restore stock
    for (const item of order.items) {
      const product = await Product.findById(item.product);
      product.stock += item.quantity;
      await product.save();
    }

    res.status(200).json({
      success: true,
      message: 'Order cancelled successfully',
      order
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

export default router;

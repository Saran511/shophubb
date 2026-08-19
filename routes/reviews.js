import express from 'express';
import Review from '../models/Review.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import { protect, adminOnly } from '../middleware/auth.js';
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

// Get reviews for a product
router.get('/product/:productId', async (req, res) => {
  try {
    const { productId } = req.params;

    // Demo mode - return mock reviews
    if (global.DEMO_MODE) {
      const mockReviews = [
        { _id: 'rev1', rating: 5, title: 'Excellent product!', comment: 'Absolutely love this product. Great quality and fast shipping. Highly recommend to anyone looking for premium quality.', user: { name: 'Alex Johnson', profileImage: null }, createdAt: '2024-03-15T10:30:00Z', verified: true },
        { _id: 'rev2', rating: 4, title: 'Very good quality', comment: 'Really happy with this purchase. The quality is outstanding and it arrived in perfect condition.', user: { name: 'Sarah Williams', profileImage: null }, createdAt: '2024-02-28T14:20:00Z', verified: true },
        { _id: 'rev3', rating: 5, title: 'Best purchase this year', comment: 'This exceeded my expectations! Worth every penny. Will definitely buy from this seller again.', user: { name: 'Mike Chen', profileImage: null }, createdAt: '2024-01-10T09:45:00Z', verified: false }
      ];
      return res.status(200).json({
        success: true,
        total: mockReviews.length,
        reviews: mockReviews,
        demoMode: true
      });
    }

    const reviews = await Review.find({ product: productId, status: 'approved' })
      .populate('user', 'name profileImage')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      total: reviews.length,
      reviews
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Create review
router.post('/', protect, async (req, res) => {
  try {
    const { productId, rating, title, comment } = req.body;

    // Validate inputs
    if (!productId || !rating || !title || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Check if user has purchased this product
    const userId = convertIdForQuery(req.user._id);
    const order = await Order.findOne({
      user: userId,
      'items.product': productId
    });

    // Check if review already exists
    const existingReview = await Review.findOne({
      product: productId,
      user: userId
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this product'
      });
    }

    const review = await Review.create({
      product: productId,
      user: userId,
      rating,
      title,
      comment,
      verified: !!order
    });

    // Update product rating
    const reviews = await Review.find({ product: productId });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    await Product.findByIdAndUpdate(productId, {
      rating: avgRating,
      numReviews: reviews.length,
      reviews: reviews.map(r => r._id)
    });

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully',
      review
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Update review
router.put('/:id', protect, async (req, res) => {
  try {
    const { rating, title, comment } = req.body;
    let review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    // Compare user IDs - handle both ObjectId and string formats
    const userId = convertIdForQuery(req.user._id);
    const reviewUserId = typeof userId === 'string' ? userId : userId.toString();
    const compareId = review.user.toString();
    
    if (compareId !== reviewUserId && reviewUserId !== compareId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this review'
      });
    }

    review = await Review.findByIdAndUpdate(
      req.params.id,
      { rating, title, comment, status: 'pending' },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Review updated successfully',
      review
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Delete review
router.delete('/:id', protect, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    // Compare user IDs - handle both ObjectId and string formats
    const userId = convertIdForQuery(req.user._id);
    const reviewUserId = typeof userId === 'string' ? userId : userId.toString();
    const compareId = review.user.toString();
    
    if (compareId !== reviewUserId && reviewUserId !== compareId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this review'
      });
    }

    await Review.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Review deleted successfully'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Mark review as helpful (admin only)
router.put('/:id/helpful', protect, adminOnly, async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { $inc: { helpful: 1 } },
      { new: true }
    );

    res.status(200).json({
      success: true,
      review
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Approve review (admin only)
router.put('/:id/approve', protect, adminOnly, async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { status: 'approved' },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Review approved',
      review
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

export default router;

import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};

// Generate Demo Token
const generateDemoToken = (name) => {
  const cleanName = name.toLowerCase().replace(/\s+/g, '_');
  return `demo_${cleanName}_${Date.now()}`;
};

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    // Validate inputs
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Passwords do not match'
      });
    }

    // Demo mode - return mock response
    if (global.DEMO_MODE) {
      const demoToken = generateDemoToken(name);
      return res.status(201).json({
        success: true,
        message: 'User registered successfully (Demo Mode)',
        token: demoToken,
        user: {
          id: demoToken,
          _id: demoToken,
          name: name,
          email: email,
          isAdmin: true,
          isSeller: true
        }
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered'
      });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password
    });

    // Generate token
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        isSeller: user.isSeller
      }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate inputs
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    // Demo mode - return mock response
    if (global.DEMO_MODE) {
      const demoToken = generateDemoToken(email.split('@')[0]);
      return res.status(200).json({
        success: true,
        message: 'Login successful (Demo Mode)',
        token: demoToken,
        user: {
          id: demoToken,
          _id: demoToken,
          name: email.split('@')[0],
          email: email,
          isAdmin: true,
          isSeller: true
        }
      });
    }

    // Check for user
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Generate token
    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        isSeller: user.isSeller
      }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Get current user
router.get('/me', protect, async (req, res) => {
  try {
    // Handle demo mode — return req.user directly (already has isAdmin/isSeller)
    if (typeof req.user._id === 'string' && req.user._id.startsWith('demo_')) {
      return res.status(200).json({
        success: true,
        user: {
          id:       req.user._id,
          _id:      req.user._id,
          name:     req.user.name,
          email:    req.user.email,
          isAdmin:  req.user.isAdmin  === true,
          isSeller: req.user.isSeller === true
        }
      });
    }

    // Real DB user — explicitly return fields to guarantee isAdmin/isSeller are present
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({
      success: true,
      user: {
        id:       user._id,
        _id:      user._id,
        name:     user.name,
        email:    user.email,
        isAdmin:  user.isAdmin  === true,
        isSeller: user.isSeller === true
      }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Update user profile
router.put('/update-profile', protect, async (req, res) => {
  try {
    const { name, phone, address, shippingAddress } = req.body;

    // Handle demo mode
    if (typeof req.user._id === 'string' && req.user._id.startsWith('demo_')) {
      const updatedUser = { ...req.user, name: name || req.user.name, phone, address, shippingAddress };
      return res.status(200).json({
        success: true,
        message: 'Profile updated successfully (Demo Mode)',
        user: updatedUser
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        name,
        phone,
        address,
        shippingAddress
      },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Change password
router.post('/change-password', protect, async (req, res) => {
  try {
    const { oldPassword, newPassword, confirmPassword } = req.body;

    // Handle demo mode
    if (typeof req.user._id === 'string' && req.user._id.startsWith('demo_')) {
      return res.status(200).json({
        success: true,
        message: 'Password changed successfully (Demo Mode)'
      });
    }

    if (!oldPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all fields'
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'New passwords do not match'
      });
    }

    const user = await User.findById(req.user._id).select('+password');
    const isMatch = await user.matchPassword(oldPassword);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect'
      });
    }

    user.password = newPassword;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

export default router;

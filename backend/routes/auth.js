const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const rateLimit = require('express-rate-limit');
const nodemailer = require('nodemailer');
const crypto = require('crypto');
const User = require('../models/User');

// JWT_SECRET
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_fallback';

// Rate limiting
const registerLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 3, // Limit each IP to 3 requests per windowMs
  message: 'Too many registration attempts, please try again after 15 minutes',
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Too many login attempts, please try again after 15 minutes',
});

const otpLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 3, // 3 OTP requests per window
  message: 'Too many OTP requests, please wait 5 minutes',
});

// Enhanced Validations with modern checks
const registerValidation = [
  body('username')
    .trim()
    .notEmpty().withMessage('Username is required')
    .isLength({ min: 3, max: 20 }).withMessage('Username must be 3-20 characters long')
    .matches(/^[a-zA-Z0-9_]+$/, 'i').withMessage('Username can only contain letters, numbers, and underscores'),
  body('email')
    .isEmail().withMessage('Invalid email format')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, 'i')
    .withMessage('Password must include uppercase, lowercase, number, and special character'),
  body('nic')
    .trim()
    .notEmpty().withMessage('NIC is required')
    .isLength({ min: 3, max: 12 }).withMessage('NIC must be 3-12 characters long')
    .matches(/^[A-Z]{1,2}\d{9}[A-Z]?$|^ADMIN-\d+$/, 'i').withMessage('Invalid NIC format'),
  body('fullName')
    .trim()
    .notEmpty().withMessage('Full name is required')
    .isLength({ min: 2 }).withMessage('Full name must be at least 2 characters')
    .matches(/^[a-zA-Z\s]+$/, 'i').withMessage('Full name can only contain letters and spaces'),
  body('address')
    .trim()
    .notEmpty().withMessage('Address is required')
    .isLength({ min: 5 }).withMessage('Address must be at least 5 characters'),
  body('phone')
    .optional()
    .matches(/^\+?[\d\s-()]{10,}$/).withMessage('Invalid phone number format'),
];

const loginValidation = [
  body('username')
    .trim()
    .notEmpty().withMessage('Username is required')
    .isLength({ min: 3 }).withMessage('Invalid username'),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password too short'),
];

const otpValidation = [
  body('otp')
    .isLength({ min: 6, max: 6 }).withMessage('OTP must be 6 digits')
    .isNumeric().withMessage('OTP must contain only numbers'),
];

// Nodemailer setup (FIXED: createTransport, not createTransporter)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Test transporter
transporter.verify((error, success) => {
  if (error) {
    console.error('Email transporter error:', error);
  } else {
    console.log('Email transporter ready');
  }
});

// Generate OTP
const generateOTP = () => {
  return crypto.randomInt(100000, 999999).toString();
};

// Send OTP Email
const sendOTPEmail = async (email, otp) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Verify Your Jewelora Account ✨',
    html: `
      <div style="font-family: 'Poppins', sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #0F172A, #1E293B); color: #F1F5F9; border-radius: 12px;">
        <h2 style="color: #FCD34D; text-align: center; text-shadow: 0 0 10px rgba(252,211,77,0.5);">Welcome to Jewelora Jewelry!</h2>
        <p style="line-height: 1.6; color: #E5E7EB;">Your verification code is: <strong style="font-size: 24px; color: #FCD34D; text-shadow: 0 0 5px rgba(252,211,77,0.5);">${otp}</strong></p>
        <p style="color: #9CA3AF; font-size: 14px;">This code expires in 10 minutes. If you didn't request this, ignore this email.</p>
        <hr style="border: none; border-top: 1px solid rgba(252,211,77,0.3); margin: 20px 0;" />
        <p style="color: #9CA3AF; font-size: 12px;">&copy; ${new Date().getFullYear()} Jewelora Jewelry. All rights reserved.</p>
      </div>
    `,
  };
  await transporter.sendMail(mailOptions);
  console.log(`OTP sent to ${email}`);
};

// Register
router.post('/register', registerLimiter, registerValidation, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { username, password, email, nic, fullName, address, phone } = req.body;
    
    // Check for existing user
    const existing = await User.findOne({ 
      $or: [{ username }, { email }, { nic }] 
    });
    if (existing) {
      let errorMsg = 'Account already exists';
      if (existing.username === username) errorMsg = 'Username already taken';
      else if (existing.email === email) errorMsg = 'Email already registered';
      else if (existing.nic === nic) errorMsg = 'NIC already registered';
      return res.status(400).json({ error: errorMsg });
    }

    // Hash password
    const hash = await bcrypt.hash(password, 12); // Increased salt rounds

    // Generate OTP
    const otp = generateOTP();
    const otpExpiry = Date.now() + 10 * 60 * 1000; // 10 minutes

    // Create user (unverified)
    const user = new User({
      username,
      password: hash,
      email,
      nic,
      role: 'user',
      verified: false,
      otp,
      otpExpiry: new Date(otpExpiry),
      profile: { fullName, address, phone },
    });
    await user.save();

    // Send OTP email
    try {
      await sendOTPEmail(email, otp);
    } catch (emailErr) {
      console.error('Email send error:', emailErr.message);
      // Delete user if email fails
      await User.findByIdAndDelete(user._id);
      return res.status(500).json({ error: 'Registration failed: Unable to send verification email. Please try again.' });
    }

    res.status(201).json({
      message: 'User registered successfully! Check your email for the verification code.',
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        nic: user.nic,
        role: user.role,
        verified: false,
      },
      otpSent: true,
    });
  } catch (err) {
    console.error('Registration error:', err);
    if (err.code === 11000) {
      const field = Object.keys(err.keyValue)[0];
      return res.status(400).json({ error: `${field.charAt(0).toUpperCase() + field.slice(1)} already exists` });
    }
    res.status(500).json({ error: 'Server error during registration' });
  }
});

// Verify OTP
router.post('/verify-otp', otpLimiter, otpValidation, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { otp, email } = req.body; // Email to identify user
    if (!email) return res.status(400).json({ error: 'Email is required for OTP verification' });

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: 'User not found' });
    }

    // Check if OTP expired
    if (new Date() > user.otpExpiry) {
      return res.status(400).json({ error: 'OTP expired. Please request a new one.' });
    }

    // Verify OTP
    if (user.otp !== otp.toString()) {
      return res.status(400).json({ error: 'Invalid OTP' });
    }

    // Mark as verified
    user.verified = true;
    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    // Generate JWT
    const token = jwt.sign(
      { id: user._id, username: user.username, role: user.role, verified: true },
      JWT_SECRET,
      { expiresIn: '7d' } // Longer expiry for verified users
    );

    res.json({
      message: 'Email verified successfully! Welcome to Jewelora Jewelry ✨',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        verified: true,
        profile: user.profile,
      },
    });
  } catch (err) {
    console.error('OTP verification error:', err);
    res.status(400).json({ error: 'Invalid OTP or server error' });
  }
});

// Resend OTP
router.post('/resend-otp', otpLimiter, async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required' });

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: 'User not found' });
    }

    if (user.verified) {
      return res.status(400).json({ error: 'Email already verified' });
    }

    // Generate new OTP
    const otp = generateOTP();
    const otpExpiry = Date.now() + 10 * 60 * 1000;

    user.otp = otp;
    user.otpExpiry = new Date(otpExpiry);
    await user.save();

    // Send OTP
    await sendOTPEmail(email, otp);

    res.json({ message: 'New OTP sent to your email!' });
  } catch (err) {
    console.error('Resend OTP error:', err);
    res.status(500).json({ error: 'Failed to send OTP' });
  }
});

// User Login
router.post('/login', loginLimiter, loginValidation, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username }).select('+password +profile +verified +otp +otpExpiry');
    if (!user) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }
    if (!user.verified) {
      return res.status(403).json({ 
        error: 'Please verify your email first. Check your email for OTP or resend it.',
        needsVerification: true,
        email: user.email 
      });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }
    const token = jwt.sign(
      { id: user._id, username: user.username, role: user.role, verified: user.verified },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
    res.json({
      message: 'Login successful to Jewelora Jewelry ✨',
      token,
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
        email: user.email,
        nic: user.nic,
        verified: user.verified,
        cart: user.cart,
        profile: user.profile,
      },
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Admin Login (unchanged, no OTP for admin)
router.post('/admin-login', loginLimiter, loginValidation, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username, role: 'admin' }).select('+password');
    if (!user) {
      return res.status(401).json({ error: 'Invalid admin credentials' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid admin credentials' });
    }
    const token = jwt.sign(
      { id: user._id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '1d' }
    );
    res.json({
      message: 'Admin login successful',
      token,
      user: {
        username: user.username,
        role: user.role,
        email: user.email,
        nic: user.nic,
      },
    });
  } catch (err) {
    console.error('Admin login error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
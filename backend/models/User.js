const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    minlength: [3, 'Username must be at least 3 characters long'],
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [8, 'Password must be at least 8 characters long'],
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
  },
  nic: {
    type: String,
    required: [true, 'NIC is required'],
    unique: true,
    trim: true,
    minlength: [3, 'NIC must be at least 3 characters long'],
    match: [/^[A-Z]{1,2}\d{9}[A-Z]?$|^ADMIN-\d+$/, 'Invalid NIC format (e.g., 123456789V or ADMIN-001)'],
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },
  verified: { // For email verification
    type: Boolean,
    default: false,
  },
  otp: { // OTP for email verification
    type: String,
  },
  otpExpiry: { // OTP expiry time
    type: Date,
  },
  cart: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    quantity: { type: Number, default: 1 },
  }],
  profile: {
    fullName: {
      type: String,
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters'],
    },
    address: {
      type: String,
      trim: true,
      minlength: [5, 'Address must be at least 5 characters'],
    },
    phone: {
      type: String,
      trim: true,
      match: [/^\+?[\d\s-()]{10,}$/, 'Invalid phone number format'],
    },
    avatar: {
      type: String,
      trim: true,
    },
  },
});

module.exports = mongoose.models.User || mongoose.model('User', userSchema);
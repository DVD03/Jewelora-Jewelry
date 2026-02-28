const mongoose = require('mongoose');

const customOrderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  designDescription: { type: String, required: true },
  materials: { type: String, required: true }, // e.g., "Gold with Diamond"
  budget: { type: Number, required: true },
  images: [String], // Sketches or refs
  status: { type: String, enum: ['pending', 'in-progress', 'completed', 'cancelled'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.models.CustomOrder || mongoose.model('CustomOrder', customOrderSchema);
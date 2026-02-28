const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  images: [String],
  category: {
    type: String,
    enum: [
      'Necklaces',
      'Earrings',
      'Rings',
      'Bracelets',
      'Pendants',
      'Watches',
      'Custom Designs',
    ],
    required: true,
  },
  material: { type: String, enum: ['Gold', 'Silver', 'Platinum', 'Rose Gold'], required: true },
  gemstone: { type: String, enum: ['Diamond', 'Ruby', 'Emerald', 'Sapphire', 'None'], default: 'None' },
  available: { type: Boolean, default: true },
  soldOut: { type: Boolean, default: false },
});

module.exports = mongoose.models.Product || mongoose.model('Product', productSchema);
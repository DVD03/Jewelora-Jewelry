const express = require('express');
const router = express.Router();
const CustomOrder = require('../models/CustomOrder');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Multer for custom images
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = path.join(__dirname, '../Uploads/custom');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  },
});
const upload = multer({ storage, limits: { files: 5 } });

// Middleware: check auth
function isAuth(req, res, next) {
  if (req.user) return next();
  return res.status(401).json({ error: 'Unauthorized' });
}

// Middleware: check admin
function isAdmin(req, res, next) {
  if (req.user && req.user.role === 'admin') return next();
  return res.status(403).json({ error: 'Admin access required' });
}

// Submit custom order (user)
router.post('/', isAuth, upload.array('images', 5), async (req, res) => {
  try {
    const { designDescription, materials, budget } = req.body;
    if (!designDescription || !materials || !budget) {
      return res.status(400).json({ error: 'Description, materials, and budget are required' });
    }
    const images = (req.files || []).map(file => `/Uploads/custom/${file.filename}`);
    const customOrder = new CustomOrder({
      user: req.user.id,
      designDescription,
      materials,
      budget: Number(budget),
      images,
    });
    await customOrder.save();
    res.status(201).json({ message: 'Custom jewelry order submitted successfully', customOrder });
  } catch (err) {
    res.status(400).json({ error: err.message || 'Failed to submit custom order' });
  }
});

// Get own custom orders (user)
router.get('/my', isAuth, async (req, res) => {
  try {
    const customOrders = await CustomOrder.find({ user: req.user.id })
      .populate('user', 'username email')
      .sort({ createdAt: -1 });
    res.json(customOrders);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch custom orders' });
  }
});

// Get all custom orders (admin)
router.get('/', isAdmin, async (req, res) => {
  try {
    const customOrders = await CustomOrder.find()
      .populate('user', 'username email')
      .sort({ createdAt: -1 });
    res.json(customOrders);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch custom orders' });
  }
});

// Delete custom order (admin)
router.delete('/:id', isAdmin, async (req, res) => {
  try {
    const customOrder = await CustomOrder.findByIdAndDelete(req.params.id);
    if (!customOrder) return res.status(404).json({ error: 'Custom order not found' });
    res.json({ message: 'Custom order deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete custom order' });
  }
});

module.exports = router;
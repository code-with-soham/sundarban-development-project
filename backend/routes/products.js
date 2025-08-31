const express = require('express');
const { body, validationResult } = require('express-validator');
const Product = require('../models/Product');
const { auth, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// Create a new product (Seller only)
router.post('/sellers/products', auth, authorize('seller'), upload.single('image'), [
  body('name').trim().notEmpty().withMessage('Product name is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be greater than zero'),
  body('contactNumber').notEmpty().withMessage('Contact number is required'),
  body('unit').isIn(['kg', 'liter', 'piece', 'dozen']).withMessage('Invalid unit'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      // Delete uploaded file if validation fails
      if (req.file) {
        const fs = require('fs');
        fs.unlinkSync(req.file.path);
      }
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, description, price, contactNumber, unit } = req.body;

    const product = new Product({
      name,
      description,
      price,
      contactNumber,
      unit,
      image: req.file ? `/uploads/${req.file.filename}` : '',
      seller: req.user._id
    });

    await product.save();

    res.status(201).json({ message: 'Product created successfully', product });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ message: 'Server error while creating product' });
  }
});

// Get all products (Buyer view)
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({ isAvailable: true }).populate('seller', 'name phoneNumber');
    res.json(products);
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ message: 'Server error while fetching products' });
  }
});

// Update a product (Seller only)
router.put('/sellers/products/:id', auth, authorize('seller'), upload.single('image'), [
  body('name').optional().trim().notEmpty().withMessage('Product name is required'),
  body('description').optional().trim().notEmpty().withMessage('Description is required'),
  body('price').optional().isFloat({ gt: 0 }).withMessage('Price must be greater than zero'),
  body('contactNumber').optional().notEmpty().withMessage('Contact number is required'),
  body('unit').optional().isIn(['kg', 'liter', 'piece', 'dozen']).withMessage('Invalid unit'),
], async (req, res) => {
  try {
    const productId = req.params.id;
    const product = await Product.findOne({ _id: productId, seller: req.user._id });
    if (!product) {
      return res.status(404).json({ message: 'Product not found or unauthorized' });
    }

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      if (req.file) {
        const fs = require('fs');
        fs.unlinkSync(req.file.path);
      }
      return res.status(400).json({ errors: errors.array() });
    }

    const updateFields = req.body;
    if (req.file) {
      // Delete old image file if exists
      if (product.image) {
        const fs = require('fs');
        const oldImagePath = product.image.startsWith('/uploads/') ? `./backend${product.image}` : product.image;
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      updateFields.image = `/uploads/${req.file.filename}`;
    }

    Object.assign(product, updateFields);
    await product.save();

    res.json({ message: 'Product updated successfully', product });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ message: 'Server error while updating product' });
  }
});

// Delete a product (Seller only)
router.delete('/sellers/products/:id', auth, authorize('seller'), async (req, res) => {
  try {
    const productId = req.params.id;
    const product = await Product.findOneAndDelete({ _id: productId, seller: req.user._id });
    if (!product) {
      return res.status(404).json({ message: 'Product not found or unauthorized' });
    }

    // Delete image file if exists
    if (product.image) {
      const fs = require('fs');
      const imagePath = product.image.startsWith('/uploads/') ? `./backend${product.image}` : product.image;
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ message: 'Server error while deleting product' });
  }
});

module.exports = router;

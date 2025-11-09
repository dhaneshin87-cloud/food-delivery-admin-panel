const Product = require('../models/Product');

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate('categoryId', 'name description')
      .sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addProduct = async (req, res) => {
  try {
    const { name, categoryId, price, status } = req.body;

    if (!name || !categoryId || !price) {
      return res.status(400).json({ message: 'Name, categoryId, and price are required' });
    }

    const product = new Product({
      name,
      categoryId,
      price,
      status: status || 'active'
    });

    const savedProduct = await product.save();
    const populatedProduct = await Product.findById(savedProduct._id)
      .populate('categoryId', 'name description');
    res.status(201).json(populatedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, categoryId, price, status } = req.body;

    const product = await Product.findByIdAndUpdate(
      id,
      { name, categoryId, price, status },
      { new: true, runValidators: true }
    ).populate('categoryId', 'name description');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllProducts,
  addProduct,
  updateProduct,
  deleteProduct
};


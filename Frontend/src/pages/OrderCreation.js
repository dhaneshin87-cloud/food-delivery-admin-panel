import React, { useState, useEffect } from 'react';
import { ordersAPI, usersAPI, productsAPI } from '../services/api';

const OrderCreation = () => {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [formData, setFormData] = useState({
    user: '',
    items: [],
  });

  useEffect(() => {
    fetchUsers();
    fetchProducts();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await usersAPI.getAll();
      setUsers(response.data);
    } catch (err) {
      setError('Failed to load users');
      console.error('Users error:', err);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productsAPI.getAll();
      setProducts(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load products');
      console.error('Products error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUserChange = (e) => {
    setFormData({
      ...formData,
      user: e.target.value,
    });
  };

  const addProductItem = () => {
    setFormData({
      ...formData,
      items: [
        ...formData.items,
        {
          product: '',
          quantity: 1,
        },
      ],
    });
  };

  const removeProductItem = (index) => {
    const newItems = formData.items.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      items: newItems,
    });
  };

  const updateProductItem = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index][field] = field === 'quantity' ? parseInt(value) || 1 : value;
    setFormData({
      ...formData,
      items: newItems,
    });
  };

  const getProductPrice = (productId) => {
    const product = products.find((p) => p._id === productId);
    return product?.price || 0;
  };

  const calculateItemTotal = (item) => {
    const price = getProductPrice(item.product);
    return price * (item.quantity || 1);
  };

  const calculateTotal = () => {
    return formData.items.reduce((total, item) => {
      return total + calculateItemTotal(item);
    }, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.user) {
      setError('Please select a user');
      setTimeout(() => setError(null), 3000);
      return;
    }

    if (formData.items.length === 0) {
      setError('Please add at least one product to the order');
      setTimeout(() => setError(null), 3000);
      return;
    }

    const invalidItems = formData.items.some(
      (item) => !item.product || !item.quantity || item.quantity < 1
    );

    if (invalidItems) {
      setError('Please fill all product fields and ensure quantities are valid');
      setTimeout(() => setError(null), 3000);
      return;
    }

    try {
      const orderData = {
        userId: formData.user,
        items: formData.items.map((item) => {
          const selectedProduct = products.find((p) => p._id === item.product);
          if (!selectedProduct || !selectedProduct.price) {
            throw new Error(`Product not found or invalid price for item`);
          }
          return {
            productId: item.product,
            price: parseFloat(selectedProduct.price),
            quantity: parseInt(item.quantity, 10),
          };
        }),
      };

      await ordersAPI.create(orderData);
      setSuccess('Order created successfully!');
      setFormData({
        user: '',
        items: [],
      });
      setTimeout(() => setError(null), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to create order');
      setTimeout(() => setError(null), 3000);
    }
  };

  if (loading) {
    return (
      <div className="main-content">
        <div className="page-header">
          <h2>Order Creation</h2>
          <p>Create new orders for users</p>
        </div>
        <div className="loading">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="page-header">
        <h2>Order Creation</h2>
        <p>Create new orders for users</p>
      </div>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <div className="card">
        <form onSubmit={handleSubmit} className="order-form">
          <div className="form-group">
            <label>Select User *</label>
            <select
              name="user"
              value={formData.user}
              onChange={handleUserChange}
              required
            >
              <option value="">Select a user</option>
              {users.map((user) => (
                <option key={user._id} value={user._id}>
                  {user.name} ({user.email})
                </option>
              ))}
            </select>
          </div>

          <div className="product-selection">
            <div className="product-selection-header">
              <h3>Products</h3>
              <button
                type="button"
                className="btn btn-primary"
                onClick={addProductItem}
              >
                + Add Product
              </button>
            </div>

            {formData.items.length === 0 ? (
              <div className="empty-state">
                <p>No products added. Click "Add Product" to start.</p>
              </div>
            ) : (
              formData.items.map((item, index) => {
                const selectedProduct = products.find((p) => p._id === item.product);
                return (
                  <div key={index} className="product-item">
                    <div className="product-item-field" style={{ flex: 1 }}>
                      <label>Product *</label>
                      <select
                        value={item.product}
                        onChange={(e) =>
                          updateProductItem(index, 'product', e.target.value)
                        }
                        required
                      >
                        <option value="">Select a product</option>
                        {products.map((product) => (
                          <option key={product._id} value={product._id}>
                            {product.name} - ${product.price?.toFixed(2)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="product-item-field">
                      <label>Quantity *</label>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          updateProductItem(index, 'quantity', e.target.value)
                        }
                        required
                      />
                    </div>
                    <div className="product-item-field subtotal-container" style={{ minWidth: '100px', textAlign: 'right' }}>
                      <label>Subtotal</label>
                      <div style={{ padding: '12px', fontWeight: 'bold' }}>
                        ${calculateItemTotal(item).toFixed(2)}
                      </div>
                    </div>
                    <div className="product-item-field remove-btn-container" style={{ display: 'flex', alignItems: 'flex-end' }}>
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => removeProductItem(index)}
                        style={{ padding: '12px', fontSize: '14px' }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="total-section">
            <h3>Order Total</h3>
            <div className="total-amount">${calculateTotal().toFixed(2)}</div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-success" style={{ fontSize: '16px', padding: '15px 30px' }}>
              Create Order
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setFormData({ user: '', items: [] })}
            >
              Clear Form
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderCreation;


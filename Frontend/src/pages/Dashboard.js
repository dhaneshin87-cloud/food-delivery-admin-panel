import React, { useState, useEffect } from 'react';
import { dashboardAPI } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const response = await dashboardAPI.getStats();
      setStats(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load dashboard statistics');
      console.error('Dashboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="main-content">
        <div className="page-header">
          <h2>Dashboard</h2>
          <p>Overview of your food delivery platform</p>
        </div>
        <div className="loading">Loading dashboard statistics...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="main-content">
        <div className="page-header">
          <h2>Dashboard</h2>
          <p>Overview of your food delivery platform</p>
        </div>
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="page-header">
        <h2>Dashboard</h2>
        <p>Overview of your food delivery platform</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Users</h3>
          <div className="value">{stats.totalUsers}</div>
        </div>
        <div className="stat-card">
          <h3>Total Products</h3>
          <div className="value">{stats.totalProducts}</div>
        </div>
        <div className="stat-card">
          <h3>Total Orders</h3>
          <div className="value">{stats.totalOrders}</div>
        </div>
        <div className="stat-card">
          <h3>Total Revenue</h3>
          <div className="value">${stats.totalRevenue.toFixed(2)}</div>
        </div>
      </div>

      <div className="card">
        <h3>Welcome to Food Delivery Admin Panel</h3>
        <p>
          Use the navigation menu to manage users, categories, products, and orders.
          All operations are available through the sidebar menu.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;


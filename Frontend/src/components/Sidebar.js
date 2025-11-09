import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/users', label: 'Users Management', icon: '👥' },
    { path: '/categories', label: 'Category Management', icon: '📁' },
    { path: '/products', label: 'Product Management', icon: '🍕' },
    { path: '/orders', label: 'Order Creation', icon: '🛒' },
  ];

  return (
    <div className="sidebar">
      <h1>🍽️ Admin Panel</h1>
      <ul className="nav-menu">
        {menuItems.map((item) => (
          <li key={item.path} className="nav-item">
            <Link
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;


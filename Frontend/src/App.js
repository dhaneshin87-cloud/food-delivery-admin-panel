import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import UsersManagement from './pages/UsersManagement';
import CategoriesManagement from './pages/CategoriesManagement';
import ProductsManagement from './pages/ProductsManagement';
import OrderCreation from './pages/OrderCreation';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Sidebar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/users" element={<UsersManagement />} />
          <Route path="/categories" element={<CategoriesManagement />} />
          <Route path="/products" element={<ProductsManagement />} />
          <Route path="/orders" element={<OrderCreation />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;


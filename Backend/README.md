# Food Delivery Admin Panel - Backend

Node.js backend API for Food Delivery Admin Panel with MongoDB.

## Features

- User management (CRUD operations)
- Category management (CRUD operations)
- Product management (CRUD operations with category population)
- Order creation
- Dashboard with aggregation (total users, products, orders, revenue)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```
MONGODB_URI=mongodb://localhost:27017/food-delivery-admin
PORT=5000
```

3. Make sure MongoDB is running on your system

4. Start the server:
```bash
npm start
```

## API Endpoints

### Users
- `GET /api/users` - List all users
- `POST /api/users` - Add user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Categories
- `GET /api/categories` - List all categories
- `POST /api/categories` - Add category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Products
- `GET /api/products` - List all products (with category populated)
- `POST /api/products` - Add product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Orders
- `POST /api/orders` - Create new order

### Dashboard
- `GET /api/dashboard` - Get dashboard summary (totalUsers, totalProducts, totalOrders, totalRevenue)

## Models

### User
- name (String, required)
- email (String, required, unique)
- mobile (String, required)

### Category
- name (String, required)
- description (String)

### Product
- name (String, required)
- categoryId (ObjectId, ref: Category, required)
- price (Number, required)
- status (String, enum: ['active', 'inactive'], default: 'active')

### Order
- userId (ObjectId, ref: User, required)
- items (Array of {productId, quantity, price})
- totalAmount (Number, required)
- orderDate (Date, default: Date.now)


# Food Delivery Admin Panel

A modern React.js admin panel for managing a food delivery platform.

## Features

- **Dashboard**: View total users, products, orders, and revenue
- **Users Management**: Complete CRUD operations for users
- **Category Management**: Complete CRUD operations for categories
- **Product Management**: Complete CRUD operations for products with category selection
- **Order Creation**: Create orders with user selection, product selection, quantity, and automatic total calculation

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The application will run on `http://localhost:3000`

## Backend Configuration

Make sure your backend server is running on `http://localhost:5000`. The API endpoints are:

- `GET /api/users` - List all users
- `POST /api/users` - Add user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `GET /api/categories` - List all categories
- `POST /api/categories` - Add category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category
- `GET /api/products` - List all products (with category populated)
- `POST /api/products` - Add product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `POST /api/orders` - Create new order
- `GET /api/dashboard` - Dashboard summary

## Project Structure

```
src/
  ├── components/
  │   └── Sidebar.js          # Navigation sidebar
  ├── pages/
  │   ├── Dashboard.js        # Dashboard page
  │   ├── UsersManagement.js  # Users CRUD
  │   ├── CategoriesManagement.js # Categories CRUD
  │   ├── ProductsManagement.js   # Products CRUD
  │   └── OrderCreation.js    # Order creation
  ├── services/
  │   └── api.js              # API service layer
  ├── App.js                  # Main app component with routing
  └── index.js                # Entry point
```

## Technologies Used

- React 18
- React Router DOM
- Axios
- CSS3

## Usage

1. Navigate through the sidebar to access different sections
2. Use the "Add New" buttons to create new entities
3. Click "Edit" to modify existing entities
4. Click "Delete" to remove entities (with confirmation)
5. Create orders by selecting a user and adding products with quantities


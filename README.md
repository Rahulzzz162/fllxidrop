# FlexiDrop - MERN E-commerce Website

A full-stack e-commerce application built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

### User Features
- 🛍️ Browse products with search and category filters
- 🛒 Shopping cart functionality
- 👤 User registration and authentication
- 📦 Order placement and tracking
- 👨‍💼 User profile management
- ⭐ Product ratings and reviews

### Admin Features
- ➕ Add, edit, and delete products
- 📊 View all orders
- 👥 Manage users

### Technical Features
- JWT authentication
- Password hashing with bcrypt
- RESTful API
- Responsive design
- MongoDB database
- React Router for navigation
- Axios for API calls

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** package manager

## Installation

### 1. Install Node.js
If you don't have Node.js installed:
- Download from https://nodejs.org/
- Install the LTS (Long Term Support) version
- Verify installation: `node --version` and `npm --version`

### 2. Install MongoDB
If you don't have MongoDB installed:
- Download from https://www.mongodb.com/try/download/community
- Follow the installation instructions for your operating system
- Start MongoDB service

### 3. Clone and Setup Project

```bash
# Navigate to the project directory
cd flexidrop

# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..

# Create environment file
# Copy .env.example to .env and update values
cp .env.example .env
```

### 4. Configure Environment Variables

Edit the `.env` file with your settings:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/flexidrop
JWT_SECRET=your_secret_key_here_change_this
NODE_ENV=development
```

### 5. Seed the Database

Populate the database with sample products and users:

```bash
node backend/seed.js
```

This will create:
- 10 sample products across different categories
- Admin user: `admin@flexidrop.com` / `admin123`
- Test user: `john@example.com` / `password123`

## Running the Application

### Option 1: Run Both Frontend and Backend Together

```bash
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend development server on http://localhost:3000

### Option 2: Run Separately

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Browse products on the home page
3. Register a new account or login with test credentials
4. Add products to cart
5. Proceed to checkout and place orders
6. View your orders in the Orders page

### Admin Access
Login with admin credentials to access admin features:
- Email: `admin@flexidrop.com`
- Password: `admin123`

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)
- `POST /api/products/:id/reviews` - Add review (Auth)

### Users
- `POST /api/users/register` - Register user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (Auth)
- `PUT /api/users/profile` - Update profile (Auth)

### Orders
- `POST /api/orders` - Create order (Auth)
- `GET /api/orders/:id` - Get order by ID (Auth)
- `GET /api/orders/user/myorders` - Get user orders (Auth)
- `GET /api/orders` - Get all orders (Admin)
- `PUT /api/orders/:id/pay` - Update order to paid (Auth)
- `PUT /api/orders/:id/deliver` - Update to delivered (Admin)

## Project Structure

```
flexidrop/
├── backend/
│   ├── config/         # Database configuration
│   ├── models/         # Mongoose models
│   ├── routes/         # API routes
│   ├── middleware/     # Authentication middleware
│   ├── server.js       # Express server
│   └── seed.js         # Database seeder
├── frontend/
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── pages/      # Page components
│   │   ├── App.jsx     # Main App component
│   │   └── main.jsx    # Entry point
│   ├── index.html
│   └── package.json
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React 18
- React Router DOM
- Axios
- React Icons
- Vite

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- Verify MongoDB service is started

### Port Already in Use
- Change PORT in .env file
- Or kill the process using the port

### Module Not Found
- Run `npm install` in root directory
- Run `npm install` in frontend directory

## License

This project is open source and available under the MIT License.


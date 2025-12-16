# 🚀 Quick Start Guide

## ✅ What's Already Done

- ✅ Node.js is installed and working
- ✅ npm is installed and working  
- ✅ Backend dependencies installed (Express, MongoDB, JWT, etc.)
- ✅ Frontend dependencies installed (React, Vite, React Router, etc.)
- ✅ Environment file (.env) created and configured
- ✅ Project structure is complete

## 📋 Next Steps

### Step 1: Set Up MongoDB (Choose One Option)

You need to set up MongoDB before running the app. You have two options:

#### **Option A: MongoDB Atlas (Cloud) - Recommended** ☁️
- **Pros:** No installation, free, easy setup
- **Time:** 5 minutes
- **Guide:** See `MONGODB_SETUP.md` - Option 1

#### **Option B: Local MongoDB** 💻
- **Pros:** Works offline, unlimited storage
- **Time:** 10-15 minutes
- **Download:** Already open in your browser
- **Guide:** See `MONGODB_SETUP.md` - Option 2

### Step 2: Seed the Database

After MongoDB is set up, populate it with sample data:

```powershell
npm run seed
```

Expected output:
```
Connected to MongoDB
Cleared existing data
Sample data inserted successfully
Admin credentials: admin@flexidrop.com / admin123
User credentials: john@example.com / password123
```

### Step 3: Run the Application

Start both backend and frontend:

```powershell
npm run dev
```

This will start:
- **Backend:** http://localhost:5000
- **Frontend:** http://localhost:3000

### Step 4: Open the App

Open your browser and go to:
```
http://localhost:3000
```

### Step 5: Login and Test

Use these test accounts:

**Admin Account:**
- Email: `admin@flexidrop.com`
- Password: `admin123`

**Regular User:**
- Email: `john@example.com`
- Password: `password123`

---

## 🎯 Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Run both frontend and backend |
| `npm run server` | Run backend only |
| `npm run client` | Run frontend only |
| `npm run seed` | Populate database with sample data |
| `npm start` | Run backend in production mode |

---

## 📁 Project Structure

```
flexidrop/
├── backend/              # Node.js + Express backend
│   ├── config/          # Database configuration
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── middleware/      # Authentication
│   ├── server.js        # Express server
│   └── seed.js          # Sample data
├── frontend/            # React + Vite frontend
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   └── App.jsx      # Main app
│   └── package.json
├── .env                 # Environment variables
└── package.json         # Root dependencies
```

---

## 🌟 Features

### User Features:
- Browse products with search and filters
- Add products to cart
- User registration and login
- Place orders
- View order history
- Leave product reviews
- Manage profile and address

### Admin Features:
- Add/edit/delete products
- View all orders
- Manage order status

---

## 🔧 Troubleshooting

### MongoDB Connection Error
```
MongooseServerSelectionError: connect ECONNREFUSED
```
**Solution:** MongoDB is not running or connection string is wrong
- Check `MONGODB_SETUP.md` for setup instructions
- Verify `.env` file has correct MONGODB_URI

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Kill the process or change port in `.env`

### Module Not Found
```
Error: Cannot find module 'express'
```
**Solution:** Reinstall dependencies
```powershell
npm install
cd frontend
npm install
```

---

## 📚 Documentation

- **README.md** - Complete project documentation
- **MONGODB_SETUP.md** - Detailed MongoDB setup guide
- **SETUP_GUIDE.md** - Windows installation guide

---

## 🎨 Tech Stack

**Frontend:**
- React 18
- Vite
- React Router
- Axios
- React Icons

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

---

## 📞 Need Help?

1. Check the error message in the terminal
2. Review the documentation files
3. Check browser console (F12) for frontend errors
4. Verify MongoDB is running
5. Ensure all dependencies are installed

---

**Ready to start?** Follow Step 1 above to set up MongoDB! 🚀


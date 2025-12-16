# MongoDB Installation Guide

You have **two options** to set up MongoDB for this project:

## Option 1: MongoDB Atlas (Cloud - Recommended for Beginners) ☁️

This is the **easiest option** - no local installation needed!

### Steps:

1. **Create Free Account:**
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Sign up with email or Google account

2. **Create a Free Cluster:**
   - Click "Build a Database"
   - Select **FREE** tier (M0)
   - Choose a cloud provider and region (closest to you)
   - Click "Create Cluster"

3. **Create Database User:**
   - Go to "Database Access" in left menu
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Username: `flexidrop`
   - Password: Create a strong password (save it!)
   - User Privileges: "Atlas admin"
   - Click "Add User"

4. **Allow Network Access:**
   - Go to "Network Access" in left menu
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"

5. **Get Connection String:**
   - Go to "Database" in left menu
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string (looks like):
     ```
     mongodb+srv://flexidrop:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```
   - Replace `<password>` with your actual password

6. **Update .env File:**
   - Open `.env` file in the project root
   - Replace the MONGODB_URI line with your connection string:
     ```
     MONGODB_URI=mongodb+srv://flexidrop:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/flexidrop?retryWrites=true&w=majority
     ```

✅ **Done!** Skip to "Testing the Setup" section below.

---

## Option 2: Local MongoDB Installation 💻

### For Windows:

1. **Download MongoDB:**
   - The download page is already open in your browser
   - Or visit: https://www.mongodb.com/try/download/community
   - Select:
     - Version: Latest (8.x)
     - Platform: Windows
     - Package: MSI

2. **Install MongoDB:**
   - Run the downloaded `.msi` file
   - Choose "Complete" installation
   - **Important:** Check "Install MongoDB as a Service"
   - **Important:** Check "Install MongoDB Compass" (GUI tool)
   - Click "Install"

3. **Verify Installation:**
   Open PowerShell and run:
   ```powershell
   mongod --version
   ```
   You should see version information.

4. **Start MongoDB Service:**
   MongoDB should start automatically. If not:
   ```powershell
   net start MongoDB
   ```

5. **Your .env is Already Configured:**
   The `.env` file is already set up for local MongoDB:
   ```
   MONGODB_URI=mongodb://localhost:27017/flexidrop
   ```

✅ **Done!** Continue to "Testing the Setup" below.

---

## Testing the Setup

Once MongoDB is set up (either Atlas or Local), test the connection:

1. **Seed the Database:**
   ```powershell
   npm run seed
   ```
   
   Or manually:
   ```powershell
   node backend/seed.js
   ```

   You should see:
   ```
   Connected to MongoDB
   Cleared existing data
   Sample data inserted successfully
   Admin credentials: admin@flexidrop.com / admin123
   User credentials: john@example.com / password123
   ```

2. **If you see connection errors:**
   - **For Atlas:** Check your connection string, password, and network access
   - **For Local:** Make sure MongoDB service is running: `net start MongoDB`

---

## Quick Start After MongoDB Setup

1. **Start the Application:**
   ```powershell
   npm run dev
   ```

2. **Access the App:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

3. **Login with Test Accounts:**
   - Admin: `admin@flexidrop.com` / `admin123`
   - User: `john@example.com` / `password123`

---

## Troubleshooting

### "MongooseServerSelectionError"
- **Atlas:** Check internet connection, verify connection string, check IP whitelist
- **Local:** Start MongoDB service: `net start MongoDB`

### "Authentication failed"
- **Atlas:** Verify username and password in connection string
- **Local:** Local MongoDB doesn't require authentication by default

### "Cannot connect to MongoDB"
- **Atlas:** Wait 2-3 minutes after creating cluster (it takes time to provision)
- **Local:** Check if MongoDB service is running in Services app

---

## Which Option Should I Choose?

| Feature | MongoDB Atlas (Cloud) | Local MongoDB |
|---------|----------------------|---------------|
| Setup Time | 5 minutes | 10-15 minutes |
| Installation | None needed | ~750 MB download |
| Internet Required | Yes | No |
| Free Tier | 512 MB storage | Unlimited |
| Best For | Beginners, Quick start | Production-like setup |

**Recommendation:** Start with **MongoDB Atlas** for quick setup, switch to local later if needed.


# 🚀 How to Start FlexiDrop E-commerce Application

## ✅ Fixed Issues:
- ✅ Password hashing now works correctly
- ✅ JWT_SECRET environment variable properly loaded
- ✅ Admin login credentials working

---

## 📋 Prerequisites:
- ✅ Node.js installed
- ✅ MongoDB installed and running
- ✅ Dependencies installed (`npm install` already done)

---

## 🎯 Start the Application (2 Terminals Required)

### **Terminal 1 - Backend Server:**

```powershell
cd d:\flexidrop
node backend/server.js
```

**Expected Output:**
```
Server running on port 5000
MongoDB Connected Successfully
```

---

### **Terminal 2 - Frontend Server:**

```powershell
cd d:\flexidrop\frontend
npm run dev
```

**Expected Output:**
```
VITE v5.4.21  ready in XXX ms
➜  Local:   http://localhost:3000/
```

---

## 🌐 Access the Application:

**Open your browser and go to:**
```
http://localhost:3000
```

---

## 🔐 Admin Login Credentials:

**Email:** `admin@flexidrop.com`  
**Password:** `admin123`

---

## 📊 Access Admin Panel:

1. Go to http://localhost:3000
2. Click **"Login"** button (top right)
3. Enter admin credentials
4. Click **"Sign In"**
5. Look for the purple **"Admin"** button in the navigation bar
6. Click it to access the admin dashboard!

**Direct Link (after login):** http://localhost:3000/admin

---

## 🛑 Stop the Application:

Press `Ctrl + C` in both terminal windows

---

## 🔄 Restart the Application:

If you need to restart:
1. Stop both servers (`Ctrl + C`)
2. Run the commands again in both terminals

---

## 🐛 Troubleshooting:

### Backend won't start:
- Make sure MongoDB service is running
- Check if port 5000 is free: `netstat -ano | findstr :5000`
- Verify .env file exists in `d:\flexidrop\.env`

### Frontend won't start:
- Check if port 3000 is free
- Try: `cd d:\flexidrop\frontend` then `npm run dev`

### Can't login:
- Make sure backend is running (check Terminal 1)
- Use exact credentials: `admin@flexidrop.com` / `admin123`
- Check browser console (F12) for errors

### "JWT_SECRET not defined" error:
- This is now fixed! The backend loads .env from the root directory
- If you still see this, verify the .env file exists at `d:\flexidrop\.env`

---

## 📝 Quick Commands Reference:

**Check MongoDB Status:**
```powershell
Get-Service -Name MongoDB
```

**Start MongoDB (if stopped):**
```powershell
Start-Service -Name MongoDB
```

**Kill all Node processes (if needed):**
```powershell
Stop-Process -Name node -Force
```

**Reseed Database:**
```powershell
cd d:\flexidrop
npm run seed
```

---

## ✨ What You Can Do:

### As Regular User:
- Browse products
- Search and filter
- Add to cart
- Place orders
- View order history
- Leave reviews

### As Admin:
- All regular user features PLUS:
- Add new products
- Delete products
- View all orders
- Update order status
- Manage inventory

---

## 🎉 You're All Set!

The application is ready to use. Just start both servers and enjoy your e-commerce platform!

**Need help?** Check the other documentation files:
- `README.md` - Complete project documentation
- `ADMIN_GUIDE.md` - Detailed admin panel guide
- `QUICK_START.md` - Quick reference


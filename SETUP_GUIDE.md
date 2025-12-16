# Quick Setup Guide for Windows

## Step 1: Install Node.js

1. Visit https://nodejs.org/
2. Download the **LTS (Long Term Support)** version for Windows
3. Run the installer (.msi file)
4. Follow the installation wizard (accept defaults)
5. Restart your computer or PowerShell terminal

**Verify Installation:**
Open PowerShell and run:
```powershell
node --version
npm --version
```

You should see version numbers like `v18.x.x` and `9.x.x`

## Step 2: Install MongoDB

### Option A: MongoDB Community Server (Local)

1. Visit https://www.mongodb.com/try/download/community
2. Download MongoDB Community Server for Windows
3. Run the installer
4. Choose "Complete" installation
5. Install MongoDB as a Service (recommended)
6. Install MongoDB Compass (GUI tool) - optional but helpful

**Start MongoDB:**
MongoDB should start automatically as a service. If not:
```powershell
net start MongoDB
```

### Option B: MongoDB Atlas (Cloud - Easier)

1. Visit https://www.mongodb.com/cloud/atlas/register
2. Create a free account
3. Create a free cluster (M0)
4. Get your connection string
5. Update `.env` file with your Atlas connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/flexidrop
```

## Step 3: Setup the Project

Open PowerShell in the `flexidrop` directory:

```powershell
# Install backend dependencies
npm install

# Navigate to frontend and install dependencies
cd frontend
npm install
cd ..

# Create .env file from example
Copy-Item .env.example .env

# Edit .env file with your settings
notepad .env
```

Update the `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/flexidrop
JWT_SECRET=mySecretKey123!@#ChangeThis
NODE_ENV=development
```

## Step 4: Seed the Database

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

## Step 5: Run the Application

### Option 1: Run Both Together (Recommended)
```powershell
npm run dev
```

### Option 2: Run Separately

**Terminal 1 - Backend:**
```powershell
npm run server
```

**Terminal 2 - Frontend:**
```powershell
npm run client
```

## Step 6: Access the Application

Open your browser and go to:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

## Test Accounts

### Admin Account
- Email: `admin@flexidrop.com`
- Password: `admin123`

### Regular User
- Email: `john@example.com`
- Password: `password123`

## Common Issues & Solutions

### Issue: "npm is not recognized"
**Solution:** Node.js is not installed or not in PATH. Reinstall Node.js and restart terminal.

### Issue: "MongoDB connection error"
**Solution:** 
- Check if MongoDB service is running: `net start MongoDB`
- Verify MONGODB_URI in .env file
- If using Atlas, check your connection string and network access

### Issue: "Port 3000 or 5000 already in use"
**Solution:**
- Find and kill the process:
```powershell
# Find process on port 3000
netstat -ano | findstr :3000
# Kill process (replace PID with actual process ID)
taskkill /PID <PID> /F
```
- Or change the port in .env or vite.config.js

### Issue: "Module not found" errors
**Solution:**
```powershell
# Delete node_modules and reinstall
Remove-Item -Recurse -Force node_modules
Remove-Item -Recurse -Force frontend/node_modules
npm install
cd frontend
npm install
cd ..
```

### Issue: Scripts disabled in PowerShell
**Solution:**
Run PowerShell as Administrator and execute:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Development Tips

1. **Hot Reload:** Both frontend and backend support hot reload. Changes will reflect automatically.

2. **View Logs:** Keep the terminal open to see server logs and errors.

3. **MongoDB Compass:** Use MongoDB Compass to view and manage your database visually.

4. **API Testing:** Use tools like Postman or Thunder Client (VS Code extension) to test API endpoints.

5. **Browser DevTools:** Use F12 to open browser developer tools for debugging frontend issues.

## Next Steps

1. Explore the application features
2. Try creating a new user account
3. Add products to cart and place an order
4. Login as admin to see admin features
5. Customize the code to add your own features

## Need Help?

- Check the main README.md for detailed documentation
- Review the code comments in the source files
- Check MongoDB connection in MongoDB Compass
- Look at browser console for frontend errors
- Check terminal for backend errors

Happy coding! 🚀


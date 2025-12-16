# Admin Panel Guide

## 🔐 How to Access the Admin Panel

### Step 1: Login as Admin

1. Go to: http://localhost:3000/login
2. Enter admin credentials:
   - **Email:** `admin@flexidrop.com`
   - **Password:** `admin123`
3. Click "Sign In"

### Step 2: Access Admin Dashboard

After logging in, you'll see an **"Admin"** button in the navigation bar (purple button).

**Direct Link:** http://localhost:3000/admin

---

## 📊 Admin Dashboard Features

### 1. Products Management

**View All Products:**
- See all products in a table format
- View: Image, Name, Category, Price, Stock, Rating

**Add New Product:**
1. Click the **"+ Add New Product"** button
2. Fill in the form:
   - Product Name (required)
   - Description (required)
   - Price (required)
   - Category (dropdown)
   - Stock quantity (required)
   - Image URL (required)
3. Click **"Add Product"**

**Delete Product:**
- Click the **"Delete"** button next to any product
- Confirm the deletion

**Image URLs for Testing:**
You can use these free image URLs from Unsplash:
- Electronics: `https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500`
- Clothing: `https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500`
- Books: `https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500`
- Sports: `https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500`

---

### 2. Orders Management

**View All Orders:**
- See all customer orders
- View: Order ID, User, Date, Total, Payment Status, Order Status

**Update Order Status:**
1. Find the order you want to update
2. Use the dropdown in the "Actions" column
3. Select new status:
   - **Pending** - Order received
   - **Processing** - Being prepared
   - **Shipped** - On the way
   - **Delivered** - Completed
   - **Cancelled** - Cancelled
4. Status updates automatically

**Order Information:**
- **Paid Status:** Green badge = Paid, Red badge = Unpaid
- **Order Status:** Color-coded badges for each status

---

## 🎯 Admin Capabilities

### What Admins Can Do:
✅ Add new products to the store
✅ Delete existing products
✅ View all customer orders
✅ Update order status
✅ See total number of products and orders
✅ Access all regular user features

### What Admins Cannot Do (Currently):
❌ Edit existing products (can delete and re-add)
❌ View customer details
❌ Generate reports
❌ Manage user accounts

---

## 💡 Tips for Admins

1. **Adding Products:**
   - Use high-quality image URLs
   - Write clear, detailed descriptions
   - Set realistic stock quantities
   - Choose the correct category

2. **Managing Orders:**
   - Update order status promptly
   - Mark as "Processing" when preparing
   - Mark as "Shipped" when dispatched
   - Mark as "Delivered" when completed

3. **Product Categories:**
   - Electronics
   - Clothing
   - Books
   - Home & Garden
   - Sports
   - Toys
   - Other

---

## 🔒 Security Notes

- Only users with `isAdmin: true` can access the admin panel
- Regular users will be redirected to home page if they try to access `/admin`
- Admin actions require authentication token
- Change the default admin password in production!

---

## 🐛 Troubleshooting

### "Access Denied" or Redirected to Home
- Make sure you're logged in as admin
- Check that you used the correct admin credentials
- Try logging out and logging back in

### "Error adding product"
- Check all required fields are filled
- Verify the image URL is valid
- Ensure price and stock are positive numbers

### "Error updating order"
- Refresh the page and try again
- Check your internet connection
- Verify you're still logged in

---

## 📱 Admin Panel Sections

### Products Tab
- Shows total number of products
- Table with all product information
- Add/Delete functionality

### Orders Tab
- Shows total number of orders
- Table with all order information
- Status update functionality

---

## 🚀 Quick Actions

**Add a Test Product:**
```
Name: Test Product
Description: This is a test product
Price: 29.99
Category: Electronics
Stock: 100
Image: https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500
```

**Test Order Flow:**
1. Login as regular user (john@example.com / password123)
2. Add products to cart
3. Place an order
4. Logout and login as admin
5. Go to Admin panel → Orders tab
6. Update the order status

---

## 📞 Need Help?

- Check browser console (F12) for errors
- Verify you're logged in as admin
- Ensure backend server is running
- Check MongoDB connection

---

**Admin Panel URL:** http://localhost:3000/admin

**Remember:** The admin panel is only visible when logged in as an admin user!


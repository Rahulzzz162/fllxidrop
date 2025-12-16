const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Product = require('./models/Product');
const User = require('./models/User');

// Load environment variables from root directory
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const sampleProducts = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.',
    price: 79.99,
    category: 'Electronics',
    stock: 50,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    rating: 4.5,
    numReviews: 12
  },
  {
    name: 'Smart Watch Pro',
    description: 'Feature-packed smartwatch with fitness tracking, heart rate monitor, and smartphone notifications.',
    price: 199.99,
    category: 'Electronics',
    stock: 30,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    rating: 4.7,
    numReviews: 25
  },
  {
    name: 'Cotton T-Shirt',
    description: 'Comfortable 100% cotton t-shirt available in multiple colors. Perfect for everyday wear.',
    price: 19.99,
    category: 'Clothing',
    stock: 100,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    rating: 4.3,
    numReviews: 45
  },
  {
    name: 'Denim Jeans',
    description: 'Classic fit denim jeans made from premium quality fabric. Durable and stylish.',
    price: 49.99,
    category: 'Clothing',
    stock: 75,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500',
    rating: 4.6,
    numReviews: 33
  },
  {
    name: 'The Great Gatsby',
    description: 'Classic American novel by F. Scott Fitzgerald. A timeless tale of love and ambition.',
    price: 12.99,
    category: 'Books',
    stock: 200,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500',
    rating: 4.8,
    numReviews: 89
  },
  {
    name: 'JavaScript: The Definitive Guide',
    description: 'Comprehensive guide to JavaScript programming. Perfect for beginners and experts alike.',
    price: 39.99,
    category: 'Books',
    stock: 60,
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500',
    rating: 4.7,
    numReviews: 56
  },
  {
    name: 'Garden Tool Set',
    description: 'Complete 10-piece garden tool set with ergonomic handles. Everything you need for gardening.',
    price: 34.99,
    category: 'Home & Garden',
    stock: 40,
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500',
    rating: 4.4,
    numReviews: 18
  },
  {
    name: 'Yoga Mat',
    description: 'Non-slip yoga mat with extra cushioning. Perfect for yoga, pilates, and floor exercises.',
    price: 24.99,
    category: 'Sports',
    stock: 80,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
    rating: 4.5,
    numReviews: 67
  },
  {
    name: 'Basketball',
    description: 'Official size basketball with superior grip. Suitable for indoor and outdoor play.',
    price: 29.99,
    category: 'Sports',
    stock: 55,
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=500',
    rating: 4.6,
    numReviews: 41
  },
  {
    name: 'Building Blocks Set',
    description: '500-piece building blocks set for creative play. Compatible with major brands.',
    price: 44.99,
    category: 'Toys',
    stock: 65,
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=500',
    rating: 4.9,
    numReviews: 102
  }
];

const sampleUsers = [
  {
    name: 'Admin User',
    email: 'admin@flexidrop.com',
    password: 'admin123',
    isAdmin: true
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    isAdmin: false
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/flexidrop');
    
    console.log('Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    
    console.log('Cleared existing data');

    // Insert sample data
    await Product.insertMany(sampleProducts);

    // Create users one by one to trigger password hashing
    for (const userData of sampleUsers) {
      await User.create(userData);
    }

    console.log('Sample data inserted successfully');
    console.log('Admin credentials: admin@flexidrop.com / admin123');
    console.log('User credentials: john@example.com / password123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();


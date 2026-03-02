const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const app = express();

const PORT = 3000;
const SECRET_KEY = 'your-secret-key-change-in-production';

app.use(cors());
app.use(express.json());

// In-memory data storage
let users = [];
let products = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    category: 'Electronics',
    stock: 50,
    rating: 4.5,
    reviews: 230
  },
  {
    id: '2',
    name: 'Smart Watch',
    description: 'Feature-rich smartwatch with fitness tracking, heart rate monitor, and GPS.',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    category: 'Electronics',
    stock: 35,
    rating: 4.7,
    reviews: 185
  },
  {
    id: '3',
    name: 'Running Shoes',
    description: 'Comfortable and durable running shoes with excellent cushioning and support.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    category: 'Sports',
    stock: 100,
    rating: 4.3,
    reviews: 420
  },
  {
    id: '4',
    name: 'Laptop Backpack',
    description: 'Water-resistant laptop backpack with multiple compartments and USB charging port.',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    category: 'Accessories',
    stock: 75,
    rating: 4.6,
    reviews: 312
  },
  {
    id: '5',
    name: 'Bluetooth Speaker',
    description: 'Portable Bluetooth speaker with 360-degree sound and 12-hour battery life.',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
    category: 'Electronics',
    stock: 60,
    rating: 4.4,
    reviews: 275
  },
  {
    id: '6',
    name: 'Yoga Mat',
    description: 'Premium non-slip yoga mat with extra cushioning and carrying strap.',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
    category: 'Sports',
    stock: 150,
    rating: 4.8,
    reviews: 520
  },
  {
    id: '7',
    name: 'Coffee Maker',
    description: 'Programmable coffee maker with thermal carafe and auto-brew function.',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500',
    category: 'Home',
    stock: 45,
    rating: 4.5,
    reviews: 198
  },
  {
    id: '8',
    name: 'Sunglasses',
    description: 'Polarized sunglasses with UV protection and stylish design.',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500',
    category: 'Accessories',
    stock: 90,
    rating: 4.6,
    reviews: 340
  }
];
let orders = [];

// Helper function to generate JWT token
const generateToken = (user) => {
  return jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, { expiresIn: '24h' });
};

// Auth middleware
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.userId = decoded.id;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// Auth Routes
app.post('/api/auth/register', (req, res) => {
  const { email, password, name } = req.body;
  
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ error: 'User already exists' });
  }

  const user = {
    id: String(users.length + 1),
    email,
    name,
    role: 'user',
    password // In production, hash this!
  };

  users.push(user);

  const token = generateToken(user);
  const { password: _, ...userWithoutPassword } = user;

  res.json({
    user: userWithoutPassword,
    token,
    refreshToken: token
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = generateToken(user);
  const { password: _, ...userWithoutPassword } = user;

  res.json({
    user: userWithoutPassword,
    token,
    refreshToken: token
  });
});

app.post('/api/auth/refresh', (req, res) => {
  const { refreshToken } = req.body;
  
  try {
    const decoded = jwt.verify(refreshToken, SECRET_KEY);
    const user = users.find(u => u.id === decoded.id);
    
    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }

    const newToken = generateToken(user);
    const { password: _, ...userWithoutPassword } = user;

    res.json({
      user: userWithoutPassword,
      token: newToken,
      refreshToken: newToken
    });
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
});

// Product Routes
app.get('/api/products', (req, res) => {
  let filteredProducts = [...products];
  
  const { category, minPrice, maxPrice, search, sortBy, sortOrder } = req.query;
  
  if (category) {
    filteredProducts = filteredProducts.filter(p => p.category === category);
  }
  
  if (minPrice) {
    filteredProducts = filteredProducts.filter(p => p.price >= parseFloat(minPrice));
  }
  
  if (maxPrice) {
    filteredProducts = filteredProducts.filter(p => p.price <= parseFloat(maxPrice));
  }
  
  if (search) {
    filteredProducts = filteredProducts.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
    );
  }
  
  if (sortBy) {
    filteredProducts.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];
      
      if (sortOrder === 'desc') {
        return bVal > aVal ? 1 : -1;
      }
      return aVal > bVal ? 1 : -1;
    });
  }
  
  res.json(filteredProducts);
});

app.get('/api/products/categories', (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json(categories);
});

app.get('/api/products/search', (req, res) => {
  const { q } = req.query;
  const results = products.filter(p => 
    p.name.toLowerCase().includes(q.toLowerCase()) ||
    p.description.toLowerCase().includes(q.toLowerCase())
  );
  res.json(results);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

// Order Routes
app.post('/api/orders', authenticate, (req, res) => {
  const { items, shippingAddress, totalAmount } = req.body;
  
  const order = {
    id: String(orders.length + 1),
    userId: req.userId,
    items,
    shippingAddress,
    paymentMethod: { type: 'card' },
    totalAmount,
    status: 'pending',
    createdAt: new Date(),
    updatedAt: new Date()
  };
  
  orders.push(order);
  res.json(order);
});

app.get('/api/orders', authenticate, (req, res) => {
  const userOrders = orders.filter(o => o.userId === req.userId);
  res.json(userOrders);
});

app.get('/api/orders/:id', authenticate, (req, res) => {
  const order = orders.find(o => o.id === req.params.id && o.userId === req.userId);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  res.json(order);
});

app.patch('/api/orders/:id/cancel', authenticate, (req, res) => {
  const order = orders.find(o => o.id === req.params.id && o.userId === req.userId);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  
  if (order.status !== 'pending' && order.status !== 'processing') {
    return res.status(400).json({ error: 'Cannot cancel order' });
  }
  
  order.status = 'cancelled';
  order.updatedAt = new Date();
  res.json(order);
});

// Payment Routes
app.post('/api/payments/create-intent', authenticate, (req, res) => {
  const { amount } = req.body;
  
  // Mock Stripe payment intent
  res.json({
    clientSecret: 'pi_mock_secret_' + Math.random().toString(36).substring(7),
    amount
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Mock API Server running at http://localhost:${PORT}`);
  console.log(`\n📦 Available endpoints:`);
  console.log(`   POST   /api/auth/register`);
  console.log(`   POST   /api/auth/login`);
  console.log(`   GET    /api/products`);
  console.log(`   GET    /api/products/:id`);
  console.log(`   POST   /api/orders`);
  console.log(`   GET    /api/orders`);
  console.log(`\n💡 Test credentials:`);
  console.log(`   Register a new account or use any email/password\n`);
});

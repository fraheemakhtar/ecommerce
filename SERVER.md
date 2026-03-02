# Backend Server Setup

## Mock API Server

A simple Express.js backend server for the Angular e-commerce application with mock data.

## Features

- ✅ User registration and login with JWT authentication
- ✅ Product catalog with 8 sample products
- ✅ Product filtering, search, and sorting
- ✅ Order management (create, view, cancel)
- ✅ Mock payment intent creation
- ✅ CORS enabled for local development

## Running the Server

### Start Backend Only
```bash
npm run start:server
```

Server will run at: `http://localhost:3000`

### Start Both Frontend & Backend
```bash
npm run start:all
```

This starts both:
- Backend API: `http://localhost:3000`
- Frontend App: `http://localhost:4200`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh JWT token

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `GET /api/products/categories` - Get categories
- `GET /api/products/search?q=query` - Search products

### Orders (Protected)
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `PATCH /api/orders/:id/cancel` - Cancel order

### Payments (Protected)
- `POST /api/payments/create-intent` - Create payment intent

## Sample Products

The server includes 8 sample products:
1. Wireless Headphones - $199.99
2. Smart Watch - $299.99
3. Running Shoes - $89.99
4. Laptop Backpack - $59.99
5. Bluetooth Speaker - $79.99
6. Yoga Mat - $34.99
7. Coffee Maker - $129.99
8. Sunglasses - $149.99

## Testing

### Register a New User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Get Products
```bash
curl http://localhost:3000/api/products
```

## Query Parameters for Products

- `category` - Filter by category (Electronics, Sports, Home, Accessories)
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `search` - Search in name and description
- `sortBy` - Sort field (price, rating, name)
- `sortOrder` - Sort order (asc, desc)

Example:
```
GET /api/products?category=Electronics&minPrice=100&maxPrice=300&sortBy=price&sortOrder=asc
```

## Authentication

Protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Notes

- **In-Memory Storage**: All data is stored in memory and will reset when server restarts
- **Mock Payments**: Payment creation is mocked and doesn't actually charge cards
- **No Password Hashing**: Passwords are stored in plain text (for demo only!)
- **Production Ready**: This is NOT production-ready - it's for development/testing only

## Production Considerations

For a production backend, you should:
1. Use a real database (PostgreSQL, MongoDB, etc.)
2. Hash passwords with bcrypt
3. Implement proper JWT refresh token rotation
4. Add input validation and sanitization
5. Implement rate limiting
6. Add proper error handling and logging
7. Use environment variables for configuration
8. Implement proper Stripe payment integration
9. Add database transactions for orders
10. Implement proper session management

## Troubleshooting

### Port Already in Use
If port 3000 is already in use:
```bash
# Find the process
netstat -ano | findstr :3000

# Kill it (Windows)
taskkill /PID <PID> /F

# Or change the port in server.js
const PORT = 3001;
```

### CORS Errors
The server has CORS enabled for all origins. If you still get CORS errors:
1. Check that the server is running
2. Verify the API URL in `src/environments/environment.ts`
3. Clear browser cache

## Development

The server uses:
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **jsonwebtoken** - JWT authentication

All dependencies are listed in `package.json`.

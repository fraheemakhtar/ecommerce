# 🚀 Quick Start Guide

Get your Angular E-Commerce application up and running in minutes!

## Prerequisites

Ensure you have the following installed:
- **Node.js** (v18.0.0 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Angular CLI** (optional but recommended)

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages:
- Angular 17
- NgRx for state management
- Stripe for payments
- RxJS for reactive programming
- All development dependencies

### 2. Configure Environment

Open `src/environments/environment.ts` and update with your API and Stripe keys:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',  // Your backend API URL
  stripePublicKey: 'pk_test_...'         // Your Stripe public key
};
```

**Get Stripe Keys:**
1. Sign up at [stripe.com](https://stripe.com)
2. Get your test API keys from Dashboard
3. Use test keys for development

### 3. Start Development Server

```bash
npm start
```

The application will open at `http://localhost:4200`

## First Time Setup

### Create Test User

Navigate to `http://localhost:4200/auth/register` and create an account:
- Name: John Doe
- Email: john@example.com
- Password: password123

### Browse Products

Go to `http://localhost:4200/products` to see the product catalog.

## Project Structure Quick Reference

```
src/app/
├── core/           # Services, guards, interceptors, models
├── shared/         # Reusable components (header, footer, etc.)
├── features/       # Feature modules (auth, products, cart, etc.)
└── store/          # NgRx state management
```

## Common Commands

### Development
```bash
npm start                 # Start dev server
npm test                  # Run unit tests
npm run lint              # Check code quality
```

### Production Build
```bash
npm run build             # Build for production
npm run build -- --configuration production
```

### Generate Components (if using Angular CLI)
```bash
ng generate component features/my-feature --standalone
ng generate service core/services/my-service
```

## API Requirements

Your backend API should provide these endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/refresh` - Refresh token

### Products
- `GET /api/products` - List products (with filters)
- `GET /api/products/:id` - Get product details
- `GET /api/products/categories` - List categories

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - User's orders
- `PATCH /api/orders/:id/cancel` - Cancel order

### Payments
- `POST /api/payments/create-intent` - Create Stripe payment intent

## Mock Data (For Testing)

If you don't have a backend yet, you can use mock data:

1. Install json-server:
```bash
npm install -g json-server
```

2. Create `db.json` in project root with sample data

3. Run mock server:
```bash
json-server --watch db.json --port 3000
```

## Testing the Application

### 1. Authentication Flow
1. Register a new account at `/auth/register`
2. Login at `/auth/login`
3. Verify redirect to products page
4. Check that cart icon appears in header

### 2. Shopping Flow
1. Browse products at `/products`
2. Click on a product to see details
3. Add items to cart
4. View cart at `/cart`
5. Proceed to checkout at `/checkout`

### 3. Checkout Flow
1. Fill shipping address
2. Enter test card: `4242 4242 4242 4242`
3. Use any future expiry date (e.g., 12/25)
4. Use any 3-digit CVC
5. Complete purchase

### 4. Profile
1. View orders at `/profile`
2. Check order details
3. Cancel pending orders

## Stripe Test Cards

Use these for testing payments:

| Card Number | Description |
|------------|-------------|
| 4242 4242 4242 4242 | Successful payment |
| 4000 0000 0000 9995 | Declined payment |
| 4000 0000 0000 0002 | Expired card |

**For all test cards:**
- Expiry: Any future date (e.g., 12/30)
- CVC: Any 3 digits (e.g., 123)
- ZIP: Any 5 digits (e.g., 12345)

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 4200 (Windows)
netstat -ano | findstr :4200
taskkill /PID <PID> /F

# Or use a different port
ng serve --port 4300
```

### Module Not Found Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Clear Angular cache
rm -rf .angular
npm start
```

### Can't Resolve Path Aliases
Check `tsconfig.json` has:
```json
"paths": {
  "@core/*": ["src/app/core/*"],
  "@shared/*": ["src/app/shared/*"],
  "@env/*": ["src/environments/*"]
}
```

## Next Steps

1. **Customize Styles** - Edit `src/styles.scss`
2. **Add Products** - Connect to your product database
3. **Configure Backend** - Set up your API
4. **Deploy** - Follow deployment guide in README
5. **Add Features** - Extend with wishlists, reviews, etc.

## Useful Resources

- [Angular Docs](https://angular.io/docs)
- [NgRx Docs](https://ngrx.io)
- [Stripe Docs](https://stripe.com/docs)
- [RxJS Docs](https://rxjs.dev)

## Need Help?

- Check `FEATURES.md` for complete feature list
- Check `README.md` for detailed documentation
- Open an issue on GitHub
- Check the console for errors

## Development Workflow

1. **Feature Branch**
   ```bash
   git checkout -b feature/my-feature
   ```

2. **Make Changes**
   - Write code
   - Test locally
   - Check for errors

3. **Commit Changes**
   ```bash
   git add .
   git commit -m "Add my feature"
   ```

4. **Push & PR**
   ```bash
   git push origin feature/my-feature
   ```

## Project Scripts Explained

- `npm start` → `ng serve` - Development server
- `npm run build` → `ng build` - Production build
- `npm test` → `ng test` - Run tests
- `npm run lint` → `ng lint` - Code linting

---

## ✅ Checklist

Before deploying to production:

- [ ] Update environment.prod.ts with production URLs
- [ ] Replace Stripe test keys with live keys
- [ ] Run production build and test
- [ ] Set up error monitoring
- [ ] Configure analytics
- [ ] Set up CI/CD pipeline
- [ ] Enable HTTPS
- [ ] Configure proper CORS
- [ ] Set up backup strategy
- [ ] Document API endpoints

---

Happy coding! 🎉

For more information, see:
- `README.md` - Full documentation
- `FEATURES.md` - Feature list

# Angular E-Commerce Application

A comprehensive e-commerce application built with Angular 17, featuring modern best practices including Lazy Loading, Route Guards, HTTP Interceptors, JWT Authentication, NgRx State Management, Payment Integration, and Reusable Components.

## 🚀 Features

### Core Features
- **Lazy Loading**: All feature modules are lazy-loaded for optimal performance
- **Route Guards**: Protected routes with authentication guards
- **HTTP Interceptors**: JWT token injection and error handling
- **JWT Authentication**: Secure login/register system with token management
- **State Management (NgRx)**: Centralized state management with Redux pattern
- **Payment Integration**: Stripe payment gateway integration
- **Reusable Components**: Modular, reusable UI components

### Application Features
- User authentication (Login/Register)
- Product listing with filters and search
- Product detail pages
- Shopping cart management
- Secure checkout with payment processing
- Order history and profile management
- Responsive design

## 📁 Project Structure

```
src/
├── app/
│   ├── core/                      # Core module (singleton services)
│   │   ├── guards/                # Route guards
│   │   │   ├── auth.guard.ts      # Authentication guard
│   │   │   └── guest.guard.ts     # Guest-only guard
│   │   ├── interceptors/          # HTTP interceptors
│   │   │   ├── auth.interceptor.ts    # JWT token interceptor
│   │   │   └── error.interceptor.ts   # Error handling interceptor
│   │   ├── models/                # TypeScript interfaces/models
│   │   │   ├── user.model.ts
│   │   │   ├── product.model.ts
│   │   │   ├── cart.model.ts
│   │   │   └── order.model.ts
│   │   └── services/              # Singleton services
│   │       ├── auth.service.ts
│   │       ├── product.service.ts
│   │       ├── cart.service.ts
│   │       ├── order.service.ts
│   │       └── payment.service.ts
│   │
│   ├── shared/                    # Shared module (reusable components)
│   │   └── components/
│   │       ├── header/            # Header component
│   │       ├── footer/            # Footer component
│   │       ├── loading-spinner/   # Loading spinner
│   │       └── product-card/      # Product card component
│   │
│   ├── features/                  # Feature modules (lazy loaded)
│   │   ├── auth/
│   │   │   ├── login/             # Login component
│   │   │   ├── register/          # Register component
│   │   │   └── auth.routes.ts     # Auth routing
│   │   ├── products/
│   │   │   ├── product-list/      # Product list with filters
│   │   │   ├── product-detail/    # Product detail page
│   │   │   └── products.routes.ts # Products routing
│   │   ├── cart/
│   │   │   ├── cart/              # Shopping cart
│   │   │   └── cart.routes.ts     # Cart routing
│   │   ├── checkout/
│   │   │   ├── checkout/          # Checkout with payment
│   │   │   └── checkout.routes.ts # Checkout routing
│   │   └── profile/
│   │       ├── profile/           # User profile & orders
│   │       └── profile.routes.ts  # Profile routing
│   │
│   ├── store/                     # NgRx store
│   │   ├── auth/                  # Auth state management
│   │   │   ├── auth.actions.ts
│   │   │   ├── auth.reducer.ts
│   │   │   ├── auth.effects.ts
│   │   │   └── auth.selectors.ts
│   │   ├── products/              # Products state management
│   │   │   ├── product.actions.ts
│   │   │   ├── product.reducer.ts
│   │   │   ├── product.effects.ts
│   │   │   └── product.selectors.ts
│   │   ├── cart/                  # Cart state management
│   │   │   ├── cart.actions.ts
│   │   │   ├── cart.reducer.ts
│   │   │   ├── cart.effects.ts
│   │   │   └── cart.selectors.ts
│   │   └── index.ts               # Root store configuration
│   │
│   ├── app.component.ts           # Root component
│   ├── app.config.ts              # Application configuration
│   └── app.routes.ts              # Root routing
│
├── environments/                  # Environment configurations
│   ├── environment.ts             # Development environment
│   └── environment.prod.ts        # Production environment
│
├── styles.scss                    # Global styles
└── main.ts                        # Application entry point
```

## 🛠️ Technologies Used

- **Angular 17**: Latest version with standalone components
- **TypeScript**: Strongly typed programming language
- **RxJS**: Reactive programming with observables
- **NgRx**: State management library
- **NgRx Effects**: Side effects management
- **Stripe**: Payment processing
- **SCSS**: CSS preprocessor
- **Angular Router**: Navigation and routing
- **Angular Forms**: Reactive forms

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Angular CLI (`npm install -g @angular/cli`)

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Update the environment files with your API and Stripe keys:

**src/environments/environment.ts**
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  stripePublicKey: 'pk_test_your_stripe_public_key'
};
```

### 3. Run Development Server

```bash
npm start
```

Navigate to `http://localhost:4200/`

### 4. Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## 🔐 Authentication Flow

1. User registers or logs in via `/auth/login` or `/auth/register`
2. Backend returns JWT token and user information
3. Token is stored in localStorage
4. Auth interceptor automatically adds token to all HTTP requests
5. Auth guard protects routes requiring authentication
6. Token is validated on each request
7. On logout, token is removed and user is redirected to login

## 🛡️ Route Guards

### Auth Guard
Protects routes that require authentication:
- `/cart` - Shopping cart
- `/checkout` - Checkout process
- `/profile` - User profile

### Guest Guard
Protects routes that should only be accessible to non-authenticated users:
- `/auth/login` - Login page
- `/auth/register` - Registration page

## 🔄 HTTP Interceptors

### Auth Interceptor
- Automatically adds JWT token to request headers
- Skips token for authentication endpoints

### Error Interceptor
- Handles HTTP errors globally
- Redirects to login on 401 (Unauthorized)
- Displays user-friendly error messages

## 📦 State Management (NgRx)

### Auth State
- User information
- Authentication status
- Loading states
- Error handling

### Products State
- Product list
- Selected product
- Categories
- Filters
- Loading states

### Cart State
- Cart items
- Total items
- Total price
- Add/remove/update operations

## 💳 Payment Integration

The application uses Stripe for payment processing:

1. User proceeds to checkout
2. Enters shipping information
3. Fills in payment card details using Stripe Elements
4. Payment intent is created on the backend
5. Payment is confirmed with Stripe
6. Order is created and cart is cleared
7. User is redirected to profile page

## 🎨 Reusable Components

### Header Component
- Navigation menu
- Cart badge with item count
- User authentication state
- Responsive design

### Footer Component
- Site information
- Quick links
- Social media links

### Product Card Component
- Product image
- Product details
- Rating and reviews
- Add to cart button
- Reusable across product listings

### Loading Spinner Component
- Customizable loading indicator
- Optional message display
- Fullscreen mode support

## 🔧 Development Tips

### Adding New Features

1. **Create Feature Module**
   ```bash
   ng generate component features/new-feature --standalone
   ```

2. **Add Routing**
   Create `new-feature.routes.ts` and add to `app.routes.ts`

3. **Add State Management** (if needed)
   - Create actions, reducer, effects, and selectors
   - Register in root store

### Best Practices

- Use standalone components
- Implement lazy loading for all features
- Use reactive forms for complex forms
- Leverage NgRx for shared state
- Create reusable components in shared module
- Use TypeScript interfaces for type safety
- Implement proper error handling
- Write meaningful commit messages

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run end-to-end tests
npm run e2e
```

## 🚀 Deployment

### Build for Production

```bash
npm run build -- --configuration production
```

### Environment Configuration

Update `environment.prod.ts` with production API URLs and keys.

### Hosting Options

- Netlify
- Vercel
- Firebase Hosting
- AWS S3 + CloudFront
- Azure Static Web Apps

## 📄 API Requirements

The application expects the following API endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/refresh` - Refresh token

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/categories` - Get categories
- `GET /api/products/search?q=query` - Search products

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order by ID
- `PATCH /api/orders/:id/cancel` - Cancel order

### Payment
- `POST /api/payments/create-intent` - Create payment intent

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- Angular team for the amazing framework
- NgRx team for state management
- Stripe for payment processing
- Community contributors

## 📞 Support

For support, email support@example.com or open an issue in the repository.

## 🔮 Future Enhancements

- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Advanced search with facets
- [ ] User address book
- [ ] Multiple payment methods
- [ ] Order tracking
- [ ] Email notifications
- [ ] Admin panel
- [ ] Product recommendations
- [ ] PWA support
- [ ] i18n (Internationalization)
- [ ] Dark mode

---

Made with ❤️ using Angular

# ShopHub - E-Commerce Shopping Website

A modern, full-featured e-commerce website built with Node.js, Express, MongoDB, and Bootstrap. Features user authentication, product management, shopping cart, checkout, and order tracking.

## ✨ Features

### Core Features
- **User Authentication**: Secure registration and login with JWT-based authentication
- **Product Management**: Dynamic product catalog with categories, search, and filtering
- **Shopping Cart**: Persistent cart with server synchronization
- **Checkout Process**: Complete order flow with multiple payment options
- **Order Management**: Order history and tracking capabilities
- **Responsive Design**: Mobile-first design with Bootstrap

### Enhanced Features
- **Advanced Search**: Real-time product search with autocomplete
- **Product Filtering**: Filter by category, price range, and rating
- **Wishlist**: Save favorite products for later
- **Product Reviews**: Customer reviews and ratings system
- **Inventory Management**: Stock tracking and low stock alerts
- **Admin Panel**: Comprehensive product and order management
- **Coupon System**: Support for discount codes
- **Email Notifications**: Order confirmations and updates (ready for implementation)
- **SEO Optimization**: Meta tags and structured data ready

## 🛠 Tech Stack

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt for password hashing

**Frontend:**
- HTML5
- CSS3
- JavaScript (Vanilla)
- Bootstrap 5
- Bootstrap Icons

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## 🚀 Getting Started

### 1. Installation

```bash
# Clone the repository
git clone <repository-url>
cd shopping-app

# Install dependencies
npm install
```

### 2. Configuration

Create a `.env` file in the root directory:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/shopping-app
DB_NAME=shopping-app

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d

# Email Configuration (Gmail example)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM=noreply@shoppingapp.com

# Stripe Configuration
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLIC_KEY=your_stripe_public_key

# Admin Configuration
ADMIN_EMAIL=admin@shoppingapp.com
ADMIN_PASSWORD=admin123

# Frontend URL
FRONTEND_URL=http://localhost:5000
```

### 3. Database Setup

Make sure MongoDB is running. You can:

**Local MongoDB:**
```bash
# Start MongoDB service
mongod
```

**Cloud MongoDB (MongoDB Atlas):**
1. Create a cluster at https://www.mongodb.com/cloud/atlas
2. Update `MONGODB_URI` in `.env` with your connection string

### 4. Start the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The application will be available at `http://localhost:5000`

## 📚 Project Structure

```
shopping-app/
├── models/              # MongoDB schemas
│   ├── User.js
│   ├── Product.js
│   ├── Cart.js
│   ├── Order.js
│   └── Review.js
├── routes/              # API routes
│   ├── auth.js
│   ├── products.js
│   ├── cart.js
│   ├── orders.js
│   ├── reviews.js
│   ├── admin.js
│   └── users.js
├── middleware/          # Custom middleware
│   └── auth.js
├── public/              # Frontend files
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── app.js       # Router and API handler
│   │   ├── auth.js      # Authentication
│   │   ├── cart.js      # Cart functionality
│   │   └── pages.js     # Page rendering
│   └── images/          # Image assets
├── server.js            # Express server setup
├── package.json         # Dependencies
├── .env.example         # Environment template
└── README.md            # This file
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/update-profile` - Update profile
- `POST /api/auth/change-password` - Change password

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update/:productId` - Update quantity
- `DELETE /api/cart/remove/:productId` - Remove item
- `POST /api/cart/apply-coupon` - Apply coupon code

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id/cancel` - Cancel order

### Reviews
- `GET /api/reviews/product/:productId` - Get product reviews
- `POST /api/reviews` - Create review
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

### Users
- `GET /api/users/profile` - Get user profile
- `GET /api/users/wishlist` - Get wishlist
- `POST /api/users/wishlist/add` - Add to wishlist
- `DELETE /api/users/wishlist/:productId` - Remove from wishlist

### Admin
- `GET /api/admin/dashboard/stats` - Dashboard statistics
- `GET /api/admin/orders` - All orders
- `GET /api/admin/products` - All products
- `GET /api/admin/users` - All users
- `PUT /api/admin/orders/:id/status` - Update order status

## 🎯 Usage Guide

### For Customers

1. **Register/Login**: Create an account or login with existing credentials
2. **Browse Products**: Use search and filters to find products
3. **View Details**: Click product to see full details and reviews
4. **Add to Cart**: Add products to your shopping cart
5. **Apply Coupons**: Use code "SAVE10" for 10% discount
6. **Checkout**: Complete the purchase with shipping and payment info
7. **Track Orders**: View order history and status
8. **Leave Reviews**: Rate and review purchased products

### For Admins

1. **Dashboard**: View sales statistics and recent orders
2. **Manage Products**: Add, edit, or deactivate products
3. **Manage Orders**: Update order status and track shipments
4. **Manage Users**: View all registered users
5. **Monitor Stock**: Track inventory levels

## 🔐 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected routes with middleware
- Input validation and sanitization ready
- CORS enabled for cross-origin requests
- Admin-only routes protection

## 📦 Available Scripts

```bash
# Start development server with auto-reload
npm run dev

# Start production server
npm start

# Install dependencies
npm install

# Run tests (when configured)
npm test
```

## 🚧 Future Enhancements

- [ ] Email notifications integration
- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Advanced analytics dashboard
- [ ] Inventory management system
- [ ] Customer support chat
- [ ] Product recommendations AI
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Social sharing features
- [ ] Live chat support

## 🐛 Common Issues & Solutions

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Make sure MongoDB is running or update MONGODB_URI in .env

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**: Change PORT in .env or kill process using port 5000

### JWT Token Expired
**Solution**: Logout and login again to get a new token

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For support, email support@shophub.com or create an issue in the repository.

## 🎉 Acknowledgments

- Bootstrap for the UI framework
- Express.js for the web framework
- MongoDB for the database
- All contributors and users

---

**Made with ❤️ by the ShopHub Team**

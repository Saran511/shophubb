# Quick Start Guide

## ⚡ Get Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment
Copy `.env.example` to `.env` and update with your settings:
```bash
cp .env.example .env
```

### 3. Start MongoDB
Make sure MongoDB is running:
```bash
# Local MongoDB
mongod

# Or use MongoDB Atlas cloud connection in .env
```

### 4. Start the Server
```bash
npm run dev
```

Your app is now running at: **http://localhost:5000**

---

## 🎮 Test the App

### Create a Test Account
1. Go to http://localhost:5000
2. Click **Login** → **Register here**
3. Create a test account

### Add Test Products (Admin)

Create a `.env` with these admin credentials:
```env
ADMIN_EMAIL=admin@shoppingapp.com
ADMIN_PASSWORD=admin123
```

Then create an admin user in MongoDB:
```javascript
// In MongoDB:
db.users.insertOne({
  name: "Admin User",
  email: "admin@shoppingapp.com",
  password: "hashed_password", // Use bcrypt
  isAdmin: true
})
```

### Try the Features
- 🔍 **Search Products**: Use the search bar
- 🛒 **Add to Cart**: Click "Add to Cart" on any product
- 💳 **Checkout**: Complete a test purchase
- ⭐ **Leave Reviews**: Rate products you purchased
- 📦 **Track Orders**: View your order history
- ❤️ **Wishlist**: Save products for later (when logged in)
- 🔧 **Admin Panel**: Access `/admin` (admin only)

---

## 📱 Sample Product Data

```javascript
{
  name: "Sample Product",
  description: "This is a sample product",
  price: 99.99,
  salePrice: 79.99,
  category: "Electronics",
  stock: 50,
  sku: "SKU-001",
  images: [{
    url: "https://via.placeholder.com/400",
    alt: "Product Image"
  }]
}
```

---

## 🐛 Troubleshooting

**Port 5000 already in use?**
```bash
# Change in .env
PORT=3000
```

**MongoDB not connecting?**
```bash
# Check .env MONGODB_URI
# Local: mongodb://localhost:27017/shopping-app
# Cloud: mongodb+srv://user:pass@cluster.mongodb.net/shopping-app
```

**Can't login?**
- Check .env JWT_SECRET is set
- Verify user exists in MongoDB

---

## 📚 API Quick Test

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password"}'
```

### Get Products
```bash
curl http://localhost:5000/api/products
```

### Get Cart
```bash
curl http://localhost:5000/api/cart \
  -H "Authorization: Bearer <your_token>"
```

---

## 🎯 Next Steps

1. ✅ Install dependencies
2. ✅ Configure `.env` file
3. ✅ Start MongoDB
4. ✅ Run `npm run dev`
5. ✅ Create test account
6. ✅ Explore features
7. 📝 Customize for your needs:
   - Update product categories
   - Add your branding
   - Configure payment gateway
   - Set up email notifications

---

## 📞 Need Help?

Check `README.md` for detailed documentation or see the project structure in the repository.

Happy coding! 🚀

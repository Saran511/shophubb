import mongoose from 'mongoose';
import Product from '../models/Product.js';
import dotenv from 'dotenv';

dotenv.config();

const sampleProducts = [
  {
    name: "Wireless Bluetooth Headphones",
    description: "High-quality wireless headphones with active noise cancellation, 30-hour battery life, and premium sound quality.",
    price: 199.99,
    salePrice: 149.99,
    category: "Electronics",
    stock: 50,
    sku: "ELEC-001",
    thumbnail: "https://via.placeholder.com/300?text=Wireless+Headphones",
    images: [{ url: "https://via.placeholder.com/500?text=Wireless+Headphones", alt: "Wireless Headphones" }],
    rating: 4.5,
    numReviews: 128,
    featured: true,
    tags: ["electronics", "audio", "wireless"]
  },
  {
    name: "Professional DSLR Camera",
    description: "24MP DSLR camera with 4K video recording, professional-grade lens, and weather-resistant body.",
    price: 899.99,
    salePrice: 799.99,
    category: "Electronics",
    stock: 20,
    sku: "ELEC-002",
    thumbnail: "https://via.placeholder.com/300?text=DSLR+Camera",
    images: [{ url: "https://via.placeholder.com/500?text=DSLR+Camera", alt: "DSLR Camera" }],
    rating: 4.8,
    numReviews: 87,
    featured: true,
    tags: ["electronics", "camera", "photography"]
  },
  {
    name: "Cotton T-Shirt",
    description: "100% organic cotton t-shirt, comfortable fit, available in multiple colors.",
    price: 29.99,
    category: "Clothing",
    stock: 200,
    sku: "CLOTH-001",
    thumbnail: "https://via.placeholder.com/300?text=Cotton+TShirt",
    images: [{ url: "https://via.placeholder.com/500?text=Cotton+TShirt", alt: "Cotton T-Shirt" }],
    rating: 4.3,
    numReviews: 245,
    featured: true,
    tags: ["clothing", "casual", "tshirt"]
  },
  {
    name: "Modern Desk Lamp",
    description: "LED desk lamp with adjustable brightness, USB charging port, and flexible design.",
    price: 49.99,
    salePrice: 39.99,
    category: "Home",
    stock: 100,
    sku: "HOME-001",
    thumbnail: "https://via.placeholder.com/300?text=Desk+Lamp",
    images: [{ url: "https://via.placeholder.com/500?text=Desk+Lamp", alt: "Desk Lamp" }],
    rating: 4.6,
    numReviews: 156,
    featured: true,
    tags: ["home", "lighting", "office"]
  },
  {
    name: "Yoga Mat",
    description: "Non-slip yoga mat, 6mm thickness, eco-friendly material, perfect for all fitness levels.",
    price: 39.99,
    category: "Sports",
    stock: 150,
    sku: "SPORT-001",
    thumbnail: "https://via.placeholder.com/300?text=Yoga+Mat",
    images: [{ url: "https://via.placeholder.com/500?text=Yoga+Mat", alt: "Yoga Mat" }],
    rating: 4.4,
    numReviews: 312,
    featured: true,
    tags: ["sports", "yoga", "fitness"]
  },
  {
    name: "The Midnight Library",
    description: "Bestselling novel about life choices and second chances. Perfect read for book lovers.",
    price: 16.99,
    salePrice: 12.99,
    category: "Books",
    stock: 75,
    sku: "BOOK-001",
    thumbnail: "https://via.placeholder.com/300?text=The+Midnight+Library",
    images: [{ url: "https://via.placeholder.com/500?text=The+Midnight+Library", alt: "The Midnight Library" }],
    rating: 4.7,
    numReviews: 523,
    featured: true,
    tags: ["books", "fiction", "bestseller"]
  },
  {
    name: "Building Blocks Set",
    description: "1000-piece building blocks set for kids, develops creativity and motor skills.",
    price: 34.99,
    category: "Toys",
    stock: 120,
    sku: "TOY-001",
    thumbnail: "https://via.placeholder.com/300?text=Building+Blocks",
    images: [{ url: "https://via.placeholder.com/500?text=Building+Blocks", alt: "Building Blocks" }],
    rating: 4.5,
    numReviews: 287,
    featured: true,
    tags: ["toys", "educational", "kids"]
  },
  {
    name: "Facial Moisturizer",
    description: "Hydrating facial moisturizer with natural ingredients, suitable for all skin types.",
    price: 24.99,
    salePrice: 19.99,
    category: "Beauty",
    stock: 200,
    sku: "BEAUTY-001",
    thumbnail: "https://via.placeholder.com/300?text=Facial+Moisturizer",
    images: [{ url: "https://via.placeholder.com/500?text=Facial+Moisturizer", alt: "Facial Moisturizer" }],
    rating: 4.6,
    numReviews: 412,
    featured: true,
    tags: ["beauty", "skincare", "moisturizer"]
  },
  {
    name: "Organic Chocolate",
    description: "Premium organic dark chocolate with 70% cocoa, ethically sourced from fair-trade farms.",
    price: 8.99,
    category: "Food",
    stock: 500,
    sku: "FOOD-001",
    thumbnail: "https://via.placeholder.com/300?text=Organic+Chocolate",
    images: [{ url: "https://via.placeholder.com/500?text=Organic+Chocolate", alt: "Organic Chocolate" }],
    rating: 4.8,
    numReviews: 678,
    featured: true,
    tags: ["food", "chocolate", "organic"]
  },
  {
    name: "Smart Watch",
    description: "Feature-rich smartwatch with fitness tracking, heart rate monitor, and 7-day battery.",
    price: 299.99,
    salePrice: 249.99,
    category: "Electronics",
    stock: 40,
    sku: "ELEC-003",
    thumbnail: "https://via.placeholder.com/300?text=Smart+Watch",
    images: [{ url: "https://via.placeholder.com/500?text=Smart+Watch", alt: "Smart Watch" }],
    rating: 4.4,
    numReviews: 356,
    featured: true,
    tags: ["electronics", "smartwatch", "wearable"]
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/shopping-app');
    console.log('✓ Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('✓ Cleared existing products');

    // Insert sample products
    const inserted = await Product.insertMany(sampleProducts);
    console.log(`✓ Inserted ${inserted.length} sample products`);

    console.log('\n✅ Database seeded successfully!');
    console.log(`\nProducts created:`);
    inserted.forEach(product => {
      console.log(`  - ${product.name} (${product.sku})`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();

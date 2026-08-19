import mongoose from 'mongoose';
import slugify from 'slugify';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a product name'],
    trim: true,
    maxLength: [100, 'Name cannot exceed 100 characters']
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
    maxLength: [2000, 'Description cannot exceed 2000 characters']
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
    min: [0, 'Price cannot be negative']
  },
  salePrice: {
    type: Number,
    min: [0, 'Sale price cannot be negative']
  },
  category: {
    type: String,
    required: [true, 'Please select a category'],
    enum: {
      values: ['Electronics', 'Clothing', 'Home', 'Sports', 'Books', 'Toys', 'Beauty', 'Food'],
      message: 'Please select a valid category'
    }
  },
  subCategory: String,
  images: [
    {
      url: String,
      alt: String
    }
  ],
  thumbnail: String,
  stock: {
    type: Number,
    required: [true, 'Please provide stock quantity'],
    default: 0
  },
  sku: {
    type: String,
    unique: true,
    required: true
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  numReviews: {
    type: Number,
    default: 0
  },
  reviews: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Review'
    }
  ],
  specifications: {
    weight: String,
    dimensions: String,
    material: String,
    color: [String],
    size: [String]
  },
  tags: [String],
  featured: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.Mixed,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

// Generate slug before saving
productSchema.pre('save', function(next) {
  if (!this.isModified('name')) {
    next();
  }
  this.slug = slugify(this.name, { lower: true });
  next();
});

export default mongoose.model('Product', productSchema);

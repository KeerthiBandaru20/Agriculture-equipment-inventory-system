const mongoose = require('mongoose');

const EquipmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  category: { type: String, required: true },
  subcategory: String,
  price: { type: Number, required: true },
  originalPrice: Number,
  quantity: { type: Number, default: 0 },
  status: { type: String, enum: ['available','checked-out','maintenance','discontinued'], default: 'available' },
  rating: { type: Number, min: 0, max: 5, default: 0 },
  reviewCount: { type: Number, default: 0 },
  images: [String],
  mainImage: String,
  size: String,
  weight: String,
  brand: String,
  model: String,
  specifications: {
    type: Object,
    default: {}
  },
  features: [String],
  tags: [String],
  discount: { type: Number, default: 0 },
  isFeatured: { type: Boolean, default: false },
  isNew: { type: Boolean, default: false },
  stockAlert: { type: Number, default: 5 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

EquipmentSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Equipment', EquipmentSchema);

const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  orderNumber: { type: String, unique: true },
  items: [
    {
      equipment: { type: mongoose.Schema.Types.ObjectId, ref: 'Equipment' },
      quantity: Number,
      price: Number,
      name: String,
      image: String
    }
  ],
  total: Number,
  subtotal: Number,
  tax: { type: Number, default: 0 },
  shipping: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  status: { 
    type: String, 
    enum: ['pending','confirmed','processing','shipped','delivered','cancelled','returned'], 
    default: 'pending' 
  },
  paymentStatus: { 
    type: String, 
    enum: ['pending','paid','failed','refunded'], 
    default: 'pending' 
  },
  shippingAddress: {
    name: String,
    street: String,
    city: String,
    state: String,
    pincode: String,
    phone: String
  },
  trackingNumber: String,
  expectedDelivery: Date,
  deliveredAt: Date,
  notes: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

OrderSchema.pre('save', function(next) {
  if (!this.orderNumber) {
    this.orderNumber = 'ORD' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
  }
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Order', OrderSchema);

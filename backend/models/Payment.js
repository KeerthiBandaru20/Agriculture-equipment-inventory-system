const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
  order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
  method: { type: String, enum: ['COD','card','upi'], required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['pending','success','failed','refunded'], default: 'pending' },
  transactionRef: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Payment', PaymentSchema);






const express = require('express');
const router = express.Router();
const Equipment = require('../models/Equipment');
const Order = require('../models/Order');
const Payment = require('../models/Payment');
const auth = require('../middleware/auth');
const permit = require('../middleware/roles');

// Simple reports for admin
router.get('/inventory', auth, permit(['admin']), async (req,res)=>{
  const items = await Equipment.find().select('name quantity status category');
  res.json(items);
});

router.get('/orders-summary', auth, permit(['admin']), async (req,res)=>{
  const totalOrders = await Order.countDocuments();
  const pending = await Order.countDocuments({ status: 'pending' });
  const approved = await Order.countDocuments({ status: 'approved' });
  const completed = await Order.countDocuments({ status: 'completed' });
  res.json({ totalOrders, pending, approved, completed });
});

// revenue report (sum of successful payments)
router.get('/revenue', auth, permit(['admin']), async (req,res)=>{
  const byMethod = await Payment.aggregate([
    { $match: { status: 'success' } },
    { $group: { _id: '$method', total: { $sum: '$amount' }, count: { $sum: 1 } } }
  ]);
  const totalRevenue = byMethod.reduce((s,r)=> s + r.total, 0);
  res.json({ totalRevenue, byMethod });
});

module.exports = router;

const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Equipment = require('../models/Equipment');
const Payment = require('../models/Payment');
const Log = require('../models/Log');
const auth = require('../middleware/auth');
const permit = require('../middleware/roles');

// place order (customer)
router.post('/', auth, permit(['customer']), async (req,res) => {
  try {
    const { items, paymentMethod = 'COD', shippingAddress } = req.body;
    const populated = await Promise.all(items.map(async it => {
      const eq = await Equipment.findById(it.equipment);
      if(!eq) throw new Error('Equipment not found');
      if(eq.quantity < it.quantity) throw new Error(`${eq.name} insufficient stock`);
      return { 
        equipment: eq._id, 
        quantity: it.quantity, 
        price: eq.price,
        name: eq.name,
        image: eq.mainImage || eq.images?.[0]
      };
    }));
    const subtotal = populated.reduce((s,i)=> s + (i.price * i.quantity), 0);
    const tax = Math.round(subtotal * 0.18); // 18% GST
    const shipping = subtotal > 1000 ? 0 : 100; // Free shipping above 1000
    const total = subtotal + tax + shipping;
    
    const order = new Order({ 
      user: req.user._id, 
      items: populated, 
      subtotal,
      tax,
      shipping,
      total,
      shippingAddress,
      expectedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
    });
    await order.save();
    
    // reduce stock
    for(const it of items) {
      await Equipment.findByIdAndUpdate(it.equipment, { $inc: { quantity: -it.quantity } });
    }
    
    // simulate payment
    const payment = new Payment({ order: order._id, method: paymentMethod, amount: total, status: 'pending' });
    await payment.save();
    
    // payment simulation
    if (paymentMethod === 'COD') {
      payment.status = 'pending';
      order.status = 'pending';
    } else {
      payment.status = 'success';
      order.status = 'confirmed';
      order.paymentStatus = 'paid';
    }
    await payment.save();
    await order.save();
    
    await Log.create({ user: req.user._id, action: 'order.create', meta: { order: order._id, payment: payment._id, paymentMethod } });
    res.json({ ...order.toObject(), payment });
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});

// get my orders (customer)
router.get('/my', auth, permit(['customer']), async (req,res)=>{
  const orders = await Order.find({ user: req.user._id }).populate('items.equipment');
  res.json(orders);
});

// manager/admin: view all orders
router.get('/', auth, permit(['manager','admin']), async (req,res)=>{
  const orders = await Order.find().populate('user items.equipment');
  res.json(orders);
});

// manager: approve/reject
router.put('/:id/status', auth, permit(['manager','admin']), async (req,res)=>{
  const { status } = req.body;
  const order = await Order.findById(req.params.id);
  if(!order) return res.status(404).json({ msg: 'Order not found' });
  order.status = status;
  await order.save();
  await Log.create({ user: req.user._id, action: 'order.status.update', meta: { order: order._id, status } });
  res.json(order);
});

// customer: cancel order if pending
router.post('/:id/cancel', auth, permit(['customer']), async (req,res)=>{
  const order = await Order.findById(req.params.id);
  if(!order) return res.status(404).json({ msg: 'Order not found' });
  if(String(order.user) !== String(req.user._id)) return res.status(403).json({ msg: 'Forbidden' });
  if(!['pending','approved'].includes(order.status)) return res.status(400).json({ msg: 'Cannot cancel now' });
  order.status = 'cancelled';
  await order.save();
  await Log.create({ user: req.user._id, action: 'order.cancel', meta: { order: order._id } });
  res.json(order);
});

module.exports = router;

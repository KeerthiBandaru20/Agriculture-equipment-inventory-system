const express = require('express');
const router = express.Router();
const Equipment = require('../models/Equipment');
const auth = require('../middleware/auth');
const permit = require('../middleware/roles');

// public: list & search
router.get('/', async (req, res) => {
  const query = {};
  const { search, category, minPrice, maxPrice, minRating, availability, sortBy, sortDir } = req.query;
  if (search) query.name = { $regex: search, $options: 'i' };
  if (category) query.category = category;
  if (availability) {
    if (availability === 'inStock') query.quantity = { $gt: 0 };
    else if (availability === 'outOfStock') query.quantity = { $lte: 0 };
    else if (['available','checked-out','maintenance'].includes(availability)) query.status = availability;
  }
  if (minRating) query.rating = { ...(query.rating||{}), $gte: Number(minRating) };
  if (minPrice) query.price = { ...(query.price||{}), $gte: Number(minPrice) };
  if (maxPrice) query.price = { ...(query.price||{}), $lte: Number(maxPrice) };

  const sort = {};
  if (sortBy) sort[sortBy] = (sortDir === 'asc' ? 1 : -1);

  const list = await Equipment.find(query).sort(sort);
  res.json(list);
});

// get one
router.get('/:id', async (req,res)=> {
  const item = await Equipment.findById(req.params.id);
  if(!item) return res.status(404).json({ msg: 'Not found' });
  res.json(item);
});

// admin: create equipment
router.post('/', auth, permit(['admin']), async (req,res)=>{
  const newItem = new Equipment(req.body);
  await newItem.save();
  res.json(newItem);
});

// admin: update equipment
router.put('/:id', auth, permit(['admin','manager']), async (req,res)=>{
  const item = await Equipment.findById(req.params.id);
  if(!item) return res.status(404).json({ msg: 'Not found' });
  Object.assign(item, req.body);
  await item.save();
  res.json(item);
});

// admin: delete
router.delete('/:id', auth, permit(['admin']), async (req,res)=>{
  await Equipment.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
});

module.exports = router;

const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');
const permit = require('../middleware/roles');
const bcrypt = require('bcryptjs');

// Admin: list users
router.get('/', auth, permit(['admin']), async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});

// Admin: update user role or delete
router.put('/:id', auth, permit(['admin']), async (req, res) => {
  const { name, role } = req.body;
  const user = await User.findById(req.params.id);
  if(!user) return res.status(404).json({ msg: 'User not found' });
  user.name = name ?? user.name;
  user.role = role ?? user.role;
  await user.save();
  res.json({ msg: 'Updated', user });
});

router.delete('/:id', auth, permit(['admin']), async (req,res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
});

module.exports = router;

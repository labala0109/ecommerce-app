const router = require('express').Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

router.get('/', auth, async (req, res) => {
  const user = await User.findById(req.user._id).populate('cart');
  res.json(user.cart);
});

router.post('/add', auth, async (req, res) => {
  const user = await User.findById(req.user._id);
  user.cart.push(req.body.itemId);
  await user.save();
  res.send('Item added to cart');
});

router.post('/remove', auth, async (req, res) => {
  const user = await User.findById(req.user._id);
  user.cart = user.cart.filter(id => id.toString() !== req.body.itemId);
  await user.save();
  res.send('Item removed from cart');
});

module.exports = router;

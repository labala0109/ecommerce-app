const router = require('express').Router();
const Item = require('../models/Item');

router.get('/', async (req, res) => {
  const { priceMin, priceMax, category } = req.query;
  const filter = {};
  if (priceMin && priceMax) filter.price = { $gte: priceMin, $lte: priceMax };
  if (category) filter.category = category;
  const items = await Item.find(filter);
  res.json(items);
});

router.post('/', async (req, res) => {
  const item = new Item(req.body);
  await item.save();
  res.json(item);
});

module.exports = router;

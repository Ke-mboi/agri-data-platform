const express = require('express');
const Farmer = require('../models/Farmer');
const router = express.Router();

// Create a new farmer
router.post('/', async (req, res) => {
  try {
    const farmer = new Farmer(req.body);
    await farmer.save();
    res.status(201).json(farmer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all farmers
router.get('/', async (req, res) => {
  try {
    const farmers = await Farmer.find();
    res.json(farmers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a farmer
router.delete('/:id', async (req, res) => {
  try {
    await Farmer.findByIdAndDelete(req.params.id);
    res.json({ message: 'Farmer deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update a farmer
router.put('/:id', async (req, res) => {
  try {
    const farmer = await Farmer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(farmer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;

const express = require('express');
const Crop = require('../models/Crop');
const router = express.Router();

// Create a new crop
router.post('/', async (req, res) => {
  try {
    const crop = new Crop(req.body);
    await crop.save();
    res.status(201).json(crop);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all crops
router.get('/', async (req, res) => {
  try {
    const crops = await Crop.find().populate('farmer', 'name location');
    res.json(crops);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a crop
router.delete('/:id', async (req, res) => {
  try {
    await Crop.findByIdAndDelete(req.params.id);
    res.json({ message: 'Crop deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update a crop
router.put('/:id', async (req, res) => {
  try {
    const crop = await Crop.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(crop);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;

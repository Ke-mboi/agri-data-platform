const express = require('express');
const router = express.Router();
const Soil = require('../models/Soil'); // Mongoose model

// GET all soils
router.get('/', async (req, res) => {
  try {
    const soils = await Soil.find();
    res.json(soils);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new soil
router.post('/', async (req, res) => {
  const { location, ph, nutrients } = req.body;
  const soil = new Soil({ location, ph, nutrients });

  try {
    const newSoil = await soil.save();
    res.status(201).json(newSoil);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;

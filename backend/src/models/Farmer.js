const mongoose = require('mongoose');

const farmerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  farmSize: { type: Number }, // in acres/hectares
  crops: [{ type: String }]   // e.g. ['maize', 'beans']
}, { timestamps: true });

module.exports = mongoose.model('Farmer', farmerSchema);

const mongoose = require('mongoose');

const soilSchema = new mongoose.Schema({
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer', required: true },
  location: { type: String, required: true },
  date: { type: Date, default: Date.now },
  pH: { type: Number }, // e.g., 6.5
  nitrogen: { type: Number }, // mg/kg
  phosphorus: { type: Number }, // mg/kg
  potassium: { type: Number }, // mg/kg
  organicMatter: { type: Number } // %
}, { timestamps: true });

module.exports = mongoose.model('Soil', soilSchema);

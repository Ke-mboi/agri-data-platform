const mongoose = require('mongoose');

const cropSchema = new mongoose.Schema({
  name: { type: String, required: true },        // e.g., "Maize"
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer', required: true }, // link to farmer
  plantedDate: { type: Date },
  expectedHarvestDate: { type: Date },
  notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Crop', cropSchema);

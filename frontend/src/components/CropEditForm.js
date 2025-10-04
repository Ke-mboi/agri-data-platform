import React, { useState } from 'react';

function CropEditForm({ crop, farmers, onUpdate, onCancel }) {
  const [name, setName] = useState(crop.name);
  const [farmerId, setFarmerId] = useState(crop.farmer?._id || '');
  const [plantedDate, setPlantedDate] = useState(crop.plantedDate?.split('T')[0] || '');
  const [expectedHarvestDate, setExpectedHarvestDate] = useState(crop.expectedHarvestDate?.split('T')[0] || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(crop._id, { name, farmer: farmerId, plantedDate, expectedHarvestDate });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} required />
      <select value={farmerId} onChange={(e) => setFarmerId(e.target.value)} required>
        <option value="">Select Farmer</option>
        {farmers.map(f => <option key={f._id} value={f._id}>{f.name}</option>)}
      </select>
      <input type="date" value={plantedDate} onChange={(e) => setPlantedDate(e.target.value)} />
      <input type="date" value={expectedHarvestDate} onChange={(e) => setExpectedHarvestDate(e.target.value)} />
      <button type="submit">Save</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}

export default CropEditForm;

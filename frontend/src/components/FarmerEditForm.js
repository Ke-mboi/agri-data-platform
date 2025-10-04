import React, { useState } from 'react';

function FarmerEditForm({ farmer, onUpdate, onCancel }) {
  const [name, setName] = useState(farmer.name);
  const [location, setLocation] = useState(farmer.location);
  const [phone, setPhone] = useState(farmer.phone);
  const [farmSize, setFarmSize] = useState(farmer.farmSize || '');
  const [crops, setCrops] = useState(farmer.crops?.join(', ') || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(farmer._id, {
      name,
      location,
      phone,
      farmSize,
      crops: crops.split(',').map(c => c.trim())
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} required />
      <input value={location} onChange={(e) => setLocation(e.target.value)} required />
      <input value={phone} onChange={(e) => setPhone(e.target.value)} required />
      <input value={farmSize} onChange={(e) => setFarmSize(e.target.value)} placeholder="Farm Size" />
      <input value={crops} onChange={(e) => setCrops(e.target.value)} placeholder="Crops (comma separated)" />
      <button type="submit">Save</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}

export default FarmerEditForm;

import React, { useState } from 'react';

function FarmerForm({ onAdd }) {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [phone, setPhone] = useState('');
  const [farmSize, setFarmSize] = useState('');
  const [crops, setCrops] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newFarmer = {
      name,
      location,
      phone,
      farmSize,
      crops: crops.split(',').map(c => c.trim()).filter(c => c),
    };

    try {
      const response = await fetch('http://localhost:3000/api/farmers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newFarmer),
      });

      if (response.ok) {
        // Farmer added successfully, call onAdd to refresh the list
        onAdd();
        // Reset form fields
        setName('');
        setLocation('');
        setPhone('');
        setFarmSize('');
        setCrops('');
      } else {
        console.error('❌ Failed to add farmer');
      }
    } catch (err) {
      console.error('⚠️ Error adding farmer:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
      <input placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} required />
      <input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} required />
      <input placeholder="Farm Size" value={farmSize} onChange={e => setFarmSize(e.target.value)} />
      <input placeholder="Crops (comma separated)" value={crops} onChange={e => setCrops(e.target.value)} />
      <button type="submit">Add Farmer</button>
    </form>
  );
}

export default FarmerForm;

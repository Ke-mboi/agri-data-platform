import React, { useState } from 'react';

function CropForm({ onAdd, farmers }) {
  const [name, setName] = useState('');
  const [farmerId, setFarmerId] = useState('');
  const [quantity, setQuantity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ name, farmer: farmerId, quantity });
    setName(''); setFarmerId(''); setQuantity('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Crop Name" value={name} onChange={e => setName(e.target.value)} required />
      <select value={farmerId} onChange={e => setFarmerId(e.target.value)} required>
        <option value="">Select Farmer</option>
        {farmers.map(f => <option key={f._id} value={f._id}>{f.name}</option>)}
      </select>
      <input placeholder="Quantity" value={quantity} onChange={e => setQuantity(e.target.value)} />
      <button type="submit">Add Crop</button>
    </form>
  );
}

export default CropForm;

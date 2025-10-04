import React, { useState } from 'react';

function SoilForm({ onAdd }) {
  const [location, setLocation] = useState('');
  const [ph, setPh] = useState('');
  const [nutrients, setNutrients] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ location, ph, nutrients: nutrients.split(',').map(n => n.trim()) });
    setLocation('');
    setPh('');
    setNutrients('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        placeholder="Location" 
        value={location} 
        onChange={e => setLocation(e.target.value)} 
        required 
      />
      <input 
        placeholder="pH" 
        type="number"
        step="0.1"
        value={ph} 
        onChange={e => setPh(e.target.value)} 
        required 
      />
      <input 
        placeholder="Nutrients (comma separated)" 
        value={nutrients} 
        onChange={e => setNutrients(e.target.value)} 
      />
      <button type="submit">Add Soil</button>
    </form>
  );
}

export default SoilForm;

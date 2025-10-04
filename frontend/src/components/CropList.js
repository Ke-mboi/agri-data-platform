// src/components/CropList.js
import React from 'react';

function CropList({ crops, farmers, onDelete, onUpdate }) {
  if (!crops.length) return <p>No crops found.</p>;

  const getFarmerName = (farmerId) => {
    const farmer = farmers.find((f) => f._id === farmerId);
    return farmer ? farmer.name : 'Unknown';
  };

  return (
    <div>
      <h3>Crop List</h3>
      <ul>
        {crops.map((crop) => (
          <li key={crop._id}>
            <strong>{crop.name}</strong> - {crop.type} - {getFarmerName(crop.farmer)}
            <button onClick={() => onDelete && onDelete(crop._id)}>Delete</button>
            {onUpdate && <button onClick={() => onUpdate(crop._id, crop)}>Update</button>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CropList;

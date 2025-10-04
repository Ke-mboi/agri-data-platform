import React, { useEffect, useState } from 'react';
import FarmerForm from './FarmerForm';

function FarmersList() {
  const [farmers, setFarmers] = useState([]);

  // Fetch farmers from backend
  const fetchFarmers = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/farmers");
      if (response.ok) {
        const data = await response.json();
        setFarmers(data);
      } else {
        console.error("❌ Failed to fetch farmers");
      }
    } catch (err) {
      console.error("⚠️ Error fetching farmers:", err);
    }
  };

  useEffect(() => {
    fetchFarmers();
  }, []);

  // After adding a farmer, re-fetch list
  const handleAdd = () => {
    fetchFarmers();
  };

  return (
    <div>
      <h2>Farmers List</h2>
      <FarmerForm onAdd={handleAdd} />
      <ul>
        {farmers.map((farmer, index) => (
          <li key={farmer._id || index}>
            <strong>{farmer.name}</strong> - {farmer.location} - {farmer.phone}
            {farmer.farmSize && ` | Farm Size: ${farmer.farmSize}`}
            {farmer.crops && farmer.crops.length > 0 && ` | Crops: ${farmer.crops.join(', ')}`}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FarmersList;

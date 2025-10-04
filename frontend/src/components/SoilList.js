import React, { useState, useEffect } from 'react';

function SoilList() {
  const [soils, setSoils] = useState([]);

  const fetchSoils = async () => {
    try {
      const res = await fetch('http://localhost:3000/api/soils');
      const data = await res.json();
      setSoils(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSoils();
  }, []);

  return (
    <div>
      <h2>Soil Data</h2>
      <ul>
        {soils.map(soil => (
          <li key={soil._id}>
            Location: {soil.location}, pH: {soil.ph}, Nutrients: {soil.nutrients.join(', ')}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SoilList;

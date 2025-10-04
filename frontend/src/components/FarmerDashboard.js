// src/components/FarmerDashboard.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const BASE_URL = 'http://localhost:3000/api';

function FarmerDashboard() {
  const [farmers, setFarmers] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    phone: '',
    farmSize: '',
    crops: '',
  });

  // Fetch farmers
  const fetchFarmers = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/farmers`);
      setFarmers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFarmers();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${BASE_URL}/farmers`, {
        ...formData,
        crops: formData.crops.split(',').map((c) => c.trim()), // convert to array
      });
      setFormData({ name: '', location: '', phone: '', farmSize: '', crops: '' });
      fetchFarmers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/farmers/${id}`);
      fetchFarmers();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h3>Add Farmer</h3>
      <form onSubmit={handleAdd}>
        <input
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          required
        />
        <input
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        <input
          name="farmSize"
          placeholder="Farm Size"
          value={formData.farmSize}
          onChange={handleChange}
        />
        <input
          name="crops"
          placeholder="Crops (comma separated)"
          value={formData.crops}
          onChange={handleChange}
        />
        <button type="submit">Add Farmer</button>
      </form>

      <h3>Farmer List</h3>
      <ul>
        {farmers.map((farmer) => (
          <li key={farmer._id}>
            {farmer.name} - {farmer.location} - {farmer.phone} - {farmer.farmSize} acres
            <button onClick={() => handleDelete(farmer._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FarmerDashboard;

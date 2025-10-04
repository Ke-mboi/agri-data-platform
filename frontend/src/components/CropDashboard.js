// src/components/CropDashboard.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const BASE_URL = 'http://localhost:3000/api';

function CropDashboard() {
  const [crops, setCrops] = useState([]);
  const [farmers, setFarmers] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    farmerId: '',
    plantedDate: '',
  });

  // Fetch crops
  const fetchCrops = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/crops`);
      setCrops(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch farmers for dropdown
  const fetchFarmers = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/farmers`);
      setFarmers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCrops();
    fetchFarmers();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${BASE_URL}/crops`, formData);
      setFormData({ name: '', farmerId: '', plantedDate: '' });
      fetchCrops();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/crops/${id}`);
      fetchCrops();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h3>Add Crop</h3>
      <form onSubmit={handleAdd}>
        <input
          name="name"
          placeholder="Crop Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <select
          name="farmerId"
          value={formData.farmerId}
          onChange={handleChange}
          required
        >
          <option value="">Select Farmer</option>
          {farmers.map((f) => (
            <option key={f._id} value={f._id}>
              {f.name}
            </option>
          ))}
        </select>
        <input
          type="date"
          name="plantedDate"
          value={formData.plantedDate}
          onChange={handleChange}
        />
        <button type="submit">Add Crop</button>
      </form>

      <h3>Crop List</h3>
      <ul>
        {crops.map((crop) => (
          <li key={crop._id}>
            {crop.name} - Farmer: {crop.farmer?.name || 'Unknown'}
            <button onClick={() => handleDelete(crop._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CropDashboard;

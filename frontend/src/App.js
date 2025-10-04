import React, { useState, useEffect } from 'react';
import axios from 'axios';

import FarmerForm from './components/FarmerForm';
import FarmerList from './components/FarmerList';
import CropForm from './components/CropForm';
import CropList from './components/CropList';
import SoilForm from './components/SoilForm';
import SoilList from './components/SoilList';

const BASE_URL = 'http://localhost:3000/api';

function App() {
  const [farmers, setFarmers] = useState([]);
  const [crops, setCrops] = useState([]);
  const [soils, setSoils] = useState([]);

  // ===== FETCHERS =====
  const fetchFarmers = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/farmers`);
      setFarmers(res.data);
    } catch (err) {
      console.error("❌ Error fetching farmers:", err);
    }
  };

  const fetchCrops = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/crops`);
      setCrops(res.data);
    } catch (err) {
      console.error("❌ Error fetching crops:", err);
    }
  };

  const fetchSoils = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/soil`);
      setSoils(res.data);
    } catch (err) {
      console.error("❌ Error fetching soils:", err);
    }
  };

  useEffect(() => {
    fetchFarmers();
    fetchCrops();
    fetchSoils();
  }, []);

  // ===== FARMER HANDLERS =====
  const handleAddFarmer = async (farmer) => {
    try {
      await axios.post(`${BASE_URL}/farmers`, farmer);
      fetchFarmers();
    } catch (err) {
      console.error("❌ Error adding farmer:", err);
    }
  };

  const handleDeleteFarmer = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/farmers/${id}`);
      fetchFarmers();
    } catch (err) {
      console.error("❌ Error deleting farmer:", err);
    }
  };

  const handleUpdateFarmer = async (id, data) => {
    try {
      await axios.put(`${BASE_URL}/farmers/${id}`, data);
      fetchFarmers();
    } catch (err) {
      console.error("❌ Error updating farmer:", err);
    }
  };

  // ===== CROP HANDLERS =====
  const handleAddCrop = async (crop) => {
    try {
      await axios.post(`${BASE_URL}/crops`, crop);
      fetchCrops();
    } catch (err) {
      console.error("❌ Error adding crop:", err);
    }
  };

  const handleDeleteCrop = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/crops/${id}`);
      fetchCrops();
    } catch (err) {
      console.error("❌ Error deleting crop:", err);
    }
  };

  const handleUpdateCrop = async (id, data) => {
    try {
      await axios.put(`${BASE_URL}/crops/${id}`, data);
      fetchCrops();
    } catch (err) {
      console.error("❌ Error updating crop:", err);
    }
  };

  // ===== SOIL HANDLERS =====
  const handleAddSoil = async (soil) => {
    try {
      await axios.post(`${BASE_URL}/soil`, soil);
      fetchSoils();
    } catch (err) {
      console.error("❌ Error adding soil:", err);
    }
  };

  const handleDeleteSoil = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/soil/${id}`);
      fetchSoils();
    } catch (err) {
      console.error("❌ Error deleting soil:", err);
    }
  };

  // ===== RENDER =====
  return (
    <div className="App">
      <h2>🌱 Farmers</h2>
      <FarmerForm onAdd={handleAddFarmer} />
      <FarmerList
        farmers={farmers}
        onDelete={handleDeleteFarmer}
        onUpdate={handleUpdateFarmer}
      />

      <h2>🌾 Crops</h2>
      <CropForm onAdd={handleAddCrop} farmers={farmers} />
      <CropList
        crops={crops}
        farmers={farmers}
        onDelete={handleDeleteCrop}
        onUpdate={handleUpdateCrop}
      />

      <h2>🌍 Soil Data</h2>
      <SoilForm onAdd={handleAddSoil} />
      <SoilList soils={soils} onDelete={handleDeleteSoil} />
    </div>
  );
}

export default App;

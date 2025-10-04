import axios from 'axios';

const BASE_URL = 'http://localhost:3000/api';

// Farmers
export const getFarmers = () => axios.get(`${BASE_URL}/farmers`);
export const addFarmer = (farmer) => axios.post(`${BASE_URL}/farmers`, farmer);
export const updateFarmer = (id, data) => axios.put(`${BASE_URL}/farmers/${id}`, data);
export const deleteFarmer = (id) => axios.delete(`${BASE_URL}/farmers/${id}`);

// Crops
export const getCrops = () => axios.get(`${BASE_URL}/crops`);
export const addCrop = (crop) => axios.post(`${BASE_URL}/crops`, crop);
export const updateCrop = (id, data) => axios.put(`${BASE_URL}/crops/${id}`, data);
export const deleteCrop = (id) => axios.delete(`${BASE_URL}/crops/${id}`);
// Soil & Weather
export const getSoilData = (farmId) => axios.get(`${BASE_URL}/soil/${farmId}`);



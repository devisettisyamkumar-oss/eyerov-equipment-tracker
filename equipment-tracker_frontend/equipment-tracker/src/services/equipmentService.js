
import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/equipment`;

// Get all equipment
export const getAllEquipment = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// Get equipment by ID
export const getEquipmentById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};

// Add equipment
export const addEquipment = async (equipment) => {
    const response = await axios.post(API_URL, equipment);
    return response.data;
};

// Update equipment
export const updateEquipment = async (id, equipment) => {
    const response = await axios.put(`${API_URL}/${id}`, equipment);
    return response.data;
};

// Delete equipment
export const deleteEquipment = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};


import axios from "axios";

const API_URL = "http://localhost:8080/api/equipment";
// get all equipment
export const getAllEquipment = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};
// get equipment by ID
export const getEquipmentById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};
// add equipment
export const addEquipment = async (equipment) => {
    const response = await axios.post(API_URL, equipment);
    return response.data;
};
// update equipment
export const updateEquipment = async (id, equipment) => {
    const response = await axios.put(`${API_URL}/${id}`, equipment);
    return response.data;
};
// delete equipment
export const deleteEquipment = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};

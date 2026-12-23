
import { useEffect, useState } from "react";

import {
    getAllEquipment,
    deleteEquipment
} from "../services/equipmentService";

import {
    connectWebSocket
} from "../services/webSocketService";

function EquipmentList({ onEdit }) {

    const [equipmentList, setEquipmentList] = useState([]);

    const loadEquipment = async () => {
        try {
            const data = await getAllEquipment();
            setEquipmentList(data);
        } catch (error) {
            console.error("Error fetching equipment:", error);
        }
    };

    useEffect(() => {

        // Load equipment initially
        loadEquipment();

        // Connect to WebSocket
        const disconnect = connectWebSocket(() => {

            console.log("Equipment changed. Refreshing list...");

            loadEquipment();
        });

        // Disconnect when component unmounts
        return () => {
            disconnect();
        };

    }, []);

    const handleDelete = async (id) => {
        try {
            await deleteEquipment(id);
            loadEquipment();
        } catch (error) {
            console.error("Error deleting equipment:", error);
        }
    };

    return (
        <div>
            <h2>Equipment List</h2>

            {equipmentList.length === 0 ? (
                <p>No equipment found.</p>
            ) : (
                <ul>
                    {equipmentList.map((equipment) => (
                        <li key={equipment.id}>

                            <h3>{equipment.name}</h3>

                            <p>ID: {equipment.id}</p>
                            <p>Type: {equipment.type}</p>
                            <p>Status: {equipment.status}</p>

                            <button
                                onClick={() => onEdit(equipment)}
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => handleDelete(equipment.id)}
                            >
                                Delete
                            </button>

                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default EquipmentList;


import { useState, useEffect } from "react";

import {
    addEquipment,
    updateEquipment
} from "../services/equipmentService";

function EquipmentForm({ selectedEquipment, onEquipmentSaved }) {

    const [name, setName] = useState("");
    const [type, setType] = useState("");
    const [status, setStatus] = useState("AVAILABLE");

    useEffect(() => {
        if (selectedEquipment) {
            setName(selectedEquipment.name);
            setType(selectedEquipment.type);
            setStatus(selectedEquipment.status);
        } else {
            setName("");
            setType("");
            setStatus("AVAILABLE");
        }
    }, [selectedEquipment]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        const equipment = {
            name: name.trim(),
            type: type.trim(),
            status
        };

        try {
            if (selectedEquipment) {
                await updateEquipment(selectedEquipment.id, equipment);
                alert("Equipment updated successfully!");
            } else {
                await addEquipment(equipment);
                alert("Equipment added successfully!");
            }

            onEquipmentSaved();

        } catch (error) {
            console.error("Error saving equipment:", error);
            alert("Failed to save equipment");
        }
    };

    return (
        <div>
            <h2>
                {selectedEquipment ? "Edit Equipment" : "Add Equipment"}
            </h2>

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Equipment Name:</label>

                    <input
                        type="text"
                        placeholder="Enter equipment name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Equipment Type:</label>

                    <input
                        type="text"
                        placeholder="Enter equipment type (e.g. ROV, Camera)"
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Status:</label>

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="AVAILABLE">AVAILABLE</option>
                        <option value="IN_USE">IN_USE</option>
                        <option value="MAINTENANCE">MAINTENANCE</option>
                    </select>
                </div>

                <button type="submit">
                    {selectedEquipment
                        ? "Update Equipment"
                        : "Add Equipment"}
                </button>

            </form>
        </div>
    );
}

export default EquipmentForm;

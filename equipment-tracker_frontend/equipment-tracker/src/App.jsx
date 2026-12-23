
import { useState } from "react";
import EquipmentList from "./components/EquipmentList";
import EquipmentForm from "./components/EquipmentForm";
import "./App.css";

function App() {
    const [refresh, setRefresh] = useState(0);
    const [selectedEquipment, setSelectedEquipment] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleAddEquipment = () => {
        setSelectedEquipment(null);
        setIsModalOpen(true);
    };

    const handleEdit = (equipment) => {
        setSelectedEquipment(equipment);
        setIsModalOpen(true);
    };

    const handleEquipmentSaved = () => {
        setRefresh(previous => previous + 1);
        setSelectedEquipment(null);
        setIsModalOpen(false);
    };

    const handleCloseModal = () => {
        setSelectedEquipment(null);
        setIsModalOpen(false);
    };

    return (
        <div className="App">
            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-logo">E</div>
                    <h2>EyeROV</h2>
                </div>

                <nav className="sidebar-nav">
                    <p className="nav-heading">MAIN MENU</p>

                    <div className="nav-item active">
                        <span>▦</span>
                        Dashboard
                    </div>

                    <div className="nav-item">
                        <span>◉</span>
                        Equipment
                    </div>
                </nav>

                <div className="sidebar-footer">
                    Equipment Monitoring System
                </div>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <p className="page-subtitle">OVERVIEW</p>
                        <h1>Equipment Dashboard</h1>
                        <p className="header-description">
                            Monitor and manage your equipment.
                        </p>
                    </div>

                    <button
                        className="add-equipment-btn"
                        onClick={handleAddEquipment}
                    >
                        + Add Equipment
                    </button>
                </header>

                <section className="dashboard-content">
                    <EquipmentList
                        key={refresh}
                        onEdit={handleEdit}
                    />
                </section>
            </main>

            {isModalOpen && (
                <div
                    className="modal-overlay"
                    onClick={handleCloseModal}
                >
                    <div
                        className="modal-content"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="modal-close"
                            onClick={handleCloseModal}
                            aria-label="Close modal"
                        >
                            ×
                        </button>

                        <EquipmentForm
                            selectedEquipment={selectedEquipment}
                            onEquipmentSaved={handleEquipmentSaved}
                        />

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={handleCloseModal}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;


package com.eyerov.equipment_tracker.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.eyerov.equipment_tracker.entity.EquipmentEntity;
import com.eyerov.equipment_tracker.exception.ResourceNotFoundException;
import com.eyerov.equipment_tracker.repository.EquipmentRepository;

@Service
public class EquipmentService {

    private final EquipmentRepository equipmentRepository;
    private final EquipmentWebSocketService webSocketService;

    public EquipmentService(
            EquipmentRepository equipmentRepository,
            EquipmentWebSocketService webSocketService) {

        this.equipmentRepository = equipmentRepository;
        this.webSocketService = webSocketService;
    }

    // Add equipment
    public EquipmentEntity addEquipment(EquipmentEntity equipment) {

        EquipmentEntity savedEquipment =
                equipmentRepository.save(equipment);

        webSocketService.broadcastAdded(savedEquipment);

        return savedEquipment;
    }

    // Get all equipment
    public List<EquipmentEntity> getAllEquipment() {
        return equipmentRepository.findAll();
    }

    // Get equipment by ID
    public EquipmentEntity getEquipmentById(Long id) {

        return equipmentRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Equipment not found with ID: " + id));
    }

    // Update equipment
    public EquipmentEntity updateEquipment(
            Long id, EquipmentEntity updatedEquipment) {

        EquipmentEntity existingEquipment =
                equipmentRepository.findById(id)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Equipment not found with ID: " + id));

        existingEquipment.setName(updatedEquipment.getName());
        existingEquipment.setType(updatedEquipment.getType());
        existingEquipment.setStatus(updatedEquipment.getStatus());

        EquipmentEntity savedEquipment =
                equipmentRepository.save(existingEquipment);

        webSocketService.broadcastUpdated(savedEquipment);

        return savedEquipment;
    }

    // Delete equipment
    public void deleteEquipment(Long id) {

        EquipmentEntity existingEquipment =
                equipmentRepository.findById(id)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Equipment not found with ID: " + id));

        equipmentRepository.delete(existingEquipment);

        webSocketService.broadcastDeleted(id);
    }
}

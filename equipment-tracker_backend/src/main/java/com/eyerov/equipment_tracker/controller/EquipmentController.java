
package com.eyerov.equipment_tracker.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.eyerov.equipment_tracker.entity.EquipmentEntity;
import com.eyerov.equipment_tracker.service.EquipmentService;

@RestController
@RequestMapping("/api/equipment")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "http://localhost:3000",
    "https://eyerov-equipment-tracker-n4rd.onrender.com"
})
public class EquipmentController {

    private final EquipmentService equipmentService;

    public EquipmentController(EquipmentService equipmentService) {
        this.equipmentService = equipmentService;
    }

    @PostMapping
    public ResponseEntity<EquipmentEntity> addEquipment(
            @Valid @RequestBody EquipmentEntity equipment) {

        EquipmentEntity savedEquipment =
                equipmentService.addEquipment(equipment);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedEquipment);
    }

    @GetMapping
    public ResponseEntity<List<EquipmentEntity>> getAllEquipment() {
        return ResponseEntity.ok(equipmentService.getAllEquipment());
    }

    @GetMapping("/{id}")
    public ResponseEntity<EquipmentEntity> getEquipmentById(
            @PathVariable Long id) {

        EquipmentEntity equipment =
                equipmentService.getEquipmentById(id);

        if (equipment == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(equipment);
    }

    @PutMapping("/{id}")
    public ResponseEntity<EquipmentEntity> updateEquipment(
            @PathVariable Long id,
            @Valid @RequestBody EquipmentEntity equipment) {

        EquipmentEntity updatedEquipment =
                equipmentService.updateEquipment(id, equipment);

        if (updatedEquipment == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(updatedEquipment);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEquipment(@PathVariable Long id) {
        equipmentService.deleteEquipment(id);
        return ResponseEntity.noContent().build();
    }
}

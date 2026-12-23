
package com.eyerov.equipment_tracker.service;

import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import com.eyerov.equipment_tracker.entity.EquipmentEntity;

@Service
public class EquipmentWebSocketService {

    private final SimpMessagingTemplate messagingTemplate;

    public EquipmentWebSocketService(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    // Broadcast when equipment is added
    public void broadcastAdded(EquipmentEntity equipment) {
        EquipmentEvent event = new EquipmentEvent(
                "ADDED", equipment, equipment.getId()
        );

        messagingTemplate.convertAndSend("/topic/equipment", event);
    }

    // Broadcast when equipment is updated
    public void broadcastUpdated(EquipmentEntity equipment) {
        EquipmentEvent event = new EquipmentEvent(
                "UPDATED", equipment, equipment.getId()
        );

        messagingTemplate.convertAndSend("/topic/equipment", event);
    }

    // Broadcast when equipment is deleted
    public void broadcastDeleted(Long id) {
        EquipmentEvent event = new EquipmentEvent(
                "DELETED", null, id
        );

        messagingTemplate.convertAndSend("/topic/equipment", event);
    }

    // Message structure sent to React
    public record EquipmentEvent(
            String action,
            EquipmentEntity equipment,
            Long equipmentId
    ) {}
}

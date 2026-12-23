
import { Client } from "@stomp/stompjs";

export const connectWebSocket = (onMessageReceived) => {

    const client = new Client({

        brokerURL: "ws://localhost:8080/ws",

        reconnectDelay: 5000,

        onConnect: () => {
            console.log("WebSocket connected!");

            client.subscribe("/topic/equipment", (message) => {

                const event = JSON.parse(message.body);

                console.log("Equipment event received:", event);

                onMessageReceived(event);
            });
        },

        onStompError: (frame) => {
            console.error("WebSocket STOMP error:", frame);
        },

        onWebSocketError: (error) => {
            console.error("WebSocket connection error:", error);
        }
    });

    client.activate();

    return () => {
        client.deactivate();
    };
};

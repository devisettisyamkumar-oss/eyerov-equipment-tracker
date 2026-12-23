
import { Client } from "@stomp/stompjs";

const WS_URL =
    import.meta.env.VITE_WS_URL || "ws://localhost:8080/ws";

export const connectWebSocket = (onMessageReceived) => {
    const client = new Client({
        brokerURL: WS_URL,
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
            console.error("Equipment STOMP error:", frame);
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

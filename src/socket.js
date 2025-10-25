// src/socket.js
import { io } from "socket.io-client";

// Use the environment variable
const SOCKET_URL = process.env.REACT_APP_BACKEND_URL || "https://privy-backend.onrender.com";

// Single socket instance
export const socket = io(SOCKET_URL, {
  autoConnect: false,
  transports: ["websocket"], // ensures websocket transport
});

// Connect socket after login
export const connectSocket = (userId) => {
  if (!socket.connected) {
    socket.auth = { userId };
    socket.connect();
    socket.emit("add-user", userId);
  }
};

// Disconnect socket
export const disconnectSocket = () => {
  if (socket.connected) {
    socket.disconnect();
  }
};

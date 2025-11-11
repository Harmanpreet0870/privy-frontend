import axios from "axios";

const BASE_URL = "https://privy-backend.onrender.com/api"; // backend URL

// Create axios instance
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach token automatically if present
api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("userInfo"));
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

// ==================== AUTH ====================

// Register user
export const registerUser = async (userData) => {
  return api.post("/auth/register", userData);
};

// Login user
export const loginUser = async (userData) => {
  return api.post("/auth/login", userData);
};

// Update logged-in user's profile
export const updateUserProfile = async (updatedData) => {
  // updatedData = { username, avatar, about }
  const response = await api.put("/auth/update", updatedData);
  return response; // response.data will contain updated user object
};

// Get current logged-in user's profile
export const getUserProfile = async () => {
  const response = await api.get("/auth/me"); 
  return response; // response.data contains user object
};

// ==================== CHATS ====================

// Access or create a 1-on-1 chat with another user
export const accessChat = async (userId) => {
  // userId is the other person's ID
  return api.post("/chats", { userId });
};

// Fetch all chats for the logged-in user
export const fetchChats = async () => {
  return api.get("/chats");
};

// ==================== MESSAGES ====================

// Fetch all messages in a chat
export const getMessages = async (chatId) => {
  return api.get(`/messages/${chatId}`);
};

// Send a new message
export const sendMessage = async (messageData) => {
  // messageData = { chatId, text }
  return api.post("/messages", messageData);
};

export default api;

// File: frontend/src/components/Conversation/ChatApp.js
// REPLACE your entire ChatApp.js with this:

import React, { useState, useEffect } from "react";
import { Box, Stack, Typography, useMediaQuery } from "@mui/material";
import axios from "axios";
import Chats from "../../pages/chat";
import ConversationWrapper from "./ConversationWrapper";
import { socket, connectSocket } from "../../socket";

const ChatApp = ({ user }) => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [chats, setChats] = useState([]);
  const [messagesMap, setMessagesMap] = useState({});
  const isMobile = useMediaQuery("(max-width:768px)");

  // Fetch chats from backend
  const fetchChats = async () => {
    try {
      const { data } = await axios.get("https://privy-backend.onrender.com/api/chats", {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      console.log("✅ Chats loaded:", data.length);
      setChats(data);
    } catch (err) {
      console.error("❌ Fetch chats error:", err);
    }
  };

  // Initialize: Fetch chats & connect socket
  useEffect(() => {
    const init = async () => {
      await fetchChats();
      connectSocket(user._id);
    };
    init();
  }, [user._id]);

  // Socket connection status listeners
  useEffect(() => {
    const handleConnect = () => {
      console.log("✅ Socket connected:", socket.id);
    };

    const handleDisconnect = () => {
      console.log("❌ Socket disconnected");
    };

    const handleError = (error) => {
      console.error("❌ Socket error:", error);
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("connect_error", handleError);

    // Check if already connected
    if (socket.connected) {
      console.log("✅ Socket already connected:", socket.id);
    }

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("connect_error", handleError);
    };
  }, []);

  // Listen for incoming messages - FIXED EVENT NAME
  useEffect(() => {
    const handleNewMessage = (message) => {
      console.log("📨 Received message via socket:", message);

      const chatId = message.chatId;
      if (!chatId) {
        console.error("❌ Message missing chatId:", message);
        return;
      }

      // Update messagesMap with duplicate prevention
      setMessagesMap(prev => {
        const existingMessages = prev[chatId] || [];
        
        // Check if message already exists (prevent duplicates)
        const isDuplicate = existingMessages.some(
          msg => msg._id === message._id
        );
        
        if (isDuplicate) {
          console.log("⚠️ Duplicate message ignored:", message._id);
          return prev;
        }

        console.log("✅ Adding new message to chat:", chatId);
        
        return {
          ...prev,
          [chatId]: [...existingMessages, message],
        };
      });

      // Update lastMessage in chat list
      setChats(prevChats => {
        const updatedChats = prevChats.map(c =>
          c._id === chatId 
            ? { ...c, lastMessage: message, updatedAt: new Date() } 
            : c
        );
        
        // Sort by most recent
        return updatedChats.sort((a, b) => 
          new Date(b.updatedAt) - new Date(a.updatedAt)
        );
      });
    };

    // ⚠️ CRITICAL: Event name must match backend emission
    socket.on("receive-message", handleNewMessage);

    return () => {
      socket.off("receive-message", handleNewMessage);
    };
  }, []); // Empty dependency array - setup once

  // Handle selecting a chat
  const handleChatSelect = async (chat) => {
    console.log("💬 Chat selected:", chat._id);
    setSelectedChat(chat);

    // Load messages if not already loaded
    if (!messagesMap[chat._id]) {
      try {
        const { data } = await axios.get(
          `https://privy-backend.onrender.com/api/messages/${chat._id}`,
          {
            headers: { Authorization: `Bearer ${user.token}` },
          }
        );
        console.log(`✅ Messages loaded for chat ${chat._id}:`, data.length);
        setMessagesMap(prev => ({ ...prev, [chat._id]: data || [] }));
      } catch (err) {
        console.error("❌ Load messages error:", err);
      }
    }
  };

  return (
    <Box sx={{ display: "flex", height: "100vh", width: "100vw", overflow: "hidden" }}>
      {/* Chat list panel */}
      {!isMobile && (
        <Chats onSelectChat={handleChatSelect} />
      )}
      
      {/* Conversation panel */}
      <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
        {selectedChat ? (
          <ConversationWrapper
            chat={selectedChat}
            user={user}
            messagesMap={messagesMap}
            setMessagesMap={setMessagesMap}
            chats={chats}
            setChats={setChats}
          />
        ) : (
          <Stack
            height="100%"
            alignItems="center"
            justifyContent="center"
            sx={{ color: "#777" }}
          >
            <Typography>Select a chat to start messaging</Typography>
          </Stack>
        )}
      </Box>
    </Box>
  );
};

export default ChatApp;
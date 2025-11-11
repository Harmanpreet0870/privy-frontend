import React, { useEffect, useRef, useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import Footer from "./Footer";
import { socket } from "../../socket";

const ConversationWrapper = ({ 
  chat, 
  user, 
  messagesMap, 
  setMessagesMap, 
  chats, 
  setChats 
}) => {
  const messagesEndRef = useRef();
  const [loading, setLoading] = useState(false);
  
  // Local state fallback if props not provided
  const [localMessages, setLocalMessages] = useState({});
  
  const chatId = chat?._id;
  
  // Use provided messagesMap or fallback to local state
  const actualMessagesMap = messagesMap || localMessages;
  const actualSetMessagesMap = setMessagesMap || setLocalMessages;
  const currentMessages = actualMessagesMap?.[chatId] || [];

  // Debug logs
  useEffect(() => {
    console.log("🔍 Chat ID:", chatId);
    console.log("🔍 Current Messages:", currentMessages);
    if (currentMessages.length > 0) {
      console.log("🔍 Sample message structure:", currentMessages[0]);
    }
  }, [chatId, currentMessages]);

  // Join chat room when chat is selected
  useEffect(() => {
    if (!chatId) return;

    console.log("🔵 Joining chat room:", chatId);
    socket.emit("join-chat", chatId);

    return () => {
      console.log("🔴 Leaving chat room:", chatId);
      socket.emit("leave-chat", chatId);
    };
  }, [chatId]);

  // Listen for incoming messages
  useEffect(() => {
    const handleNewMessage = (message) => {
      console.log("📨 Received new message:", message);
      
      const messageChatId = message.chatId;
      
      if (messageChatId) {
        actualSetMessagesMap(prev => {
          const existing = prev[messageChatId] || [];
          
          // Check if message already exists
          const messageExists = existing.some(m => m._id === message._id);
          if (messageExists) {
            console.log("⚠️ Message already exists, skipping");
            return prev;
          }
          
          console.log("✅ Adding message to chat:", messageChatId);
          return {
            ...prev,
            [messageChatId]: [...existing, message]
          };
        });

        // Update chat list
        if (chats && setChats) {
          setChats(prevChats => 
            prevChats.map(c => 
              c._id === messageChatId 
                ? { ...c, lastMessage: message, updatedAt: message.createdAt }
                : c
            ).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
          );
        }
      }
    };

    socket.on("receive-message", handleNewMessage);
    console.log("👂 Listening for receive-message events");

    return () => {
      socket.off("receive-message", handleNewMessage);
      console.log("🔇 Stopped listening for receive-message");
    };
  }, [actualSetMessagesMap, chats, setChats]);

  // Load messages when chat is selected
  useEffect(() => {
    const loadMessages = async () => {
      if (!chatId || currentMessages.length > 0) return;
      
      try {
        console.log("📥 Loading messages for chat:", chatId);
        const res = await fetch(`https://privy-backend.onrender.com/api/messages/${chatId}`, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        const data = await res.json();
        console.log("✅ Messages loaded:", data);
        
        actualSetMessagesMap(prev => ({
          ...prev,
          [chatId]: data || []
        }));
      } catch (err) {
        console.error("❌ Load messages error:", err);
      }
    };
    
    loadMessages();
  }, [chatId]);

  // Auto-scroll to bottom whenever messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentMessages.length]);

  // Send message
  const handleSend = async (text) => {
    if (!text.trim() || !chatId) return;

    console.log("📤 Sending message:", text);
    
    setLoading(true);
    
    try {
      const res = await fetch("https://privy-backend.onrender.com/api/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({ chatId, text }),
      });

      const data = await res.json();
      
      if (!res.ok) {
        console.error("❌ Response not OK:", res.status, data);
        throw new Error(data.message || `Failed to send message: ${res.status}`);
      }
      
      console.log("✅ Message sent, backend response:", data);

      // Optimistically add message to local state
      const messageWithChatId = { ...data, chatId };
      actualSetMessagesMap(prev => {
        const existing = prev[chatId] || [];
        
        // Check if message already exists
        const messageExists = existing.some(m => m._id === data._id);
        if (messageExists) {
          console.log("⚠️ Message already exists in local state");
          return prev;
        }
        
        console.log("✅ Adding message to local state");
        return {
          ...prev,
          [chatId]: [...existing, messageWithChatId]
        };
      });

      // Update chat list
      if (chats && setChats) {
        setChats(prevChats => 
          prevChats.map(c => 
            c._id === chatId 
              ? { ...c, lastMessage: messageWithChatId, updatedAt: messageWithChatId.createdAt }
              : c
          ).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
        );
      }

      // Emit to socket for other users
      socket.emit("send-message", { chatId, message: messageWithChatId });
      console.log("📤 Emitted to socket - chatId:", chatId);
      
    } catch (err) {
      console.error("❌ Send message failed:", err);
      alert(`Failed to send message: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Warn if props are missing
  if (!messagesMap || !setMessagesMap) {
    console.warn("⚠️ ConversationWrapper is using local state fallback. Props not passed correctly!");
  }

  if (!chatId) {
    return (
      <Stack
        sx={{
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          color: "#777",
        }}
      >
        <Box>Select a chat</Box>
      </Stack>
    );
  }

  return (
    <Stack sx={{ height: "100%", width: "100%", flexDirection: "column" }}>
      {/* Header - shows warning if props missing */}
      {(!messagesMap || !setMessagesMap) && (
        <Box sx={{ 
          p: 1, 
          backgroundColor: "#fff3cd", 
          borderBottom: "1px solid #ffc107",
          textAlign: "center" 
        }}>
          <Typography variant="caption" color="error">
            ⚠️ Component props not properly configured. Using fallback state.
          </Typography>
        </Box>
      )}

      {/* Messages Container */}
      <Box 
        sx={{ 
          flexGrow: 1, 
          p: 2, 
          overflowY: "auto",
          display: "flex",
          flexDirection: "column"
        }}
      >
        {currentMessages.length === 0 ? (
          <Box sx={{ textAlign: "center", color: "#999", mt: 4 }}>
            No messages yet. Start the conversation!
          </Box>
        ) : (
          currentMessages
            .filter(msg => {
              // Filter out messages where text is an ID (24 characters hex)
              const isIdMessage = /^[0-9a-f]{24}$/i.test(msg.text);
              
              if (isIdMessage) {
                console.warn("Filtering out ID message:", msg);
                return false;
              }
              
              // Only show messages with valid text
              const hasText = msg.text && typeof msg.text === 'string' && msg.text.trim().length > 0;
              if (!hasText) {
                console.warn("Filtering out invalid message:", msg);
              }
              return hasText;
            })
            .map((msg, idx) => {
              const isMyMessage = msg.sender === user._id || msg.sender?._id === user._id;
              const messageText = msg.text.trim();
              
              return (
                <Box
                  key={msg._id || `msg-${idx}`}
                  sx={{ 
                    display: "flex",
                    justifyContent: isMyMessage ? "flex-end" : "flex-start",
                    mb: 1.5,
                    width: "100%"
                  }}
                >
                  <Box
                    sx={{
                      display: "inline-block",
                      px: 2,
                      py: 1.5,
                      borderRadius: 2,
                      backgroundColor: isMyMessage ? "#1976d2" : "#e3e3e3",
                      color: isMyMessage ? "#fff" : "#000",
                      maxWidth: "70%",
                      wordBreak: "break-word",
                      boxShadow: "0 1px 2px rgba(0,0,0,0.1)"
                    }}
                  >
                    {messageText}
                  </Box>
                </Box>
              );
            })
        )}
        {/* Scroll anchor */}
        <div ref={messagesEndRef} />
      </Box>

      {/* Footer */}
      <Footer onSend={handleSend} disabled={loading} />
    </Stack>
  );
};

export default ConversationWrapper;
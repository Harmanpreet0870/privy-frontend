// File: frontend/src/components/Conversation/Message.js
// REPLACE your entire Message.js with this:

import React, { useEffect, useRef, useState } from "react";
import { Box, Stack, Typography, Avatar, Fade } from "@mui/material";
import { styled, alpha, useTheme } from "@mui/material/styles";
import { ChatCircleDots } from "phosphor-react";
import Footer from "./Footer";
import { socket } from "../../socket";

// --- Styled Components ---
const MessagesContainer = styled(Stack)(({ theme }) => ({
  flexGrow: 1,
  overflowY: "auto",
  padding: theme.spacing(2),
}));

const MessageBubble = styled(Box)(({ theme, isSender }) => ({
  background: isSender
    ? theme.palette.primary.main
    : alpha(theme.palette.primary.main, 0.1),
  color: isSender ? "#fff" : theme.palette.text.primary,
  padding: "8px 12px",
  borderRadius: 16,
  maxWidth: "70%",
  wordBreak: "break-word",
}));

const MessageTimestamp = styled(Typography)(({ theme }) => ({
  fontSize: 10,
  color: theme.palette.text.secondary,
  marginTop: 2,
}));

const DateDivider = styled(Box)(({ theme }) => ({
  width: "100%",
  textAlign: "center",
  margin: "12px 0",
  position: "relative",
  "& span": {
    background: theme.palette.background.default,
    padding: "0 8px",
    color: theme.palette.text.secondary,
    fontSize: 12,
  },
  "&::before": {
    content: '""',
    position: "absolute",
    top: "50%",
    left: 0,
    right: 0,
    borderTop: `1px solid ${alpha(theme.palette.text.primary, 0.2)}`,
    zIndex: 0,
  },
}));

const EmptyStateContainer = styled(Box)({
  height: "100%",
  width: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

const Message = ({ chat, user, messagesMap, setMessagesMap, chats, setChats }) => {
  const theme = useTheme();
  const scrollRef = useRef();
  const [loading, setLoading] = useState(false);

  const chatId = chat?._id;
  const currentMessages = messagesMap?.[chatId] || [];
  const otherUser = chat?.participants?.find(u => u._id !== user._id);

  // --- Join chat room on selection ---
  useEffect(() => {
    if (!chatId) return;

    console.log("🔵 Joining chat room:", chatId);
    socket.emit("join-chat", chatId);

    return () => {
      console.log("🔴 Leaving chat room:", chatId);
      socket.emit("leave-chat", chatId);
    };
  }, [chatId]);

  // --- 🔥 LISTEN FOR INCOMING MESSAGES (THIS WAS MISSING!) ---
  useEffect(() => {
    const handleNewMessage = (message) => {
      console.log("📨 Received new message:", message);
      
      // Backend sends the message object directly with chatId inside it
      const messageChatId = message.chatId;
      
      // Only update if message has chatId
      if (messageChatId) {
        setMessagesMap(prev => {
          const existing = prev[messageChatId] || [];
          
          // Check if message already exists (prevent duplicates)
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

        // Update last message in chat list
        setChats(prevChats => 
          prevChats.map(c => 
            c._id === messageChatId 
              ? { ...c, lastMessage: message, updatedAt: message.createdAt }
              : c
          ).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
        );
      }
    };

    // Register listener
    socket.on("receive-message", handleNewMessage);
    console.log("👂 Listening for receive-message events");

    // Cleanup listener on unmount
    return () => {
      socket.off("receive-message", handleNewMessage);
      console.log("🔇 Stopped listening for receive-message");
    };
  }, [setMessagesMap, setChats]);

  // --- Auto-scroll on new messages ---
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentMessages]);

  // --- Send message ---
  const handleSend = async (text) => {
    if (!text.trim() || !chatId) return;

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

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      console.log("✅ Message sent to backend:", data);

      // Add chatId to message
      const messageWithChatId = { ...data, chatId };

      // Emit to socket - the socket listener will handle UI update
      socket.emit("send-message", { chatId, message: messageWithChatId });
      console.log("📤 Emitted to socket - chatId:", chatId);
      
    } catch (err) {
      console.error("❌ Send message failed:", err);
      alert("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!chatId) {
    return (
      <EmptyStateContainer>
        <Fade in timeout={500}>
          <Box sx={{ textAlign: "center" }}>
            <Box
              sx={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)}, ${alpha(theme.palette.primary.main, 0.05)})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto",
                mb: 3,
              }}
            >
              <ChatCircleDots size={40} weight="duotone" color={theme.palette.primary.main} />
            </Box>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 1, color: theme.palette.text.primary }}>
              No Chat Selected
            </Typography>
            <Typography variant="body2" sx={{ color: theme.palette.text.secondary, opacity: 0.7 }}>
              Choose a conversation from the sidebar to start messaging
            </Typography>
          </Box>
        </Fade>
      </EmptyStateContainer>
    );
  }

  return (
    <Stack sx={{ height: "100%", flexDirection: "column", position: "relative", overflow: "hidden" }}>
      <MessagesContainer>
        {currentMessages.length === 0 ? (
          <Fade in timeout={500}>
            <Box sx={{ textAlign: "center", py: 8, color: theme.palette.text.secondary }}>
              <Typography variant="body2" sx={{ opacity: 0.6 }}>
                No messages yet. Start the conversation!
              </Typography>
            </Box>
          </Fade>
        ) : (
          currentMessages.map((msg, idx) => {
            const isSender = msg.sender === user._id || msg.sender?._id === user._id;
            const showDateDivider =
              idx === 0 || new Date(msg.createdAt).toDateString() !== new Date(currentMessages[idx - 1].createdAt).toDateString();

            return (
              <React.Fragment key={msg._id || idx}>
                {showDateDivider && (
                  <DateDivider>
                    <span>{new Date(msg.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                  </DateDivider>
                )}
                <Box sx={{ display: "flex", justifyContent: isSender ? "flex-end" : "flex-start", mb: 1.5, alignItems: "flex-end", gap: 1 }}>
                  {!isSender && <Avatar src={otherUser?.avatar || ""} sx={{ width: 32, height: 32, border: `2px solid ${alpha(theme.palette.primary.main, 0.1)}` }} />}
                  <Box sx={{ textAlign: isSender ? "right" : "left" }}>
                    <MessageBubble isSender={isSender}>
                      <Typography variant="body2" sx={{ lineHeight: 1.5 }}>{msg.text}</Typography>
                    </MessageBubble>
                    <MessageTimestamp>
                      {new Date(msg.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </MessageTimestamp>
                  </Box>
                  {isSender && <Avatar src={user?.avatar || ""} sx={{ width: 32, height: 32, border: `2px solid ${alpha(theme.palette.primary.main, 0.2)}` }} />}
                </Box>
              </React.Fragment>
            );
          })
        )}
        <div ref={scrollRef} />
      </MessagesContainer>

      <Footer onSend={handleSend} disabled={loading} />
    </Stack>
  );
};

export default Message;
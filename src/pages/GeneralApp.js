import React, { useState, useEffect } from "react";
import { Stack, Box, Typography, useMediaQuery, Fade } from "@mui/material";
import { useTheme, alpha, styled } from "@mui/material/styles";
import axios from "axios";
import Chats from "./chat";
import ConversationWrapper from "../components/Conversation/ConversationWrapper";
import Header from "../components/Conversation/Header";
import { ChatText, ChatsCircle } from "phosphor-react";
import { socket, connectSocket } from "../socket";

const MainContainer = styled(Stack)(({ theme }) => ({
  width: "100%",
  height: "95vh",
  position: "relative",
  overflow: "hidden",
  background: theme.palette.mode === "light"
    ? `linear-gradient(135deg, ${alpha("#f5f7fa", 1)} 0%, ${alpha("#c3cfe2", 0.3)} 100%)`
    : `linear-gradient(135deg, ${alpha("#1a1a1a", 1)} 0%, ${alpha("#2d2d2d", 1)} 100%)`,
}));

const ChatAreaContainer = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  position: "relative",
  overflow: "hidden",
  background: theme.palette.mode === "light" 
    ? `linear-gradient(135deg, ${alpha("#e3f2fd", 0.3)} 0%, ${alpha("#f3e5f5", 0.2)} 100%)`
    : `linear-gradient(135deg, ${alpha("#1e1e1e", 1)} 0%, ${alpha("#2a2a2a", 1)} 100%)`,
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: `radial-gradient(circle at 25% 25%, ${alpha(theme.palette.primary.main, 0.05)} 0%, transparent 50%),
                      radial-gradient(circle at 75% 75%, ${alpha(theme.palette.secondary.main, 0.05)} 0%, transparent 50%)`,
    pointerEvents: "none",
  },
}));

const EmptyStateContainer = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  position: "relative",
  "&::before": {
    content: '""',
    position: "absolute",
    width: "400px",
    height: "400px",
    background: `radial-gradient(circle, ${alpha(theme.palette.primary.main, 0.1)} 0%, transparent 70%)`,
    borderRadius: "50%",
    filter: "blur(60px)",
    animation: "pulse 4s ease-in-out infinite",
  },
  "@keyframes pulse": {
    "0%, 100%": {
      transform: "scale(1)",
      opacity: 0.5,
    },
    "50%": {
      transform: "scale(1.1)",
      opacity: 0.8,
    },
  },
}));

const EmptyStateContent = styled(Box)(({ theme }) => ({
  textAlign: "center",
  position: "relative",
  zIndex: 1,
  padding: theme.spacing(4),
}));

const IconWrapper = styled(Box)(({ theme }) => ({
  width: 120,
  height: 120,
  borderRadius: "50%",
  background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)}, ${alpha(theme.palette.primary.light, 0.05)})`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  margin: "0 auto",
  marginBottom: theme.spacing(3),
  position: "relative",
  "&::before": {
    content: '""',
    position: "absolute",
    inset: "-3px",
    borderRadius: "50%",
    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.light})`,
    padding: "2px",
    WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
    WebkitMaskComposite: "xor",
    maskComposite: "exclude",
    opacity: 0.3,
  },
  animation: "float 3s ease-in-out infinite",
  "@keyframes float": {
    "0%, 100%": {
      transform: "translateY(0px)",
    },
    "50%": {
      transform: "translateY(-10px)",
    },
  },
}));

const GeneralApp = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  
  const [selectedChat, setSelectedChat] = useState(null);
  const [chats, setChats] = useState([]);
  const [messagesMap, setMessagesMap] = useState({});

  const currentUser = JSON.parse(localStorage.getItem("userInfo"));

  // Fetch chats on mount
  const fetchChats = async () => {
    if (!currentUser) return;
    try {
      const { data } = await axios.get("https://privy-backend.onrender.com/api/chats", {
        headers: { Authorization: `Bearer ${currentUser.token}` },
      });
      setChats(data);
    } catch (err) {
      console.error("Fetch chats error:", err);
    }
  };

  // Connect socket and handle incoming messages
  useEffect(() => {
    if (!currentUser) return;

    fetchChats();
    connectSocket(currentUser._id);

    const handleSocketMsg = (msg) => {
      console.log("📨 Socket message received:", msg);
      
      // Don't add your own messages - they're already added when you send them
      const messageFromOthers = msg.from !== currentUser._id && 
                                msg.sender !== currentUser._id && 
                                msg.sender?._id !== currentUser._id;
      
      if (!messageFromOthers) {
        console.log("⚠️ Ignoring own message from socket");
        return;
      }
      
      setMessagesMap(prev => {
        const chatMessages = prev[msg.chatId] || [];
        
        // Check if message already exists
        const messageExists = chatMessages.some(m => m._id === (msg.message?._id || msg._id));
        
        if (messageExists) {
          console.log("⚠️ Socket message already exists, skipping");
          return prev;
        }
        
        return {
          ...prev,
          [msg.chatId]: [...chatMessages, msg.message || msg],
        };
      });
    };

    // Handle chat deletion from other user
    const handleChatDeleted = ({ chatId, from }) => {
      console.log("🗑️ Chat deleted by other user:", chatId);
      
      // Clear messages for this chat
      setMessagesMap(prev => ({
        ...prev,
        [chatId]: [],
      }));

      // Update chat list to remove last message
      setChats(prevChats => 
        prevChats.map(c => c._id === chatId ? { ...c, lastMessage: null } : c)
      );
    };

    socket.on("msg-receive", handleSocketMsg);
    socket.on("chat-deleted", handleChatDeleted);

    return () => {
      socket.off("msg-receive", handleSocketMsg);
      socket.off("chat-deleted", handleChatDeleted);
    };
  }, [currentUser?._id]);

  // Handle selecting a chat
  const handleChatSelect = async (chat) => {
    console.log("💬 Chat selected:", chat);
    setSelectedChat(chat);

    // Load messages if not already loaded
    if (!messagesMap[chat._id]) {
      try {
        const { data } = await axios.get(
          `https://privy-backend.onrender.com/api/messages/${chat._id}`,
          { headers: { Authorization: `Bearer ${currentUser.token}` } }
        );
        console.log("📥 Messages loaded:", data);
        setMessagesMap(prev => ({ ...prev, [chat._id]: data || [] }));
      } catch (err) {
        console.error("Load messages error:", err);
      }
    }
  };

  // Handle delete chat
  const handleDeleteChat = async (chatId) => {
    try {
      const res = await axios.delete(
        `https://privy-backend.onrender.com/api/chats/${chatId}`,
        { headers: { Authorization: `Bearer ${currentUser.token}` } }
      );

      if (res.status === 200) {
        console.log("✅ Chat deleted successfully");

        setMessagesMap(prev => ({ ...prev, [chatId]: [] }));

        setChats(prevChats =>
          prevChats.map(c =>
            c._id === chatId ? { ...c, lastMessage: null } : c
          )
        );

        const recipient = selectedChat?.participants.find(
          u => u._id !== currentUser._id
        );
        if (recipient) {
          socket.emit("chat-deleted", {
            chatId,
            from: currentUser._id,
            to: recipient._id,
          });
        }

        if (isMobile) setSelectedChat(null);
      }
    } catch (err) {
      console.error("❌ Delete chat error:", err);
    }
  };

  if (!currentUser) {
    return (
      <Box sx={{ 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        height: "100vh",
        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)}, ${alpha(theme.palette.secondary.main, 0.1)})`,
      }}>
        <EmptyStateContent>
          <IconWrapper>
            <ChatsCircle size={60} weight="duotone" color={theme.palette.primary.main} />
          </IconWrapper>
          <Typography variant="h6" fontWeight={600} color="text.primary" gutterBottom>
            Authentication Required
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Please log in to continue
          </Typography>
        </EmptyStateContent>
      </Box>
    );
  }

  return (
    <MainContainer direction="row">
      {/* Desktop Layout */}
      {!isMobile && (
        <>
          <Chats onSelectChat={handleChatSelect} />

          <ChatAreaContainer>
            {selectedChat && (
              <Header 
                chat={selectedChat} 
                currentUser={currentUser}
                onDeleteChat={handleDeleteChat}
              />
            )}

            <Box sx={{ 
              flex: 1, 
              display: "flex",
              width: "100%",
              overflow: "hidden"
            }}>
              {selectedChat ? (
                <Box sx={{ width: "100%", height: "100%" }}>
                  <ConversationWrapper 
                    chat={selectedChat} 
                    user={currentUser}
                    messagesMap={messagesMap}
                    setMessagesMap={setMessagesMap}
                    chats={chats}
                    setChats={setChats}
                  />
                </Box>
              ) : (
                <EmptyStateContainer>
                  <Fade in timeout={800}>
                    <EmptyStateContent>
                      <IconWrapper>
                        <ChatText size={60} weight="duotone" color={theme.palette.primary.main} />
                      </IconWrapper>
                      <Typography 
                        variant="h5" 
                        fontWeight={700}
                        sx={{ 
                          mb: 1.5,
                          background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                      >
                        No Chat Selected
                      </Typography>
                      <Typography 
                        variant="body1" 
                        color="text.secondary"
                        sx={{ opacity: 0.8, maxWidth: 300, mx: "auto" }}
                      >
                        Choose a conversation from the sidebar to start messaging
                      </Typography>
                    </EmptyStateContent>
                  </Fade>
                </EmptyStateContainer>
              )}
            </Box>
          </ChatAreaContainer>
        </>
      )}

      {/* Mobile Layout */}
      {isMobile && (
        <>
          {!selectedChat ? (
            <Chats onSelectChat={handleChatSelect} />
          ) : (
            <Box sx={{ 
              flex: 1, 
              display: "flex", 
              flexDirection: "column", 
              height: "100vh",
              overflow: "hidden"
            }}>
              <Header
                chat={selectedChat}
                currentUser={currentUser}
                onBack={() => setSelectedChat(null)}
                onDeleteChat={handleDeleteChat}
              />
              <Box sx={{ flex: 1, overflow: "hidden" }}>
                <ConversationWrapper 
                  chat={selectedChat} 
                  user={currentUser}
                  messagesMap={messagesMap}
                  setMessagesMap={setMessagesMap}
                  chats={chats}
                  setChats={setChats}
                />
              </Box>
            </Box>
          )}
        </>
      )}
    </MainContainer>
  );
};

export default GeneralApp;
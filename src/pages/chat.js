import React, { useState, useEffect } from "react";
import { Box, Typography, Stack, Avatar, Divider, Input, Badge } from "@mui/material";
import { styled, alpha, useTheme } from "@mui/material/styles";
import { MagnifyingGlass } from "phosphor-react";
import axios from "axios";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: 12,
  backgroundColor: alpha(theme.palette.primary.main, 0.04),
  border: `1px solid ${alpha(theme.palette.primary.main, 0.08)}`,
  width: "100%",
  height: "44px",
  transition: "all 0.2s ease",
  "&:focus-within": {
    backgroundColor: alpha(theme.palette.primary.main, 0.06),
    border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
    boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.08)}`,
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: theme.palette.text.secondary,
}));

const StyledInputBase = styled(Input)(({ theme }) => ({
  width: "100%",
  height: "100%",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1.2, 1, 1.2, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    fontSize: "0.9rem",
    "&::placeholder": {
      color: theme.palette.text.secondary,
      opacity: 0.7,
    },
  },
  "&:before, &:after": {
    display: "none",
  },
}));

const ScrollableStack = styled(Stack)(() => ({
  flexGrow: 1,
  overflowY: "auto",
  padding: "8px 12px",
  "&::-webkit-scrollbar": { width: "5px" },
  "&::-webkit-scrollbar-track": { 
    background: "transparent",
    margin: "8px 0",
  },
  "&::-webkit-scrollbar-thumb": { 
    backgroundColor: alpha("#000", 0.15),
    borderRadius: "10px",
    "&:hover": {
      backgroundColor: alpha("#000", 0.25),
    },
  },
}));

const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    backgroundColor: "#44b700",
    color: "#44b700",
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
    "&::after": {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      borderRadius: "50%",
      animation: "ripple 1.2s infinite ease-in-out",
      border: "1px solid currentColor",
      content: '""',
    },
  },
  "@keyframes ripple": {
    "0%": {
      transform: "scale(.8)",
      opacity: 1,
    },
    "100%": {
      transform: "scale(2.4)",
      opacity: 0,
    },
  },
}));

const ChatElement = ({ chat, onClick, isUserSearch }) => {
  const theme = useTheme();
  
  return (
    <Box
      onClick={() => onClick && onClick(chat)}
      sx={{
        borderRadius: 2.5,
        p: 1.5,
        transition: "all 0.2s ease",
        position: "relative",
        overflow: "hidden",
        "&:hover": { 
          cursor: "pointer", 
          backgroundColor: alpha(theme.palette.primary.main, 0.06),
          transform: "translateX(4px)",
        },
        "&:active": {
          transform: "translateX(2px)",
        },
      }}
    >
      <Stack direction="row" alignItems="center" spacing={2}>
        <StyledBadge
          overlap="circular"
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          variant="dot"
          invisible={!isUserSearch}
        >
          <Avatar 
            src={chat.avatar || ""} 
            sx={{ 
              width: 48, 
              height: 48,
              border: `2px solid ${alpha(theme.palette.primary.main, 0.1)}`,
              boxShadow: `0 2px 8px ${alpha("#000", 0.08)}`,
            }}
          />
        </StyledBadge>
        <Stack spacing={0.3} sx={{ flex: 1, minWidth: 0 }}>
          <Typography 
            variant="subtitle2" 
            fontWeight={600}
            sx={{ 
              fontSize: "0.95rem",
              color: theme.palette.text.primary,
            }}
          >
            {chat.username || ""}
          </Typography>
          {chat.latestMessage && (
            <Typography 
              variant="caption" 
              color="text.secondary" 
              noWrap
              sx={{ 
                fontSize: "0.82rem",
                opacity: 0.8,
              }}
            >
              {chat.latestMessage.text}
            </Typography>
          )}
          {isUserSearch && chat.uniqueId && (
            <Typography 
              variant="caption" 
              sx={{ 
                fontSize: "0.75rem",
                color: alpha(theme.palette.primary.main, 0.7),
                fontWeight: 500,
              }}
            >
              @{chat.uniqueId}
            </Typography>
          )}
        </Stack>
      </Stack>
    </Box>
  );
};

const Chats = ({ onSelectChat }) => {
  const theme = useTheme();
  const [search, setSearch] = useState("");
  const [allUsers, setAllUsers] = useState([]);
  const [chats, setChats] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);

  const currentUser = JSON.parse(localStorage.getItem("userInfo"));

  // Fetch all chats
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

  // Fetch all users for searching by ID
  const fetchUsers = async () => {
    if (!currentUser) return;
    try {
      const { data } = await axios.get("https://privy-backend.onrender.com/api/auth/all", {
        headers: { Authorization: `Bearer ${currentUser.token}` },
      });
      const users = data.filter(u => u._id !== currentUser._id);
      setAllUsers(users);
    } catch (err) {
      console.error("Fetch users error:", err);
    }
  };

  useEffect(() => {
    fetchChats();
    fetchUsers();
  }, []);

  // Filter users by exact ID
  useEffect(() => {
    if (!search) {
      setFilteredUsers([]);
    } else {
      const matchedUsers = allUsers.filter(u => 
        u.uniqueId.toLowerCase().includes(search.trim().toLowerCase())
      );
      setFilteredUsers(matchedUsers);
    }
  }, [search, allUsers]);

  const handleSelectUser = async (userToChat) => {
    try {
      let existingChat = chats.find(c =>
        c.participants?.some(u => u._id === userToChat._id)
      );

      if (!existingChat) {
        const { data } = await axios.post(
          "https://privy-backend.onrender.com/api/chats",
          { userId: userToChat._id },
          { headers: { Authorization: `Bearer ${currentUser.token}` } }
        );
        setChats([data, ...chats]);
        onSelectChat(data);
      } else {
        onSelectChat(existingChat);
      }
    } catch (err) {
      console.error("handleSelectUser error:", err);
    }
  };

  return (
    <Box 
      sx={{ 
        height: "100%", 
        width: 350, 
        backgroundColor: theme.palette.background.paper, 
        display: "flex", 
        flexDirection: "column", 
        boxShadow: "0 0 24px rgba(0,0,0,0.04)",
        borderRight: `1px solid ${alpha("#000", 0.06)}`,
      }}
    >
      <Stack 
        px={2.5} 
        py={2.5} 
        direction="row" 
        alignItems="center" 
        justifyContent="space-between"
        sx={{
          borderBottom: `1px solid ${alpha("#000", 0.06)}`,
        }}
      >
        <Typography 
          variant="h6" 
          fontWeight={700}
          sx={{
            fontSize: "1.25rem",
            background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Messages
        </Typography>
      </Stack>

      <Box px={2.5} py={2}>
        <Search>
          <SearchIconWrapper><MagnifyingGlass size={18} weight="duotone" /></SearchIconWrapper>
          <StyledInputBase
            placeholder="Search by user ID..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </Search>
      </Box>

      <ScrollableStack spacing={0.5}>
        {/* Users to start new chat */}
        {search && (
          <>
            <Typography 
              px={1.5} 
              py={1}
              variant="subtitle2" 
              sx={{
                color: theme.palette.text.secondary,
                fontSize: "0.75rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Search Results
            </Typography>
            {filteredUsers.length === 0 ? (
              <Box
                sx={{
                  py: 4,
                  px: 2,
                  textAlign: "center",
                }}
              >
                <Typography 
                  variant="body2" 
                  color="text.secondary"
                  sx={{ opacity: 0.6 }}
                >
                  No users found
                </Typography>
              </Box>
            ) : (
              filteredUsers.map(user => (
                <ChatElement
                  key={user._id}
                  chat={user}
                  onClick={() => handleSelectUser(user)}
                  isUserSearch={true}
                />
              ))
            )}
            <Divider sx={{ my: 2, opacity: 0.6 }} />
          </>
        )}

        {/* Existing chats */}
        <Typography 
          px={1.5} 
          py={1}
          variant="subtitle2" 
          sx={{
            color: theme.palette.text.secondary,
            fontSize: "0.75rem",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.5px",
          }}
        >
          Recent Chats
        </Typography>
        {chats.length === 0 ? (
          <Box
            sx={{
              py: 6,
              px: 2,
              textAlign: "center",
            }}
          >
            <Typography 
              variant="body2" 
              color="text.secondary"
              sx={{ opacity: 0.6 }}
            >
              No conversations yet
            </Typography>
          </Box>
        ) : (
          chats.map(chat => {
            const otherUser = chat.participants?.find(u => u._id !== currentUser._id) || {};
            return (
              <ChatElement
                key={chat._id}
                chat={{
                  username: otherUser.username,
                  avatar: otherUser.avatar,
                  latestMessage: chat.lastMessage
                }}
                onClick={() => onSelectChat(chat)}
                isUserSearch={false}
              />
            );
          })
        )}
      </ScrollableStack>
    </Box>
  );
};

export default Chats;
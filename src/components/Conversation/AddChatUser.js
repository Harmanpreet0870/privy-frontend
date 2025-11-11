import React, { useState, useEffect } from "react";
import axios from "axios";
import { Box, Button, Avatar, Typography, Stack } from "@mui/material";

const AddChatUser = ({ onChatSelected, user }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const { data } = await axios.get("https://privy-backend.onrender.com/api/auth/users", {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setUsers(data.filter(u => u._id !== user._id));
    };
    fetchUsers();
  }, [user]);

  const handleStartChat = async (otherUserId) => {
    const { data } = await axios.post(
      "https://privy-backend.onrender.com/api/chat",
      { userId: otherUserId },
      { headers: { Authorization: `Bearer ${user.token}` } }
    );
    onChatSelected(data);
  };

  return (
    <Box>
      {users.map((u) => (
        <Stack
          key={u._id}
          direction="row"
          alignItems="center"
          spacing={2}
          sx={{ p: 1, cursor: "pointer", "&:hover": { backgroundColor: "#f0f0f0" } }}
          onClick={() => handleStartChat(u._id)}
        >
          <Avatar src={u.avatar} />
          <Typography>{u.name} {u.lastName}</Typography>
          <Button variant="outlined" size="small">Chat</Button>
        </Stack>
      ))}
    </Box>
  );
};

export default AddChatUser;

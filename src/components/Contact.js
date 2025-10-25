import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Box, Avatar, Typography, Stack, Button, Divider } from "@mui/material";
import { toggleSidebar } from "../redux/slices/app";

const RightSidebar = () => {
  const dispatch = useDispatch();
  const { open, type, contact } = useSelector(state => state.app.Sidebar);

  if (!open || type !== "CONTACT") return null;

  const handleBlock = () => {
    alert(`Blocked ${contact.username}`);
  };

  const handleDelete = () => {
    alert(`Deleted chat with ${contact.username}`);
  };

  return (
    <Box
      sx={{
        position: "fixed",
        right: 0,
        top: 0,
        width: 320,
        height: "100vh",
        background: "#fff",
        zIndex: 2000,
        boxShadow: "-2px 0 6px rgba(0,0,0,0.1)",
        overflowY: "auto",
        p: 3,
      }}
    >
      <Stack spacing={2} alignItems="center">
        <Avatar src={contact.avatar} sx={{ width: 80, height: 80 }} />
        <Typography variant="h6" fontWeight={600}>
          {contact.username}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          ID: {contact._id}
        </Typography>
        <Typography variant="body2">About: Hey! I am using PRIVY.</Typography>

        <Divider sx={{ width: "100%" }} />

        <Stack direction="row" spacing={2} width="100%">
          <Button variant="outlined" color="error" fullWidth onClick={handleBlock}>
            Block
          </Button>
          <Button variant="outlined" color="secondary" fullWidth onClick={handleDelete}>
            Delete
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default RightSidebar;

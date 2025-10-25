import React, { useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  TextField,
  Stack,
  Divider,
  Dialog,
  useTheme,
} from "@mui/material";
import { MagnifyingGlass, X } from "phosphor-react";

// Helper to highlight query inside text
const highlightText = (text, query) => {
  if (!query) return text;

  const parts = text.split(new RegExp(`(${query})`, "gi"));
  return parts.map((part, idx) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <span
        key={idx}
        style={{
          backgroundColor: "yellow",
          fontWeight: "bold",
          borderRadius: "3px",
          padding: "0 2px",
        }}
      >
        {part}
      </span>
    ) : (
      part
    )
  );
};

const SearchInChatDialog = ({ open, onClose, messages = [] }) => {
  const theme = useTheme();
  const [query, setQuery] = useState("");

  // Safe filtering
  const filteredMessages = messages.filter((msg) =>
    msg.text.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <Box
        sx={{
          p: 2,
          bgcolor: theme.palette.background.default,
          borderRadius: 2,
        }}
      >
        {/* Header */}
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography variant="h6">Search in Chat</Typography>
          <IconButton onClick={onClose}>
            <X />
          </IconButton>
        </Stack>

        {/* Search Bar */}
        <Box sx={{ mt: 2, mb: 2 }}>
          <TextField
            fullWidth
            placeholder="Search messages..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <MagnifyingGlass size={20} style={{ marginRight: 8 }} />
              ),
            }}
          />
        </Box>

        <Divider />

        {/* Results */}
        <Stack spacing={2} sx={{ mt: 2, maxHeight: 300, overflowY: "auto" }}>
          {query && filteredMessages.length > 0 ? (
            filteredMessages.map((msg, idx) => (
              <Box
                key={idx}
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: theme.palette.action.hover,
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  {msg.time}
                </Typography>
                <Typography variant="body1">
                  {highlightText(msg.text, query)}
                </Typography>
              </Box>
            ))
          ) : query ? (
            <Typography variant="body2" color="text.secondary" align="center">
              No matching messages
            </Typography>
          ) : (
            <Typography
              variant="body2"
              color="text.secondary"
              align="center"
              sx={{ mt: 2 }}
            >
              Type something to search...
            </Typography>
          )}
        </Stack>
      </Box>
    </Dialog>
  );
};

export default SearchInChatDialog;

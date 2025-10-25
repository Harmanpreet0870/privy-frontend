import {
  Box,
  Divider,
  Stack,
  Typography,
  Menu,
  MenuItem,
  IconButton,
} from "@mui/material";
import React from "react";
import { useTheme } from "@mui/material/styles";
import { DotsThreeVertical } from "phosphor-react";
import { Message_Option } from "../../data";

// -----------------------------
// 3 Dots Menu
// -----------------------------
const MessageOptions = () => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  return (
    <>
      <IconButton size="small" onClick={handleClick}>
        <DotsThreeVertical size={20} />
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Stack direction={"column"} spacing={1} ps={1}>
          {Message_Option.map((el, idx) => (
            <MenuItem key={idx} onClick={handleClose}>
              {el.title}
            </MenuItem>
          ))}
        </Stack>
      </Menu>
    </>
  );
};

// -----------------------------
// 1. Text Message
// -----------------------------
const TextMsg = ({ el }) => {
  const theme = useTheme();

  return (
    <Stack
      direction={"row"}
      justifyContent={el.incoming ? "start" : "end"}
      sx={{ position: "relative", overflowX: "hidden" }}
    >
      <Box
        p={1.5}
        sx={{
          backgroundColor: el.incoming
            ? theme.palette.background.default
            : theme.palette.primary.main,
          borderRadius: 1.5,
          width: "max-content",
          maxWidth: "60%",
          position: "relative",
          overflow: "visible", // allow dots outside
        }}
      >
        <Typography
          variant="body2"
          color={
            el.incoming ? theme.palette.text.primary : theme.palette.common.white
          }
        >
          {el.message}
        </Typography>

        {/* Dots outside bubble */}
        <Box sx={{ position: "absolute", top: 0, right: -32 }}>
          <MessageOptions />
        </Box>
      </Box>
    </Stack>
  );
};

// -----------------------------
// 2. Media Message
// -----------------------------
const MediaType = ({ el }) => {
  const theme = useTheme();

  return (
    <Stack
      direction={"row"}
      justifyContent={el.incoming ? "start" : "end"}
      sx={{ position: "relative", overflowX: "hidden" }}
    >
      <Box
        p={0.5}
        sx={{
          backgroundColor: el.incoming
            ? theme.palette.background.default
            : theme.palette.primary.main,
          borderRadius: 1.5,
          width: "max-content",
          position: "relative",
          overflow: "visible", // allow dots outside
        }}
      >
        <img src={el.message} width={200} height={200} alt="chat-media" />

        {/* Dots outside bubble */}
        <Box sx={{ position: "absolute", top: 0, right: -32 }}>
          <MessageOptions />
        </Box>
      </Box>
    </Stack>
  );
};

// -----------------------------
// 3. Reply Message
// -----------------------------
const Replymsg = ({ el }) => {
  const theme = useTheme();

  return (
    <Stack
      direction={"row"}
      justifyContent={el.incoming ? "start" : "end"}
      sx={{ position: "relative", overflowX: "hidden" }}
    >
      <Box
        p={1.5}
        sx={{
          backgroundColor: el.incoming
            ? theme.palette.background.default
            : theme.palette.primary.main,
          borderRadius: 1.5,
          width: "max-content",
          maxWidth: "60%",
          position: "relative",
          overflow: "visible", // allow dots outside
        }}
      >
        <Stack spacing={2}>
          <Stack
            p={2}
            direction={"column"}
            spacing={3}
            alignItems={"center"}
            sx={{
              backgroundColor: theme.palette.background.paper,
              borderRadius: 2,
            }}
          >
            <Typography variant="body2" color={theme.palette.text.primary}>
              {el.message}
            </Typography>
          </Stack>
        </Stack>

        {/* Dots outside bubble */}
        <Box sx={{ position: "absolute", top: 0, right: -32 }}>
          <MessageOptions />
        </Box>
      </Box>
    </Stack>
  );
};

// -----------------------------
// 4. Timeline
// -----------------------------
const Timeline = ({ el }) => {
  const theme = useTheme();
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="center"
      sx={{ my: 2 }}
    >
      <Divider sx={{ flex: 1 }} />
      <Typography variant="caption" sx={{ px: 2, color: theme.palette.text }}>
        {el.text}
      </Typography>
      <Divider sx={{ flex: 1 }} />
    </Stack>
  );
};

export { Timeline, TextMsg, MediaType, Replymsg };

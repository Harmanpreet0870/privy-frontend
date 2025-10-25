import {
  Dialog,
  DialogContent,
  DialogTitle,
  Grid,
  Slide,
  Typography,
  Stack,
  Button,
  Divider,
  IconButton,
  DialogActions,
  useTheme,
  Box,
} from "@mui/material";
import { X } from "lucide-react";
import React from "react";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const list = [
  { key: 0, title: "Mark as unread", combination: ["Cmd", "Shift", "U"] },
  { key: 1, title: "Mute", combination: ["Cmd", "Shift", "M"] },
  { key: 2, title: "Archive chat", combination: ["Cmd", "Shift", "E"] },
  { key: 3, title: "Delete chat", combination: ["Cmd", "Shift", "D"] },
  { key: 4, title: "Pin chat", combination: ["Cmd", "Shift", "P"] },
  { key: 5, title: "Search Chat", combination: ["Cmd", "Shift", "F"] },
  { key: 6, title: "Search", combination: ["Cmd", "F"] },
  { key: 7, title: "Next Chat", combination: ["Ctrl", "Tab"] },
  { key: 8, title: "Previous Chat", combination: ["Ctrl", "Shift", "Tab"] },
  { key: 9, title: "New Group", combination: ["Cmd", "Shift", "N"] },
  { key: 10, title: "New Chat", combination: ["Cmd", "N"] },
  { key: 11, title: "Profile & About", combination: ["Cmd", "P"] },
  { key: 12, title: "Increase speed of voice message", combination: ["Shift", "."] },
  { key: 13, title: "Decrease speed of voice message", combination: ["Shift", ","] },
  { key: 14, title: "Settings", combination: ["Cmd", "G"] },
  { key: 15, title: "Emoji Panel", combination: ["Cmd", "E"] },
  { key: 16, title: "Sticker Panel", combination: ["Cmd", "S"] },
];

const Shortcuts = ({ open, handleClose }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Dialog
      fullWidth
      maxWidth="md"
      open={open}
      onClose={handleClose}
      keepMounted
      TransitionComponent={Transition}
      PaperProps={{
        sx: {
          borderRadius: 4,
          background: isDark
            ? "linear-gradient(135deg, rgba(30, 30, 30, 0.98) 0%, rgba(42, 42, 42, 0.98) 100%)"
            : "linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 250, 252, 0.98) 100%)",
          backdropFilter: "blur(20px)",
          boxShadow: isDark
            ? "0 24px 64px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.08)"
            : "0 24px 64px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.04)",
          border: `1px solid ${
            isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.06)"
          }`,
          maxHeight: "90vh",
        },
      }}
      sx={{
        "& .MuiBackdrop-root": {
          backdropFilter: "blur(8px)",
          backgroundColor: isDark
            ? "rgba(0, 0, 0, 0.7)"
            : "rgba(0, 0, 0, 0.4)",
        },
      }}
    >
      {/* Header */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          px: 3,
          pt: 2.5,
          pb: 1,
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 2,
              background: isDark
                ? "linear-gradient(135deg, rgba(74, 144, 226, 0.2) 0%, rgba(53, 122, 189, 0.15) 100%)"
                : "linear-gradient(135deg, rgba(74, 144, 226, 0.15) 0%, rgba(53, 122, 189, 0.1) 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: `1px solid ${
                isDark
                  ? "rgba(74, 144, 226, 0.3)"
                  : "rgba(74, 144, 226, 0.2)"
              }`,
            }}
          >
            <Typography
              sx={{
                fontSize: 20,
                fontWeight: 700,
                background: "linear-gradient(135deg, #4a90e2 0%, #357ABD 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              ⌨
            </Typography>
          </Box>
          <DialogTitle
            sx={{
              p: 0,
              fontWeight: 700,
              fontSize: 24,
              color: theme.palette.text.primary,
              letterSpacing: "-0.5px",
            }}
          >
            Keyboard Shortcuts
          </DialogTitle>
        </Stack>
        <IconButton
          onClick={handleClose}
          sx={{
            color: theme.palette.text.secondary,
            backgroundColor: isDark
              ? "rgba(255, 255, 255, 0.05)"
              : "rgba(0, 0, 0, 0.03)",
            transition: "all 0.3s ease",
            "&:hover": {
              backgroundColor: isDark
                ? "rgba(255, 255, 255, 0.1)"
                : "rgba(0, 0, 0, 0.08)",
              transform: "rotate(90deg)",
            },
            "&:active": {
              transform: "rotate(90deg) scale(0.95)",
            },
          }}
        >
          <X size={22} strokeWidth={2.5} />
        </IconButton>
      </Stack>

      <Divider
        sx={{
          mb: 2,
          borderColor: isDark
            ? "rgba(255, 255, 255, 0.08)"
            : "rgba(0, 0, 0, 0.08)",
        }}
      />

      {/* Shortcuts */}
      <DialogContent
        sx={{
          mt: 1,
          pb: 3,
          "&::-webkit-scrollbar": {
            width: "8px",
          },
          "&::-webkit-scrollbar-track": {
            background: isDark ? "rgba(255, 255, 255, 0.03)" : "rgba(0, 0, 0, 0.03)",
            borderRadius: "4px",
          },
          "&::-webkit-scrollbar-thumb": {
            background: isDark ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.2)",
            borderRadius: "4px",
            "&:hover": {
              background: isDark ? "rgba(255, 255, 255, 0.3)" : "rgba(0, 0, 0, 0.3)",
            },
          },
        }}
      >
        <Grid container spacing={2}>
          {list.map(({ key, title, combination }) => (
            <Grid key={key} item xs={12} sm={6}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{
                  width: "100%",
                  px: 2.5,
                  py: 1.5,
                  borderRadius: 2,
                  backgroundColor: isDark
                    ? "rgba(255, 255, 255, 0.03)"
                    : "rgba(0, 0, 0, 0.02)",
                  border: `1px solid ${
                    isDark
                      ? "rgba(255, 255, 255, 0.05)"
                      : "rgba(0, 0, 0, 0.05)"
                  }`,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: isDark
                      ? "rgba(255, 255, 255, 0.06)"
                      : "rgba(0, 0, 0, 0.04)",
                    borderColor: isDark
                      ? "rgba(74, 144, 226, 0.3)"
                      : "rgba(74, 144, 226, 0.2)",
                    transform: "translateY(-2px)",
                    boxShadow: isDark
                      ? "0 4px 12px rgba(0, 0, 0, 0.3)"
                      : "0 4px 12px rgba(0, 0, 0, 0.08)",
                  },
                }}
              >
                {/* Title */}
                <Typography
                  sx={{
                    fontSize: 15,
                    fontWeight: 500,
                    color: theme.palette.text.primary,
                    flex: 1,
                  }}
                >
                  {title}
                </Typography>

                {/* Key Buttons */}
                <Stack spacing={0.8} direction="row" flexWrap="wrap" justifyContent="flex-end">
                  {combination.map((el, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        color: theme.palette.text.primary,
                        background: isDark
                          ? "linear-gradient(145deg, rgba(60, 60, 60, 0.8), rgba(40, 40, 40, 0.8))"
                          : "linear-gradient(145deg, #ffffff, #f5f5f5)",
                        borderRadius: 1.5,
                        minWidth: 36,
                        height: 32,
                        fontWeight: 600,
                        fontSize: 12,
                        boxShadow: isDark
                          ? "0 2px 4px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)"
                          : "0 2px 4px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.8)",
                        px: 1.5,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textTransform: "none",
                        border: `1px solid ${
                          isDark
                            ? "rgba(255, 255, 255, 0.15)"
                            : "rgba(0, 0, 0, 0.12)"
                        }`,
                        fontFamily: "monospace",
                        letterSpacing: "0.5px",
                        transition: "all 0.2s ease",
                        "&:hover": {
                          transform: "translateY(-1px)",
                          boxShadow: isDark
                            ? "0 3px 6px rgba(0, 0, 0, 0.5)"
                            : "0 3px 6px rgba(0, 0, 0, 0.12)",
                        },
                      }}
                    >
                      {el}
                    </Box>
                  ))}
                </Stack>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </DialogContent>

      <Divider
        sx={{
          borderColor: isDark
            ? "rgba(255, 255, 255, 0.08)"
            : "rgba(0, 0, 0, 0.08)",
        }}
      />

      <DialogActions sx={{ px: 3, py: 2.5 }}>
        <Button
          onClick={handleClose}
          variant="contained"
          sx={{
            borderRadius: 2.5,
            px: 4,
            py: 1.2,
            textTransform: "none",
            fontWeight: 700,
            fontSize: "0.95rem",
            background: "linear-gradient(135deg, #4a90e2 0%, #357ABD 100%)",
            boxShadow: "0 4px 16px rgba(74, 144, 226, 0.4)",
            transition: "all 0.3s ease",
            "&:hover": {
              background: "linear-gradient(135deg, #357ABD 0%, #2868a8 100%)",
              boxShadow: "0 6px 24px rgba(74, 144, 226, 0.5)",
              transform: "translateY(-2px)",
            },
            "&:active": {
              transform: "translateY(0)",
              boxShadow: "0 2px 8px rgba(74, 144, 226, 0.4)",
            },
          }}
        >
          Got it!
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default Shortcuts;
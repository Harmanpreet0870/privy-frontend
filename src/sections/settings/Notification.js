import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stack,
  Typography,
  Switch,
  Snackbar,
  Alert,
  useTheme,
  Box,
  IconButton,
  Slide,
} from "@mui/material";
import { Bell } from "phosphor-react";
import { X } from "lucide-react";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const NotificationDialog = ({ open, handleClose }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  // State for notification toggle
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  // Load saved preference from localStorage
  useEffect(() => {
    const savedPref = localStorage.getItem("notificationsEnabled");
    if (savedPref !== null) setNotificationsEnabled(savedPref === "true");
  }, []);

  // Toggle notifications
  const handleToggle = () => {
    const newValue = !notificationsEnabled;
    setNotificationsEnabled(newValue);
    localStorage.setItem("notificationsEnabled", newValue);

    if (newValue) {
      if (Notification.permission === "default") {
        Notification.requestPermission().then((permission) => {
          if (permission !== "granted") {
            setNotificationsEnabled(false);
            localStorage.setItem("notificationsEnabled", false);
            setSnackbarMessage("Notification permission denied");
            setSnackbarOpen(true);
            return;
          }
        });
      }
      setSnackbarMessage("Notifications Enabled");
    } else {
      setSnackbarMessage("Notifications Disabled");
    }

    setSnackbarOpen(true);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="xs"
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
            p: 3,
            position: "relative",
            overflow: "visible",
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
        {/* X Close Button */}
        <IconButton
          onClick={handleClose}
          sx={{
            position: "absolute",
            right: 16,
            top: 16,
            color: theme.palette.text.secondary,
            backgroundColor: isDark
              ? "rgba(255, 255, 255, 0.05)"
              : "rgba(0, 0, 0, 0.03)",
            transition: "all 0.3s ease",
            zIndex: 1,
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
          <X size={20} strokeWidth={2.5} />
        </IconButton>

        <DialogTitle
          sx={{
            fontWeight: 700,
            fontSize: 24,
            color: theme.palette.text.primary,
            textAlign: "center",
            pt: 1,
            pb: 2,
            letterSpacing: "-0.5px",
          }}
        >
          Notification Settings
        </DialogTitle>

        <DialogContent sx={{ pb: 2 }}>
          <Stack spacing={3} alignItems="center" textAlign="center">
            {/* Icon */}
            <Box
              sx={{
                width: 96,
                height: 96,
                borderRadius: "50%",
                background: notificationsEnabled
                  ? isDark
                    ? "linear-gradient(135deg, rgba(255, 215, 0, 0.2) 0%, rgba(255, 193, 7, 0.15) 100%)"
                    : "linear-gradient(135deg, rgba(255, 215, 0, 0.18) 0%, rgba(255, 193, 7, 0.12) 100%)"
                  : isDark
                  ? "rgba(255, 255, 255, 0.05)"
                  : "rgba(0, 0, 0, 0.04)",
                border: `2px solid ${
                  notificationsEnabled
                    ? isDark
                      ? "rgba(255, 215, 0, 0.4)"
                      : "rgba(255, 193, 7, 0.3)"
                    : isDark
                    ? "rgba(255, 255, 255, 0.1)"
                    : "rgba(0, 0, 0, 0.08)"
                }`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.4s ease",
                position: "relative",
                animation: notificationsEnabled
                  ? "ringBell 0.5s ease-in-out"
                  : "none",
                "@keyframes ringBell": {
                  "0%, 100%": { transform: "rotate(0deg)" },
                  "10%, 30%, 50%, 70%, 90%": { transform: "rotate(-10deg)" },
                  "20%, 40%, 60%, 80%": { transform: "rotate(10deg)" },
                },
                "&::after": notificationsEnabled
                  ? {
                      content: '""',
                      position: "absolute",
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                      border: `2px solid ${
                        isDark
                          ? "rgba(255, 215, 0, 0.6)"
                          : "rgba(255, 193, 7, 0.5)"
                      }`,
                      animation: "ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite",
                    }
                  : {},
                "@keyframes ping": {
                  "0%": {
                    transform: "scale(1)",
                    opacity: 1,
                  },
                  "75%, 100%": {
                    transform: "scale(1.5)",
                    opacity: 0,
                  },
                },
              }}
            >
              <Bell
                size={44}
                color={
                  notificationsEnabled
                    ? isDark
                      ? "#ffd700"
                      : "#ffbf00"
                    : theme.palette.text.disabled
                }
                weight={notificationsEnabled ? "fill" : "regular"}
              />
            </Box>

            <Stack spacing={1}>
              <Typography
                variant="h6"
                sx={{
                  color: theme.palette.text.primary,
                  fontWeight: 600,
                  fontSize: "1.1rem",
                }}
              >
                Stay Updated
              </Typography>
              <Typography
                sx={{
                  color: theme.palette.text.secondary,
                  fontSize: "0.95rem",
                  lineHeight: 1.6,
                  maxWidth: 320,
                }}
              >
                Would you like to turn on notifications? You can change this
                later in settings.
              </Typography>
            </Stack>

            {/* Toggle Switch */}
            <Stack
              direction="row"
              alignItems="center"
              spacing={2}
              sx={{
                backgroundColor: isDark
                  ? "rgba(255, 255, 255, 0.05)"
                  : "rgba(0, 0, 0, 0.03)",
                borderRadius: 3,
                px: 3,
                py: 1.5,
                border: `1px solid ${
                  isDark
                    ? "rgba(255, 255, 255, 0.08)"
                    : "rgba(0, 0, 0, 0.06)"
                }`,
              }}
            >
              <Typography
                sx={{
                  color: notificationsEnabled
                    ? theme.palette.text.disabled
                    : theme.palette.text.primary,
                  fontWeight: notificationsEnabled ? 400 : 600,
                  transition: "all 0.3s ease",
                  fontSize: "0.95rem",
                }}
              >
                Off
              </Typography>
              <Switch
                checked={notificationsEnabled}
                onChange={handleToggle}
                sx={{
                  "& .MuiSwitch-switchBase.Mui-checked": {
                    color: "#ffd700",
                    "&:hover": {
                      backgroundColor: "rgba(255, 215, 0, 0.08)",
                    },
                  },
                  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                    backgroundColor: "#ffbf00",
                  },
                  "& .MuiSwitch-track": {
                    backgroundColor: isDark
                      ? "rgba(255, 255, 255, 0.3)"
                      : "rgba(0, 0, 0, 0.3)",
                  },
                }}
              />
              <Typography
                sx={{
                  color: notificationsEnabled
                    ? theme.palette.text.primary
                    : theme.palette.text.disabled,
                  fontWeight: notificationsEnabled ? 600 : 400,
                  transition: "all 0.3s ease",
                  fontSize: "0.95rem",
                }}
              >
                On
              </Typography>
            </Stack>
          </Stack>
        </DialogContent>

        <DialogActions sx={{ justifyContent: "center", pt: 2, pb: 1 }}>
          <Button
            onClick={handleClose}
            variant="contained"
            sx={{
              borderRadius: 2.5,
              px: 5,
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
            Done
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar / Toast */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        TransitionComponent={Slide}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={notificationsEnabled ? "success" : "info"}
          variant="filled"
          sx={{
            width: "100%",
            borderRadius: 2,
            fontWeight: 600,
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.2)",
            "& .MuiAlert-icon": {
              fontSize: 24,
            },
          }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export default NotificationDialog;
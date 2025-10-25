import {
  Dialog,
  DialogContent,
  DialogTitle,
  Slide,
  Typography,
  Stack,
  Button,
  Divider,
  IconButton,
  DialogActions,
  Box,
  useTheme,
} from "@mui/material";
import { X, SignOut } from "phosphor-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const Logout = ({ open, handleClose }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isDark = theme.palette.mode === "dark";

  const handleLogoutConfirm = () => {
    localStorage.removeItem("token");
    handleClose();
    navigate("/login", { state: { fromLogout: true } });
  };

  return (
    <Dialog
      fullWidth
      maxWidth="sm"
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
          overflow: "hidden",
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
        <DialogTitle
          sx={{
            p: 0,
            fontWeight: 700,
            fontSize: 24,
            color: theme.palette.text.primary,
            letterSpacing: "-0.5px",
          }}
        >
          Sure you want to logout?
        </DialogTitle>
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
          <X size={22} weight="bold" />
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

      {/* Content */}
      <DialogContent sx={{ textAlign: "center", py: 4, px: 4 }}>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 88,
            height: 88,
            borderRadius: "50%",
            background: isDark
              ? "linear-gradient(135deg, rgba(255, 77, 79, 0.15) 0%, rgba(211, 47, 47, 0.1) 100%)"
              : "linear-gradient(135deg, rgba(255, 77, 79, 0.12) 0%, rgba(211, 47, 47, 0.08) 100%)",
            border: `2px solid ${
              isDark ? "rgba(255, 77, 79, 0.3)" : "rgba(211, 47, 47, 0.2)"
            }`,
            mb: 3,
            position: "relative",
            animation: "pulse 2s ease-in-out infinite",
            "@keyframes pulse": {
              "0%, 100%": {
                transform: "scale(1)",
                boxShadow: isDark
                  ? "0 0 0 0 rgba(255, 77, 79, 0.4)"
                  : "0 0 0 0 rgba(211, 47, 47, 0.4)",
              },
              "50%": {
                transform: "scale(1.02)",
                boxShadow: isDark
                  ? "0 0 0 8px rgba(255, 77, 79, 0)"
                  : "0 0 0 8px rgba(211, 47, 47, 0)",
              },
            },
          }}
        >
          <SignOut
            size={44}
            color={isDark ? "#ff6b6b" : "#d32f2f"}
            weight="duotone"
          />
        </Box>

        <Typography
          variant="h6"
          sx={{
            color: theme.palette.text.primary,
            fontWeight: 600,
            mb: 1.5,
            fontSize: "1.1rem",
          }}
        >
          You're about to logout
        </Typography>

        <Typography
          sx={{
            color: theme.palette.text.secondary,
            fontSize: "0.95rem",
            lineHeight: 1.6,
            maxWidth: 400,
            mx: "auto",
          }}
        >
          Are you sure you want to logout? You can always log back in at any
          time.
        </Typography>
      </DialogContent>

      <DialogActions
        sx={{
          px: 3,
          pb: 3,
          pt: 0,
          gap: 1.5,
          justifyContent: "center",
        }}
      >
        <Button
          onClick={handleClose}
          variant="outlined"
          sx={{
            borderRadius: 2.5,
            px: 4,
            py: 1.2,
            textTransform: "none",
            fontWeight: 600,
            fontSize: "0.95rem",
            borderWidth: 2,
            borderColor: isDark
              ? "rgba(255, 255, 255, 0.2)"
              : "rgba(0, 0, 0, 0.2)",
            color: theme.palette.text.primary,
            transition: "all 0.3s ease",
            "&:hover": {
              borderWidth: 2,
              borderColor: isDark
                ? "rgba(255, 255, 255, 0.4)"
                : "rgba(0, 0, 0, 0.4)",
              backgroundColor: isDark
                ? "rgba(255, 255, 255, 0.05)"
                : "rgba(0, 0, 0, 0.03)",
              transform: "translateY(-2px)",
              boxShadow: isDark
                ? "0 4px 16px rgba(255, 255, 255, 0.1)"
                : "0 4px 16px rgba(0, 0, 0, 0.1)",
            },
            "&:active": {
              transform: "translateY(0)",
            },
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleLogoutConfirm}
          color="error"
          variant="contained"
          sx={{
            borderRadius: 2.5,
            px: 4,
            py: 1.2,
            textTransform: "none",
            fontWeight: 700,
            fontSize: "0.95rem",
            background: "linear-gradient(135deg, #f44336 0%, #d32f2f 100%)",
            boxShadow: "0 4px 16px rgba(244, 67, 54, 0.4)",
            transition: "all 0.3s ease",
            "&:hover": {
              background: "linear-gradient(135deg, #e53935 0%, #c62828 100%)",
              boxShadow: "0 6px 24px rgba(244, 67, 54, 0.5)",
              transform: "translateY(-2px)",
            },
            "&:active": {
              transform: "translateY(0)",
              boxShadow: "0 2px 8px rgba(244, 67, 54, 0.4)",
            },
          }}
        >
          Logout
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default Logout;
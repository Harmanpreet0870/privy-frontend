import React, { useState, useEffect, useContext } from "react";
import {
  Avatar,
  Box,
  Stack,
  Typography,
  useTheme,
  useMediaQuery,
  Paper,
} from "@mui/material";
import { Bell, Key, Keyboard, Lock, SignOut, Gear } from "phosphor-react";
import Shortcuts from "../sections/settings/Shortcuts";
import Logout from "../sections/settings/Logout";
import Notification from "../sections/settings/Notification";

const Settings = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery("(max-width:768px)");

  const [currentUser, setCurrentUser] = useState(null);
  const [openShortcuts, setOpenShortcuts] = useState(false);
  const [openLogout, setOpenLogout] = useState(false);
  const [openNotification, setOpenNotification] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("userInfo"));
    if (user) setCurrentUser(user);
  }, []);

  const handleOpenNotification = () => setOpenNotification(true);
  const handleCloseNotification = () => setOpenNotification(false);
  const handleOpenLogout = () => setOpenLogout(true);
  const handleCloseLogout = () => setOpenLogout(false);
  const handleOpenShortcuts = () => setOpenShortcuts(true);
  const handleCloseShortcuts = () => setOpenShortcuts(false);

  const list = [
    { key: 0, icon: <Bell size={22} />, title: "Notifications", onclick: handleOpenNotification, color: "#8B5CF6" },
    
    { key: 1, icon: <Keyboard size={22} />, title: "Keyboard Shortcuts", onclick: handleOpenShortcuts, color: "#10B981" },
    { key: 2, icon: <SignOut size={22} />, title: "Logout", onclick: handleOpenLogout, color: "#EF4444" },
  ];

  const isDark = theme.palette.mode === "dark";
  const bgPrimary = isDark ? "#0A0E1A" : "#F8FAFC";
  const bgSecondary = isDark ? "#151B2D" : "#FFFFFF";
  const cardBg = isDark
    ? "linear-gradient(135deg, #1A2235 0%, #1F2937 100%)"
    : "linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%)";
  const textPrimary = isDark ? "#F1F5F9" : "#0F172A";
  const textSecondary = isDark ? "#94A3B8" : "#64748B";
  const borderColor = isDark ? "#1E293B" : "#E2E8F0";
  const hoverBg = isDark ? "#1E293B" : "#F1F5F9";
  const avatarBorder = isDark ? "#8B5CF6" : "#A78BFA";
  const glowColor = isDark ? "rgba(139, 92, 246, 0.4)" : "rgba(139, 92, 246, 0.3)";

  return (
    <>
      <Stack
        direction="row"
        sx={{
          width: "100%",
          minHeight: "100vh",
          background: bgPrimary,
        }}
      >
        {/* Settings Panel - Now visible on mobile too */}
        <Box
          sx={{
            width: isMobile ? "100%" : 380,
            height: "100vh",
            background: bgSecondary,
            borderRight: !isMobile ? `1px solid ${borderColor}` : "none",
            py: isMobile ? 3 : 6,
            px: isMobile ? 2 : 4,
            backdropFilter: "blur(20px)",
            overflowY: "auto",
          }}
        >
          <Stack spacing={isMobile ? 3 : 6}>
            {/* Header - Removed theme toggle button */}
            <Box>
              <Typography
                variant={isMobile ? "h5" : "h4"}
                sx={{
                  color: textPrimary,
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                }}
              >
                Settings
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: textSecondary,
                  mt: 0.5,
                }}
              >
                Manage your account preferences
              </Typography>
            </Box>

            {/* User Profile Card */}
            <Paper
              elevation={0}
              sx={{
                p: isMobile ? 2 : 3,
                borderRadius: 3,
                background: cardBg,
                border: `1px solid ${borderColor}`,
                boxShadow: isDark
                  ? `0 4px 20px rgba(0, 0, 0, 0.3)`
                  : `0 2px 12px rgba(0, 0, 0, 0.05)`,
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: isDark
                    ? `0 8px 32px rgba(139, 92, 246, 0.25)`
                    : `0 8px 24px rgba(0, 0, 0, 0.08)`,
                  borderColor: isDark ? "#8B5CF6" : borderColor,
                },
              }}
            >
              <Stack direction="row" spacing={2.5} alignItems="center">
                <Box sx={{ position: "relative" }}>
                  <Avatar
                    sx={{
                      width: isMobile ? 56 : 64,
                      height: isMobile ? 56 : 64,
                      border: `3px solid ${avatarBorder}`,
                      boxShadow: isDark
                        ? `0 4px 20px ${glowColor}`
                        : "0 4px 14px rgba(139, 92, 246, 0.3)",
                    }}
                    src={currentUser?.avatar}
                    alt={currentUser?.username || "User"}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 2,
                      right: 2,
                      width: 14,
                      height: 14,
                      borderRadius: "50%",
                      background: "#10B981",
                      border: `2px solid ${bgSecondary}`,
                      boxShadow: isDark
                        ? "0 0 8px rgba(16, 185, 129, 0.6)"
                        : "0 0 4px rgba(16, 185, 129, 0.4)",
                    }}
                  />
                </Box>
                <Stack flex={1}>
                  <Typography
                    variant={isMobile ? "body1" : "h6"}
                    fontWeight={700}
                    sx={{
                      color: textPrimary,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {currentUser?.username || "Username"}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: textSecondary,
                      fontWeight: 500,
                      mt: 0.5,
                    }}
                  >
                    ID: {currentUser?.uniqueId || "0000"}
                  </Typography>
                </Stack>
              </Stack>
            </Paper>

           
            {/* Settings List */}
<Stack spacing={1}>
  {list.map(({ key, icon, title, onclick, color }) => (
    <Paper
      key={key}
      elevation={0}
      onMouseEnter={() => setHoveredItem(key)}
      onMouseLeave={() => setHoveredItem(null)}
      onClick={() => {
        onclick();            // ✅ Call the original click handler
        setHoveredItem(null); // ✅ Clear highlight immediately after click
      }}
      sx={{
        p: isMobile ? 2 : 2.5,
        borderRadius: 2,
        cursor: "pointer",
        background:
          hoveredItem === key
            ? isDark
              ? "#1E293B"
              : hoverBg
            : "transparent",
        border: `1px solid ${
          hoveredItem === key ? color : "transparent"
        }`,
        transition: "all 0.2s ease",
        "&:hover": {
          transform: "translateX(4px)",
          boxShadow: isDark
            ? `0 4px 16px ${color}30`
            : `0 4px 12px ${color}20`,
          background: isDark ? "#1E293B" : hoverBg,
        },
      }}
    >
      <Stack direction="row" spacing={2} alignItems="center">
        <Box
          sx={{
            width: isMobile ? 40 : 44,
            height: isMobile ? 40 : 44,
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background:
              hoveredItem === key
                ? color
                : isDark
                ? `${color}20`
                : `${color}15`,
            color: hoveredItem === key ? "#FFFFFF" : color,
            transition: "all 0.2s ease",
            boxShadow:
              hoveredItem === key && isDark
                ? `0 0 20px ${color}60`
                : "none",
          }}
        >
          {icon}
        </Box>
        <Typography
          variant="body1"
          fontWeight={500}
          sx={{ color: textPrimary, flex: 1 }}
        >
          {title}
        </Typography>
      </Stack>
    </Paper>
  ))}
</Stack>

          </Stack>
        </Box>

        {/* Right Panel - Hidden on mobile, decorative on desktop */}
        {!isMobile && (
          <Box
            sx={{
              flex: 1,
              height: "100vh",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              background: bgPrimary,
              py: 5,
              px: 3,
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Decorative Elements */}
            <Box
              sx={{
                position: "absolute",
                top: "10%",
                right: "15%",
                width: 300,
                height: 300,
                borderRadius: "50%",
                background: isDark
                  ? "radial-gradient(circle, #8B5CF660 0%, transparent 70%)"
                  : "radial-gradient(circle, #8B5CF640 0%, transparent 70%)",
                filter: "blur(60px)",
              }}
            />
            <Box
              sx={{
                position: "absolute",
                bottom: "20%",
                left: "20%",
                width: 250,
                height: 250,
                borderRadius: "50%",
                background: isDark
                  ? "radial-gradient(circle, #06B6D460 0%, transparent 70%)"
                  : "radial-gradient(circle, #06B6D440 0%, transparent 70%)",
                filter: "blur(60px)",
              }}
            />

            {/* Animated Gear */}
            <Box
              sx={{
                position: "relative",
                zIndex: 1,
                transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                "&:hover": {
                  transform: "rotate(90deg) scale(1.1)",
                },
                "&:hover .gear-center": {
                  transform: "scale(0.8)",
                  opacity: 0.6,
                },
              }}
            >
              <Box
                className="gear-center"
                sx={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  background: isDark
                    ? "radial-gradient(circle, #8B5CF650 0%, transparent 70%)"
                    : "radial-gradient(circle, #A78BFA40 0%, transparent 70%)",
                  filter: "blur(20px)",
                  transition: "all 0.5s ease",
                }}
              />
              <Gear
                size={220}
                weight="duotone"
                color={isDark ? "#A78BFA" : "#7C3AED"}
                style={{
                  filter: isDark
                    ? `drop-shadow(0 0 40px ${glowColor})`
                    : "drop-shadow(0 0 30px rgba(139, 92, 246, 0.5))",
                }}
              />
            </Box>
          </Box>
        )}
      </Stack>

      {/* Dialogs */}
      {openShortcuts && <Shortcuts open={openShortcuts} handleClose={handleCloseShortcuts} />}
      {openLogout && <Logout open={openLogout} handleClose={handleCloseLogout} />}
      {openNotification && <Notification open={openNotification} handleClose={handleCloseNotification} />}
    </>
  );
};

export default Settings;
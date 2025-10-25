import React, { useState, useEffect } from "react";
import {
  Avatar,
  Box,
  IconButton,
  Stack,
  Switch,
  useMediaQuery,
  Tooltip,
  Fade,
  Badge,
  Divider,
} from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
import { Nav_Buttons } from "../data";
import { Gear, Moon, Sun } from "phosphor-react";
import Logo from "../assets/logo.png";
import { useSettings } from "../contexts/SettingsContext";
import GeneralApp from "../pages/GeneralApp";
import Settings from "../pages/Settings";
import Profile from "../pages/Profile";

// =========================
// Custom Styled Switch
// =========================
const AntSwitch = styled(Switch)(({ theme }) => ({
  width: 40,
  height: 22,
  padding: 0,
  display: "flex",
  borderRadius: 11,
  "& .MuiSwitch-switchBase": {
    padding: 3,
    transition: "transform 0.3s ease",
    "&.Mui-checked": {
      transform: "translateX(18px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        backgroundColor: theme.palette.mode === "dark" ? "#3b82f6" : "#2563eb",
      },
    },
  },
  "& .MuiSwitch-thumb": {
    width: 16,
    height: 16,
    borderRadius: 8,
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.2)",
    transition: "width 0.2s",
  },
  "& .MuiSwitch-track": {
    borderRadius: 11,
    opacity: 1,
    backgroundColor:
      theme.palette.mode === "dark" ? "#475569" : "#cbd5e1",
    transition: "background-color 0.3s",
  },
}));

// =========================
// Main Component
// =========================
const DashboardLayout = () => {
  const theme = useTheme();
  const { darkMode, setDarkMode } = useSettings();
  const [selected, setSelected] = useState(0);
  const [currentUser, setCurrentUser] = useState(null);
  const isMobile = useMediaQuery("(max-width:768px)");
  const isDark = theme.palette.mode === "dark";

  const navLabels = ["Chat", "Profile"];

  // Load current user
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("userInfo"));
    if (storedUser) setCurrentUser(storedUser);
  }, []);

  // Load saved theme preference on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("themeMode");
    if (savedTheme !== null) {
      const isDarkMode = savedTheme === "dark";
      if (isDarkMode !== darkMode) {
        setDarkMode(isDarkMode);
      }
    }
  }, []);

  // Sync user profile updates
  useEffect(() => {
    const handleStorageChange = () => {
      const updatedUser = JSON.parse(localStorage.getItem("userInfo"));
      if (updatedUser) setCurrentUser(updatedUser);
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Toggle theme function with localStorage persistence
  const toggleTheme = () => {
    const newThemeMode = !darkMode;
    setDarkMode(newThemeMode);
    // Save theme preference to localStorage
    localStorage.setItem("themeMode", newThemeMode ? "dark" : "light");
  };

  return (
    <Stack
      direction={isMobile ? "column" : "row"}
      sx={{
        height: "100vh",
        background: isDark
          ? "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)"
          : "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Floating Background Glow */}
      <Box
        sx={{
          position: "absolute",
          top: "-10%",
          left: "-10%",
          width: "40%",
          height: "40%",
          background: isDark
            ? "radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(80px)",
          animation: "float 8s ease-in-out infinite",
          "@keyframes float": {
            "0%,100%": { transform: "translate(0, 0)" },
            "50%": { transform: "translate(30px, 30px)" },
          },
        }}
      />

      {/* Sidebar */}
      <Box
        sx={{
          backgroundColor: isDark
            ? "rgba(15, 23, 42, 0.8)"
            : "rgba(255, 255, 255, 0.9)",
          backdropFilter: "blur(20px)",
          height: isMobile ? "auto" : "100vh",
          width: isMobile ? "100%" : 90,
          display: "flex",
          flexDirection: isMobile ? "row" : "column",
          justifyContent: "space-between",
          alignItems: "center",
          borderRight: isMobile
            ? "none"
            : `1px solid ${isDark ? "rgba(71,85,105,0.3)" : "rgba(226,232,240,0.8)"}`,
          borderBottom: isMobile
            ? `1px solid ${isDark ? "rgba(71,85,105,0.3)" : "rgba(226,232,240,0.8)"}`
            : "none",
          boxShadow: isDark
            ? "4px 0 24px rgba(0,0,0,0.3)"
            : "4px 0 24px rgba(102,126,234,0.1)",
          py: isMobile ? 1.5 : 3,
          px: isMobile ? 2 : 1.5,
          zIndex: 10,
        }}
      >
        {/* Logo & Navigation */}
        <Stack
          direction={isMobile ? "row" : "column"}
          spacing={isMobile ? 1 : 2}
          alignItems="center"
          sx={{ width: "100%" }}
        >
          {/* Always show logo on mobile */}
          <Fade in timeout={800}>
            <Box
              sx={{
                background: isDark
                  ? "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)"
                  : "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
                borderRadius: 2.5,
                height: 56,
                width: 56,
                overflow: "hidden",
                mb: isMobile ? 0 : 2,
                mr: isMobile ? 2 : 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: isDark
                  ? "0 8px 24px rgba(59,130,246,0.4)"
                  : "0 8px 24px rgba(37,99,235,0.4)",
                transition: "transform 0.3s ease",
                cursor: "pointer",
                "&:hover": {
                  transform: "scale(1.05) rotate(5deg)",
                },
              }}
            >
              <img
                src={Logo}
                alt="Logo"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </Box>
          </Fade>

          {/* Nav Buttons */}
          <Stack
            direction={isMobile ? "row" : "column"}
            spacing={isMobile ? 1 : 1.5}
            alignItems="center"
            sx={{ width: "100%" }}
          >
            {Nav_Buttons.filter(el => el.index !== 2).map((el) => (
              <Tooltip
                key={el.index}
                title={navLabels[el.index]}
                placement={isMobile ? "bottom" : "right"}
                arrow
              >
                <IconButton
                  onClick={() => setSelected(el.index)}
                  sx={{
                    width: isMobile ? 48 : 52,
                    height: isMobile ? 48 : 52,
                    position: "relative",
                    color:
                      el.index === selected
                        ? "#fff"
                        : isDark
                        ? "#94a3b8"
                        : "#64748b",
                    backgroundColor:
                      el.index === selected
                        ? isDark
                          ? "#3b82f6"
                          : "#2563eb"
                        : "transparent",
                    borderRadius: 2,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor:
                        el.index === selected
                          ? isDark
                            ? "#2563eb"
                            : "#1d4ed8"
                          : isDark
                          ? "rgba(59,130,246,0.15)"
                          : "rgba(37,99,235,0.1)",
                      transform:
                        el.index === selected ? "scale(1.05)" : "translateX(4px)",
                    },
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      left: isMobile ? "50%" : -6,
                      top: isMobile ? "100%" : "50%",
                      transform: isMobile
                        ? "translateX(-50%)"
                        : "translateY(-50%)",
                      width: isMobile ? 24 : 3,
                      height: isMobile ? 3 : 24,
                      borderRadius: 2,
                      backgroundColor:
                        el.index === selected
                          ? isDark
                            ? "#3b82f6"
                            : "#2563eb"
                          : "transparent",
                    },
                    boxShadow:
                      el.index === selected
                        ? isDark
                          ? "0 8px 24px rgba(59,130,246,0.4)"
                          : "0 8px 24px rgba(37,99,235,0.4)"
                        : "none",
                  }}
                >
                  {el.icon}
                </IconButton>
              </Tooltip>
            ))}

            {/* Divider */}
            <Divider
              orientation={isMobile ? "vertical" : "horizontal"}
              flexItem
              sx={{
                my: isMobile ? 0 : 2,
                mx: isMobile ? 2 : 0,
                borderColor: isDark ? "rgba(71,85,105,0.3)" : "rgba(226,232,240,0.8)",
              }}
            />

            {/* Settings Button */}
            <Tooltip title="Settings" placement={isMobile ? "bottom" : "right"} arrow>
              <IconButton
                onClick={() => setSelected(2)}
                sx={{
                  width: isMobile ? 48 : 52,
                  height: isMobile ? 48 : 52,
                  color:
                    selected === 2 ? "#fff" : isDark ? "#94a3b8" : "#64748b",
                  backgroundColor:
                    selected === 2
                      ? isDark
                        ? "#3b82f6"
                        : "#2563eb"
                      : "transparent",
                  borderRadius: 2,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor:
                      selected === 2
                        ? isDark
                          ? "#2563eb"
                          : "#1d4ed8"
                        : isDark
                        ? "rgba(59,130,246,0.15)"
                        : "rgba(37,99,235,0.1)",
                  },
                }}
              >
                <Gear size={24} />
              </IconButton>
            </Tooltip>
          </Stack>
        </Stack>

        {/* Bottom Section */}
        <Stack
          direction={isMobile ? "row" : "column"}
          spacing={isMobile ? 2 : 2.5}
          alignItems="center"
        >
          {/* Theme Toggle */}
          <Tooltip
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            placement={isMobile ? "bottom" : "right"}
            arrow
          >
            <IconButton
              onClick={toggleTheme}
              sx={{
                width: isMobile ? 48 : 52,
                height: isMobile ? 48 : 52,
                background: isDark 
                  ? "rgba(71,85,105,0.3)" 
                  : "rgba(226,232,240,0.5)",
                color: isDark ? "#FCD34D" : "#7C3AED",
                borderRadius: 2,
                transition: "all 0.3s ease",
                "&:hover": {
                  background: isDark 
                    ? "rgba(71,85,105,0.5)" 
                    : "rgba(226,232,240,0.8)",
                  transform: "rotate(180deg) scale(1.1)",
                },
              }}
            >
              {isDark ? <Sun size={24} weight="fill" /> : <Moon size={24} weight="fill" />}
            </IconButton>
          </Tooltip>

          {/* Avatar */}
          <Tooltip
            title={currentUser?.username || "Profile"}
            placement={isMobile ? "bottom" : "right"}
            arrow
          >
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              badgeContent={
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    backgroundColor: "#10b981",
                    border: `2px solid ${isDark ? "#0f172a" : "#ffffff"}`,
                  }}
                />
              }
            >
              <Avatar
                src={currentUser?.avatar}
                sx={{
                  width: isMobile ? 40 : 48,
                  height: isMobile ? 40 : 48,
                  cursor: "pointer",
                  border: `3px solid ${isDark ? "#3b82f6" : "#2563eb"}`,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "scale(1.1)",
                  },
                }}
                onClick={() => setSelected(1)}
              />
            </Badge>
          </Tooltip>
        </Stack>
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          flex: 1,
          backgroundColor: isDark
            ? "rgba(15,23,42,0.5)"
            : "rgba(255,255,255,0.7)",
          backdropFilter: "blur(20px)",
          p: isMobile ? 2 : 3,
          overflowY: "auto",
          position: "relative",
          "&::-webkit-scrollbar": { width: 8 },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: isDark
              ? "rgba(71,85,105,0.5)"
              : "rgba(148,163,184,0.5)",
            borderRadius: 4,
          },
        }}
      >
        <Fade in timeout={400}>
          <Box>
            {selected === 0 && <GeneralApp />}
            {selected === 1 && <Profile />}
            {selected === 2 && <Settings />}
          </Box>
        </Fade>
      </Box>
    </Stack>
  );
};

export default DashboardLayout;
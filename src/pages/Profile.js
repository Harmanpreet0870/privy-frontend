import React, { useState, useEffect } from "react";
import {
  Card,
  Avatar,
  Typography,
  Button,
  useTheme,
  Box,
  Skeleton,
  Fade,
  IconButton,
  Chip,
} from "@mui/material";
import { PencilSimple, User, IdentificationCard } from "phosphor-react";
import EditProfileDialog from "./Edit_Profile";
import axios from "axios";

function ProfilePage() {
  const theme = useTheme();
  const [user, setUser] = useState(null);
  const [openEdit, setOpenEdit] = useState(false);
  const [loading, setLoading] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);

  const fetchUserProfile = async () => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("userInfo"));
      if (!storedUser?.token) {
        console.error("No token found, please login");
        setLoading(false);
        return;
      }
      const { data } = await axios.get("https://privy-backend.onrender.com/api/auth/me", {
        headers: { Authorization: `Bearer ${storedUser.token}` },
      });
      setUser(data);
      setLoading(false);
      localStorage.setItem("userInfo", JSON.stringify({ ...storedUser, ...data }));
    } catch (err) {
      console.error("Failed to fetch profile:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const isDark = theme.palette.mode === "dark";
  const textPrimary = isDark ? "#ffffff" : "#0f172a";
  const textSecondary = isDark ? "#94a3b8" : "#64748b";
  const accentColor = isDark ? "#3b82f6" : "#2563eb";

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: isDark
            ? "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)"
            : "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
        }}
      >
        <Card
          sx={{
            maxWidth: 600,
            width: "90%",
            p: 4,
            borderRadius: 4,
            backgroundColor: isDark ? "rgba(30, 41, 59, 0.8)" : "rgba(255, 255, 255, 0.9)",
            backdropFilter: "blur(20px)",
            boxShadow: isDark
              ? "0 20px 60px rgba(0, 0, 0, 0.5)"
              : "0 20px 60px rgba(102, 126, 234, 0.3)",
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Skeleton variant="circular" width={140} height={140} sx={{ mb: 3 }} />
            <Skeleton variant="text" width={200} height={40} sx={{ mb: 1 }} />
            <Skeleton variant="text" width={150} height={24} sx={{ mb: 3 }} />
            <Skeleton variant="rectangular" width={180} height={42} sx={{ borderRadius: 2 }} />
          </Box>
        </Card>
      </Box>
    );
  }

  if (!user) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: isDark
            ? "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)"
            : "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
        }}
      >
        <Card
          sx={{
            maxWidth: 400,
            width: "90%",
            p: 4,
            borderRadius: 4,
            textAlign: "center",
            backgroundColor: isDark ? "rgba(30, 41, 59, 0.8)" : "rgba(255, 255, 255, 0.9)",
            backdropFilter: "blur(20px)",
          }}
        >
          <User size={64} color={textSecondary} weight="duotone" style={{ marginBottom: 16 }} />
          <Typography variant="h6" sx={{ color: textPrimary, fontWeight: 600 }}>
            User not found
          </Typography>
          <Typography variant="body2" sx={{ color: textSecondary, mt: 1 }}>
            Please login again to view your profile
          </Typography>
        </Card>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: isDark
          ? "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)"
          : "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
        py: 4,
        px: 2,
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: "-50%",
          right: "-50%",
          width: "100%",
          height: "100%",
          background: isDark
            ? "radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(255, 255, 255, 0.3) 0%, transparent 70%)",
          animation: "pulse 8s ease-in-out infinite",
        },
        "@keyframes pulse": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.1)" },
        },
      }}
    >
      <Fade in timeout={600}>
        <Card
          sx={{
            maxWidth: 600,
            width: "100%",
            p: { xs: 3, sm: 5 },
            borderRadius: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
            background: isDark
              ? "linear-gradient(145deg, rgba(30, 41, 59, 0.9) 0%, rgba(15, 23, 42, 0.8) 100%)"
              : "linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.9) 100%)",
            backdropFilter: "blur(20px)",
            border: isDark ? "1px solid rgba(71, 85, 105, 0.3)" : "1px solid rgba(255, 255, 255, 0.5)",
            boxShadow: isDark
              ? "0 25px 80px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.05)"
              : "0 25px 80px rgba(102, 126, 234, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.8)",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            "&:hover": {
              transform: "translateY(-4px)",
              boxShadow: isDark
                ? "0 30px 90px rgba(0, 0, 0, 0.7)"
                : "0 30px 90px rgba(102, 126, 234, 0.5)",
            },
          }}
        >
          {/* Edit Button */}
          <IconButton
            onClick={() => setOpenEdit(true)}
            sx={{
              position: "absolute",
              top: 16,
              right: 16,
              backgroundColor: isDark ? "rgba(59, 130, 246, 0.15)" : "rgba(37, 99, 235, 0.1)",
              backdropFilter: "blur(10px)",
              border: `1px solid ${isDark ? "rgba(59, 130, 246, 0.3)" : "rgba(37, 99, 235, 0.2)"}`,
              transition: "all 0.3s ease",
              "&:hover": {
                backgroundColor: isDark ? "rgba(59, 130, 246, 0.25)" : "rgba(37, 99, 235, 0.2)",
                transform: "rotate(90deg)",
              },
            }}
          >
            <PencilSimple size={20} color={accentColor} weight="bold" />
          </IconButton>

          {/* Avatar */}
          <Box sx={{ position: "relative", mb: 3 }}>
            {!imageLoaded && (
              <Skeleton variant="circular" width={140} height={140} sx={{ position: "absolute" }} />
            )}
            <Avatar
              src={user.avatar || ""}
              onLoad={() => setImageLoaded(true)}
              sx={{
                width: 140,
                height: 140,
                border: `4px solid ${accentColor}`,
                boxShadow: isDark
                  ? "0 10px 40px rgba(59, 130, 246, 0.4)"
                  : "0 10px 40px rgba(37, 99, 235, 0.3)",
                transition: "transform 0.3s ease",
                "&:hover": {
                  transform: "scale(1.05)",
                },
              }}
            />
            <Box
              sx={{
                position: "absolute",
                bottom: 8,
                right: 8,
                width: 24,
                height: 24,
                borderRadius: "50%",
                backgroundColor: "#10b981",
                border: `3px solid ${isDark ? "#1e293b" : "#ffffff"}`,
                boxShadow: "0 2px 8px rgba(16, 185, 129, 0.4)",
              }}
            />
          </Box>

          {/* Username */}
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: textPrimary,
              mb: 1,
              textAlign: "center",
              background: isDark
                ? "linear-gradient(135deg, #ffffff 0%, #94a3b8 100%)"
                : "linear-gradient(135deg, #0f172a 0%, #334155 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {user.username}
          </Typography>

          {/* User ID */}
          <Chip
            icon={<IdentificationCard size={16} weight="bold" />}
            label={`ID: ${user.uniqueId}`}
            size="small"
            sx={{
              mb: 3,
              backgroundColor: isDark ? "rgba(59, 130, 246, 0.15)" : "rgba(37, 99, 235, 0.1)",
              color: accentColor,
              fontWeight: 600,
              border: `1px solid ${isDark ? "rgba(59, 130, 246, 0.3)" : "rgba(37, 99, 235, 0.2)"}`,
              backdropFilter: "blur(10px)",
            }}
          />

          {/* Bio */}
          <Box
            sx={{
              width: "100%",
              mb: 4,
              p: 3,
              borderRadius: 3,
              backgroundColor: isDark ? "rgba(15, 23, 42, 0.5)" : "rgba(248, 250, 252, 0.8)",
              border: isDark
                ? "1px solid rgba(71, 85, 105, 0.3)"
                : "1px solid rgba(226, 232, 240, 0.8)",
            }}
          >
            <Typography
              variant="body1"
              sx={{
                color: textPrimary,
                textAlign: "center",
                lineHeight: 1.6,
                fontStyle: user.about ? "normal" : "italic",
                opacity: user.about ? 1 : 0.6,
              }}
            >
              {user.about || "No bio set. Click edit to add something about yourself."}
            </Typography>
          </Box>

          {/* Edit Button */}
          
        </Card>
      </Fade>

      <EditProfileDialog open={openEdit} onClose={() => setOpenEdit(false)} user={user} setUser={setUser} />
    </Box>
  );
}

export default ProfilePage;

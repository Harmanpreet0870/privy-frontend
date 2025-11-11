import React, { useEffect, useState } from "react";
import {
  Box,
  Avatar,
  Typography,
  IconButton,
  TextField,
  Stack,
  Divider,
  Button,
  Dialog,
  Checkbox,
  FormControlLabel,
  useTheme,
  Chip,
  Paper,
  InputAdornment,
  Fade,
  Zoom,
} from "@mui/material";
import {
  PhoneIncoming,
  PhoneOutgoing,
  PhoneX,
  MagnifyingGlass,
  UserPlus,
  Phone,
  VideoCamera,
} from "phosphor-react";
import axios from "axios";
import VideoCallDialog from "./Video_Call";
import Normal_CallDialog from "./Normal_Call";

export default function CallLogsPage() {
  const theme = useTheme();
  const [callLogs, setCallLogs] = useState([]);
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [favSearch, setFavSearch] = useState("");
  const [selectedFavs, setSelectedFavs] = useState([]);
  const [openFavDialog, setOpenFavDialog] = useState(false);

  const [selectedPerson, setSelectedPerson] = useState(null);
  const [callTypeDialogOpen, setCallTypeDialogOpen] = useState(false);
  const [videoCallOpen, setVideoCallOpen] = useState(false);
  const [audioCallOpen, setAudioCallOpen] = useState(false);

  const [currentUser, setCurrentUser] = useState(null);

  // Get logged-in user
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("userInfo"));
    if (user) setCurrentUser(user);
  }, []);

  // Fetch contacts from backend
  useEffect(() => {
    const fetchContacts = async () => {
      if (!currentUser) return;

      try {
        const { data } = await axios.get("https://privy-backend.onrender.com/api/users", {
          headers: { Authorization: `Bearer ${currentUser.token}` },
        });

        const logs = [
          {
            _id: currentUser._id,
            username: currentUser.username,
            avatar: currentUser.avatar,
            phone: currentUser.phone || "+91-0000000000",
            type: "incoming",
            status: "received",
            time: new Date().toLocaleString(),
          },
          ...data.map((user) => ({
            ...user,
            type: "incoming",
            status: "received",
            time: new Date().toLocaleString(),
          })),
        ];

        setCallLogs(logs);
      } catch (err) {
        console.error("Failed to fetch contacts:", err.message);
      }
    };

    fetchContacts();
  }, [currentUser]);

  const filteredLogs = callLogs.filter((log) => {
    if (tab !== "all") {
      if (tab === "missed" && log.status !== "missed") return false;
      if (tab === "incoming" && log.type !== "incoming") return false;
      if (tab === "outgoing" && log.type !== "outgoing") return false;
    }
    if (search && !log.username.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const getCallIcon = (log) => {
    switch (log.status) {
      case "missed":
        return <PhoneX size={20} color="#ef4444" weight="bold" />;
      case "received":
        return <PhoneIncoming size={20} color="#10b981" weight="bold" />;
      case "outgoing":
        return <PhoneOutgoing size={20} color="#3b82f6" weight="bold" />;
      default:
        return <PhoneOutgoing size={20} />;
    }
  };

  const handleToggleFav = (id) => {
    setSelectedFavs((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleAddFav = () => {
    console.log("Added to favorites:", selectedFavs);
    setOpenFavDialog(false);
    setSelectedFavs([]);
  };

  const handlePersonClick = (log) => {
    setSelectedPerson(log);
    setCallTypeDialogOpen(true);
  };

  const isDark = theme.palette.mode === "dark";
  const glassStyle = {
    background: isDark 
      ? "rgba(30, 30, 30, 0.7)" 
      : "rgba(255, 255, 255, 0.7)",
    backdropFilter: "blur(20px)",
    border: `1px solid ${isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.05)"}`,
  };

  return (
    <Box sx={{ 
      display: "flex", 
      height: "100vh", 
      width: "100%",
      background: isDark
        ? "linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 50%, #16213e 100%)"
        : "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
    }}>
      {/* Left Panel */}
      <Box sx={{ 
        width: 420, 
        height: "100%", 
        p: 3,
        display: "flex", 
        flexDirection: "column",
        gap: 2,
      }}>
        {/* Header Card */}
        <Paper 
          elevation={0}
          sx={{ 
            p: 3, 
            borderRadius: 4,
            ...glassStyle,
            boxShadow: isDark 
              ? "0 8px 32px rgba(0, 0, 0, 0.4)" 
              : "0 8px 32px rgba(0, 0, 0, 0.1)",
          }}
        >
          <Typography 
            variant="h5" 
            fontWeight="700" 
            sx={{ 
              color: isDark ? "#fff" : "#1a1a1a",
              mb: 2,
              letterSpacing: "-0.5px"
            }}
          >
            Call Logs
          </Typography>
          
          <TextField
            variant="outlined"
            placeholder="Search calls..."
            fullWidth
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
                background: isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(255, 255, 255, 0.5)",
                '& fieldset': {
                  borderColor: isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)",
                },
                '&:hover fieldset': {
                  borderColor: isDark ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.2)",
                },
                '&.Mui-focused fieldset': {
                  borderColor: isDark ? "#667eea" : "#764ba2",
                },
              },
              '& input': {
                color: isDark ? "#fff" : "#1a1a1a",
              }
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <MagnifyingGlass size={20} color={isDark ? "#888" : "#555"} />
                </InputAdornment>
              ),
            }}
          />
        </Paper>

        {/* Add to Favorite Button */}
        <Button
          variant="contained"
          size="large"
          startIcon={<UserPlus size={22} weight="bold" />}
          onClick={() => setOpenFavDialog(true)}
          sx={{ 
            textTransform: "none",
            borderRadius: 3,
            py: 1.5,
            fontSize: "16px",
            fontWeight: "600",
            ...glassStyle,
            color: isDark ? "#fff" : "#1a1a1a",
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
            "&:hover": { 
              background: isDark ? "rgba(40, 40, 40, 0.8)" : "rgba(255, 255, 255, 0.9)",
              transform: "translateY(-2px)",
              boxShadow: "0 6px 25px rgba(0, 0, 0, 0.2)",
            },
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          Add To Favorite
        </Button>

        {/* Call Logs List */}
        <Box sx={{ 
          flexGrow: 1, 
          overflowY: "auto",
          pr: 1,
          "&::-webkit-scrollbar": {
            width: "8px",
          },
          "&::-webkit-scrollbar-track": {
            background: "transparent",
          },
          "&::-webkit-scrollbar-thumb": {
            background: isDark ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.2)",
            borderRadius: "4px",
          },
        }}>
          {filteredLogs.length === 0 ? (
            <Paper 
              elevation={0}
              sx={{ 
                p: 4, 
                borderRadius: 4,
                ...glassStyle,
                textAlign: "center",
              }}
            >
              <Typography variant="body1" sx={{ color: isDark ? "#888" : "#666" }}>
                No calls found
              </Typography>
            </Paper>
          ) : (
            <Stack spacing={1.5}>
              {filteredLogs.map((log, index) => (
                <Zoom in={true} key={log._id} style={{ transitionDelay: `${index * 30}ms` }}>
                  <Paper
                    elevation={0}
                    onClick={() => handlePersonClick(log)}
                    sx={{ 
                      p: 2,
                      borderRadius: 3,
                      ...glassStyle,
                      cursor: "pointer",
                      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                      "&:hover": { 
                        background: isDark ? "rgba(40, 40, 40, 0.9)" : "rgba(255, 255, 255, 0.9)",
                        transform: "translateX(8px)",
                        boxShadow: "0 8px 30px rgba(0, 0, 0, 0.2)",
                      },
                    }}
                  >
                    <Stack direction="row" alignItems="center" justifyContent="space-between">
                      <Stack direction="row" spacing={2} alignItems="center" flex={1}>
                        <Avatar 
                          src={log.avatar} 
                          alt={log.username}
                          sx={{ 
                            width: 48, 
                            height: 48,
                            border: `2px solid ${isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)"}`,
                          }}
                        />
                        <Box flex={1}>
                          <Typography 
                            variant="subtitle1" 
                            fontWeight="600" 
                            sx={{ 
                              color: isDark ? "#fff" : "#1a1a1a",
                              mb: 0.3,
                            }}
                          >
                            {log.username}
                          </Typography>
                          <Stack direction="row" alignItems="center" spacing={1}>
                            {getCallIcon(log)}
                            <Typography 
                              variant="caption" 
                              sx={{ 
                                color: isDark ? "#888" : "#666",
                                fontSize: "12px",
                              }}
                            >
                              {log.time}
                            </Typography>
                          </Stack>
                        </Box>
                      </Stack>
                      
                      <IconButton
                        sx={{
                          background: isDark ? "rgba(102, 126, 234, 0.2)" : "rgba(118, 75, 162, 0.2)",
                          "&:hover": {
                            background: isDark ? "rgba(102, 126, 234, 0.3)" : "rgba(118, 75, 162, 0.3)",
                            transform: "scale(1.1)",
                          },
                          transition: "all 0.2s",
                        }}
                      >
                        <Phone size={20} color={isDark ? "#667eea" : "#764ba2"} weight="bold" />
                      </IconButton>
                    </Stack>
                  </Paper>
                </Zoom>
              ))}
            </Stack>
          )}
        </Box>
      </Box>

      {/* Right Panel */}
      <Box
        sx={{
          flex: 1,
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 4,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 6,
            borderRadius: 5,
            ...glassStyle,
            textAlign: "center",
            maxWidth: 500,
          }}
        >
          <Box
            sx={{
              width: 120,
              height: 120,
              borderRadius: "50%",
              background: isDark 
                ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 24px",
              boxShadow: "0 8px 32px rgba(102, 126, 234, 0.3)",
            }}
          >
            <Phone size={48} color="#fff" weight="bold" />
          </Box>
          <Typography 
            variant="h6" 
            fontWeight="600"
            sx={{ 
              color: isDark ? "#fff" : "#1a1a1a",
              mb: 1,
            }}
          >
            {selectedPerson ? `Ready to call ${selectedPerson.username}` : "Select a contact"}
          </Typography>
          <Typography 
            variant="body2" 
            sx={{ 
              color: isDark ? "#888" : "#666",
            }}
          >
            {selectedPerson ? "Choose your preferred call type" : "Click on any contact to start a call"}
          </Typography>
        </Paper>
      </Box>

      {/* Call Type Dialog */}
      <Dialog
        open={callTypeDialogOpen}
        onClose={() => setCallTypeDialogOpen(false)}
        TransitionComponent={Zoom}
        PaperProps={{ 
          sx: { 
            borderRadius: 4,
            p: 3,
            ...glassStyle,
            minWidth: 350,
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
          } 
        }}
      >
        <Typography 
          variant="h6" 
          textAlign="center" 
          fontWeight="700"
          sx={{ 
            color: isDark ? "#fff" : "#1a1a1a",
            mb: 3,
          }}
        >
          Call {selectedPerson?.username}
        </Typography>
        <Stack spacing={2}>
          <Button
            variant="contained"
            size="large"
            startIcon={<VideoCamera size={22} weight="bold" />}
            onClick={() => {
              setVideoCallOpen(true);
              setCallTypeDialogOpen(false);
            }}
            sx={{
              py: 1.5,
              borderRadius: 3,
              textTransform: "none",
              fontSize: "16px",
              fontWeight: "600",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              "&:hover": {
                background: "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                transform: "translateY(-2px)",
                boxShadow: "0 8px 25px rgba(102, 126, 234, 0.4)",
              },
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            Video Call
          </Button>
          <Button
            variant="contained"
            size="large"
            startIcon={<Phone size={22} weight="bold" />}
            onClick={() => {
              setAudioCallOpen(true);
              setCallTypeDialogOpen(false);
            }}
            sx={{
              py: 1.5,
              borderRadius: 3,
              textTransform: "none",
              fontSize: "16px",
              fontWeight: "600",
              background: isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)",
              color: isDark ? "#fff" : "#1a1a1a",
              "&:hover": {
                background: isDark ? "rgba(255, 255, 255, 0.15)" : "rgba(0, 0, 0, 0.15)",
                transform: "translateY(-2px)",
                boxShadow: "0 8px 25px rgba(0, 0, 0, 0.2)",
              },
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            Audio Call
          </Button>
        </Stack>
      </Dialog>

      {/* Video Call Dialog */}
      {selectedPerson && (
        <VideoCallDialog
  open={videoCallOpen}
  onClose={() => setVideoCallOpen(false)}
  currentUser={currentUser}
  targetUser={selectedPerson}
/>
      )}

      {/* Audio Call Dialog */}
      {selectedPerson && (
        <Normal_CallDialog
  open={audioCallOpen}
  onClose={() => setAudioCallOpen(false)}
  currentUser={currentUser}
  targetUser={selectedPerson}
/>
      )}

      {/* Add to Favorites Dialog */}
      <Dialog
        fullWidth
        maxWidth="sm"
        open={openFavDialog}
        onClose={() => setOpenFavDialog(false)}
        TransitionComponent={Fade}
        PaperProps={{ 
          sx: { 
            borderRadius: 4,
            p: 3,
            ...glassStyle,
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
          } 
        }}
      >
        <Typography 
          variant="h6" 
          fontWeight="700"
          sx={{ 
            color: isDark ? "#fff" : "#1a1a1a",
            mb: 3,
          }}
        >
          Add to Favorites
        </Typography>
        
        <TextField
          variant="outlined"
          placeholder="Search contacts..."
          fullWidth
          value={favSearch}
          onChange={(e) => setFavSearch(e.target.value)}
          sx={{
            mb: 2,
            '& .MuiOutlinedInput-root': {
              borderRadius: 3,
              background: isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(255, 255, 255, 0.5)",
              '& fieldset': {
                borderColor: isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)",
              },
            },
            '& input': {
              color: isDark ? "#fff" : "#1a1a1a",
            }
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <MagnifyingGlass size={20} color={isDark ? "#888" : "#555"} />
              </InputAdornment>
            ),
          }}
        />

        <Box sx={{ 
          maxHeight: 350, 
          overflowY: "auto",
          pr: 1,
          "&::-webkit-scrollbar": {
            width: "6px",
          },
          "&::-webkit-scrollbar-thumb": {
            background: isDark ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.2)",
            borderRadius: "3px",
          },
        }}>
          {callLogs
            .filter((log) => log.username.toLowerCase().includes(favSearch.toLowerCase()))
            .map((log) => (
              <Paper
                key={log._id}
                elevation={0}
                sx={{
                  p: 1.5,
                  mb: 1,
                  borderRadius: 2,
                  background: isDark ? "rgba(255, 255, 255, 0.03)" : "rgba(0, 0, 0, 0.03)",
                  "&:hover": {
                    background: isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(0, 0, 0, 0.06)",
                  },
                  transition: "all 0.2s",
                }}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={selectedFavs.includes(log._id)}
                      onChange={() => handleToggleFav(log._id)}
                      sx={{ 
                        color: isDark ? "rgba(255, 255, 255, 0.3)" : "rgba(0, 0, 0, 0.3)",
                        '&.Mui-checked': {
                          color: isDark ? "#667eea" : "#764ba2",
                        }
                      }}
                    />
                  }
                  label={
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                      <Avatar 
                        src={log.avatar} 
                        alt={log.username} 
                        sx={{ 
                          width: 36, 
                          height: 36,
                          border: `2px solid ${isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)"}`,
                        }} 
                      />
                      <Typography 
                        sx={{ 
                          color: isDark ? "#fff" : "#1a1a1a",
                          fontWeight: "500",
                        }}
                      >
                        {log.username}
                      </Typography>
                    </Stack>
                  }
                  sx={{ width: "100%", m: 0 }}
                />
              </Paper>
            ))}
        </Box>

        <Button 
          variant="contained" 
          fullWidth
          size="large"
          onClick={handleAddFav}
          sx={{ 
            mt: 3,
            py: 1.5,
            borderRadius: 3,
            textTransform: "none",
            fontSize: "16px",
            fontWeight: "600",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            "&:hover": {
              background: "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
              transform: "translateY(-2px)",
              boxShadow: "0 8px 25px rgba(102, 126, 234, 0.4)",
            },
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          Add to Favorites
        </Button>
      </Dialog>
    </Box>
  );
}
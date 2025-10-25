import React, { useState } from "react";
import { 
  Box, 
  Stack, 
  Typography, 
  Avatar, 
  IconButton, 
  Tooltip, 
  Menu, 
  MenuItem, 
  ListItemIcon, 
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { VideoCamera, Phone, MagnifyingGlass, CaretDown, ArrowLeft, Trash } from "phosphor-react";
import { useDispatch } from "react-redux";
import { toggleSidebar, updateSidebarType } from "../../redux/slices/app";
import VideoCallDialog from "../../pages/Video_Call";
import Normal_CallDialog from "../../pages/Normal_Call";
import SearchChatDialog from "../../pages/Search_Chat";

const Header = ({ chat, currentUser, onBack, onDeleteChat }) => {
  const theme = useTheme();
  const dispatch = useDispatch();

  const [openVideoCall, setOpenVideoCall] = useState(false);
  const [openNormalCall, setOpenNormalCall] = useState(false);
  const [openSearchChat, setOpenSearchChat] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  // Handle dialogs
  const handleOpenVideoCall = () => setOpenVideoCall(true);
  const handleCloseVideoCall = () => setOpenVideoCall(false);
  const handleOpenNormalCall = () => setOpenNormalCall(true);
  const handleCloseNormalCall = () => setOpenNormalCall(false);
  const handleOpenSearchChat = () => setOpenSearchChat(true);
  const handleCloseSearchChat = () => setOpenSearchChat(false);

  // Handle menu
  const handleOpenMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  // Handle delete chat
  const handleDeleteClick = () => {
    handleCloseMenu();
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    setDeleteDialogOpen(false);
    if (onDeleteChat) {
      onDeleteChat(chat._id);
    }
  };

  // 1-to-1 private chat: find the other user
  const otherUser = chat?.participants?.find(u => u._id !== currentUser._id);

  const chatName = otherUser?.username || "Unknown User";
  const chatAvatar = otherUser?.avatar || "";

  return (
    <>
      <Box
        p={2}
        sx={{
          width: "100%",
          backdropFilter: "blur(12px)",
          background:
            theme.palette.mode === "dark"
              ? "linear-gradient(135deg, rgba(30, 60, 114, 0.95) 0%, rgba(42, 82, 152, 0.98) 100%)"
              : "linear-gradient(135deg, rgba(74, 144, 226, 0.95) 0%, rgba(53, 122, 189, 0.98) 100%)",
          color: "#fff",
          boxShadow:
            theme.palette.mode === "dark"
              ? "0 4px 24px rgba(0, 0, 0, 0.4), 0 2px 12px rgba(74, 144, 226, 0.2)"
              : "0 4px 24px rgba(0, 0, 0, 0.12), 0 2px 12px rgba(0, 0, 0, 0.08)",
          position: "sticky",
          top: 0,
          zIndex: 100,
          borderBottom: `1px solid ${
            theme.palette.mode === "dark"
              ? "rgba(255, 255, 255, 0.08)"
              : "rgba(255, 255, 255, 0.2)"
          }`,
          transition: "all 0.3s ease",
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          {/* Left side */}
          <Stack direction="row" spacing={2} alignItems="center">
            {onBack && (
              <IconButton
                onClick={onBack}
                sx={{
                  color: "#fff",
                  display: { xs: "flex", md: "none" },
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                    transform: "translateX(-2px)",
                  },
                  "&:active": {
                    transform: "scale(0.95)",
                  },
                }}
              >
                <ArrowLeft size={22} weight="bold" />
              </IconButton>
            )}

            {/* Avatar click opens Contact panel */}
            <Box
              sx={{
                position: "relative",
                cursor: "pointer",
                transition: "transform 0.3s ease",
                "&:hover": {
                  transform: "scale(1.05)",
                },
                "&:active": {
                  transform: "scale(0.98)",
                },
              }}
              onClick={() => {
                dispatch(updateSidebarType({ type: "CONTACT", contact: otherUser }));
                dispatch(toggleSidebar());
              }}
            >
              <Avatar
                src={otherUser?.avatar || ""}
                sx={{
                  width: 48,
                  height: 48,
                  border: "3px solid rgba(255, 255, 255, 0.9)",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
                }}
              />
              {/* Online indicator (optional) */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 2,
                  right: 2,
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: "#4caf50",
                  border: "2px solid #fff",
                  boxShadow: "0 0 8px rgba(76, 175, 80, 0.6)",
                }}
              />
            </Box>

            <Stack spacing={0.2}>
              <Tooltip title={chatName} arrow placement="bottom-start">
                <Typography
                  variant="subtitle2"
                  sx={{
                    color: "#fff",
                    fontWeight: 700,
                    maxWidth: 200,
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    letterSpacing: "0.3px",
                    textShadow: "0 1px 2px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  {chatName}
                </Typography>
              </Tooltip>
              <Typography
                variant="caption"
                sx={{
                  color: "rgba(255, 255, 255, 0.85)",
                  maxWidth: 200,
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                  fontSize: "0.75rem",
                  fontWeight: 400,
                }}
              >
                {otherUser?.about || "No about info"}
              </Typography>
            </Stack>
          </Stack>

          {/* Right buttons */}
          <Stack direction="row" spacing={0.5}>
            {[
            
              { Icon: CaretDown, onClick: handleOpenMenu, tooltip: "More" },
            ].map(({ Icon, onClick, tooltip }, idx) => (
              <Tooltip key={idx} title={tooltip} arrow>
                <IconButton
                  onClick={onClick}
                  sx={{
                    color: "#fff",
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor: "rgba(255, 255, 255, 0.2)",
                      transform: "translateY(-2px)",
                      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
                    },
                    "&:active": {
                      transform: "scale(0.95)",
                    },
                  }}
                >
                  <Icon size={20} weight="bold" />
                </IconButton>
              </Tooltip>
            ))}
          </Stack>
        </Stack>
      </Box>

      {/* More Options Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleCloseMenu}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        PaperProps={{
          sx: {
            mt: 1.5,
            minWidth: 200,
            borderRadius: 2,
            boxShadow:
              theme.palette.mode === "dark"
                ? "0 8px 32px rgba(0, 0, 0, 0.5)"
                : "0 8px 32px rgba(0, 0, 0, 0.15)",
            border: `1px solid ${
              theme.palette.mode === "dark"
                ? "rgba(255, 255, 255, 0.1)"
                : "rgba(0, 0, 0, 0.08)"
            }`,
            backdropFilter: "blur(10px)",
            background:
              theme.palette.mode === "dark"
                ? "rgba(30, 30, 30, 0.95)"
                : "rgba(255, 255, 255, 0.95)",
            overflow: "visible",
            animation: "slideDown 0.2s ease",
            "@keyframes slideDown": {
              "0%": {
                opacity: 0,
                transform: "translateY(-10px) scale(0.95)",
              },
              "100%": {
                opacity: 1,
                transform: "translateY(0) scale(1)",
              },
            },
          },
        }}
      >
        <MenuItem
          onClick={handleDeleteClick}
          sx={{
            borderRadius: 1,
            mx: 0.5,
            transition: "all 0.2s ease",
            "&:hover": {
              backgroundColor:
                theme.palette.mode === "dark"
                  ? "rgba(211, 47, 47, 0.15)"
                  : "rgba(211, 47, 47, 0.08)",
            },
          }}
        >
          <ListItemIcon>
            <Trash size={20} color="#d32f2f" weight="bold" />
          </ListItemIcon>
          <ListItemText
            primary="Delete Chat"
            primaryTypographyProps={{
              color: "#d32f2f",
              fontWeight: 600,
              fontSize: "0.9rem",
            }}
          />
        </MenuItem>
      </Menu>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        PaperProps={{
          sx: {
            borderRadius: 3,
            minWidth: 350,
            boxShadow:
              theme.palette.mode === "dark"
                ? "0 12px 48px rgba(0, 0, 0, 0.5)"
                : "0 12px 48px rgba(0, 0, 0, 0.15)",
            backdropFilter: "blur(10px)",
            border: `1px solid ${
              theme.palette.mode === "dark"
                ? "rgba(255, 255, 255, 0.1)"
                : "rgba(0, 0, 0, 0.08)"
            }`,
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: 700,
            fontSize: "1.25rem",
            pb: 1,
          }}
        >
          Delete Chat with {chatName}?
        </DialogTitle>
        <DialogContent>
          <DialogContentText
            sx={{
              color: theme.palette.text.secondary,
              fontSize: "0.95rem",
              lineHeight: 1.6,
            }}
          >
            Are you sure you want to delete all messages in this chat? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 2.5, pt: 1, gap: 1 }}>
          <Button
            onClick={() => setDeleteDialogOpen(false)}
            sx={{
              color: theme.palette.text.secondary,
              textTransform: "none",
              fontWeight: 600,
              px: 3,
              borderRadius: 2,
              transition: "all 0.2s ease",
              "&:hover": {
                backgroundColor:
                  theme.palette.mode === "dark"
                    ? "rgba(255, 255, 255, 0.08)"
                    : "rgba(0, 0, 0, 0.04)",
              },
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirmDelete}
            color="error"
            variant="contained"
            sx={{
              textTransform: "none",
              fontWeight: 700,
              px: 3,
              borderRadius: 2,
              boxShadow: "0 4px 12px rgba(211, 47, 47, 0.3)",
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 6px 16px rgba(211, 47, 47, 0.4)",
                transform: "translateY(-1px)",
              },
              "&:active": {
                transform: "translateY(0)",
              },
            }}
          >
            Delete Chat
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dialogs */}
      {openVideoCall && <VideoCallDialog open={openVideoCall} onClose={handleCloseVideoCall} />}
      {openNormalCall && <Normal_CallDialog open={openNormalCall} onClose={handleCloseNormalCall} />}
      {openSearchChat && <SearchChatDialog open={openSearchChat} onClose={handleCloseSearchChat} />}
    </>
  );
};

export default Header;
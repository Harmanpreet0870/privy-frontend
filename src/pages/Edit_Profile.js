import React, { useState, useEffect } from "react";
import {
  Dialog, DialogTitle, DialogContent, TextField, IconButton,
  Button, Box, Grid, Avatar, Collapse, Typography, Fade, Zoom
} from "@mui/material";
import { styled, alpha, useTheme } from "@mui/material/styles";
import { X, UserCircle, Pencil, Check } from "phosphor-react";
import axios from "axios";

const StyledDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialog-paper": {
    borderRadius: 24,
    padding: theme.spacing(1),
    background: theme.palette.mode === "light"
      ? `linear-gradient(145deg, ${alpha("#ffffff", 1)}, ${alpha("#f5f7fa", 1)})`
      : `linear-gradient(145deg, ${alpha("#1e1e1e", 1)}, ${alpha("#2a2a2a", 1)})`,
    boxShadow: theme.palette.mode === "light"
      ? "0 20px 60px rgba(0, 0, 0, 0.12)"
      : "0 20px 60px rgba(0, 0, 0, 0.4)",
    overflow: "visible",
  },
}));

const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: theme.spacing(3, 3, 2, 3),
  position: "relative",
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: 0,
    left: theme.spacing(3),
    right: theme.spacing(3),
    height: "1px",
    background: `linear-gradient(90deg, transparent, ${alpha(theme.palette.primary.main, 0.2)}, transparent)`,
  },
}));

const TitleText = styled(Typography)(({ theme }) => ({
  fontSize: "1.5rem",
  fontWeight: 700,
  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.5),
}));

const CloseButton = styled(IconButton)(({ theme }) => ({
  backgroundColor: alpha(theme.palette.error.main, 0.1),
  color: theme.palette.error.main,
  transition: "all 0.2s ease",
  "&:hover": {
    backgroundColor: alpha(theme.palette.error.main, 0.2),
    transform: "rotate(90deg)",
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: 12,
    backgroundColor: alpha(theme.palette.primary.main, 0.02),
    transition: "all 0.3s ease",
    "&:hover": {
      backgroundColor: alpha(theme.palette.primary.main, 0.04),
    },
    "&.Mui-focused": {
      backgroundColor: alpha(theme.palette.primary.main, 0.06),
      "& .MuiOutlinedInput-notchedOutline": {
        borderColor: theme.palette.primary.main,
        borderWidth: "2px",
      },
    },
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: theme.palette.primary.main,
    fontWeight: 600,
  },
}));

const AvatarButton = styled(Button)(({ theme }) => ({
  borderRadius: 12,
  padding: theme.spacing(1.5),
  textTransform: "none",
  fontSize: "0.95rem",
  fontWeight: 600,
  border: `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
  color: theme.palette.primary.main,
  backgroundColor: alpha(theme.palette.primary.main, 0.05),
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: alpha(theme.palette.primary.main, 0.1),
    border: `2px solid ${alpha(theme.palette.primary.main, 0.4)}`,
    transform: "translateY(-2px)",
    boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.2)}`,
  },
}));

const SaveButton = styled(Button)(({ theme }) => ({
  borderRadius: 12,
  padding: theme.spacing(1.5),
  textTransform: "none",
  fontSize: "1rem",
  fontWeight: 700,
  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
  color: "#fff",
  boxShadow: `0 4px 16px ${alpha(theme.palette.primary.main, 0.3)}`,
  transition: "all 0.3s ease",
  "&:hover": {
    background: `linear-gradient(135deg, ${theme.palette.primary.dark}, ${theme.palette.primary.main})`,
    transform: "translateY(-2px)",
    boxShadow: `0 6px 20px ${alpha(theme.palette.primary.main, 0.4)}`,
  },
  "&:active": {
    transform: "translateY(0px)",
  },
}));

const AvatarWrapper = styled(Box)(({ theme, selected }) => ({
  position: "relative",
  cursor: "pointer",
  transition: "all 0.3s ease",
  "&:hover": {
    transform: "scale(1.1)",
  },
  "&::after": selected ? {
    content: '""',
    position: "absolute",
    inset: "-4px",
    borderRadius: "50%",
    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.light})`,
    padding: "3px",
    WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
    WebkitMaskComposite: "xor",
    maskComposite: "exclude",
    animation: "pulse 2s infinite",
  } : {},
  "@keyframes pulse": {
    "0%, 100%": {
      opacity: 1,
    },
    "50%": {
      opacity: 0.5,
    },
  },
}));

const StyledAvatar = styled(Avatar)(({ theme }) => ({
  width: 70,
  height: 70,
  border: `3px solid ${alpha(theme.palette.background.paper, 1)}`,
  boxShadow: `0 4px 12px ${alpha("#000", 0.15)}`,
  transition: "all 0.3s ease",
}));

const CheckmarkBadge = styled(Box)(({ theme }) => ({
  position: "absolute",
  bottom: -4,
  right: -4,
  width: 28,
  height: 28,
  borderRadius: "50%",
  background: `linear-gradient(135deg, ${theme.palette.success.main}, ${theme.palette.success.dark})`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  border: `3px solid ${theme.palette.background.paper}`,
  boxShadow: `0 2px 8px ${alpha(theme.palette.success.main, 0.4)}`,
}));

const SectionLabel = styled(Typography)(({ theme }) => ({
  fontSize: "0.85rem",
  fontWeight: 600,
  color: theme.palette.text.secondary,
  textTransform: "uppercase",
  letterSpacing: "1px",
  marginBottom: theme.spacing(1.5),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
}));

function EditProfileDialog({ open, onClose, user, setUser }) {
  const theme = useTheme();
  const [tempUser, setTempUser] = useState({});
  const [showCartoonPanel, setShowCartoonPanel] = useState(false);
  const [cartoonAvatars, setCartoonAvatars] = useState([]);

  const token = JSON.parse(localStorage.getItem("userInfo"))?.token;

  // Fetch current profile when dialog opens
  useEffect(() => {
    if (!open) return;

    const fetchProfile = async () => {
      try {
        const res = await axios.get("https://privy-backend.onrender.com/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTempUser(res.data);
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      }
    };

    fetchProfile();
  }, [open, token]);

  // Load cartoon avatars
  useEffect(() => {
    const avatars = [
      "https://avataaars.io/?avatarStyle=Transparent&topType=Turban&accessoriesType=Prescription01&hairColor=Black&facialHairType=BeardMedium&clotheType=BlazerShirt&eyeType=Default&eyebrowType=Default&mouthType=Smile&skinColor=Tanned",
      "https://avataaars.io/?avatarStyle=Transparent&topType=Hat&accessoriesType=Wayfarers&hairColor=Red&facialHairType=BeardMedium&clotheType=Hoodie&eyeType=Happy&eyebrowType=Angry&mouthType=Smile&skinColor=Brown",
      "https://avataaars.io/?avatarStyle=Transparent&topType=ShortHairDreads01&accessoriesType=Prescription02&hairColor=BrownDark&facialHairType=MoustacheFancy&clotheType=Overall&eyeType=Wink&eyebrowType=RaisedExcitedNatural&mouthType=Twinkle&skinColor=Pale",
      "https://avataaars.io/?avatarStyle=Transparent&topType=Hijab&accessoriesType=Prescription01&hairColor=BrownDark&facialHairType=MoustacheFancy&clotheType=Hoodie&eyeType=Close&eyebrowType=UnibrowNatural&mouthType=Default&skinColor=DarkBrown",
      "https://avataaars.io/?avatarStyle=Transparent&topType=ShortHairSides&accessoriesType=Round&hairColor=Brown&facialHairType=MoustacheMagnum&clotheType=CollarSweater&eyeType=Close&eyebrowType=AngryNatural&mouthType=Serious&skinColor=Yellow",
      "https://avataaars.io/?avatarStyle=Transparent&topType=ShortHairShaggyMullet&accessoriesType=Kurt&hairColor=SilverGray&facialHairType=MoustacheFancy&clotheType=CollarSweater&eyeType=Side&eyebrowType=AngryNatural&mouthType=ScreamOpen&skinColor=Pale",
      "https://avataaars.io/?avatarStyle=Transparent&topType=LongHairBigHair&accessoriesType=Round&hairColor=Black&facialHairType=Blank&clotheType=Overall&eyeType=Squint&eyebrowType=Default&mouthType=Tongue&skinColor=Light",
      "https://avataaars.io/?avatarStyle=Transparent&topType=LongHairStraight&accessoriesType=Wayfarers&hairColor=Brown&facialHairType=Blank&clotheType=Hoodie&eyeType=Side&eyebrowType=SadConcernedNatural&mouthType=Smile&skinColor=Brown",
      "https://avataaars.io/?avatarStyle=Transparent&topType=LongHairNotTooLong&accessoriesType=Blank&hairColor=Auburn&facialHairType=Blank&clotheType=ShirtScoopNeck&eyeType=Side&eyebrowType=UpDown&mouthType=Serious&skinColor=Light",
      "https://avataaars.io/?avatarStyle=Circle&topType=WinterHat1&accessoriesType=Prescription02&hairColor=Auburn&facialHairType=MoustacheMagnum&clotheType=BlazerShirt&eyeType=Wink&eyebrowType=RaisedExcitedNatural&mouthType=Grimace&skinColor=Brown",
      "https://avataaars.io/?avatarStyle=Transparent&topType=Hat&accessoriesType=Blank&hairColor=Blonde&facialHairType=MoustacheMagnum&clotheType=ShirtCrewNeck&eyeType=Wink&eyebrowType=AngryNatural&mouthType=Smile&skinColor=Pale",
      "https://avataaars.io/?avatarStyle=Transparent&topType=ShortHairShaggyMullet&accessoriesType=Round&hairColor=BrownDark&facialHairType=Blank&clotheType=ShirtScoopNeck&eyeType=Happy&eyebrowType=AngryNatural&mouthType=Default&skinColor=Pale",
    ];
    setCartoonAvatars(avatars);
  }, []);

  const handleSave = async () => {
    try {
      const res = await axios.put(
        "https://privy-backend.onrender.com/api/auth/update",
        {
          username: tempUser.username,
          avatar: tempUser.avatar,
          about: tempUser.about
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setUser(res.data);
      localStorage.setItem("userInfo", JSON.stringify({ ...res.data, token }));
      onClose();
    } catch (err) {
      console.error("Failed to update profile:", err);
    }
  };

  const handleAvatarClick = (avatar) => {
    setTempUser({ ...tempUser, avatar });
  };

  if (!tempUser) return null;

  return (
    <StyledDialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth
      TransitionComponent={Zoom}
      TransitionProps={{ timeout: 400 }}
    >
      <StyledDialogTitle>
        <TitleText>
          <UserCircle size={32} weight="duotone" />
          Edit Profile
        </TitleText>
        <CloseButton onClick={onClose} size="small">
          <X size={20} weight="bold" />
        </CloseButton>
      </StyledDialogTitle>
      
      <DialogContent sx={{ p: 3 }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3, mt: 2 }}>
          {/* Username Field */}
          <Box>
            <SectionLabel>
              <Pencil size={16} weight="duotone" />
              Username
            </SectionLabel>
            <StyledTextField
              fullWidth
              placeholder="Enter your username"
              value={tempUser.username || ""}
              onChange={(e) => setTempUser({ ...tempUser, username: e.target.value })}
            />
          </Box>
          
          {/* About Field */}
          <Box>
            <SectionLabel>
              <Pencil size={16} weight="duotone" />
              About Me
            </SectionLabel>
            <StyledTextField
              fullWidth
              placeholder="Tell us about yourself..."
              value={tempUser.about || ""}
              onChange={(e) => setTempUser({ ...tempUser, about: e.target.value })}
              multiline 
              rows={3}
            />
          </Box>

          {/* Avatar Selection */}
          <Box>
            <SectionLabel>
              <UserCircle size={16} weight="duotone" />
              Profile Avatar
            </SectionLabel>
            <AvatarButton 
              fullWidth
              onClick={() => setShowCartoonPanel(!showCartoonPanel)}
              startIcon={<UserCircle size={20} weight="duotone" />}
            >
              {showCartoonPanel ? "Hide Avatars" : "Choose Avatar"}
            </AvatarButton>
          </Box>

          <Collapse in={showCartoonPanel}>
            <Fade in={showCartoonPanel} timeout={500}>
              <Box
                sx={{
                  p: 2,
                  borderRadius: 3,
                  background: alpha(theme.palette.primary.main, 0.03),
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                }}
              >
                <Grid container spacing={2}>
                  {cartoonAvatars.map((avatar, idx) => (
                    <Grid item key={idx} xs={4} sm={3} display="flex" justifyContent="center">
                      <AvatarWrapper 
                        selected={tempUser.avatar === avatar}
                        onClick={() => handleAvatarClick(avatar)}
                      >
                        <StyledAvatar src={avatar} />
                        {tempUser.avatar === avatar && (
                          <CheckmarkBadge>
                            <Check size={16} weight="bold" color="#fff" />
                          </CheckmarkBadge>
                        )}
                      </AvatarWrapper>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Fade>
          </Collapse>

          {/* Save Button */}
          <SaveButton 
            fullWidth 
            onClick={handleSave}
            startIcon={<Check size={20} weight="bold" />}
          >
            Save Changes
          </SaveButton>
        </Box>
      </DialogContent>
    </StyledDialog>
  );
}

export default EditProfileDialog;
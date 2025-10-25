// src/components/Legal/TermsDialog.jsx
import React, { useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  Box,
  Button,
  Divider,
  IconButton,
  Typography,
  FormControlLabel,
  Switch,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { motion, AnimatePresence } from "framer-motion";

const TermsDialog = ({ open, onClose, onAccept }) => {
  const [accepted, setAccepted] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const scrollRef = useRef(null);

  const sections = [
    {
      id: "acceptance",
      title: "1. Acceptance of Terms",
      body:
        "By creating an account, accessing, or using Privy, you agree to be bound by these Terms & Conditions and our Privacy Policy.",
    },
    {
      id: "eligibility",
      title: "2. Eligibility",
      body:
        "To use Privy, you must be at least 13 years old (or the minimum age required in your country) and have the legal capacity to enter into a binding agreement.",
    },
    {
      id: "account",
      title: "3. Account Creation & Security",
      body:
        "You must provide accurate information and secure your login credentials. Privy is not responsible for loss due to your failure to secure your account.",
    },
    {
      id: "content",
      title: "4. User Content & Conduct",
      body:
        "You are responsible for all messages, media and content you send or store in Privy. Do not post illegal, abusive or malicious material.",
    },
    {
      id: "privacy",
      title: "5. Privacy and Data Use",
      body:
        "Privy may collect limited data such as username and device info to improve functionality. We do not sell user data.",
    },
    {
      id: "updates",
      title: "6. Updates to Terms",
      body:
        "We may modify these Terms periodically. Continued use after updates constitutes acceptance.",
    },
  ];

  function toggle(id) {
    setExpanded(prev => (prev === id ? null : id));
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el && scrollRef.current) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }

  function handleAccept() {
    if (!accepted) return;
    if (typeof onAccept === "function") onAccept();
    if (typeof onClose === "function") onClose();
  }

  // Permanent dark theme
  const glassBg = "linear-gradient(180deg, rgba(14,16,24,0.56), rgba(18,20,28,0.48))";
  const borderColor = "rgba(255,255,255,0.06)";
  const textColor = "#e6eef8";
  const subText = "rgba(230,238,248,0.8)";

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      PaperProps={{
        sx: {
          background: "transparent",
          boxShadow: "none",
          overflow: "visible",
        },
      }}
      BackdropProps={{
        sx: {
          background: "rgba(15,23,42,0.55)",
          backdropFilter: "blur(4px)",
        },
      }}
    >
      <Box sx={{ mx: 2, position: "relative", top: 0 }}>
        <Box
          sx={{
            mx: "auto",
            borderRadius: 3,
            width: "100%",
            maxWidth: 940,
            background: glassBg,
            border: `1px solid ${borderColor}`,
            boxShadow: "0 8px 30px rgba(2,6,23,0.7), inset 0 1px 0 rgba(255,255,255,0.02)",
            overflow: "hidden",
            backdropFilter: "blur(12px) saturate(120%)",
          }}
        >
          {/* Header */}
          <Box
            sx={{
              px: { xs: 3, md: 5 },
              py: { xs: 3, md: 4 },
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box>
              <Typography sx={{ fontSize: { xs: "1.125rem", md: "1.375rem" }, fontWeight: 800, color: textColor }}>
                Terms & Conditions
              </Typography>
              <Typography sx={{ fontSize: 13, color: subText, mt: 0.5 }}>
                Please review and accept to continue using Privy
              </Typography>
            </Box>
            <IconButton onClick={onClose} aria-label="close" size="large" sx={{ color: textColor }}>
              <CloseIcon />
            </IconButton>
          </Box>

          <Divider sx={{ borderColor: borderColor }} />

          {/* Content */}
          <DialogContent
            dividers
            sx={{
              px: { xs: 3, md: 5 },
              py: { xs: 3, md: 4 },
              height: { xs: "60vh", md: "64vh" },
              overflow: "auto",
              color: textColor,
              "::-webkit-scrollbar": { width: 10 },
              "::-webkit-scrollbar-thumb": {
                background: "linear-gradient(180deg,#6b46c1,#b453f6)",
                borderRadius: 6,
              },
            }}
            ref={scrollRef}
          >
            <Box sx={{ mb: 3 }}>
              <Typography sx={{ fontWeight: 700, fontSize: 18, color: textColor }}>Welcome to Privy</Typography>
              <Typography sx={{ mt: 1, maxWidth: 720, fontSize: 13 }}>
                A private, real-time messaging platform. By using Privy you agree to these Terms & Conditions — please read carefully.
              </Typography>
            </Box>

            {/* Sections */}
            <Box sx={{ display: "grid", gap: 2 }}>
              {sections.map(s => {
                const isOpen = expanded === s.id;
                return (
                  <Box key={s.id} id={s.id} component={motion.div} layout initial={{ opacity: 0.98 }} animate={{ opacity: 1 }} whileHover={{ scale: 1.01 }}
                    sx={{ borderRadius: 2, border: `1px solid ${borderColor}`, overflow: "hidden", background: "rgba(255,255,255,0.02)" }}
                  >
                    <Box onClick={() => toggle(s.id)} sx={{ display: "flex", alignItems: "center", gap: 2, px: 3, py: 2, cursor: "pointer", userSelect: "none" }}>
                      <Box sx={{ minWidth: 44, minHeight: 44, borderRadius: 1.5, display: "grid", placeItems: "center", fontSize: 18, fontWeight: 700, color: "#0b1020", background: "linear-gradient(135deg,#93c5fd,#7c3aed)", boxShadow: "0 6px 18px rgba(124,58,237,0.12)" }}>
                        {s.title.split(".")[0].replace(/\D/g, "")}
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography sx={{ fontWeight: 700, color: textColor }}>{s.title}</Typography>
                        <Typography sx={{ fontSize: 13, color: subText, mt: 0.5 }}>{s.body.slice(0, 120)}{s.body.length > 120 ? "…" : ""}</Typography>
                      </Box>
                      <Typography sx={{ ml: 2, color: subText, fontSize: 14 }}>{isOpen ? "−" : "+"}</Typography>
                    </Box>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.28 }}>
                          <Box sx={{ px: 3, pb: 3, color: subText }}>
                            <Typography sx={{ mt: 1, fontSize: 14, lineHeight: 1.6 }}>{s.body}</Typography>
                            {s.id === "content" && (
                              <Box sx={{ mt: 2, px: 3, py: 1.5, borderRadius: 1.5, background: "rgba(114,106,255,0.08)", fontSize: 12, color: "#e9ecff", display: "inline-block" }}>
                                ⚠️ We may suspend or terminate your account for violations.
                              </Box>
                            )}
                          </Box>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Box>
                );
              })}
            </Box>
          </DialogContent>

          <Divider sx={{ borderColor: borderColor }} />

          {/* Footer */}
          <Box sx={{ px: { xs: 3, md: 5 }, py: 3, display: "flex", gap: 2, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
            <FormControlLabel
              control={<Switch checked={accepted} onChange={e => setAccepted(e.target.checked)} />}
              label="I have read and accept the Terms & Conditions"
              sx={{ ".MuiFormControlLabel-label": { fontSize: 13, color: subText } }}
            />
            <Box sx={{ display: "flex", gap: 2 }}>
              <Button onClick={onClose} variant="outlined" sx={{ borderRadius: 2, textTransform: "none", color: textColor, borderColor: borderColor }}>
                Close
              </Button>
              <Button onClick={handleAccept} disabled={!accepted} variant="contained" sx={{ borderRadius: 2, textTransform: "none", px: 3, background: accepted ? "linear-gradient(90deg,#7c3aed,#60a5fa)" : "linear-gradient(90deg, rgba(124,58,237,0.28), rgba(96,165,250,0.28))" }}>
                Accept & Continue
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Dialog>
  );
};

export default TermsDialog;

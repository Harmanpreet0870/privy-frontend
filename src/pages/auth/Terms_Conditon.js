// src/components/Legal/GlassTermsModal.jsx
import React, { useState, useRef, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Box,
  Button,
  Divider,
  Switch,
  FormControlLabel,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { motion, AnimatePresence } from "framer-motion";

/**
 * GlassTermsModal
 *
 * Props:
 *  - open (bool)        : whether modal is open
 *  - onClose (func)     : close handler
 *  - onAccept (func)    : called after Accept is clicked
 *  - compact (bool)     : pass to inner terms component if used
 *  - darkMode (bool)    : start in dark glass mode (default false)
 *
 * This component renders a centered glass card modal. Replace the `sections` array
 * or the body text with your canonical terms if desired.
 */
export default function GlassTermsModal({
  open,
  onClose,
  onAccept,
  compact = true,
  darkMode = false,
}) {
  const [accepted, setAccepted] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [isDark, setIsDark] = useState(darkMode);
  const scrollRef = useRef(null);

  useEffect(() => {
    setIsDark(darkMode);
  }, [darkMode]);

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
        'You are responsible for all messages, media and content you send or store in Privy. Do not post illegal, abusive or malicious material.',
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
      body: "We may modify these Terms periodically. Continued use after updates constitutes acceptance.",
    },
  ];

  function toggle(id) {
    setExpanded((prev) => (prev === id ? null : id));
    // small delay for scrollIntoView when content shows up
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el && scrollRef.current) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 80);
  }

  function handleAccept() {
    if (!accepted) return;
    if (typeof onAccept === "function") onAccept();
    // give caller chance to close; we also close by default
    if (typeof onClose === "function") onClose();
  }

  // theme styles
  const glassBg = isDark
    ? "linear-gradient(180deg, rgba(14,16,24,0.56), rgba(18,20,28,0.48))"
    : "linear-gradient(180deg, rgba(255,255,255,0.78), rgba(255,255,255,0.64))";

  const borderColor = isDark ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.06)";
  const textColor = isDark ? "#e6eef8" : "#0f172a";
  const subText = isDark ? "rgba(230,238,248,0.8)" : "rgba(15,23,42,0.7)";

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      aria-labelledby="privy-terms-title"
      PaperProps={{
        sx: {
          background: "transparent",
          boxShadow: "none",
          overflow: "visible",
        },
      }}
      BackdropProps={{
        sx: {
          background:
            "radial-gradient(ellipse at center, rgba(99,102,241,0.12) 0%, rgba(16,24,40,0.6) 60%)",
          backdropFilter: "blur(8px)",
        },
      }}
    >
      {/* Centered glass card */}
      <Box
        sx={{
          mx: 2,
          position: "relative",
          top: 0,
        }}
      >
        <Box
          sx={{
            mx: "auto",
            borderRadius: 3,
            width: "100%",
            maxWidth: 940,
            background: glassBg,
            border: `1px solid ${borderColor}`,
            boxShadow:
              isDark
                ? "0 8px 30px rgba(2,6,23,0.7), inset 0 1px 0 rgba(255,255,255,0.02)"
                : "0 12px 40px rgba(11,15,35,0.06), inset 0 1px 0 rgba(255,255,255,0.6)",
            overflow: "hidden",
            backdropFilter: "blur(12px) saturate(120%)",
          }}
        >
          {/* title area with small controls */}
          <Box
            sx={{
              px: { xs: 3, md: 5 },
              py: { xs: 3, md: 4 },
              display: "flex",
              alignItems: "center",
              gap: 2,
              justifyContent: "space-between",
            }}
          >
            <Box>
              <Box
                id="privy-terms-title"
                sx={{
                  fontSize: { xs: "1.125rem", md: "1.375rem" },
                  fontWeight: 800,
                  color: textColor,
                  letterSpacing: "-0.01em",
                }}
              >
                Terms & Conditions
              </Box>
              <Box sx={{ fontSize: 13, color: subText, mt: 0.5 }}>
                Please review and accept to continue using Privy
              </Box>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={isDark}
                    onChange={(e) => setIsDark(e.target.checked)}
                    size="small"
                    color="primary"
                  />
                }
                label={isDark ? "Dark glass" : "Light glass"}
                sx={{
                  ".MuiFormControlLabel-label": {
                    fontSize: 13,
                    color: subText,
                  },
                }}
              />

              <IconButton
                onClick={onClose}
                aria-label="close"
                size="large"
                sx={{
                  bgcolor: isDark ? "rgba(255,255,255,0.04)" : "rgba(15,23,42,0.04)",
                  color: textColor,
                  borderRadius: 2,
                  ml: 1,
                  "&:hover": {
                    transform: "rotate(12deg)",
                    bgcolor: isDark ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.06)",
                  },
                }}
              >
                <CloseIcon />
              </IconButton>
            </Box>
          </Box>

          <Divider sx={{ borderColor: borderColor }} />

          {/* content area */}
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
                background: isDark ? "linear-gradient(180deg,#6b46c1,#b453f6)" : "linear-gradient(180deg,#60a5fa,#7c3aed)",
                borderRadius: 6,
              },
            }}
            ref={scrollRef}
          >
            {/* subtle hero intro */}
            <Box sx={{ mb: 3, color: subText }}>
              <Box sx={{ fontWeight: 700, fontSize: 18, color: textColor }}>
                Welcome to Privy
              </Box>
              <Box sx={{ mt: 1, maxWidth: 720, fontSize: 13 }}>{/* short desc */}
                A private, real-time messaging platform. By using Privy you agree to these Terms & Conditions — please read carefully.
              </Box>
            </Box>

            {/* Sections list */}
            <Box sx={{ display: "grid", gap: 2 }}>
              {sections.map((s) => {
                const isOpen = expanded === s.id;
                return (
                  <Box
                    key={s.id}
                    id={s.id}
                    component={motion.div}
                    layout
                    initial={{ opacity: 0.98 }}
                    animate={{ opacity: 1 }}
                    whileHover={{ scale: 1.01 }}
                    sx={{
                      borderRadius: 2,
                      border: `1px solid ${borderColor}`,
                      overflow: "hidden",
                      background: isDark ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.02)",
                    }}
                  >
                    <Box
                      onClick={() => toggle(s.id)}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                        px: 3,
                        py: 2,
                        cursor: "pointer",
                        userSelect: "none",
                      }}
                    >
                      <Box
                        sx={{
                          minWidth: 44,
                          minHeight: 44,
                          borderRadius: 1.5,
                          display: "grid",
                          placeItems: "center",
                          fontSize: 18,
                          fontWeight: 700,
                          color: isDark ? "#0b1020" : "#ffffff",
                          background: isDark
                            ? "linear-gradient(135deg,#93c5fd,#7c3aed)"
                            : "linear-gradient(135deg,#7c3aed,#60a5fa)",
                          boxShadow: "0 6px 18px rgba(124,58,237,0.12)",
                        }}
                      >
                        {s.title.split(".")[0].replace(/\D/g, "")}
                      </Box>

                      <Box sx={{ flex: 1 }}>
                        <Box sx={{ fontWeight: 700, color: textColor }}>{s.title}</Box>
                        <Box sx={{ fontSize: 13, color: subText, mt: 0.5 }}>
                          {s.body.slice(0, 120)}{s.body.length > 120 ? "…" : ""}
                        </Box>
                      </Box>

                      <Box sx={{ ml: 2, color: subText, fontSize: 14 }}>
                        {isOpen ? "−" : "+"}
                      </Box>
                    </Box>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28 }}
                        >
                          <Box sx={{ px: 3, pb: 3, color: subText }}>
                            <Box sx={{ mt: 1, fontSize: 14, lineHeight: 1.6 }}>
                              {s.body}
                            </Box>

                            {/* small contextual note for a particular section */}
                            {s.id === "content" && (
                              <Box
                                sx={{
                                  mt: 2,
                                  px: 3,
                                  py: 1.5,
                                  borderRadius: 1.5,
                                  background: isDark ? "rgba(114,106,255,0.08)" : "rgba(99,102,241,0.06)",
                                  fontSize: 12,
                                  color: isDark ? "#e9ecff" : "#111827",
                                  display: "inline-block",
                                }}
                              >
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

          {/* footer actions */}
          <Box
            sx={{
              px: { xs: 3, md: 5 },
              py: 3,
              display: "flex",
              gap: 2,
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
            }}
          >
            <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
              <label style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <input
                  type="checkbox"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  style={{
                    width: 18,
                    height: 18,
                    accentColor: isDark ? "#7c3aed" : "#2563eb",
                    borderRadius: 6,
                    cursor: "pointer",
                  }}
                />
                <span style={{ color: subText, fontSize: 13 }}>
                  I have read and accept the Terms & Conditions
                </span>
              </label>

              <Button
                variant="outlined"
                onClick={() => {
                  // copy full text
                  if (!scrollRef.current) return;
                  const t = scrollRef.current.innerText;
                  navigator.clipboard.writeText(t);
                }}
                sx={{
                  ml: 1,
                  borderRadius: 2,
                  textTransform: "none",
                  color: textColor,
                  borderColor: borderColor,
                }}
              >
                📋 Copy
              </Button>
            </Box>

            <Box sx={{ display: "flex", gap: 2 }}>
              <Button
                onClick={onClose}
                variant="text"
                sx={{
                  textTransform: "none",
                  color: subText,
                }}
              >
                Close
              </Button>

              <Button
                onClick={handleAccept}
                disabled={!accepted}
                variant="contained"
                sx={{
                  textTransform: "none",
                  borderRadius: 2,
                  px: 3,
                  background: accepted
                    ? "linear-gradient(90deg,#7c3aed,#60a5fa)"
                    : "linear-gradient(90deg, rgba(124,58,237,0.28), rgba(96,165,250,0.28))",
                  boxShadow: accepted ? "0 8px 30px rgba(96,165,250,0.18)" : "none",
                }}
              >
                Accept & Continue
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Dialog>
  );
}

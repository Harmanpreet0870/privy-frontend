import { Box, Stack, Typography, Link as MuiLink, Snackbar, Alert, Portal, useMediaQuery } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../../assets/logo.png";
import LoginForm from "./LoginForm";
import { useTheme } from "@mui/material/styles";
import TermsDialog from "../../components/legal/TermsDialog";


const Login = () => {
  const location = useLocation();
  const [showLogoutMsg, setShowLogoutMsg] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
const [openTerms, setOpenTerms] = useState(false);
  useEffect(() => {
    if (location.state?.fromLogout) setShowLogoutMsg(true);
  }, [location]);

  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        px: { xs: 2, sm: 0 },
        py: { xs: 2, sm: 5 },
        boxSizing: "border-box",
      }}
    >
      {/* Logo */}
      <Box
        sx={{
          width: isMobile ? "35%" : "50%",
          maxWidth: 150,
          height: "auto",
          mb: 2,
          mt: isMobile ? 1 : 0,
        }}
      >
        <img src={Logo} alt="Logo" style={{ width: "100%", height: "auto" }} />
      </Box>

      {/* Title */}
      <Typography
        variant="h4"
        sx={{
          fontFamily: "monospace",
          fontWeight: "bold",
          color: "#0a0a0aff",
          textAlign: "center",
          fontSize: { xs: "1.5rem", sm: "2rem" },
          mb: 2,
        }}
      >
        Login to Privy
      </Typography>

      {/* New user link */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1}
        mb={3}
        alignItems="center"
        textAlign="center"
      >
        <Typography variant="body1" sx={{ color: "#030303ff" }}>
          New user?
        </Typography>
        <MuiLink
          component={Link}
          to="/signup"
          underline="hover"
          sx={{ fontWeight: "bold" }}
        >
          Create an account
        </MuiLink>
      </Stack>

      {/* Login form */}
      <Box sx={{ width: "100%", maxWidth: { xs: 350, sm: 400 }, mb: 3 }}>
        <LoginForm />
        <Typography
                  component="div"
                  sx={{
                    color: "text.secondary",
                    typography: "caption",
                    mt: 3,
                    textAlign: "center",
                    px: 2,
                  }}
                >
                  By signing up, you agree to
                  <MuiLink
                    component="button"
                    onClick={() => setOpenTerms(true)} // ✅ open dialog
                    sx={{ ml: 0.5, cursor: "pointer", fontWeight: "bold" }}
                  >
                    Terms of Service & Privacy Policy
                  </MuiLink>
                </Typography>
                 <TermsDialog open={openTerms} onClose={() => setOpenTerms(false)} />
      </Box>

      {/* Logout message */}
      <Portal>
        <Box
          sx={{
            position: "fixed",
            top: 16,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9999,
            width: "auto",
          }}
        >
          <Snackbar
            open={showLogoutMsg}
            autoHideDuration={4000}
            onClose={() => setShowLogoutMsg(false)}
            anchorOrigin={{ vertical: "top", horizontal: "center" }}
          >
            <Alert severity="info" sx={{ width: { xs: "70vw", sm: "25vh" } }}>
              You are logged out
            </Alert>
          </Snackbar>
          
        </Box>
      </Portal>
    </Box>
  );
};

export default Login;
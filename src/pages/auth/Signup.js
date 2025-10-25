import { Box, Stack, Typography, Link as MuiLink, useMediaQuery } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import RegisterForm from "./RegisterForm";
import Logo from "../../assets/logo.png";
import { useTheme } from "@mui/material/styles";
import TermsDialog from "../../components/legal/TermsDialog";
import { useState } from "react";

const Signup = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [openTerms, setOpenTerms] = useState(false);

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        px: { xs: 2, sm: 0 },
        py: { xs: 2, sm: 0 },
        boxSizing: "border-box",
      }}
    >
      {/* Logo */}
      <Box
        sx={{
          flexShrink: 0,
          width: isMobile ? "30%" : "50%",
          maxWidth: 150,
          mb: 2,
          mt: isMobile ? 15 : 0,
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
        Sign Up
      </Typography>

      {/* Already have account */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1}
        mb={3}
        alignItems="center"
        textAlign="center"
      >
        <Typography variant="body1" sx={{ color: "#030303ff" }}>
          Already have an account?
        </Typography>
        <MuiLink
          component={Link}
          to="/login"
          underline="hover"
          sx={{ fontWeight: "bold" }}
        >
          Sign in
        </MuiLink>
      </Stack>

      {/* Form */}
      <Box sx={{ width: "100%", maxWidth: { xs: 350, sm: 400 }, mb: 3 }}>
        <RegisterForm />
      </Box>

      {/* Terms */}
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
          onClick={() => setOpenTerms(true)}
          sx={{ ml: 0.5, cursor: "pointer", fontWeight: "bold" }}
        >
          Terms of Service & Privacy Policy
        </MuiLink>
      </Typography>
      
      <TermsDialog open={openTerms} onClose={() => setOpenTerms(false)} />
    </Box>
  );
};

export default Signup;
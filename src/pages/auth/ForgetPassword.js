import React, { useState } from "react";
import {
  Box,
  Stack,
  Typography,
  Button,
  Link as MuiLink,
  Paper,
  Alert,
  CircularProgress,
  Fade,
  Zoom,
  IconButton,
} from "@mui/material";
import { Link } from "react-router-dom";
import { ArrowLeft, Envelope, CheckCircle, PaperPlaneTilt } from "phosphor-react";
import Logo from "../../assets/logo.png";
import * as Yup from "yup";
import { useForm, FormProvider } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import RHFText from "../../components/hook.form/RHFText";
import axios from "axios";

const ForgetPassword = () => {
  const [emailSent, setEmailSent] = useState(false);
  const [sentEmail, setSentEmail] = useState("");

  // Validation schema
  const ForgetSchema = Yup.object().shape({
    email: Yup.string()
      .email("Enter a valid email")
      .required("Email is required"),
  });

  const methods = useForm({
    resolver: yupResolver(ForgetSchema),
    defaultValues: { email: "" },
  });

  const {
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
    reset,
  } = methods;

  const onSubmit = async (data) => {
    try {
      // Replace with your actual API endpoint
      const response = await axios.post(
        "https://privy-backend.onrender.com/api/auth/forgot-password",
        { email: data.email }
      );

      console.log("Reset link sent to:", data.email);
      setSentEmail(data.email);
      setEmailSent(true);
      reset();
    } catch (error) {
      console.error("Error:", error);
      setError("afterSubmit", {
        message: error.response?.data?.message || "Failed to send reset link. Please try again.",
      });
    }
  };

  const handleSendAgain = () => {
    setEmailSent(false);
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
        px: 2,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Floating Background Elements */}
      <Box
        sx={{
          position: "absolute",
          top: "-10%",
          left: "-5%",
          width: "40%",
          height: "40%",
          background: "radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(80px)",
          animation: "float 8s ease-in-out infinite",
          "@keyframes float": {
            "0%,100%": { transform: "translate(0, 0)" },
            "50%": { transform: "translate(50px, 50px)" },
          },
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "-10%",
          right: "-5%",
          width: "40%",
          height: "40%",
          background: "radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(80px)",
          animation: "float 10s ease-in-out infinite reverse",
        }}
      />

      <Zoom in timeout={500}>
        <Paper
          elevation={24}
          sx={{
            p: { xs: 4, sm: 6 },
            borderRadius: 5,
            width: "100%",
            maxWidth: 500,
            textAlign: "center",
            background: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Back Button */}
    
          {!emailSent ? (
            <Fade in timeout={600}>
              <Box>
                {/* Logo with Animation */}
                <Box
                  mb={3}
                  sx={{
                    animation: "pulse 2s ease-in-out infinite",
                    "@keyframes pulse": {
                      "0%, 100%": { transform: "scale(1)" },
                      "50%": { transform: "scale(1.05)" },
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 120,
                      height: 120,
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto",
                      boxShadow: "0 8px 32px rgba(102, 126, 234, 0.4)",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={Logo}
                      alt="Logo"
                      style={{ width: "70%", height: "70%", objectFit: "contain" }}
                    />
                  </Box>
                </Box>

                {/* Icon */}
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 24px",
                    boxShadow: "0 8px 24px rgba(102, 126, 234, 0.3)",
                  }}
                >
                  <Envelope size={40} color="#fff" weight="bold" />
                </Box>

                {/* Heading */}
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    color: "#1a1a1a",
                    mb: 1.5,
                    letterSpacing: "-0.5px",
                  }}
                >
                  Forgot Password?
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: "#666",
                    mb: 4,
                    lineHeight: 1.6,
                  }}
                >
                  No worries! Enter your email address and we'll send you a link to reset your password.
                </Typography>

                <FormProvider {...methods}>
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <Stack spacing={3}>
                      {!!errors.afterSubmit && (
                        <Alert
                          severity="error"
                          sx={{
                            borderRadius: 2,
                            "& .MuiAlert-message": {
                              width: "100%",
                            },
                          }}
                        >
                          {errors.afterSubmit.message}
                        </Alert>
                      )}

                      {/* Email Input */}
                      <RHFText
                        name="email"
                        label="Email address"
                        fullWidth
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: 2,
                            fontSize: 16,
                            "&:hover fieldset": {
                              borderColor: "#667eea",
                            },
                            "&.Mui-focused fieldset": {
                              borderColor: "#667eea",
                              borderWidth: "2px",
                            },
                          },
                          "& .MuiInputBase-root": {
                            height: 56,
                          },
                        }}
                      />

                      {/* Submit Button */}
                      <Button
                        fullWidth
                        size="large"
                        type="submit"
                        variant="contained"
                        disabled={isSubmitting}
                        startIcon={
                          isSubmitting ? (
                            <CircularProgress size={20} color="inherit" />
                          ) : (
                            <PaperPlaneTilt size={22} weight="bold" />
                          )
                        }
                        sx={{
                          py: 1.8,
                          fontSize: 16,
                          fontWeight: 600,
                          borderRadius: 2,
                          textTransform: "none",
                          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                          boxShadow: "0 4px 20px rgba(102, 126, 234, 0.4)",
                          "&:hover": {
                            background: "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                            boxShadow: "0 6px 25px rgba(102, 126, 234, 0.5)",
                            transform: "translateY(-2px)",
                          },
                          "&:disabled": {
                            background: "rgba(102, 126, 234, 0.5)",
                            color: "#fff",
                          },
                          transition: "all 0.3s",
                        }}
                      >
                        {isSubmitting ? "Sending..." : "Send Reset Link"}
                      </Button>

                      {/* Back to Login */}
                      <MuiLink
                        component={Link}
                        to="/login"
                        underline="none"
                        sx={{
                          mt: 2,
                          display: "block",
                          fontWeight: 600,
                          color: "#667eea",
                          fontSize: 15,
                          "&:hover": {
                            color: "#764ba2",
                          },
                          transition: "color 0.3s",
                        }}
                      >
                        ← Back to Login
                      </MuiLink>
                    </Stack>
                  </form>
                </FormProvider>
              </Box>
            </Fade>
          ) : (
            <Fade in timeout={600}>
              <Box>
                {/* Success Icon */}
                <Box
                  sx={{
                    width: 100,
                    height: 100,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 24px",
                    boxShadow: "0 8px 32px rgba(16, 185, 129, 0.4)",
                    animation: "scaleIn 0.5s ease-out",
                    "@keyframes scaleIn": {
                      "0%": { transform: "scale(0)" },
                      "50%": { transform: "scale(1.1)" },
                      "100%": { transform: "scale(1)" },
                    },
                  }}
                >
                  <CheckCircle size={60} color="#fff" weight="bold" />
                </Box>

                {/* Success Message */}
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    color: "#1a1a1a",
                    mb: 2,
                    letterSpacing: "-0.5px",
                  }}
                >
                  Check Your Email!
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: "#666",
                    mb: 1,
                    lineHeight: 1.6,
                  }}
                >
                  We've sent a password reset link to:
                </Typography>

                <Typography
                  variant="h6"
                  sx={{
                    color: "#667eea",
                    fontWeight: 600,
                    mb: 3,
                  }}
                >
                  {sentEmail}
                </Typography>

                <Alert
                  severity="info"
                  sx={{
                    borderRadius: 2,
                    mb: 3,
                    textAlign: "left",
                    "& .MuiAlert-message": {
                      width: "100%",
                    },
                  }}
                >
                  <Typography variant="body2">
                    <strong>Note:</strong> If you don't see the email, check your spam folder.
                  </Typography>
                </Alert>

                <Stack spacing={2}>
                  <Button
                    fullWidth
                    size="large"
                    variant="contained"
                    onClick={handleSendAgain}
                    sx={{
                      py: 1.8,
                      fontSize: 16,
                      fontWeight: 600,
                      borderRadius: 2,
                      textTransform: "none",
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      boxShadow: "0 4px 20px rgba(102, 126, 234, 0.4)",
                      "&:hover": {
                        background: "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                        boxShadow: "0 6px 25px rgba(102, 126, 234, 0.5)",
                        transform: "translateY(-2px)",
                      },
                      transition: "all 0.3s",
                    }}
                  >
                    Send Again
                  </Button>

                  <Button
                    fullWidth
                    size="large"
                    variant="outlined"
                    component={Link}
                    to="/login"
                    sx={{
                      py: 1.8,
                      fontSize: 16,
                      fontWeight: 600,
                      borderRadius: 2,
                      textTransform: "none",
                      borderColor: "#667eea",
                      color: "#667eea",
                      borderWidth: 2,
                      "&:hover": {
                        borderWidth: 2,
                        borderColor: "#764ba2",
                        color: "#764ba2",
                        background: "rgba(102, 126, 234, 0.05)",
                        transform: "translateY(-2px)",
                      },
                      transition: "all 0.3s",
                    }}
                  >
                    Back to Login
                  </Button>
                </Stack>
              </Box>
            </Fade>
          )}
        </Paper>
      </Zoom>
    </Box>
  );
};

export default ForgetPassword;
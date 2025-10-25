import React from "react";
import { Box, Stack, Typography, Button, Link as MuiLink, Paper } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../../assets/logo.png";
import * as Yup from "yup";
import { useForm, FormProvider } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import RHFText from "../../components/hook.form/RHFText";

const ResetPassword = () => {
  const navigate = useNavigate();

  // Validation schema
  const ResetSchema = Yup.object().shape({
    newPassword: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("New password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("newPassword"), null], "Passwords must match")
      .required("Confirm password is required"),
  });

  const methods = useForm({
    resolver: yupResolver(ResetSchema),
    defaultValues: { newPassword: "", confirmPassword: "" },
  });

  const { handleSubmit, formState: { errors, isSubmitting }, reset, setError } = methods;

  const onSubmit = async (data) => {
    try {
      console.log("Password reset:", data.newPassword);
      alert("Password reset successfully!");
      reset();
      navigate("/"); // Redirect to login page
    } catch (error) {
      setError("afterSubmit", { message: error.message });
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        px: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 5,
          borderRadius: 3,
          width: "100%",
          maxWidth: 450,
          textAlign: "center",
          backgroundColor: "#ffffff",
        }}
      >
        {/* Logo */}
        <Box mb={3}>
          <img
            src={Logo}
            alt="Logo"
            style={{ width: "40%", height: "auto", maxHeight: 150 }}
          />
        </Box>

        {/* Heading */}
        <Typography
          variant="h4"
          sx={{
            fontFamily: "monospace",
            fontWeight: "bold",
            color: "#0a0a0aff",
            mb: 2,
          }}
        >
          Reset Your Password
        </Typography>

        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={3}>
              {!!errors.afterSubmit && (
                <p style={{ color: "red", fontSize: "14px", marginTop: "10px" }}>
                  {errors.afterSubmit.message}
                </p>
              )}

              {/* New Password */}
              <RHFText
                name="newPassword"
                label="New Password"
                type="password"
                fullWidth
                sx={{
                  "& .MuiInputBase-root": {
                    height: 55,
                    fontSize: 16,
                  },
                }}
              />

              {/* Confirm Password */}
              <RHFText
                name="confirmPassword"
                label="Confirm Password"
                type="password"
                fullWidth
                sx={{
                  "& .MuiInputBase-root": {
                    height: 55,
                    fontSize: 16,
                  },
                }}
              />

              {/* Submit Button */}
              <Button
                fullWidth
                color="primary"
                size="large"
                type="submit"
                variant="contained"
                sx={{ py: 1.8, fontSize: 16 }}
                disabled={isSubmitting}
              >
                Reset Password
              </Button>

              {/* Back to Login */}
              <MuiLink
                component={Link}
                to="/"
                underline="hover"
                sx={{ mt: 1, display: "block", fontWeight: "bold" }}
              >
                Back to Login
              </MuiLink>
            </Stack>
          </form>
        </FormProvider>
      </Paper>
    </Box>
  );
};

export default ResetPassword;

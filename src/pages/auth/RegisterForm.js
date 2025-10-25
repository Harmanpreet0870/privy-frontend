import React from "react";
import { useForm, FormProvider } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { Stack, Button } from "@mui/material";
import RHFText from "../../components/hook.form/RHFText";
import { registerUser } from "../../api/api";
import { useNavigate } from "react-router-dom";
import TermsDialog from "../../components/legal/TermsDialog";
import { useState } from "react";
import { Link as MuiLink, Typography } from "@mui/material";
const RegisterForm = () => {
  const navigate = useNavigate();
const [openTerms, setOpenTerms] = useState(false);
  const RegisterSchema = Yup.object().shape({
    firstName: Yup.string().required("First name is required"),
    lastName: Yup.string().required("Last name is required"),
    userName: Yup.string().required("Username is required"),
    email: Yup.string()
      .email("Email must be a valid email address")
      .required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  const methods = useForm({
    resolver: yupResolver(RegisterSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      userName: "",
      email: "",
      password: "",
    },
  });

  const { handleSubmit, formState: { errors }, reset, setError } = methods;

  const onSubmit = async (data) => {
    try {
      const fullName = `${data.firstName} ${data.lastName}`; // combine names

      const response = await registerUser({
        name: fullName,
        username: data.userName, // send username separately
        email: data.email,
        password: data.password,
      });

      const user = response.data;
      localStorage.setItem("userInfo", JSON.stringify(user)); // store user object
      alert(`Registration successful! Your unique ID: ${user.uniqueId}`);
      navigate("/login");

    } catch (error) {
      console.log("Registration Error:", error.response?.data || error.message);
      reset();
      setError("afterSubmit", {
        message: error.response?.data?.message || "Registration failed",
      });
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={3}>
          {!!errors.afterSubmit && (
            <p style={{ color: "red", fontSize: "14px" }}>
              {errors.afterSubmit.message}
            </p>
          )}

          <Stack direction={{ xs: "column", sm: "row" }} spacing={{ xs: 1, sm: 2 }}>
            <RHFText name="firstName" label="First name" />
            <RHFText name="lastName" label="Last name" />
          </Stack>

          <RHFText name="userName" label="Username" />
          <RHFText name="email" label="Email" />
          <RHFText name="password" label="Password" type="password" />

          <Button type="submit" variant="contained" color="primary">
            Register
          </Button>
            
        </Stack>
      </form>
    </FormProvider>
  );
};

export default RegisterForm;

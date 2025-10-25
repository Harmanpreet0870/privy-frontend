import React from "react";
import FormProviderWrapper from "../../components/hook.form/formProvider";
import * as Yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Link, Stack } from "@mui/material";
import RHFText from "../../components/hook.form/RHFText";
import ForgetPassword from "./ForgetPassword";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../api/api";

const LoginForm = () => {
  const [openForgetPassword, setOpenForgetPassword] = React.useState(false);
  const navigate = useNavigate();

  const LoginSchema = Yup.object().shape({
    email: Yup.string()
      .email("Email must be a valid email address")
      .required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  const methods = useForm({
    resolver: yupResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { handleSubmit, formState: { errors, isSubmitting }, reset, setError } = methods;

  const onSubmit = async (data) => {
    try {
      const response = await loginUser({
        email: data.email,
        password: data.password,
      });

      const user = response.data;
      localStorage.setItem("userInfo", JSON.stringify(user)); // store user object including username & uniqueId
      navigate("/app"); // redirect to main app

    } catch (error) {
      reset();
      setError("afterSubmit", {
        message: error.response?.data?.message || "Login failed",
      });
    }
  };

  return (
    <>
      {openForgetPassword ? (
        <ForgetPassword setOpenForgetPassword={setOpenForgetPassword} />
      ) : (
        <FormProviderWrapper methods={methods} onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={3}>
            {!!errors.afterSubmit && (
              <p style={{ color: "red", fontSize: "14px", marginTop: "10px" }}>
                {errors.afterSubmit.message}
              </p>
            )}

            <RHFText
              name="email"
              label="Email address"
              fullWidth
              sx={{ "& .MuiInputBase-root": { height: 55, fontSize: 16 } }}
            />

            <RHFText
              name="password"
              isPassword={true}
              label="Password"
              fullWidth
              sx={{ "& .MuiInputBase-root": { height: 55, fontSize: 16 } }}
            />

            <Stack alignItems="flex-end" sx={{ my: 1 }}>
              <Link
                onClick={() => navigate("/forget-password")}
                variant="body2"
                underline="always"
                sx={{ cursor: "pointer" }}
              >
                Forget password?
              </Link>
            </Stack>

            <Button
              fullWidth
              color="primary"
              size="large"
              type="submit"
              variant="contained"
              sx={{ py: 1.8, fontSize: 16 }}
              disabled={isSubmitting}
            >
              Login
            </Button>
          </Stack>
        </FormProviderWrapper>
      )}
    </>
  );
};

export default LoginForm;

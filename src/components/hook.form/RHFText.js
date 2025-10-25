import React, { useState } from "react";
import { TextField, IconButton, InputAdornment } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { Eye, EyeSlash } from "phosphor-react";

const RHFText = ({ name, label, isPassword = false, ...other }) => {
  const { control } = useFormContext();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          label={label}
          fullWidth
          variant="outlined"
          error={!!error}
          helperText={error?.message}
          type={isPassword ? (showPassword ? "text" : "password") : other.type}
          InputProps={{
            endAdornment: isPassword && (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword(!showPassword)}
                  edge="end"
                  tabIndex={-1}
                >
                  {showPassword ? <Eye /> : <EyeSlash />}
                </IconButton>
              </InputAdornment>
            ),
          }}
          {...other}
        />
      )}
    />
  );
};

export default RHFText;

import React from "react";
import {
  Paper,
  Typography,
  Divider,
  Stack,
  Box,
  Button,
} from "@mui/material";
import * as yup from "yup";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import CustomTextField from "src/@core/components/mui/text-field";

const schema = yup.object().shape({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup.string().required("Phone number is required"),
  sponsorCode: yup.string(), // Optional
  walletAddress: yup.string(),
  dob: yup.date().required("Date of birth is required").typeError("Invalid date"),
  password: yup.string().min(6, "Min 6 characters").required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Confirm your password"),
});

const defaultValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  sponsorCode: "",
  walletAddress: "",
  dob: "",
  password: "",
  confirmPassword: "",
};

const RegisterPage: React.FC = () => {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: yupResolver(schema),
    mode: "onBlur",
  });

  const onSubmit = (data: typeof defaultValues) => {
    console.log("Register Form Data:", data);
    alert("Registration successful!");
  };

  return (
    <Paper sx={{ p: 4, borderRadius: 3, boxShadow: 3 }}>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        Register New Customer
      </Typography>
      <Divider sx={{ mb: 4 }} />

      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={3}>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Controller
              name="firstName"
              control={control}
              render={({ field }) => (
                <CustomTextField
                  fullWidth
                  label="First Name"
                  {...field}
                  error={!!errors.firstName}
                  helperText={errors.firstName?.message}
                />
              )}
            />
            <Controller
              name="lastName"
              control={control}
              render={({ field }) => (
                <CustomTextField
                  fullWidth
                  label="Last Name"
                  {...field}
                  error={!!errors.lastName}
                  helperText={errors.lastName?.message}
                />
              )}
            />
          </Stack>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <CustomTextField
                  fullWidth
                  label="Email"
                  type="email"
                  {...field}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                />
              )}
            />
            <Controller
              name="phone"
              control={control}
              render={({ field }) => (
                <CustomTextField
                  fullWidth
                  label="Phone Number"
                  {...field}
                  error={!!errors.phone}
                  helperText={errors.phone?.message}
                />
              )}
            />
          </Stack>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Controller
              name="sponsorCode"
              control={control}
              render={({ field }) => (
                <CustomTextField
                  fullWidth
                  label="Sponsor Code (Optional)"
                  {...field}
                  error={!!errors.sponsorCode}
                  helperText={errors.sponsorCode?.message}
                />
              )}
            />
            <Controller
              name="walletAddress"
              control={control}
              render={({ field }) => (
                <CustomTextField
                  fullWidth
                  label="Wallet Address (Optional)"
                  {...field}
                  error={!!errors.walletAddress}
                  helperText={errors.walletAddress?.message}
                />
              )}
            />
          </Stack>

          <Controller
            name="dob"
            control={control}
            render={({ field }) => (
              <CustomTextField
                fullWidth
                type="date"
                label="Date of Birth"
                InputLabelProps={{ shrink: true }}
                {...field}
                error={!!errors.dob}
                helperText={errors.dob?.message}
              />
            )}
          />

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <CustomTextField
                  fullWidth
                  label="Password"
                  type="password"
                  {...field}
                  error={!!errors.password}
                  helperText={errors.password?.message}
                />
              )}
            />
            <Controller
              name="confirmPassword"
              control={control}
              render={({ field }) => (
                <CustomTextField
                  fullWidth
                  label="Confirm Password"
                  type="password"
                  {...field}
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword?.message}
                />
              )}
            />
          </Stack>

          <Box>
            <Button type="submit" variant="contained">
              Register
            </Button>
          </Box>
        </Stack>
      </form>
    </Paper>
  );
};

export default RegisterPage;

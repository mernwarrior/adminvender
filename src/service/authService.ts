// src/service/authService.ts

import axiosInstance from "src/configs/axios.config";
import { useMutation } from "@tanstack/react-query";
import { UseMutationFunctionParams } from "src/types/commin";

// 1. Forgot Password
const forgotPassword = async (email: string): Promise<any> => {
  const res = await axiosInstance.post("/auth/forgotpassword", { email });

  return res.data;
};

export const useForgotPassword = (params?: UseMutationFunctionParams) =>
  useMutation({
    mutationFn: forgotPassword,
    ...params,
  });

// 2. Verify OTP
const verifyOtp = async (data: { otp: string; email: string }): Promise<any> => {
  const res = await axiosInstance.post("/otp/verify", data);
  return res.data;
};

// Add setup 2FA
export const setup2FAAuthonication = async (enable?: boolean): Promise<any> => {
  const res = await axiosInstance.post("/auth/setup2fa", { enable });

  return res.data;
};

// const verifygeoCode = async (data: { totpCode: string; }): Promise<any> => {
//   const res = await axiosInstance.post("/auth/2fa/verify", data);

//   return res.data;
// };
 const logoutUser = () => {
  return axiosInstance.post("/user/logout");
};

export const useLogout = (params?: UseMutationFunctionParams) =>
  useMutation({
    mutationFn: logoutUser,
    ...params,
  });
export const useVerifyOtp = (params?: UseMutationFunctionParams) =>
  useMutation({
    mutationFn: verifyOtp,
    ...params,
  });

// 3. Reset Password
const resetPassword = async (data: {
  newPassword: string;
  email: string;
  resetToken: string;
}): Promise<any> => {
  const res = await axiosInstance.post("/auth/resetpassword", data);

  return res.data;
};

export const useResetPassword = (params?: UseMutationFunctionParams) =>
  useMutation({
    mutationFn: resetPassword,
    ...params,
  });

// 4. Change Password (for logged-in users)
const changePassword = async (data: {
  oldPassword: string;
  newPassword: string;
  pattern: string;
}): Promise<any> => {
  const res = await axiosInstance.post("/auth/changepassword", data);

  return res.data;
};

export const useChangePassword = (params?: UseMutationFunctionParams) =>
  useMutation({
    mutationFn: changePassword,
    ...params,
  });

export const useEnableDisable2FAAuthonication = (params?: UseMutationFunctionParams) =>
  useMutation({
    mutationFn: setup2FAAuthonication,
    ...params,
  });


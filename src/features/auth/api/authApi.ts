import { SendOtpResponse, VerifyOtpResponse } from "../types/auth.types";

const getAuthServiceUrl = (): string => {
  const url = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL;
  if (!url) {
    throw new Error("[CRITICAL CONFIG ERROR] NEXT_PUBLIC_AUTH_SERVICE_URL environment variable is missing.");
  }
  return url;
};

export const sendPhoneOtpApi = async (phone: string): Promise<SendOtpResponse> => {
  const baseUrl = getAuthServiceUrl();
  const res = await fetch(`${baseUrl}/api/auth/otp/send`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Failed to send OTP");
  }
  return data;
};

export const verifyPhoneOtpApi = async (phone: string, otp: string): Promise<VerifyOtpResponse> => {
  const baseUrl = getAuthServiceUrl();
  const res = await fetch(`${baseUrl}/api/auth/otp/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone, otp }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Invalid OTP code");
  }
  return data;
};

export const updateProfileApi = async (payload: {
  phone: string;
  name: string;
  email: string;
  dateOfBirth: string;
  location?: { address: string; latitude: number | null; longitude: number | null };
  preferredLanguage?: string;
}): Promise<any> => {
  const baseUrl = getAuthServiceUrl();
  const res = await fetch(`${baseUrl}/api/auth/profile`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Failed to update profile");
  }
  return data;
};

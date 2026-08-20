export interface SendOtpResponse {
  success: boolean;
  message: string;
  phone: string;
}

export interface UserProfile {
  id: string;
  phone: string;
  name?: string;
  email?: string;
  dateOfBirth?: string;
  role: string;
  isPhoneVerified: boolean;
  isProfileComplete?: boolean;
}

export interface VerifyOtpResponse {
  success: boolean;
  token: string;
  user: UserProfile;
}

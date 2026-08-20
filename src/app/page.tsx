"use client";

import React, { useState, useEffect } from "react";
import { PhoneInputStep } from "@/features/auth/components/PhoneInputStep";
import { OtpVerifyStep } from "@/features/auth/components/OtpVerifyStep";
import { ProfileCreationStep } from "@/features/auth/components/ProfileCreationStep";
import { LocationFetchStep } from "@/features/auth/components/LocationFetchStep";
import { LanguageSelectionStep } from "@/features/auth/components/LanguageSelectionStep";
import { HomeDashboardStep } from "@/features/home/components/HomeDashboardStep";
import { sendPhoneOtpApi, verifyPhoneOtpApi, updateProfileApi } from "@/features/auth/api/authApi";

export default function AuthPage() {
  const [step, setStep] = useState<
    "PHONE" | "OTP" | "PROFILE" | "LOCATION" | "LANGUAGE" | "SUCCESS"
  >("PHONE");

  const [phone, setPhone] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [userSession, setUserSession] = useState<any>(null);
  const [isHydrated, setIsHydrated] = useState<boolean>(false);

  const [pendingProfile, setPendingProfile] = useState<{
    name: string;
    email: string;
    dateOfBirth: string;
  }>({ name: "", email: "", dateOfBirth: "" });

  const [fetchedLocation, setFetchedLocation] = useState<{
    address: string;
    latitude: number | null;
    longitude: number | null;
  }>({ address: "", latitude: null, longitude: null });

  // On initial mount, hydrate saved user session from localStorage
  useEffect(() => {
    const savedSession = localStorage.getItem("tympe_user_session");
    if (savedSession) {
      try {
        const parsed = JSON.parse(savedSession);
        setUserSession(parsed);
        if (parsed.user?.isProfileComplete) {
          setStep("SUCCESS");
        }
      } catch (e) {
        localStorage.removeItem("tympe_user_session");
      }
    }
    setIsHydrated(true);
  }, []);

  const handleSendOtp = async () => {
    setLoading(true);
    setError(null);
    try {
      await sendPhoneOtpApi(phone);
      setStep("OTP");
    } catch (err: any) {
      setError(err.message || "Failed to send OTP via SMS gateway");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (otp: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await verifyPhoneOtpApi(phone, otp);
      setUserSession(data);
      localStorage.setItem("tympe_user_session", JSON.stringify(data));

      if (data.user?.isProfileComplete) {
        setStep("SUCCESS");
      } else {
        setStep("PROFILE");
      }
    } catch (err: any) {
      setError(err.message || "Invalid OTP entered");
    } finally {
      setLoading(false);
    }
  };

  const handleProfileDataEntered = (profileData: { name: string; email: string; dateOfBirth: string }) => {
    setPendingProfile(profileData);
    setStep("LOCATION");
  };

  const handleLocationFetched = (locationData: { address: string; latitude: number | null; longitude: number | null }) => {
    setFetchedLocation(locationData);
    setStep("LANGUAGE");
  };

  const handleLanguageSelected = async (language: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await updateProfileApi({
        phone,
        name: pendingProfile.name,
        email: pendingProfile.email,
        dateOfBirth: pendingProfile.dateOfBirth,
        location: fetchedLocation,
        preferredLanguage: language,
      });

      const updatedSession = { ...userSession, user: res.user };
      setUserSession(updatedSession);
      localStorage.setItem("tympe_user_session", JSON.stringify(updatedSession));
      setStep("SUCCESS");
    } catch (err: any) {
      setError(err.message || "Failed to save profile & preferences");
    } finally {
      setLoading(false);
    }
  };

  if (!isHydrated) {
    return (
      <main className="min-h-screen w-full bg-slate-900 flex justify-center items-center">
        <div className="w-8 h-8 border-4 border-[#FF5722] border-t-transparent rounded-full animate-spin" />
      </main>
    );
  }

  return (
    <main
      className="min-h-screen w-full bg-slate-900 flex justify-center items-center bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: "url('/assets/sky-background-img.png')" }}
    >
      {/* Mobile viewport simulator wrapper */}
      <div
        className={`w-full max-w-md min-h-screen shadow-2xl relative overflow-hidden flex flex-col justify-between ${
          step === "PROFILE" || step === "LOCATION" || step === "SUCCESS"
            ? "bg-white"
            : step === "LANGUAGE"
            ? "bg-[#F1F5F9]"
            : "bg-cover bg-center"
        }`}
        style={
          step === "PHONE" || step === "OTP"
            ? { backgroundImage: "url('/assets/sky-background-img.png')" }
            : {}
        }
      >
        {step === "PHONE" && (
          <PhoneInputStep
            phone={phone}
            setPhone={setPhone}
            onSubmit={handleSendOtp}
            loading={loading}
            error={error}
          />
        )}

        {step === "OTP" && (
          <OtpVerifyStep
            phone={phone}
            onVerify={handleVerifyOtp}
            onResend={handleSendOtp}
            loading={loading}
            error={error}
            onBackToPhone={() => setStep("PHONE")}
          />
        )}

        {step === "PROFILE" && (
          <ProfileCreationStep
            phone={phone}
            onSubmit={handleProfileDataEntered}
            loading={loading}
            error={error}
            onBack={() => setStep("OTP")}
          />
        )}

        {step === "LOCATION" && (
          <LocationFetchStep onLocationFetched={handleLocationFetched} />
        )}

        {step === "LANGUAGE" && (
          <LanguageSelectionStep
            onSelectLanguage={handleLanguageSelected}
            loading={loading}
          />
        )}

        {step === "SUCCESS" && (
          <HomeDashboardStep user={userSession?.user} />
        )}
      </div>
    </main>
  );
}

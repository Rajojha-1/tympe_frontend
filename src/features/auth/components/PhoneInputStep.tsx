"use client";

import React, { useState } from "react";

interface PhoneInputStepProps {
  phone: string;
  setPhone: (phone: string) => void;
  onSubmit: () => void;
  loading: boolean;
  error?: string | null;
}

export const PhoneInputStep: React.FC<PhoneInputStepProps> = ({
  phone,
  setPhone,
  onSubmit,
  loading,
  error,
}) => {
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value.replace(/\D/g, ""); // Digits only
    if (rawVal.length <= 10) {
      setPhone(rawVal);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length === 10 && !loading) {
      onSubmit();
    }
  };

  const isFormValid = phone.length === 10;

  return (
    <div className="w-full flex flex-col items-center justify-between min-h-screen px-6 py-12">
      {/* Top spacing / status bar area */}
      <div className="w-full max-w-sm pt-8">
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-3 tracking-tight">
          Enter Your Mobile Number
        </h1>
        <p className="text-sm text-gray-600 text-center leading-relaxed px-2">
          Lets create or find your account. We'll send you a security code to verify that its really you.
        </p>
      </div>

      {/* Form Area */}
      <form onSubmit={handleSubmit} className="w-full max-w-sm my-auto flex flex-col gap-6">
        {error && (
          <div className="p-3 bg-red-100 border border-red-300 text-red-700 text-sm rounded-xl text-center">
            {error}
          </div>
        )}

        <div className="flex items-center gap-3">
          {/* Country Code Pill */}
          <div className="bg-white/90 backdrop-blur-md px-5 py-3.5 rounded-2xl shadow-sm border border-gray-100 font-semibold text-gray-900 text-base">
            +91
          </div>

          {/* Phone Input Pill */}
          <div className="flex-1 bg-white/90 backdrop-blur-md px-4 py-3.5 rounded-2xl shadow-sm border border-gray-100">
            <input
              type="tel"
              value={phone}
              onChange={handlePhoneChange}
              placeholder="enter your phone number"
              autoFocus
              className="w-full bg-transparent text-gray-900 placeholder-gray-400 focus:outline-none text-base font-medium"
            />
          </div>
        </div>

        {/* Continue Button */}
        <button
          type="submit"
          disabled={!isFormValid || loading}
          className={`w-full py-4 rounded-2xl text-white font-semibold text-base transition-all shadow-md mt-4 ${
            isFormValid && !loading
              ? "bg-[#FF5722] hover:bg-[#E64A19] active:scale-[0.99]"
              : "bg-[#FF5722]/60 cursor-not-allowed"
          }`}
        >
          {loading ? "Sending..." : "Continue"}
        </button>
      </form>

      {/* Bottom Spacing */}
      <div className="pb-4" />
    </div>
  );
};

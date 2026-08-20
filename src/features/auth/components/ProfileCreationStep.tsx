"use client";

import React, { useState } from "react";

interface ProfileCreationStepProps {
  phone: string;
  onSubmit: (data: { name: string; email: string; dateOfBirth: string }) => void;
  loading: boolean;
  error?: string | null;
  onBack?: () => void;
}

export const ProfileCreationStep: React.FC<ProfileCreationStepProps> = ({
  phone,
  onSubmit,
  loading,
  error,
  onBack,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit({ name, email, dateOfBirth });
  };

  const isFormValid = name.trim().length > 0;

  return (
    <div className="w-full flex flex-col justify-between min-h-screen bg-white px-6 py-10 font-sans text-gray-900">
      {/* Top Header */}
      <div className="w-full max-w-sm mx-auto">
        <div className="flex items-center gap-4 pt-4 mb-8">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <h1 className="text-2xl font-bold text-[#1E293B] tracking-tight">
            Profile Creation
          </h1>
        </div>

        {error && (
          <div className="mb-6 p-3.5 bg-red-50 border border-red-200 text-red-700 text-sm rounded-2xl text-center">
            {error}
          </div>
        )}

        {/* Form Fields */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Name Field */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
              className="w-full bg-white px-4 py-3.5 rounded-2xl border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#1E69D2] focus:ring-2 focus:ring-[#1E69D2]/20 text-base font-medium transition-all"
            />
          </div>

          {/* Phone Number Field (Readonly) */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700">
              Phone Number
            </label>
            <input
              type="text"
              value={phone}
              readOnly
              className="w-full bg-gray-50 px-4 py-3.5 rounded-2xl border border-gray-200 text-gray-500 font-medium text-base cursor-not-allowed select-none"
            />
          </div>

          {/* Email Address Field */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-white px-4 py-3.5 rounded-2xl border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#1E69D2] focus:ring-2 focus:ring-[#1E69D2]/20 text-base font-medium transition-all"
            />
          </div>

          {/* Date of Birth Field (Interactive Date Picker) */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700">
              Date of Birth
            </label>
            <div className="relative">
              <input
                type="date"
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                className="w-full bg-white px-4 py-3.5 rounded-2xl border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#1E69D2] focus:ring-2 focus:ring-[#1E69D2]/20 text-base font-medium transition-all cursor-pointer"
              />
            </div>
          </div>

          {/* Continue Button */}
          <div className="pt-8">
            <button
              type="submit"
              disabled={!isFormValid || loading}
              className={`w-full py-4 rounded-2xl text-white font-semibold text-base transition-all shadow-md ${
                isFormValid && !loading
                  ? "bg-[#1E69D2] hover:bg-[#1857B0] active:scale-[0.99]"
                  : "bg-[#1E69D2]/60 cursor-not-allowed"
              }`}
            >
              {loading ? "Saving Profile..." : "Continue"}
            </button>
          </div>
        </form>
      </div>

      <div className="pb-4" />
    </div>
  );
};

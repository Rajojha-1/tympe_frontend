"use client";

import React, { useState } from "react";

interface ProfileInfoScreenProps {
  user?: any;
  onSaveProfile: (updatedData: any) => void;
  onBack: () => void;
}

export const ProfileInfoScreen: React.FC<ProfileInfoScreenProps> = ({
  user = {
    name: "Rohit Sharma",
    email: "rohit.sharma@tympe.com",
    phone: "+91 98765 43210",
    secondaryPhone: "+91 91234 56765",
    dateOfBirth: "15 Jan 1996",
    address: "Connaught Place, Delhi - 110001",
    tymIdFull: "rohit@tympe.in",
  },
  onSaveProfile,
  onBack,
}) => {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [name, setName] = useState<string>(user.name || "Rohit Sharma");
  const [email, setEmail] = useState<string>(user.email || "rohit.sharma@tympe.com");
  const [secondaryPhone, setSecondaryPhone] = useState<string>(user.secondaryPhone || "+91 91234 56765");
  const [dob, setDob] = useState<string>(user.dateOfBirth || "15 Jan 1996");
  const [address, setAddress] = useState<string>(user.address || "Connaught Place, Delhi - 110001");
  const [saving, setSaving] = useState<boolean>(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSaveProfile({ name, email, secondaryPhone, dateOfBirth: dob, address });
      setIsEditing(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 font-sans flex flex-col justify-between pb-8">
      {/* Top Header */}
      <div className="bg-white px-5 py-4 border-b border-gray-200 flex items-center gap-4 sticky top-0 z-20 shadow-xs">
        <button
          type="button"
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-base font-extrabold text-gray-900">Profile Information</h2>
      </div>

      <div className="flex-1 px-4 py-5 space-y-5 max-w-md mx-auto w-full">
        {/* Dark Blue Hero Profile Card */}
        <div className="w-full bg-gradient-to-r from-[#1A1F36] via-[#1E2942] to-[#252D4A] rounded-[24px] p-5 text-white shadow-xl flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="text-base font-black tracking-tight">{name}</h3>
            <p className="text-xs text-orange-400 font-bold">{user.tymIdFull || "rohit@tympe.in"}</p>
            <p className="text-[10px] text-slate-400">Member since July 2025</p>
          </div>

          <div className="w-16 h-16 rounded-2xl bg-white p-1 flex items-center justify-center shadow-md border border-slate-700">
            <svg className="w-full h-full text-slate-900" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm13-2h3v2h-3v-2zm-3 0h2v3h-2v-3zm3 3h3v5h-3v-5zm-3 2h2v3h-2v-3zm-3-2h2v5h-2v-5z" />
            </svg>
          </div>
        </div>

        {/* Info Items Card */}
        <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-sm space-y-3.5">
          {/* Name Field */}
          <div className="flex items-center gap-3.5 p-2 rounded-2xl border border-gray-100 bg-gray-50/60">
            <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-gray-700 text-sm shadow-2xs">
              👤
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Full Name</p>
              {isEditing ? (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg px-2 py-1 text-xs font-bold text-gray-900 focus:outline-none focus:border-[#FF5722]"
                />
              ) : (
                <p className="text-xs font-black text-gray-900">{name}</p>
              )}
            </div>
          </div>

          {/* Email Field */}
          <div className="flex items-center gap-3.5 p-2 rounded-2xl border border-gray-100 bg-gray-50/60">
            <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-gray-700 text-sm shadow-2xs">
              ✉️
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Email Address</p>
              {isEditing ? (
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg px-2 py-1 text-xs font-bold text-gray-900 focus:outline-none focus:border-[#FF5722]"
                />
              ) : (
                <p className="text-xs font-black text-gray-900">{email}</p>
              )}
            </div>
          </div>

          {/* Primary Phone */}
          <div className="flex items-center gap-3.5 p-2 rounded-2xl border border-gray-100 bg-gray-50/60">
            <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-gray-700 text-sm shadow-2xs">
              📞
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Primary Phone (Onboarding)</p>
              <p className="text-xs font-black text-gray-900">{user.phone || "+91 98765 43210"}</p>
            </div>
          </div>

          {/* Date of Birth */}
          <div className="flex items-center gap-3.5 p-2 rounded-2xl border border-gray-100 bg-gray-50/60">
            <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-gray-700 text-sm shadow-2xs">
              📅
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Date of Birth</p>
              {isEditing ? (
                <input
                  type="text"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg px-2 py-1 text-xs font-bold text-gray-900 focus:outline-none focus:border-[#FF5722]"
                />
              ) : (
                <p className="text-xs font-black text-gray-900">{dob}</p>
              )}
            </div>
          </div>

          {/* Address */}
          <div className="flex items-center gap-3.5 p-2 rounded-2xl border border-gray-100 bg-gray-50/60">
            <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-gray-700 text-sm shadow-2xs">
              📍
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Default Address</p>
              {isEditing ? (
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg px-2 py-1 text-xs font-bold text-gray-900 focus:outline-none focus:border-[#FF5722]"
                />
              ) : (
                <p className="text-xs font-black text-gray-900">{address}</p>
              )}
            </div>
          </div>

          {/* Secondary Phone */}
          <div className="flex items-center gap-3.5 p-2 rounded-2xl border border-gray-100 bg-gray-50/60">
            <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-gray-700 text-sm shadow-2xs">
              📱
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Alternate Contact</p>
              {isEditing ? (
                <input
                  type="text"
                  value={secondaryPhone}
                  onChange={(e) => setSecondaryPhone(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg px-2 py-1 text-xs font-bold text-gray-900 focus:outline-none focus:border-[#FF5722]"
                />
              ) : (
                <p className="text-xs font-black text-gray-900">{secondaryPhone}</p>
              )}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          {isEditing ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="flex-1 py-3 rounded-2xl bg-[#FF5722] hover:bg-[#F4511E] text-white text-xs font-black shadow-md transition-all active:scale-95 disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Profile Details"}
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-5 py-3 rounded-2xl bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs font-bold transition-all"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="w-full py-3.5 rounded-2xl bg-[#FF5722] hover:bg-[#F4511E] text-white text-sm font-black shadow-xl transition-all active:scale-95"
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

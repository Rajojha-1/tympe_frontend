"use client";

import React from "react";

interface UserProfileData {
  name?: string;
  phone?: string;
  email?: string;
  tymIdFull?: string;
  memberSince?: string;
  addressQrData?: string;
}

interface ProfileScreenProps {
  user?: UserProfileData;
  onNavigate: (screen: "PROFILE_INFO" | "SECURITY" | "PAYMENT_METHODS" | "MANAGE_ADDRESSES" | "NOTIFICATIONS" | "LANGUAGE" | "HELP_SUPPORT" | "EDIT_TYMID") => void;
  onBack: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  user = {
    name: "Rohit Sharma",
    phone: "9837827836",
    email: "rohit@tympe.in",
    tymIdFull: "rohit@tympe.in",
    memberSince: "July 2025",
  },
  onNavigate,
  onBack,
}) => {
  return (
    <div className="w-full min-h-screen bg-slate-50 font-sans flex flex-col justify-between pb-12">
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
        <h2 className="text-base font-extrabold text-gray-900">Profile</h2>
      </div>

      <div className="flex-1 px-4 py-5 space-y-5 max-w-md mx-auto w-full">
        {/* Dark Blue Profile Hero Card */}
        <div className="w-full bg-gradient-to-r from-[#1A1F36] via-[#1E2942] to-[#252D4A] rounded-[24px] p-5 text-white shadow-xl flex items-center justify-between relative overflow-hidden">
          <div className="space-y-1 z-10">
            <h3 className="text-base font-black tracking-tight">{user.name || "Rohit Sharma"}</h3>
            <div
              onClick={() => onNavigate("EDIT_TYMID")}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-orange-400 cursor-pointer hover:underline"
            >
              <span>{user.tymIdFull || "rohit@tympe.in"}</span>
              <span className="text-emerald-400 font-extrabold">✓</span>
            </div>
            <p className="text-xs font-semibold text-slate-300">{user.phone || "9837827836"}</p>
            <p className="text-[10px] text-slate-400 pt-1 font-medium">
              Member since {user.memberSince || "July 2025"}
            </p>
          </div>

          {/* Member Address QR Code Display Graphic */}
          <div
            onClick={() => onNavigate("MANAGE_ADDRESSES")}
            className="w-20 h-20 rounded-2xl bg-white p-1.5 flex items-center justify-center shadow-lg border border-slate-700 cursor-pointer hover:scale-105 transition-transform"
            title="Scan or View Saved Address QR"
          >
            {/* Embedded QR Code Vector */}
            <svg className="w-full h-full text-slate-900" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm13-2h3v2h-3v-2zm-3 0h2v3h-2v-3zm3 3h3v5h-3v-5zm-3 2h2v3h-2v-3zm-3-2h2v5h-2v-5z" />
            </svg>
          </div>
        </div>

        {/* Section 1: Account */}
        <div className="space-y-2">
          <p className="text-[11px] font-black uppercase text-gray-400 tracking-wider">Account</p>
          <div className="bg-white rounded-3xl p-2 border border-gray-200 shadow-2xs space-y-1">
            <button
              type="button"
              onClick={() => onNavigate("PROFILE_INFO")}
              className="w-full p-3 rounded-2xl hover:bg-gray-50 flex items-center justify-between text-left transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#FF5722] text-sm font-bold">
                  👤
                </div>
                <div>
                  <h4 className="text-xs font-black text-gray-900">Profile Information</h4>
                  <p className="text-[10px] text-gray-500 font-medium">View and edit your personal info</p>
                </div>
              </div>
              <span className="text-xs text-gray-400 font-bold">&gt;</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("SECURITY")}
              className="w-full p-3 rounded-2xl hover:bg-gray-50 flex items-center justify-between text-left transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 text-sm font-bold">
                  🔒
                </div>
                <div>
                  <h4 className="text-xs font-black text-gray-900">Security</h4>
                  <p className="text-[10px] text-gray-500 font-medium">Password, PIN & security settings</p>
                </div>
              </div>
              <span className="text-xs text-gray-400 font-bold">&gt;</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("PAYMENT_METHODS")}
              className="w-full p-3 rounded-2xl hover:bg-gray-50 flex items-center justify-between text-left transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 text-sm font-bold">
                  💳
                </div>
                <div>
                  <h4 className="text-xs font-black text-gray-900">Payment Methods</h4>
                  <p className="text-[10px] text-gray-500 font-medium">Manage your wallets and cards</p>
                </div>
              </div>
              <span className="text-xs text-gray-400 font-bold">&gt;</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("MANAGE_ADDRESSES")}
              className="w-full p-3 rounded-2xl hover:bg-gray-50 flex items-center justify-between text-left transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 text-sm font-bold">
                  🏠
                </div>
                <div>
                  <h4 className="text-xs font-black text-gray-900">Manage Addresses</h4>
                  <p className="text-[10px] text-gray-500 font-medium">Manage business and addresses</p>
                </div>
              </div>
              <span className="text-xs text-gray-400 font-bold">&gt;</span>
            </button>
          </div>
        </div>

        {/* Section 2: Preferences */}
        <div className="space-y-2">
          <p className="text-[11px] font-black uppercase text-gray-400 tracking-wider">Preferences</p>
          <div className="bg-white rounded-3xl p-2 border border-gray-200 shadow-2xs space-y-1">
            <button
              type="button"
              onClick={() => onNavigate("NOTIFICATIONS")}
              className="w-full p-3 rounded-2xl hover:bg-gray-50 flex items-center justify-between text-left transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 text-sm font-bold">
                  🔔
                </div>
                <div>
                  <h4 className="text-xs font-black text-gray-900">Notifications</h4>
                  <p className="text-[10px] text-gray-500 font-medium">Manage notification preferences</p>
                </div>
              </div>
              <span className="text-xs text-gray-400 font-bold">&gt;</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("LANGUAGE")}
              className="w-full p-3 rounded-2xl hover:bg-gray-50 flex items-center justify-between text-left transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 text-sm font-bold">
                  🌐
                </div>
                <div>
                  <h4 className="text-xs font-black text-gray-900">Language</h4>
                  <p className="text-[10px] text-gray-500 font-medium">Change app language</p>
                </div>
              </div>
              <span className="text-xs text-gray-400 font-bold">&gt;</span>
            </button>
          </div>
        </div>

        {/* Section 3: Support & Info */}
        <div className="space-y-2">
          <p className="text-[11px] font-black uppercase text-gray-400 tracking-wider">Support & Info</p>
          <div className="bg-white rounded-3xl p-2 border border-gray-200 shadow-2xs">
            <button
              type="button"
              onClick={() => onNavigate("HELP_SUPPORT")}
              className="w-full p-3 rounded-2xl hover:bg-gray-50 flex items-center justify-between text-left transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 text-sm font-bold">
                  ❓
                </div>
                <div>
                  <h4 className="text-xs font-black text-gray-900">Help & Support</h4>
                  <p className="text-[10px] text-gray-500 font-medium">Get help and contact support</p>
                </div>
              </div>
              <span className="text-xs text-gray-400 font-bold">&gt;</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

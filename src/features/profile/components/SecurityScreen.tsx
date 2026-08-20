"use client";

import React, { useState } from "react";

interface SecurityScreenProps {
  securitySettings?: {
    biometricEnabled?: boolean;
    twoFactorEnabled?: boolean;
    lastLogin?: string;
  };
  onSaveSecurity: (settings: { biometricEnabled: boolean; twoFactorEnabled: boolean }) => void;
  onBack: () => void;
}

export const SecurityScreen: React.FC<SecurityScreenProps> = ({
  securitySettings = {
    biometricEnabled: true,
    twoFactorEnabled: true,
    lastLogin: "Today, 10:30 AM",
  },
  onSaveSecurity,
  onBack,
}) => {
  const [biometricEnabled, setBiometricEnabled] = useState<boolean>(
    securitySettings.biometricEnabled !== false
  );
  const [twoFactorEnabled, setTwoFactorEnabled] = useState<boolean>(
    securitySettings.twoFactorEnabled !== false
  );

  const handleToggleBiometric = async (val: boolean) => {
    setBiometricEnabled(val);
    onSaveSecurity({ biometricEnabled: val, twoFactorEnabled });
  };

  const handleToggle2FA = async (val: boolean) => {
    setTwoFactorEnabled(val);
    onSaveSecurity({ biometricEnabled, twoFactorEnabled: val });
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
        <h2 className="text-base font-extrabold text-gray-900">Security</h2>
      </div>

      <div className="flex-1 px-4 py-5 space-y-5 max-w-md mx-auto w-full">
        {/* Dark Blue Account Security Status Banner */}
        <div className="w-full bg-gradient-to-r from-[#1A1F36] via-[#1E2942] to-[#252D4A] rounded-[24px] p-6 text-white shadow-xl flex flex-col items-center justify-center text-center space-y-2 relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-2xl shadow-inner">
            🛡️
          </div>
          <h3 className="text-base font-black tracking-tight">Your Account is Secure</h3>
          <p className="text-xs text-slate-300 font-medium">
            Last login: <span className="font-bold text-white">{securitySettings.lastLogin || "Today, 10:30 AM"}</span>
          </p>
        </div>

        {/* Account Security Toggles Card */}
        <div className="space-y-2">
          <p className="text-[11px] font-black uppercase text-gray-400 tracking-wider">Account Security</p>
          <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-sm space-y-3">
            {/* Biometric Login */}
            <div className="flex items-center justify-between p-2.5 rounded-2xl bg-gray-50/60 border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-gray-800 text-sm shadow-2xs">
                  🖐️
                </div>
                <div>
                  <h4 className="text-xs font-black text-gray-900">Biometric Login</h4>
                  <p className="text-[10px] text-gray-500 font-medium">Use fingerprint or Face ID</p>
                </div>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={biometricEnabled}
                  onChange={(e) => handleToggleBiometric(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FF5722]" />
              </label>
            </div>

            {/* Two-Factor Authentication */}
            <div className="flex items-center justify-between p-2.5 rounded-2xl bg-gray-50/60 border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-gray-800 text-sm shadow-2xs">
                  🔐
                </div>
                <div>
                  <h4 className="text-xs font-black text-gray-900">Two-Factor Authentication</h4>
                  <p className="text-[10px] text-gray-500 font-medium">Add extra layer of security</p>
                </div>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={twoFactorEnabled}
                  onChange={(e) => handleToggle2FA(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FF5722]" />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

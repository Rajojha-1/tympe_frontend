"use client";

import React, { useState, useEffect } from "react";

interface EditTymIdScreenProps {
  currentHandle?: string;
  tymIdSuffix?: string;
  onSaveTymId: (newHandle: string) => void;
  onBack: () => void;
}

export const EditTymIdScreen: React.FC<EditTymIdScreenProps> = ({
  currentHandle = "rohit",
  tymIdSuffix = "@tympe.in",
  onSaveTymId,
  onBack,
}) => {
  const [handlePrefix, setHandlePrefix] = useState<string>(currentHandle);
  const [availability, setAvailability] = useState<{ loading: boolean; available: boolean; message: string }>({
    loading: false,
    available: true,
    message: "Available",
  });
  const [saving, setSaving] = useState<boolean>(false);

  const backendUrl = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || process.env.NEXT_PUBLIC_BACKEND_URL;

  // Real-time handle availability check
  useEffect(() => {
    const clean = handlePrefix.trim().toLowerCase();
    if (clean === currentHandle.toLowerCase()) {
      setAvailability({ loading: false, available: true, message: "Current TymId" });
      return;
    }

    if (clean.length < 3) {
      setAvailability({ loading: false, available: false, message: "Must be at least 3 characters" });
      return;
    }

    const timer = setTimeout(async () => {
      setAvailability({ loading: true, available: false, message: "Checking availability..." });
      if (!backendUrl) return;
      try {
        const res = await fetch(`${backendUrl}/api/users/check-tymid?handle=${encodeURIComponent(clean)}`);
        const data = await res.json();
        setAvailability({
          loading: false,
          available: data.available,
          message: data.available ? "Available" : "Unavailable TymId",
        });
      } catch (e) {
        setAvailability({ loading: false, available: false, message: "Error checking handle" });
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [handlePrefix, currentHandle]);

  const handleSave = async () => {
    if (!availability.available) return;
    setSaving(true);
    try {
      await onSaveTymId(handlePrefix.trim().toLowerCase());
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
        <h2 className="text-base font-extrabold text-gray-900">Edit Tymid</h2>
      </div>

      <div className="flex-1 px-4 py-6 space-y-6 max-w-md mx-auto w-full">
        <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-sm space-y-4">
          <div>
            <h3 className="text-sm font-black text-gray-900">Choose Your Unique TymId</h3>
            <p className="text-xs text-gray-500 mt-1">
              Your TymId handle allows other users to easily send parcels to your saved address.
            </p>
          </div>

          {/* Input Row with Prefix + Suffix */}
          <div>
            <label className="block text-[11px] font-bold text-gray-700 mb-1.5 uppercase tracking-wider">
              TymId Handle
            </label>

            <div className="flex items-center rounded-2xl border border-gray-200 bg-gray-50 overflow-hidden focus-within:border-[#FF5722] focus-within:bg-white transition-all">
              <input
                type="text"
                value={handlePrefix}
                onChange={(e) => setHandlePrefix(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))}
                placeholder="username"
                className="w-full bg-transparent px-4 py-3 text-sm font-black text-gray-900 focus:outline-none"
              />
              <span className="px-4 py-3 bg-gray-100 border-l border-gray-200 text-xs font-black text-gray-600 shrink-0">
                {tymIdSuffix}
              </span>
            </div>
          </div>

          {/* Availability Status Badge */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-gray-500 font-medium">Handle Preview:</span>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-extrabold text-gray-900">
                {handlePrefix || "username"}{tymIdSuffix}
              </span>

              {availability.loading ? (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gray-100 text-gray-600 animate-pulse">
                  Checking...
                </span>
              ) : availability.available ? (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-200">
                  ✓ Available
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-red-100 text-red-700 border border-red-200">
                  ✕ Unavailable TymId
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div>
          <button
            type="button"
            disabled={!availability.available || saving}
            onClick={handleSave}
            className="w-full py-3.5 rounded-2xl bg-[#FF5722] hover:bg-[#F4511E] text-white text-sm font-black shadow-xl transition-all active:scale-95 disabled:opacity-50"
          >
            {saving ? "Saving Handle..." : "Save Tymid"}
          </button>
        </div>
      </div>
    </div>
  );
};

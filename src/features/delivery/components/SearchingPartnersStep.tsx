"use client";

import React, { useEffect, useState } from "react";

interface SearchingPartnersStepProps {
  pickupData?: any;
  dropoffData?: any;
  subVehicle?: any;
  userPhone?: string;
  userName?: string;
  onCancelSearch: () => void;
}

export const SearchingPartnersStep: React.FC<SearchingPartnersStepProps> = ({
  pickupData,
  dropoffData,
  subVehicle,
  userPhone = "9876543210",
  userName = "Arsh Prabhat",
  onCancelSearch,
}) => {
  const [progress, setProgress] = useState<number>(15);

  // Animated search progress effect
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 95 ? 15 : prev + 10));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  const pickupName = pickupData?.receiverName || userName;
  const pickupPhone = pickupData?.receiverPhone || userPhone;
  const pickupAddr = pickupData?.address || "Pickup Location";

  const dropoffName = dropoffData?.receiverName || "Receiver";
  const dropoffPhone = dropoffData?.receiverPhone || "9887887645";
  const dropoffAddr = dropoffData?.address || "Drop Location";

  return (
    <div className="w-full min-h-screen bg-slate-100 font-sans flex flex-col justify-between relative overflow-hidden pb-8">
      {/* Top Map View Background */}
      <div className="w-full flex-1 relative bg-slate-200 overflow-hidden min-h-[50vh]">
        <div
          className="w-full h-full bg-cover bg-center opacity-90"
          style={{ backgroundImage: "url('/assets/map-route-bg.png')" }}
        >
          {/* Simulated Leaflet Map Route SVG */}
          <svg className="w-full h-full absolute inset-0 pointer-events-none" viewBox="0 0 400 400">
            <path
              d="M 80 140 Q 220 190 320 250"
              fill="none"
              stroke="#334155"
              strokeWidth="3"
              strokeDasharray="6 6"
            />
            <g transform="translate(72, 128)">
              <circle cx="8" cy="8" r="7" fill="#10B981" stroke="#FFFFFF" strokeWidth="2.5" />
            </g>
            <g transform="translate(312, 238)">
              <circle cx="8" cy="8" r="8" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2.5" />
              <circle cx="8" cy="8" r="3" fill="#FFFFFF" />
            </g>
          </svg>
        </div>
      </div>

      {/* Bottom Sheet Card */}
      <div className="w-full relative z-20 px-3 sm:px-4 -mt-10">
        <div className="w-full bg-[#E0F2FE]/90 backdrop-blur-md rounded-[32px] p-5 shadow-2xl border border-white/60 space-y-4 animate-slideUp">
          {/* Searching Title + Animated Progress Bar */}
          <div className="space-y-3">
            <h3 className="text-base font-black text-slate-900 tracking-tight">
              Searching for Partners
            </h3>

            {/* Animated Search Progress Bar */}
            <div className="w-full h-2.5 bg-sky-200/80 rounded-full overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-[#FF5722] to-[#FF7043] rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Pickup & Dropoff Location Card */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-sky-100 space-y-3 relative">
            {/* Pickup Node */}
            <div className="flex items-start gap-3 relative pl-6">
              <span className="absolute left-0 top-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white shadow-2xs" />
              <div className="w-full bg-gray-50/60 p-2.5 rounded-xl border border-gray-100">
                <p className="text-xs font-black text-gray-900 truncate">
                  {pickupName} <span className="font-semibold text-gray-400">• {pickupPhone}</span>
                </p>
                <p className="text-[11px] text-gray-500 truncate mt-0.5">{pickupAddr}</p>
              </div>
            </div>

            {/* Vertical Dotted Connecting Line */}
            <div className="absolute left-5 top-7 bottom-9 w-0.5 border-l-2 border-dashed border-gray-300 pointer-events-none" />

            {/* Dropoff Node */}
            <div className="flex items-start gap-3 relative pl-6">
              <span className="absolute left-0 top-1 w-3.5 h-3.5 rounded-full bg-red-500 border-2 border-white shadow-2xs" />
              <div className="w-full bg-gray-50/60 p-2.5 rounded-xl border border-gray-100">
                <p className="text-xs font-black text-gray-900 truncate">
                  {dropoffName} <span className="font-semibold text-gray-400">• {dropoffPhone}</span>
                </p>
                <p className="text-[11px] text-gray-500 truncate mt-0.5">{dropoffAddr}</p>
              </div>
            </div>
          </div>

          {/* Primary Cancel Search Button */}
          <div className="pt-1">
            <button
              type="button"
              onClick={onCancelSearch}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#FF5722] to-[#FF7043] hover:from-[#F4511E] hover:to-[#FF5722] text-white text-sm font-black transition-all shadow-xl active:scale-95"
            >
              Cancel Search
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

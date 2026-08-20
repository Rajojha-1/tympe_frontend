"use client";

import React, { useEffect, useState } from "react";
import { LocationSearchStep } from "./LocationSearchStep";

interface EnterLocationsStepProps {
  selectedVehicle?: any;
  userPhone?: string;
  userName?: string;
  onLocationsConfirmed: (locationData: { pickup: any; dropoff: any }) => void;
  onBackToHome: () => void;
}

export const EnterLocationsStep: React.FC<EnterLocationsStepProps> = ({
  selectedVehicle,
  userPhone = "9876543210",
  userName = "Arsh Prabhat",
  onLocationsConfirmed,
  onBackToHome,
}) => {
  const [searchMode, setSearchMode] = useState<"NONE" | "PICKUP" | "DROP">("NONE");
  const [pickupData, setPickupData] = useState<any>({
    title: "Pickup from current Location",
    address: "Current Location",
    receiverName: userName,
    receiverPhone: userPhone,
  });
  const [dropoffData, setDropoffData] = useState<any>(null);
  const [sponsorAd, setSponsorAd] = useState<any>(null);
  const [floorFeeRate, setFloorFeeRate] = useState<number>(3);

  const backendUrl =
    process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || process.env.NEXT_PUBLIC_BACKEND_URL;

  // Fetch Location Sponsor Ad & Floor Fee Config from backend
  useEffect(() => {
    const fetchConfig = async () => {
      if (!backendUrl) return;
      try {
        const res = await fetch(`${backendUrl}/api/config/home`);
        if (res.ok) {
          const data = await res.json();
          if (data.success) {
            if (data.locationSponsorAd) setSponsorAd(data.locationSponsorAd);
            if (data.floorFeePerFloor) setFloorFeeRate(data.floorFeePerFloor);
          }
        }
      } catch (e) {
        console.error("Failed to fetch location sponsor ad config:", e);
      }
    };

    fetchConfig();
  }, [backendUrl]);

  if (searchMode === "PICKUP" || searchMode === "DROP") {
    return (
      <LocationSearchStep
        mode={searchMode}
        userPhone={userPhone}
        floorFeePerFloor={floorFeeRate}
        onSelectAddress={(selected) => {
          if (searchMode === "PICKUP") {
            setPickupData(selected);
          } else {
            setDropoffData(selected);
          }
          setSearchMode("NONE");
        }}
        onBack={() => setSearchMode("NONE")}
      />
    );
  }

  const handleContinue = () => {
    if (!pickupData?.address || !dropoffData?.address) {
      alert("Please select both Pickup and Dropoff locations to continue.");
      return;
    }
    onLocationsConfirmed({ pickup: pickupData, dropoff: dropoffData });
  };

  return (
    <div
      className="w-full min-h-screen bg-sky-100 bg-cover bg-center font-sans flex flex-col justify-between relative overflow-hidden pb-12"
      style={{ backgroundImage: "url('/assets/sky-background-img.png')" }}
    >
      {/* Top Header: Back arrow + Scooter Delivery Graphic on right */}
      <div className="w-full pt-8 pb-4 px-5 flex items-start justify-between relative z-10">
        <button
          type="button"
          onClick={onBackToHome}
          className="w-9 h-9 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Scooter Delivery Graphic */}
        <div className="w-24 h-20 flex items-center justify-center">
          <svg className="w-20 h-16 text-[#FF5722]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 7h-3V5c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H5c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zm-8-2h2v2h-2V5zm-4 4h10v2H7V9zm0 4h10v2H7v-2zm0 4h7v2H7v-2z" />
          </svg>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="w-full flex-1 px-5 pt-2 pb-6 flex flex-col justify-between z-10 space-y-6">
        {/* White Floating Card Container (Enter Locations) */}
        <div className="w-full bg-white/95 backdrop-blur-md rounded-[32px] p-5 shadow-2xl border border-white/60 relative space-y-4">
          {/* Pickup Section */}
          <div className="relative pl-7">
            <span className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white shadow-xs" />
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-black text-emerald-600 uppercase tracking-wider">
                Pickup from current Location
              </p>
              <button
                type="button"
                onClick={() => setSearchMode("PICKUP")}
                className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </button>
            </div>

            <div className="mt-1 bg-gray-50/80 p-3 rounded-2xl border border-gray-100 text-xs">
              <p className="font-extrabold text-gray-900">
                {pickupData?.receiverName || userName} <span className="font-normal text-gray-500">• {pickupData?.receiverPhone || userPhone}</span>
              </p>
              <p className="text-gray-600 mt-0.5 text-[11px] truncate">
                {pickupData?.address}
              </p>
            </div>
          </div>

          {/* Dotted Vertical Connecting Line */}
          <div className="w-full relative pl-7">
            <div className="absolute left-[7px] -top-3 bottom-0 w-0.5 border-l-2 border-dashed border-gray-300" />
          </div>

          {/* Dropoff Section */}
          <div className="relative pl-7 pt-2">
            <span className="absolute left-0 top-3.5 w-4 h-4 rounded-full bg-red-500 border-2 border-white shadow-xs" />
            <p className="text-[11px] font-black text-red-500 uppercase tracking-wider mb-1">
              Drop To
            </p>

            <div
              onClick={() => setSearchMode("DROP")}
              className="w-full bg-gray-50/80 p-3.5 rounded-2xl border border-gray-200 cursor-pointer flex items-center justify-between hover:border-[#FF5722] transition-all"
            >
              <span className={`text-xs ${dropoffData ? "font-bold text-gray-900 truncate" : "font-medium text-gray-400"}`}>
                {dropoffData ? dropoffData.address : "Enter Drop location"}
              </span>
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* SPONSOR ADS BLOCK (Dynamic from Backend CMS) */}
        <div className="w-full bg-slate-800 text-white rounded-[24px] p-5 shadow-xl relative overflow-hidden border border-slate-700 min-h-[110px] flex flex-col justify-between">
          <span className="px-2.5 py-0.5 rounded-full text-[9px] font-black bg-white/10 text-amber-300 uppercase tracking-widest self-start">
            SPONSOR ADS
          </span>

          <div className="pt-2">
            <h4 className="text-sm font-extrabold text-white">
              {sponsorAd?.title || "Express Logistics Offer"}
            </h4>
            <p className="text-xs text-slate-300 mt-0.5 font-medium">
              {sponsorAd?.subtitle || "Flat 15% off on all tempo bookings today"}
            </p>
          </div>
        </div>

        {/* Primary Continue Button */}
        {pickupData?.address && dropoffData?.address && (
          <button
            type="button"
            onClick={handleContinue}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#FF5722] to-[#FF7043] hover:from-[#F4511E] hover:to-[#FF5722] text-white text-sm font-black transition-all shadow-xl active:scale-95 animate-fadeIn"
          >
            Confirm Locations & Continue
          </button>
        )}
      </div>
    </div>
  );
};

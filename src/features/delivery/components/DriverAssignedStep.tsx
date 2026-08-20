"use client";

import React, { useState, useEffect } from "react";

interface DriverInfo {
  name?: string;
  phone?: string;
  role?: string;
  language?: string;
  vehicleName?: string;
  vehicleRegNo?: string;
  avatarUrl?: string;
  handoverOtp?: string;
  etaMinutes?: number;
}

interface DriverAssignedStepProps {
  orderId?: string;
  fareAmount?: number;
  paymentStatus?: "PENDING" | "PAID";
  onBack: () => void;
  onOpenPayment: () => void;
  onOpenNeedHelp: () => void;
}

export const DriverAssignedStep: React.FC<DriverAssignedStepProps> = ({
  orderId = "TP-9876543210",
  fareAmount = 320,
  paymentStatus = "PENDING",
  onBack,
  onOpenPayment,
  onOpenNeedHelp,
}) => {
  const [driverState, setDriverState] = useState<"ON_THE_WAY" | "DRIVER_REACHED">("ON_THE_WAY");
  const [driver, setDriver] = useState<DriverInfo>({
    name: "Maruk",
    phone: "9878776767",
    role: "your delivery Partner",
    language: "I can speak Hindi only",
    vehicleName: "Hero Splendor",
    vehicleRegNo: "UP16AD5676",
    handoverOtp: "1571",
    etaMinutes: 20,
  });

  const [currentPaymentStatus, setCurrentPaymentStatus] = useState<string>(paymentStatus);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(249); // 4 mins 09 secs countdown
  const [freeWaitingTimeMins, setFreeWaitingTimeMins] = useState<number>(5);

  const backendUrl = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || process.env.NEXT_PUBLIC_BACKEND_URL;

  // Fetch live tracking details from backend
  const fetchTracking = async () => {
    if (!backendUrl || !orderId) return;
    try {
      const res = await fetch(`${backendUrl}/api/drivers/${orderId}/tracking`);
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          if (data.status === "DRIVER_REACHED") setDriverState("DRIVER_REACHED");
          if (data.driverDetails) {
            setDriver((prev) => ({
              ...prev,
              name: data.driverDetails.name || prev.name,
              role: data.driverDetails.role || prev.role,
              language: data.driverDetails.language || prev.language,
              vehicleName: data.driverDetails.vehicleName || prev.vehicleName,
              vehicleRegNo: data.driverDetails.vehicleRegNo || prev.vehicleRegNo,
              handoverOtp: data.driverDetails.handoverOtp || prev.handoverOtp,
              etaMinutes: data.driverDetails.etaMinutes || prev.etaMinutes,
            }));
          }
          if (data.paymentDetails?.paymentStatus) {
            setCurrentPaymentStatus(data.paymentDetails.paymentStatus);
          }
          if (data.remainingSeconds !== undefined) {
            setRemainingSeconds(data.remainingSeconds);
          }
          if (data.freeWaitingTimeMins) {
            setFreeWaitingTimeMins(data.freeWaitingTimeMins);
          }
        }
      }
    } catch (e) {
      console.error("Tracking fetch error:", e);
    }
  };

  useEffect(() => {
    fetchTracking();
    const interval = setInterval(fetchTracking, 5000);
    return () => clearInterval(interval);
  }, [orderId]);

  // Live countdown timer ticker for DRIVER_REACHED
  useEffect(() => {
    if (driverState === "DRIVER_REACHED" && remainingSeconds > 0) {
      const timer = setInterval(() => {
        setRemainingSeconds((prev) => Math.max(0, prev - 1));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [driverState, remainingSeconds]);

  // Format countdown seconds into M : S S
  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    const secStr = secs < 10 ? `0${secs}` : `${secs}`;
    return { mins, sec1: secStr[0], sec2: secStr[1] };
  };

  const timerFormatted = formatTimer(remainingSeconds);
  const otpDigits = (driver.handoverOtp || "1571").split("");

  return (
    <div className="w-full min-h-screen bg-slate-100 font-sans flex flex-col justify-between relative overflow-hidden pb-8">
      {/* Top Half: Map Canvas Background */}
      <div className="w-full h-[45vh] relative bg-slate-200 overflow-hidden">
        {/* Mock Map Canvas Graphic */}
        <div
          className="w-full h-full bg-cover bg-center opacity-95"
          style={{ backgroundImage: "url('/assets/map-route-bg.png')" }}
        >
          {/* Simulated Leaflet Map Route Path */}
          <svg className="w-full h-full absolute inset-0 pointer-events-none" viewBox="0 0 400 400">
            <path
              d="M 60 180 Q 200 120 340 220"
              fill="none"
              stroke="#EF4444"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Driver Icon Node */}
            <g transform="translate(50, 168)">
              <circle cx="12" cy="12" r="10" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
            </g>
            {/* Target Node */}
            <g transform="translate(330, 210)">
              <circle cx="10" cy="10" r="9" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2.5" />
            </g>
          </svg>
        </div>

        {/* Floating Back Button */}
        <div className="absolute top-6 left-5 z-20">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center text-gray-800 hover:bg-gray-50 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>

        {/* Demo Toggle Button (Top Right) to test driver state transition */}
        <div className="absolute top-6 right-5 z-20">
          <button
            type="button"
            onClick={() =>
              setDriverState((prev) => (prev === "ON_THE_WAY" ? "DRIVER_REACHED" : "ON_THE_WAY"))
            }
            className="px-3 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-bold border border-slate-700 shadow-md"
          >
            {driverState === "ON_THE_WAY" ? "Simulate Arrival" : "Simulate En-Route"}
          </button>
        </div>
      </div>

      {/* Bottom Half: Tracking Sheet Container */}
      <div className="w-full flex-1 -mt-8 relative z-20 px-3 sm:px-4 flex flex-col justify-end">
        <div className="w-full bg-white rounded-[32px] p-5 shadow-2xl border border-gray-100 space-y-4 animate-slideUp">
          {/* Header & Status Message */}
          <div className="text-center space-y-1">
            <h3 className="text-base font-black text-gray-900">
              {driverState === "ON_THE_WAY" ? "Driver is on the way" : "Driver has reached your location"}
            </h3>

            {driverState === "ON_THE_WAY" ? (
              <p className="text-xs font-bold text-gray-600">
                Reaching destination in{" "}
                <span className="text-[#FF5722] font-black">{driver.etaMinutes || 20} mins</span>
              </p>
            ) : (
              /* Countdown Digits Box */
              <div className="flex items-center justify-center gap-1.5 pt-1">
                <div className="w-7 h-7 rounded-xl bg-gray-100 flex items-center justify-center text-xs font-black text-gray-900 border border-gray-200">
                  {timerFormatted.mins}
                </div>
                <span className="text-xs font-black text-gray-700">:</span>
                <div className="w-7 h-7 rounded-xl bg-gray-100 flex items-center justify-center text-xs font-black text-gray-900 border border-gray-200">
                  {timerFormatted.sec1}
                </div>
                <div className="w-7 h-7 rounded-xl bg-gray-100 flex items-center justify-center text-xs font-black text-gray-900 border border-gray-200">
                  {timerFormatted.sec2}
                </div>
              </div>
            )}
          </div>

          {/* DRIVER_REACHED Notice Banner */}
          {driverState === "DRIVER_REACHED" && (
            <div className="w-full bg-gray-50 rounded-2xl p-3 border border-gray-200 text-center">
              <p className="text-[11px] font-semibold text-gray-600">
                reach within <span className="text-[#FF5722] font-bold">{freeWaitingTimeMins} mins</span> to pickup location to avoid waiting charges
              </p>
            </div>
          )}

          {/* Dark Blue Delivery Partner Card */}
          <div className="w-full bg-[#1A1F36] rounded-[24px] p-4 text-white shadow-xl space-y-4 relative overflow-hidden">
            <div className="flex items-start justify-between">
              {/* Partner Avatar & Info */}
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-orange-100 border-2 border-white flex items-center justify-center overflow-hidden shrink-0">
                  <img
                    src={driver.avatarUrl || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
                    alt={driver.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-xs font-black tracking-tight">
                    I'm {driver.name}, {driver.role}
                  </h4>
                  <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold bg-slate-800 text-slate-300">
                    {driver.language}
                  </span>
                </div>
              </div>

              {/* Chat & Call Quick Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => alert("Connecting to driver chat...")}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                >
                  💬
                </button>
                <a
                  href={`tel:${driver.phone || "9878776767"}`}
                  className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-red-500 shadow-md hover:bg-gray-100 transition-colors"
                >
                  📞
                </a>
              </div>
            </div>

            {/* Vehicle Info Row */}
            <div className="flex items-center justify-between text-[11px] pt-1 text-slate-300 border-t border-slate-700/60">
              <div>
                <p className="font-bold text-white">{driver.vehicleName}</p>
                <p className="text-[10px] text-slate-400">Reg no: {driver.vehicleRegNo}</p>
              </div>

              {/* Scooter Icon Graphic */}
              <div className="text-2xl">🛵</div>
            </div>

            {/* Handover Security OTP Box */}
            <div className="pt-2 border-t border-slate-700/60 flex items-center justify-between">
              <p className="text-[10px] font-medium text-slate-300 max-w-[170px] leading-tight">
                Provide this code to your partner while handing over the product
              </p>
              <div className="flex items-center gap-1">
                {otpDigits.map((digit, idx) => (
                  <div
                    key={idx}
                    className="w-6 h-7 rounded-lg bg-orange-100/90 text-gray-900 text-xs font-black flex items-center justify-center shadow-2xs"
                  >
                    {digit}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Payment Status Card Row */}
          {currentPaymentStatus === "PAID" ? (
            /* Green Payment Confirmed Banner */
            <div className="w-full bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 flex items-center justify-center gap-2 text-emerald-800 font-extrabold text-xs shadow-2xs">
              <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px]">
                ✓
              </div>
              <span>Payment Confirmed</span>
            </div>
          ) : (
            /* Unpaid COD Pay Online Prompt Card */
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-3.5 space-y-2 text-center">
              <div className="flex items-center justify-center gap-2 text-xs font-bold text-gray-800">
                <span>💳</span>
                <span>Pay ₹{fareAmount} now for a smooth delivery experience</span>
              </div>
              <button
                type="button"
                onClick={onOpenPayment}
                className="w-full py-2.5 rounded-xl bg-[#FF5722] hover:bg-[#F4511E] text-white text-xs font-black shadow-md transition-all active:scale-95"
              >
                Pay Online
              </button>
            </div>
          )}

          {/* Need Help? Card Link */}
          <button
            type="button"
            onClick={onOpenNeedHelp}
            className="w-full p-3.5 bg-white hover:bg-gray-50 rounded-2xl border border-gray-200 flex items-center justify-between text-xs font-bold text-gray-800 shadow-2xs transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-full bg-red-50 text-red-500 border border-red-100 flex items-center justify-center font-bold text-xs">
                ?
              </div>
              <span>Need help?</span>
            </div>
            <span className="text-gray-400 font-bold">&gt;</span>
          </button>
        </div>
      </div>
    </div>
  );
};

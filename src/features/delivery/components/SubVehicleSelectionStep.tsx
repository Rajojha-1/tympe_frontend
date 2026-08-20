"use client";

import React, { useState } from "react";

interface SubVehicle {
  id: string;
  name: string;
  fare?: number;
  etaMins?: number;
  isRecommended?: boolean;
  badgeText?: string;
}

interface SubVehicleSelectionStepProps {
  primaryVehicle?: any;
  pickupData?: any;
  dropoffData?: any;
  parcelData?: any;
  offerConfig?: {
    bannerText?: string;
    active?: boolean;
  };
  onConfirmSubVehicle: (subVehicle: SubVehicle) => void;
  onBack: () => void;
}

export const SubVehicleSelectionStep: React.FC<SubVehicleSelectionStepProps> = ({
  primaryVehicle,
  pickupData,
  dropoffData,
  parcelData,
  offerConfig,
  onConfirmSubVehicle,
  onBack,
}) => {
  const defaultSubVehiclesMap: Record<string, SubVehicle[]> = {
    bike: [
      { id: "bike_priority", name: "Bike Priority", fare: 320, etaMins: 3, isRecommended: false, badgeText: "" },
      { id: "bike_ev", name: "Bike EV", fare: 250, etaMins: 3, isRecommended: true, badgeText: "Recommended" },
      { id: "bike_standard", name: "Bike", fare: 320, etaMins: 3, isRecommended: false, badgeText: "" },
    ],
    rickshaw: [
      { id: "rickshaw_express", name: "Auto Express", fare: 380, etaMins: 4, isRecommended: false, badgeText: "" },
      { id: "rickshaw_ev", name: "Auto EV", fare: 310, etaMins: 4, isRecommended: true, badgeText: "Recommended" },
      { id: "rickshaw_standard", name: "Auto Rickshaw", fare: 350, etaMins: 4, isRecommended: false, badgeText: "" },
    ],
    tempo: [
      { id: "tempo_priority", name: "Tempo Priority", fare: 550, etaMins: 4, isRecommended: false, badgeText: "" },
      { id: "tempo_ev", name: "Tempo EV", fare: 480, etaMins: 5, isRecommended: true, badgeText: "Recommended" },
      { id: "tempo_standard", name: "Tempo", fare: 520, etaMins: 5, isRecommended: false, badgeText: "" },
    ],
    mini_truck: [
      { id: "mini_truck_express", name: "Tata Ace Express", fare: 750, etaMins: 6, isRecommended: true, badgeText: "Recommended" },
      { id: "mini_truck_standard", name: "Chota Hathi Standard", fare: 700, etaMins: 7, isRecommended: false, badgeText: "" },
    ],
  };

  const vehicleIdKey = (primaryVehicle?.id || primaryVehicle?.name || "bike").toLowerCase();
  const initialSubVehicles: SubVehicle[] =
    primaryVehicle?.subVehicles && primaryVehicle.subVehicles.length > 0
      ? primaryVehicle.subVehicles
      : defaultSubVehiclesMap[vehicleIdKey] || defaultSubVehiclesMap.bike;

  const [subVehiclesList, setSubVehiclesList] = useState<SubVehicle[]>(initialSubVehicles);

  const [selectedSubVehicle, setSelectedSubVehicle] = useState<SubVehicle | null>(
    initialSubVehicles.length > 0 ? initialSubVehicles[0] : null
  );

  const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [isOffersModalOpen, setIsOffersModalOpen] = useState<boolean>(false);
  const [couponsList, setCouponsList] = useState<any[]>([]);

  const backendUrl = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || process.env.NEXT_PUBLIC_BACKEND_URL;

  const fetchActiveCouponsAndEta = async () => {
    if (!backendUrl) return;
    try {
      // Fetch Coupons
      const res = await fetch(`${backendUrl}/api/coupons/active`);
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setCouponsList(data.coupons || []);
        }
      }

      // Fetch Dynamic ETA from Online Driver Coordinates
      const etaRes = await fetch(`${backendUrl}/api/drivers/calculate-eta`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pickupLat: pickupData?.latitude || 28.6315,
          pickupLng: pickupData?.longitude || 77.2167,
          subVehicles: initialSubVehicles,
        }),
      });

      if (etaRes.ok) {
        const etaData = await etaRes.json();
        if (etaData.success && etaData.subVehicles) {
          setSubVehiclesList(etaData.subVehicles);
          if (etaData.subVehicles.length > 0) {
            setSelectedSubVehicle((prev) =>
              prev ? etaData.subVehicles.find((sv: any) => sv.id === prev.id) || etaData.subVehicles[0] : etaData.subVehicles[0]
            );
          }
        }
      }
    } catch (e) {
      console.error("ETA & Coupons fetch error:", e);
    }
  };

  React.useEffect(() => {
    fetchActiveCouponsAndEta();
  }, [pickupData]);

  const handleApplyCoupon = (coupon: any) => {
    const rawFare = selectedSubVehicle?.fare || 320;
    let disc = 0;
    if (coupon.discountType === "PERCENTAGE") {
      disc = Math.round((rawFare * coupon.discountValue) / 100);
      if (coupon.maxDiscountCap && disc > coupon.maxDiscountCap) {
        disc = coupon.maxDiscountCap;
      }
    } else {
      disc = Math.min(rawFare, coupon.discountValue);
    }
    setAppliedCoupon(coupon);
    setDiscountAmount(disc);
    setIsOffersModalOpen(false);
  };

  const isOfferActive = offerConfig?.active !== false;
  const bannerText = appliedCoupon
    ? `${appliedCoupon.code} Applied (Saved ₹${discountAmount})`
    : offerConfig?.bannerText || "Promo coupons available";

  return (
    <div className="w-full min-h-screen bg-slate-100 font-sans flex flex-col justify-between relative overflow-hidden pb-8">
      {/* Top Half: Map Canvas Background */}
      <div className="w-full h-[48vh] relative bg-slate-200 overflow-hidden">
        {/* Mock Map Canvas Graphic */}
        <div
          className="w-full h-full bg-cover bg-center opacity-90"
          style={{ backgroundImage: "url('/assets/map-route-bg.png')" }}
        >
          {/* Simulated Leaflet / Mapbox Map with Curved Dotted Path Line */}
          <svg className="w-full h-full absolute inset-0 pointer-events-none" viewBox="0 0 400 400">
            {/* Curved Path */}
            <path
              d="M 80 140 Q 220 190 320 250"
              fill="none"
              stroke="#334155"
              strokeWidth="3"
              strokeDasharray="6 6"
            />

            {/* Pickup Green Marker Node */}
            <g transform="translate(72, 128)">
              <circle cx="8" cy="8" r="7" fill="#10B981" stroke="#FFFFFF" strokeWidth="2.5" />
            </g>

            {/* Dropoff Red Target Marker Node */}
            <g transform="translate(312, 238)">
              <circle cx="8" cy="8" r="8" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2.5" />
              <circle cx="8" cy="8" r="3" fill="#FFFFFF" />
            </g>
          </svg>
        </div>

        {/* Back Button floating on map top left */}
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
      </div>

      {/* Bottom Half: Sheet Container */}
      <div className="w-full flex-1 -mt-8 relative z-20 px-3 sm:px-4 flex flex-col justify-end">
        {/* Top Green Coupon Applied Pill Banner — ONLY SHOWN WHEN A COUPON IS GENUINELY APPLIED */}
        {appliedCoupon && (
          <div className="w-[90%] mx-auto bg-[#2E7D32] text-white py-2 px-4 rounded-t-2xl text-center text-xs font-black tracking-wide shadow-md flex items-center justify-between gap-1.5 animate-slideUp">
            <span>✓ {appliedCoupon.code} Applied (Saved ₹{discountAmount})</span>
            <button
              type="button"
              onClick={() => {
                setAppliedCoupon(null);
                setDiscountAmount(0);
              }}
              className="text-[10px] font-black underline hover:text-orange-200 transition-colors"
            >
              Remove
            </button>
          </div>
        )}

        {/* Main White Sub-Vehicles Sheet Card */}
        <div className="w-full bg-white rounded-[32px] p-4 sm:p-5 shadow-2xl border border-gray-100 space-y-3.5 animate-slideUp">
          {/* Sub-Vehicles List */}
          <div className="space-y-2.5 max-h-[38vh] overflow-y-auto pr-0.5">
            {subVehiclesList.length === 0 ? (
              <div className="text-center py-6 text-xs text-gray-500 font-bold">
                No sub-vehicles configured for {primaryVehicle?.name}.
              </div>
            ) : (
              subVehiclesList.map((sv) => {
                const isSelected = selectedSubVehicle?.id === sv.id;
                const hasBadge = sv.isRecommended || sv.badgeText;
                const baseFare = sv.fare || 320;
                const effectiveFare = Math.max(0, baseFare - (isSelected ? discountAmount : 0));

                return (
                  <div
                    key={sv.id}
                    onClick={() => setSelectedSubVehicle(sv)}
                    className={`w-full p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? "border-[#FF5722] bg-orange-50/20 ring-1 ring-[#FF5722]/30 shadow-xs"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    {/* Left: Vehicle Thumbnail & Details */}
                    <div className="flex items-center gap-3.5">
                      <div className="w-14 h-11 bg-gray-50 rounded-xl flex items-center justify-center p-1 border border-gray-100 shrink-0">
                        <svg className="w-10 h-7 text-[#FF5722]" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4z" />
                        </svg>
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-black text-gray-900 tracking-tight">
                            {sv.name}
                          </h4>
                          {hasBadge && (
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-orange-100 text-[#FF5722] border border-orange-200 uppercase tracking-wider">
                              {sv.badgeText || "Recommended"}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-gray-400 font-semibold mt-0.5 flex items-center gap-1">
                          <span>🕒</span>
                          <span>{sv.etaMins || 3} minutes away</span>
                        </p>
                      </div>
                    </div>

                    {/* Right: Fare */}
                    <div className="text-right">
                      {isSelected && discountAmount > 0 ? (
                        <div>
                          <span className="text-xs text-gray-400 line-through mr-1 font-bold">₹{baseFare}</span>
                          <span className="text-base font-black text-[#FF5722] tracking-tight">₹{effectiveFare}</span>
                        </div>
                      ) : (
                        <span className="text-base font-black text-gray-900 tracking-tight">
                          ₹{baseFare}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Offers Row */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setIsOffersModalOpen(true)}
              className="w-full py-2.5 px-4 bg-gray-50/80 hover:bg-gray-100/80 rounded-2xl border border-gray-200 flex items-center justify-between transition-colors"
            >
              <div className="flex items-center gap-2 text-xs font-black text-gray-800">
                <span className="text-[#FF5722] text-sm">%</span>
                <span>{appliedCoupon ? `Applied: ${appliedCoupon.code} (-₹${discountAmount})` : "Offers & Promo Codes"}</span>
              </div>
              <span className="text-xs text-[#FF5722] font-bold">{appliedCoupon ? "Change >" : "Apply >"}</span>
            </button>
          </div>

          {/* Primary Action Button: Book [Sub-Vehicle Name] */}
          <div className="pt-1">
            <button
              type="button"
              disabled={!selectedSubVehicle}
              onClick={() => {
                if (selectedSubVehicle) {
                  const finalFare = Math.max(0, (selectedSubVehicle.fare || 320) - discountAmount);
                  onConfirmSubVehicle({ ...selectedSubVehicle, fare: finalFare });
                }
              }}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#FF5722] to-[#FF7043] hover:from-[#F4511E] hover:to-[#FF5722] disabled:opacity-50 text-white text-sm font-black transition-all shadow-xl active:scale-95"
            >
              Book {selectedSubVehicle ? selectedSubVehicle.name : primaryVehicle?.name || "Vehicle"}
            </button>
          </div>
        </div>
      </div>

      {/* Offers & Promo Codes Drawer Modal */}
      {isOffersModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-gray-900/60 backdrop-blur-xs font-sans animate-fadeIn">
          <div className="bg-white rounded-t-[32px] p-5 w-full max-w-md shadow-2xl space-y-4 border border-gray-100 max-h-[75vh] overflow-y-auto animate-slideUp">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <div>
                <h3 className="text-sm font-black text-gray-900">Available Offers & Promo Codes</h3>
                <p className="text-[11px] text-gray-500">Apply coupon to get instant discount</p>
              </div>
              <button
                type="button"
                onClick={() => setIsOffersModalOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold flex items-center justify-center text-sm"
              >
                X
              </button>
            </div>

            {/* List of active coupons */}
            <div className="space-y-3">
              {couponsList.length === 0 ? (
                <div className="text-center py-8 text-xs font-bold text-gray-400">
                  No active promo codes available right now.
                </div>
              ) : (
                couponsList.map((c) => (
                  <div
                    key={c._id}
                    className="p-3.5 rounded-2xl bg-orange-50/40 border border-orange-200 flex items-center justify-between gap-3 shadow-2xs"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2.5 py-0.5 rounded-lg bg-[#FF5722] text-white font-extrabold text-[11px] uppercase tracking-wider">
                          {c.code}
                        </span>
                        {c.userTargetType === "FIRST_ORDER_ONLY" && (
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-blue-100 text-blue-700">
                            1st Order
                          </span>
                        )}
                      </div>
                      <h4 className="text-xs font-black text-gray-900">{c.title}</h4>
                      <p className="text-[10px] text-gray-500 font-medium mt-0.5">
                        {c.discountType === "PERCENTAGE" ? `${c.discountValue}% Off` : `Flat ₹${c.discountValue} Off`}
                        {c.maxDiscountCap ? ` up to ₹${c.maxDiscountCap}` : ""} • Min Fare ₹{c.minOrderValue}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleApplyCoupon(c)}
                      className="px-4 py-2 rounded-xl bg-[#FF5722] hover:bg-[#F4511E] text-white text-xs font-black transition-all shadow-xs shrink-0"
                    >
                      Apply
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

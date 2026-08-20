"use client";

import React, { useState, useEffect } from "react";

interface OfferCoupon {
  _id: string;
  code: string;
  title: string;
  description?: string;
  discountType: "PERCENTAGE" | "FLAT";
  discountValue: number;
  maxDiscountCap?: number;
  minOrderValue?: number;
  paymentMethodFilter?: string;
  termsList?: string[];
  isActive: boolean;
}

interface OffersScreenProps {
  currentFare?: number;
  onApplyOffer: (coupon: OfferCoupon, calculatedDiscount: number) => void;
  onBack: () => void;
}

export const OffersScreen: React.FC<OffersScreenProps> = ({
  currentFare = 320,
  onApplyOffer,
  onBack,
}) => {
  const [coupons, setCoupons] = useState<OfferCoupon[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [applyingCode, setApplyingCode] = useState<string | null>(null);

  const backendUrl = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || process.env.NEXT_PUBLIC_BACKEND_URL;

  const fetchActiveCoupons = async () => {
    if (!backendUrl) return;
    try {
      const res = await fetch(`${backendUrl}/api/coupons/active`);
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setCoupons(data.coupons || []);
        }
      }
    } catch (e) {
      console.error("Fetch coupons error:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActiveCoupons();
  }, []);

  const handleApply = async (coupon: OfferCoupon) => {
    setApplyingCode(coupon.code);
    try {
      let disc = 0;
      if (coupon.discountType === "PERCENTAGE") {
        disc = Math.round((currentFare * coupon.discountValue) / 100);
        if (coupon.maxDiscountCap && disc > coupon.maxDiscountCap) {
          disc = coupon.maxDiscountCap;
        }
      } else {
        disc = Math.min(currentFare, coupon.discountValue);
      }
      onApplyOffer(coupon, disc);
    } finally {
      setApplyingCode(null);
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 font-sans flex flex-col justify-between pb-8">
      {/* Header */}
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
        <h2 className="text-base font-extrabold text-gray-900">Offers</h2>
      </div>

      {/* Offers Cards List */}
      <div className="flex-1 px-4 py-5 space-y-4 max-w-md mx-auto w-full">
        {loading ? (
          <div className="text-center py-12 text-xs font-bold text-gray-400">
            Loading available offers...
          </div>
        ) : coupons.length === 0 ? (
          <div className="text-center py-12 text-xs font-bold text-gray-400">
            No active promo offers available right now.
          </div>
        ) : (
          coupons.map((c) => {
            const minFareRequired = c.minOrderValue || 0;
            const isEligible = currentFare >= minFareRequired;
            const fareDifference = minFareRequired - currentFare;

            const terms = c.termsList && c.termsList.length > 0
              ? c.termsList
              : [
                  c.discountType === "PERCENTAGE"
                    ? `Maximum Discount is ₹${c.maxDiscountCap || 200}`
                    : `Maximum Discount is ₹${c.discountValue}`,
                ];

            return (
              <div
                key={c._id}
                className="bg-white rounded-3xl p-5 border border-gray-200 shadow-sm space-y-3 relative overflow-hidden"
              >
                {/* Header Row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center shrink-0">
                      <span className="text-[#FF5722] text-sm font-black">%</span>
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-gray-900">{c.title}</h3>
                      <p className="text-[11px] text-gray-500 font-semibold mt-0.5">
                        Use code <span className="font-extrabold text-gray-800 uppercase">{c.code}</span>
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={!isEligible || applyingCode === c.code}
                    onClick={() => handleApply(c)}
                    className={`px-4 py-1.5 rounded-xl text-xs font-black transition-all shadow-2xs ${
                      isEligible
                        ? "bg-[#FF5722] hover:bg-[#F4511E] text-white active:scale-95"
                        : "bg-gray-200 text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    {applyingCode === c.code ? "Applying..." : "Apply"}
                  </button>
                </div>

                {/* Min fare warning if not eligible */}
                {!isEligible && (
                  <p className="text-[10.5px] font-bold text-red-500 pt-0.5">
                    • Add items worth ₹{fareDifference} more to apply the offer
                  </p>
                )}

                {/* Terms and Conditions Bullet Points */}
                <div className="pt-2 border-t border-gray-100 space-y-1">
                  {terms.map((term, idx) => (
                    <p key={idx} className="text-[10.5px] text-gray-500 font-medium flex items-start gap-1.5">
                      <span className="text-gray-400">•</span>
                      <span>{term}</span>
                    </p>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

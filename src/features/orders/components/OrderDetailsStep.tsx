"use client";

import React from "react";

interface OrderItem {
  _id: string;
  orderId: string;
  userPhone: string;
  status: "DELIVERED" | "IN_TRANSIT" | "CANCELLED" | "PENDING";
  pickup: {
    title?: string;
    address: string;
    subAddress?: string;
  };
  dropoff: {
    title?: string;
    address: string;
    subAddress?: string;
  };
  journeyDetails: {
    vehicleType: string;
    vehicleName?: string;
    distance: string;
    duration: string;
    parcelType: string;
  };
  paymentDetails: {
    paymentType: string;
    fare: number;
    tip: number;
    gst: number;
    total: number;
  };
  comments?: string;
  createdAt: string;
}

interface OrderDetailsStepProps {
  order: OrderItem;
  onBack: () => void;
}

export const OrderDetailsStep: React.FC<OrderDetailsStepProps> = ({ order, onBack }) => {
  return (
    <div className="w-full min-h-screen bg-[#F1F5F9] font-sans flex flex-col justify-between relative overflow-hidden pb-12">
      {/* Top Header */}
      <div className="w-full pt-8 pb-4 px-5 bg-transparent flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="w-9 h-9 rounded-full bg-white shadow-xs border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-black text-gray-900 tracking-tight">My orders</h1>
      </div>

      {/* Main Track Order White Floating Card */}
      <div className="w-full flex-1 px-4 sm:px-5 pb-6">
        <div className="w-full bg-white rounded-[32px] p-6 shadow-2xl border border-gray-100 flex flex-col space-y-6">
          {/* Order ID Header */}
          <div className="text-center pb-2 border-b border-gray-100">
            <h2 className="text-lg font-black text-gray-900 tracking-tight">
              ID: #{order.orderId}
            </h2>
          </div>

          {/* Section 1: Distance Details */}
          <div className="space-y-3">
            <h3 className="text-xs font-black text-gray-900 tracking-wider uppercase">
              Distance details
            </h3>

            <div className="relative pl-6 space-y-4 text-xs">
              {/* Dashed Connecting Line */}
              <div className="absolute left-[7px] top-3 bottom-3 w-0.5 border-l-2 border-dashed border-gray-300" />

              {/* Pickup Address */}
              <div className="relative">
                <span className="absolute -left-[23px] top-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white shadow-xs" />
                <p className="text-xs font-extrabold text-gray-900 leading-snug">
                  Pick up : <span className="font-medium text-gray-700">{order.pickup?.address}</span>
                </p>
                {order.pickup?.subAddress && (
                  <p className="text-[10px] text-gray-400 font-medium mt-0.5">
                    {order.pickup.subAddress}
                  </p>
                )}
              </div>

              {/* Dropoff Address */}
              <div className="relative">
                <span className="absolute -left-[23px] top-0.5 w-3.5 h-3.5 rounded-full bg-red-500 border-2 border-white shadow-xs" />
                <p className="text-xs font-extrabold text-gray-900 leading-snug">
                  Drop off : <span className="font-medium text-gray-700">{order.dropoff?.address}</span>
                </p>
                {order.dropoff?.subAddress && (
                  <p className="text-[10px] text-gray-400 font-medium mt-0.5">
                    {order.dropoff.subAddress}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Section 2: JOURNEY DETAILS Container */}
          <div className="bg-gray-50/80 rounded-2xl p-4 border border-gray-100 space-y-2.5">
            <h4 className="text-xs font-black text-gray-900 tracking-wider uppercase mb-3">
              JOURNEY DETAILS
            </h4>

            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-gray-500">Vehicle Type:</span>
              <span className="font-extrabold text-gray-900">
                {order.journeyDetails?.vehicleName || order.journeyDetails?.vehicleType}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-gray-500">Distance:</span>
              <span className="font-mono font-bold text-gray-900">
                {order.journeyDetails?.distance}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-gray-500">Duration:</span>
              <span className="font-mono font-bold text-gray-900">
                {order.journeyDetails?.duration}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-gray-500">Parcel type:</span>
              <span className="font-bold text-gray-900">
                {order.journeyDetails?.parcelType}
              </span>
            </div>
          </div>

          {/* Section 3: PAYMENT DETAILS Container */}
          <div className="bg-gray-50/80 rounded-2xl p-4 border border-gray-100 space-y-2.5">
            <h4 className="text-xs font-black text-gray-900 tracking-wider uppercase mb-3">
              PAYMENT DETAILS
            </h4>

            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-gray-500">Payment type:</span>
              <span className="font-extrabold text-gray-900">
                {order.paymentDetails?.paymentType || "Cash"}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-gray-500">Fare:</span>
              <span className="font-mono font-bold text-gray-900">
                ₹{Number(order.paymentDetails?.fare || 0).toFixed(2)}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-gray-500">Tip:</span>
              <span className="font-mono font-bold text-gray-900">
                ₹{Number(order.paymentDetails?.tip || 0).toFixed(2)}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-gray-500">GST (18%):</span>
              <span className="font-mono font-bold text-gray-900">
                ₹{Number(order.paymentDetails?.gst || 0).toFixed(2)}
              </span>
            </div>

            <div className="pt-2 border-t border-gray-200/80 flex items-center justify-between text-sm">
              <span className="font-black text-gray-900">Total</span>
              <span className="font-mono font-black text-gray-900 text-base">
                ₹{Number(order.paymentDetails?.total || 0).toFixed(2)}
              </span>
            </div>
          </div>

          {/* Section 4: Comments Container */}
          {order.comments && (
            <div className="bg-red-50/50 rounded-2xl p-4 border border-red-100">
              <h4 className="text-xs font-black text-gray-900 tracking-wider uppercase mb-1.5">
                Comments
              </h4>
              <p className="text-xs font-medium text-red-500 italic leading-relaxed">
                &quot;{order.comments}&quot;
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

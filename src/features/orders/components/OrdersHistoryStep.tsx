"use client";

import React, { useEffect, useState } from "react";
import { OrderDetailsStep } from "./OrderDetailsStep";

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

interface OrdersHistoryStepProps {
  userPhone?: string;
  onBackToHome: () => void;
}

export const OrdersHistoryStep: React.FC<OrdersHistoryStepProps> = ({
  userPhone,
  onBackToHome,
}) => {
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<OrderItem | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  const backendUrl =
    process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || process.env.NEXT_PUBLIC_BACKEND_URL;

  useEffect(() => {
    const fetchUserOrders = async () => {
      if (!backendUrl) {
        setError("NEXT_PUBLIC_AUTH_SERVICE_URL environment variable is unconfigured");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const queryParams = new URLSearchParams();
        if (userPhone) queryParams.append("userPhone", userPhone);
        if (statusFilter !== "ALL") queryParams.append("status", statusFilter);

        const res = await fetch(`${backendUrl}/api/orders?${queryParams.toString()}`);
        if (!res.ok) {
          throw new Error(`Failed to fetch orders (Status: ${res.status})`);
        }

        const data = await res.json();
        if (data.success) {
          setOrders(data.orders || []);
        } else {
          setError(data.message || "Failed to fetch orders");
        }
      } catch (err: any) {
        console.error("[Orders History Error]:", err);
        setError(err.message || "Network error while fetching orders");
      } finally {
        setLoading(false);
      }
    };

    fetchUserOrders();
  }, [backendUrl, userPhone, statusFilter]);

  if (selectedOrder) {
    return (
      <OrderDetailsStep
        order={selectedOrder}
        onBack={() => setSelectedOrder(null)}
      />
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#F1F5F9] font-sans flex flex-col justify-between relative overflow-hidden pb-24">
      {/* Top Navigation Header */}
      <div className="w-full pt-8 pb-4 px-5 bg-transparent flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToHome}
            className="w-9 h-9 rounded-full bg-white shadow-xs border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-xl font-black text-gray-900 tracking-tight">My orders</h1>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="w-full px-5 mb-3 overflow-x-auto flex items-center gap-2">
        {["ALL", "DELIVERED", "IN_TRANSIT", "CANCELLED"].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition-all border whitespace-nowrap ${
              statusFilter === st
                ? "bg-[#FF5722] text-white border-[#FF5722] shadow-xs"
                : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
            }`}
          >
            {st === "ALL" ? "All Orders" : st.replace("_", " ")}
          </button>
        ))}
      </div>

      {/* Orders List Container */}
      <div className="w-full flex-1 px-4 sm:px-5 space-y-4 overflow-y-auto">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-3">
            <div className="w-8 h-8 border-3 border-[#FF5722] border-t-transparent rounded-full animate-spin" />
            <p className="text-xs text-gray-500 font-medium">Fetching order history...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-center my-6">
            <p className="text-xs font-bold text-red-600">{error}</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-gray-400">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 className="text-base font-bold text-gray-800">No Orders Found</h3>
            <p className="text-xs text-gray-500 max-w-xs">
              You have not placed any delivery orders yet.
            </p>
          </div>
        ) : (
          orders.map((order) => {
            const formattedDate = new Date(order.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            });

            return (
              <div
                key={order._id}
                className="w-full rounded-[28px] p-5 text-white shadow-xl relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#1E1B4B] border border-slate-800 transition-all duration-300 hover:shadow-2xl"
              >
                {/* Top Card Row: Vehicle Graphic + Order ID + Status Pill */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-center shrink-0">
                      <svg className="w-6 h-6 text-amber-400" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
                      </svg>
                    </div>

                    <div>
                      <h3 className="text-sm font-extrabold text-white tracking-tight">
                        Order #{order.orderId}
                      </h3>
                      <p className="text-[10px] text-slate-400 font-medium">{formattedDate}</p>
                    </div>
                  </div>

                  {/* Status Badge Pill */}
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-bold border capitalize tracking-wider ${
                      order.status === "DELIVERED"
                        ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                        : order.status === "IN_TRANSIT"
                        ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                        : order.status === "CANCELLED"
                        ? "bg-red-500/20 text-red-300 border-red-500/40"
                        : "bg-blue-500/20 text-blue-300 border-blue-500/40"
                    }`}
                  >
                    • {order.status.replace("_", " ").toLowerCase()}
                  </span>
                </div>

                {/* Pickup & Dropoff Timeline */}
                <div className="relative pl-6 space-y-3 mb-4 text-xs font-medium">
                  {/* Vertical Connecting Line */}
                  <div className="absolute left-[7px] top-2 bottom-2 w-0.5 border-l-2 border-dashed border-slate-700" />

                  {/* Pickup Node */}
                  <div className="relative">
                    <span className="absolute -left-[23px] top-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-slate-900 shadow-xs" />
                    <p className="text-[9px] font-extrabold uppercase text-emerald-400 tracking-wider">
                      {order.pickup?.title || "PICK UP"}
                    </p>
                    <p className="text-xs font-bold text-slate-100 truncate">
                      {order.pickup?.address}
                    </p>
                  </div>

                  {/* Dropoff Node */}
                  <div className="relative">
                    <span className="absolute -left-[23px] top-0.5 w-3.5 h-3.5 rounded-full bg-red-500 border-2 border-slate-900 shadow-xs" />
                    <p className="text-[9px] font-extrabold uppercase text-red-400 tracking-wider">
                      {order.dropoff?.title || "DROP OFF"}
                    </p>
                    <p className="text-xs font-bold text-slate-100 truncate">
                      {order.dropoff?.address}
                    </p>
                  </div>
                </div>

                {/* Bottom Row: Metadata + Glassmorphism Track Details Button */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-800/90">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300">
                    <span className="capitalize">{order.journeyDetails?.vehicleType}</span>
                    <span>•</span>
                    <span>{order.journeyDetails?.parcelType}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedOrder(order)}
                    className="px-4 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-white text-xs font-bold transition-all border border-slate-700 shadow-md active:scale-95 flex items-center gap-1"
                  >
                    <span>Track Details</span>
                    <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
